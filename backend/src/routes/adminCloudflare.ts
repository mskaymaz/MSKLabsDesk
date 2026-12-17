/**
 * MSKLabsDesk — Cloudflare Ücretsiz Kota & Kullanım Takip API Servisi
 * File: backend/src/routes/adminCloudflare.ts
 */

import { AuthEnv, verifyAuthToken } from '../utils/auth';

export interface CloudflareQuotaItem {
  id: string;
  service: 'Workers' | 'D1' | 'R2' | 'Pages & Assets' | 'Email Routing';
  label: string;
  used: number | null;
  limit: number | null;
  unit: string;
  usedDisplay: string;
  limitDisplay: string;
  percentage: number | null;
  paidAndOverageNote: string;
  behaviorNote: string;
  overageType: 'hard_stop' | 'auto_bill' | 'free';
}

export interface CloudflareQuotasResponse {
  success: boolean;
  source: 'cloudflare' | 'cache' | 'unconfigured' | 'error';
  notice?: string;
  lastUpdated: string;
  accountId: string;
  items: CloudflareQuotaItem[];
}

interface CloudflareEnv extends AuthEnv {
  DB: D1Database;
  CF_API_TOKEN?: string;
  CF_ACCOUNT_ID?: string;
}

const DEFAULT_ACCOUNT_ID = 'ded2c59ad818860dc2b159c930663fba';
const CACHE_TTL_MS = 5 * 60 * 1000;
let cachedQuotas: { timestamp: number; data: CloudflareQuotasResponse } | null = null;

const CLASS_A_ACTIONS = new Set([
  'PutObject',
  'CopyObject',
  'CreateMultipartUpload',
  'UploadPart',
  'CompleteMultipartUpload',
  'ListObjects',
  'ListObjectsV2',
  'ListBuckets',
  'ListMultipartUploads',
  'ListParts',
  'PutBucketCors',
  'PutBucketLifecycle',
]);

const CLASS_B_ACTIONS = new Set([
  'GetObject',
  'HeadObject',
  'HeadBucket',
  'GetBucketCors',
  'GetBucketLifecycle',
]);

function fmtNum(n: number): string {
  return Math.round(n).toLocaleString('tr-TR');
}

function fmtBytes(bytes: number): { value: number; unit: 'MB' | 'GB'; text: string } {
  const gb = bytes / (1024 * 1024 * 1024);
  if (gb >= 1) {
    return { value: gb, unit: 'GB', text: `${gb.toFixed(2).replace('.', ',')} GB` };
  }
  const mb = bytes / (1024 * 1024);
  return { value: mb, unit: 'MB', text: `${mb.toFixed(2).replace('.', ',')} MB` };
}

function calcPct(used: number | null, limit: number | null): number | null {
  if (used === null || limit === null || limit <= 0) return null;
  return Math.min(100, Math.round((used / limit) * 1000) / 10);
}

async function getLocalD1SizeBytes(db: D1Database): Promise<number | null> {
  try {
    const pc = await db.prepare('PRAGMA page_count').first<{ page_count: number }>();
    const ps = await db.prepare('PRAGMA page_size').first<{ page_size: number }>();
    if (pc && ps && typeof pc.page_count === 'number' && typeof ps.page_size === 'number') {
      return pc.page_count * ps.page_size;
    }
  } catch {
    // PRAGMA erişimi yoksa null dön
  }
  return null;
}

async function fetchCloudflareGraphQL(token: string, accountId: string) {
  const now = new Date();
  const todayStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0)).toISOString();
  const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 0, 0, 0)).toISOString();
  const dayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
  const nowIso = now.toISOString();

  const query = `
    query ($accountTag: string!, $todayStart: Time!, $monthStart: Time!, $dayAgo: Time!, $nowIso: Time!) {
      viewer {
        accounts(filter: { accountTag: $accountTag }) {
          workersInvocationsAdaptive(
            filter: { datetime_geq: $todayStart, datetime_leq: $nowIso }
            limit: 100
          ) {
            dimensions { scriptName }
            sum { requests subrequests }
            quantiles { cpuTimeP50 cpuTimeP99 }
          }
          d1AnalyticsAdaptiveGroups(
            filter: { datetime_geq: $todayStart, datetime_leq: $nowIso }
            limit: 20
          ) {
            sum { rowsRead rowsWritten readQueries writeQueries }
          }
          d1StorageAdaptiveGroups(
            filter: { datetime_geq: $dayAgo, datetime_leq: $nowIso }
            limit: 10
          ) {
            max { databaseSizeBytes }
          }
          r2StorageAdaptiveGroups(
            filter: { datetime_geq: $dayAgo, datetime_leq: $nowIso }
            limit: 20
          ) {
            max { payloadSize metadataSize }
          }
          r2OperationsAdaptiveGroups(
            filter: { datetime_geq: $monthStart, datetime_leq: $nowIso }
            limit: 100
          ) {
            dimensions { actionType }
            sum { requests }
          }
        }
      }
    }
  `;

  const res = await fetch('https://api.cloudflare.com/client/v4/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables: { accountTag: accountId, todayStart, monthStart, dayAgo, nowIso },
    }),
  });

  if (!res.ok) {
    throw new Error(`Cloudflare GraphQL HTTP ${res.status}`);
  }
  const json = (await res.json()) as any;
  if (Array.isArray(json.errors) && json.errors.length > 0) {
    throw new Error(json.errors[0]?.message || 'Cloudflare GraphQL hatası');
  }
  const account = json?.data?.viewer?.accounts?.[0];
  if (!account) {
    throw new Error('Cloudflare hesap verisi bulunamadı');
  }

  let workerRequests = 0;
  let workerSubrequests = 0;
  let workerCpuP50WeightedUs = 0;
  let workerCpuP99Us = 0;
  let topCpuScript: string | null = null;
  for (const row of (account.workersInvocationsAdaptive || [])) {
    const reqs = Number(row?.sum?.requests || 0);
    workerRequests += reqs;
    workerSubrequests += Number(row?.sum?.subrequests || 0);
    const p50 = Number(row?.quantiles?.cpuTimeP50 || 0);
    const p99 = Number(row?.quantiles?.cpuTimeP99 || 0);
    workerCpuP50WeightedUs += p50 * reqs;
    if (p99 > workerCpuP99Us) {
      workerCpuP99Us = p99;
      topCpuScript = row?.dimensions?.scriptName || null;
    }
  }
  const avgP50Us = workerRequests > 0 ? workerCpuP50WeightedUs / workerRequests : 0;

  let d1RowsRead = 0;
  let d1RowsWritten = 0;
  for (const row of (account.d1AnalyticsAdaptiveGroups || [])) {
    d1RowsRead += Number(row?.sum?.rowsRead || 0);
    d1RowsWritten += Number(row?.sum?.rowsWritten || 0);
  }

  let d1SizeBytes = 0;
  for (const row of (account.d1StorageAdaptiveGroups || [])) {
    const sz = Number(row?.max?.databaseSizeBytes || 0);
    if (sz > d1SizeBytes) d1SizeBytes = sz;
  }

  let r2StorageBytes = 0;
  for (const row of (account.r2StorageAdaptiveGroups || [])) {
    r2StorageBytes += Number(row?.max?.payloadSize || 0) + Number(row?.max?.metadataSize || 0);
  }

  let r2ClassA = 0;
  let r2ClassB = 0;
  for (const row of (account.r2OperationsAdaptiveGroups || [])) {
    const action = String(row?.dimensions?.actionType || '');
    const reqs = Number(row?.sum?.requests || 0);
    if (CLASS_A_ACTIONS.has(action)) r2ClassA += reqs;
    else if (CLASS_B_ACTIONS.has(action)) r2ClassB += reqs;
  }

  return {
    workerRequests,
    workerSubrequests,
    workerCpuP50Ms: Math.round((avgP50Us / 1000) * 100) / 100,
    workerCpuP99Ms: Math.round((workerCpuP99Us / 1000) * 100) / 100,
    topCpuScript,
    d1RowsRead,
    d1RowsWritten,
    d1SizeBytes,
    r2StorageBytes,
    r2ClassA,
    r2ClassB,
  };
}

function buildQuotaItems(metrics: {
  workerRequests: number | null;
  workerCpuP50Ms: number | null;
  workerCpuP99Ms: number | null;
  topCpuScript: string | null;
  d1RowsRead: number | null;
  d1RowsWritten: number | null;
  d1SizeBytes: number | null;
  r2StorageBytes: number | null;
  r2ClassA: number | null;
  r2ClassB: number | null;
}): CloudflareQuotaItem[] {
  const d1Mb = metrics.d1SizeBytes !== null ? Math.round((metrics.d1SizeBytes / (1024 * 1024)) * 100) / 100 : null;
  const r2Gb = metrics.r2StorageBytes !== null ? Math.round((metrics.r2StorageBytes / (1024 * 1024 * 1024)) * 1000) / 1000 : null;

  return [
    {
      id: 'workers_requests',
      service: 'Workers',
      label: 'Workers — Günlük İstek Sayısı',
      used: metrics.workerRequests,
      limit: 100000,
      unit: 'istek',
      usedDisplay: metrics.workerRequests !== null ? fmtNum(metrics.workerRequests) : '—',
      limitDisplay: '100.000 / gün',
      percentage: calcPct(metrics.workerRequests, 100000),
      paidAndOverageNote: '($5/ay: 10M istek/ay, aşım +$0.30 / 1M istek)',
      behaviorNote: 'Kota bitince durur (1027 hatası), 00:00 UTC\'de sıfırlanır. Önbellek (5 dk) ile korunuyor.',
      overageType: 'hard_stop',
    },
    {
      id: 'workers_cpu',
      service: 'Workers',
      label: 'Workers — İstek Başı CPU Süresi (Medyan / P99)',
      used: metrics.workerCpuP50Ms,
      limit: 10,
      unit: 'ms',
      usedDisplay: metrics.workerCpuP50Ms !== null
        ? `${metrics.workerCpuP50Ms} ms (P99: ${metrics.workerCpuP99Ms ?? 0} ms)`
        : '—',
      limitDisplay: '10 ms / istek',
      percentage: calcPct(metrics.workerCpuP50Ms, 10),
      paidAndOverageNote: '($5/ay: 30M CPU ms/ay, istek başı 30 sn–5 dk; aşım +$0.02 / 1M ms)',
      behaviorNote: metrics.topCpuScript && metrics.workerCpuP99Ms !== null
        ? `En yüksek P99: ${metrics.topCpuScript} (${metrics.workerCpuP99Ms} ms). İstek başı 10 ms aşılırsa o istek kesilir; ağ/DB bekleme süresi CPU'dan düşmez.`
        : 'Aşılınca ilgili istek kesilir; ağ/DB bekleme süresi CPU kotasından düşmez.',
      overageType: 'hard_stop',
    },
    {
      id: 'workers_subrequests',
      service: 'Workers',
      label: 'Workers — İstek Başı Alt İstek (Subrequest)',
      used: null,
      limit: 50,
      unit: 'alt istek',
      usedDisplay: 'İstek başı sınır',
      limitDisplay: '50 / istek',
      percentage: null,
      paidAndOverageNote: '($5/ay: 10.000 alt istek / istek)',
      behaviorNote: 'Tek istekte 50 harici fetch/D1 çağrısı aşılırsa o istek durur; ertesi istekte sıfırdır.',
      overageType: 'hard_stop',
    },
    {
      id: 'd1_rows_read',
      service: 'D1',
      label: 'D1 — Günlük Satır Okuma (Row Reads)',
      used: metrics.d1RowsRead,
      limit: 5000000,
      unit: 'satır',
      usedDisplay: metrics.d1RowsRead !== null ? fmtNum(metrics.d1RowsRead) : '—',
      limitDisplay: '5.000.000 / gün',
      percentage: calcPct(metrics.d1RowsRead, 5000000),
      paidAndOverageNote: '($5/ay dahil: 25 milyar/ay, aşım +$0.001 / 1M satır)',
      behaviorNote: 'Kota bitince DB okuma sorguları durur, 00:00 UTC\'de devam eder.',
      overageType: 'hard_stop',
    },
    {
      id: 'd1_rows_written',
      service: 'D1',
      label: 'D1 — Günlük Satır Yazma (Row Writes)',
      used: metrics.d1RowsWritten,
      limit: 100000,
      unit: 'satır',
      usedDisplay: metrics.d1RowsWritten !== null ? fmtNum(metrics.d1RowsWritten) : '—',
      limitDisplay: '100.000 / gün',
      percentage: calcPct(metrics.d1RowsWritten, 100000),
      paidAndOverageNote: '($5/ay dahil: 50M/ay, aşım +$1.00 / 1M satır)',
      behaviorNote: 'Kota bitince yazma durur, 00:00 UTC\'de devam eder. Destek/yorum 3 dk cooldown ile kısıtlı.',
      overageType: 'hard_stop',
    },
    {
      id: 'd1_storage',
      service: 'D1',
      label: 'D1 — Veritabanı Boyutu (msklabsdesk_db)',
      used: d1Mb,
      limit: 500,
      unit: 'MB',
      usedDisplay: metrics.d1SizeBytes !== null ? fmtBytes(metrics.d1SizeBytes).text : '—',
      limitDisplay: '500 MB / DB',
      percentage: calcPct(d1Mb, 500),
      paidAndOverageNote: '($5/ay dahil: 5 GB toplam, 10 GB/DB; aşım +$0.75 / GB-ay)',
      behaviorNote: '500 MB dolunca yeni kayıt yazılamaz; eski log/kayıt temizliğiyle alan açılır.',
      overageType: 'hard_stop',
    },
    {
      id: 'r2_storage',
      service: 'R2',
      label: 'R2 — Aylık Depolama (msklabs-media / releases)',
      used: r2Gb,
      limit: 10,
      unit: 'GB',
      usedDisplay: metrics.r2StorageBytes !== null ? fmtBytes(metrics.r2StorageBytes).text : '—',
      limitDisplay: '10 GB / ay',
      percentage: calcPct(r2Gb, 10),
      paidAndOverageNote: '(1 GB aşım: $0.0185 / GB-ay)',
      behaviorNote: 'Dikkat: 10 GB aşılınca durmaz, otomatik ücretlenir.',
      overageType: 'auto_bill',
    },
    {
      id: 'r2_class_a',
      service: 'R2',
      label: 'R2 — Aylık Class A İşlemler (Yükleme / Listeleme)',
      used: metrics.r2ClassA,
      limit: 1000000,
      unit: 'işlem',
      usedDisplay: metrics.r2ClassA !== null ? fmtNum(metrics.r2ClassA) : '—',
      limitDisplay: '1.000.000 / ay',
      percentage: calcPct(metrics.r2ClassA, 1000000),
      paidAndOverageNote: '(Aşım: $4.50 / 1M işlem)',
      behaviorNote: 'Dikkat: Aylık 1M aşılınca durmaz, otomatik ücretlenir.',
      overageType: 'auto_bill',
    },
    {
      id: 'r2_class_b',
      service: 'R2',
      label: 'R2 — Aylık Class B İşlemler (Okuma / İndirme)',
      used: metrics.r2ClassB,
      limit: 10000000,
      unit: 'işlem',
      usedDisplay: metrics.r2ClassB !== null ? fmtNum(metrics.r2ClassB) : '—',
      limitDisplay: '10.000.000 / ay',
      percentage: calcPct(metrics.r2ClassB, 10000000),
      paidAndOverageNote: '(Aşım: $0.36 / 1M işlem)',
      behaviorNote: 'Dikkat: Aylık 10M aşılınca durmaz, otomatik ücretlenir.',
      overageType: 'auto_bill',
    },
    {
      id: 'r2_egress',
      service: 'R2',
      label: 'R2 — Veri Çıkış Trafiği (Egress / İndirme Bandı)',
      used: null,
      limit: null,
      unit: 'GB',
      usedDisplay: 'Sınırsız',
      limitDisplay: 'Sınırsız',
      percentage: 0,
      paidAndOverageNote: '(Aşımı ücretsiz — $0)',
      behaviorNote: 'APK/EXE/medya indirmeleri bant genişliği ücreti yazmaz.',
      overageType: 'free',
    },
    {
      id: 'pages_assets_bandwidth',
      service: 'Pages & Assets',
      label: 'Pages & Static Assets — Statik Trafik & Bant Genişliği',
      used: null,
      limit: null,
      unit: 'istek',
      usedDisplay: 'Sınırsız',
      limitDisplay: 'Sınırsız',
      percentage: 0,
      paidAndOverageNote: '(Aşımı ücretsiz — $0)',
      behaviorNote: 'Not: MSKLabsWeb\'de run_worker_first=true olduğu için şu an Workers istek kotasından geçer.',
      overageType: 'free',
    },
    {
      id: 'pages_builds',
      service: 'Pages & Assets',
      label: 'Cloudflare Pages — Aylık Derleme (panel.msklabs.org)',
      used: null,
      limit: 500,
      unit: 'build',
      usedDisplay: 'Manuel / Git push',
      limitDisplay: '500 build / ay',
      percentage: null,
      paidAndOverageNote: '(Pro $20/ay: 5.000 build/ay)',
      behaviorNote: 'Aylık 500 build dolunca yeni dağıtım ertesi aya kadar bekler; dosya sınırı 25 MiB.',
      overageType: 'hard_stop',
    },
    {
      id: 'email_routing',
      service: 'Email Routing',
      label: 'Email Routing — Gelen Yönlendirme & Kural Limiti',
      used: null,
      limit: 200,
      unit: 'kural',
      usedDisplay: 'Aktif kurallar',
      limitDisplay: '200 kural / Sınırsız ileti',
      percentage: null,
      paidAndOverageNote: '(Aşımı ücretsiz — $0)',
      behaviorNote: 'Gelen posta sınırsız ve ücretsizdir (maks 25 MiB/ileti); giden postalar Resend üzerinden çıkar.',
      overageType: 'free',
    },
  ];
}

export async function handleAdminGetCloudflareQuotas(request: Request, env: CloudflareEnv): Promise<Response> {
  try {
    const admin = await verifyAuthToken(request, env.ADMIN_JWT_SECRET);
    if (!admin) {
      return new Response(JSON.stringify({ error: 'Yetkisiz erişim. Geçerli oturum gereklidir.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const url = new URL(request.url);
    const forceRefresh = url.searchParams.get('refresh') === '1' || url.searchParams.get('refresh') === 'true';
    const now = Date.now();

    if (!forceRefresh && cachedQuotas && (now - cachedQuotas.timestamp < CACHE_TTL_MS)) {
      return new Response(JSON.stringify({ ...cachedQuotas.data, source: 'cache' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Cache': 'HIT' },
      });
    }

    const accountId = (env.CF_ACCOUNT_ID || DEFAULT_ACCOUNT_ID).trim();
    const token = (env.CF_API_TOKEN || '').trim();
    const localD1Bytes = await getLocalD1SizeBytes(env.DB);
    const lastUpdated = new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    if (!token) {
      const items = buildQuotaItems({
        workerRequests: null,
        workerCpuP50Ms: null,
        workerCpuP99Ms: null,
        topCpuScript: null,
        d1RowsRead: null,
        d1RowsWritten: null,
        d1SizeBytes: localD1Bytes,
        r2StorageBytes: null,
        r2ClassA: null,
        r2ClassB: null,
      });
      return new Response(JSON.stringify({
        success: true,
        source: 'unconfigured',
        notice: 'Canlı Workers/D1/R2 sayaçları için Cloudflare "Account Analytics: Read" yetkili CF_API_TOKEN secret\'ı tanımlanmalıdır.',
        lastUpdated,
        accountId,
        items,
      } satisfies CloudflareQuotasResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    try {
      const m = await fetchCloudflareGraphQL(token, accountId);
      const items = buildQuotaItems({
        workerRequests: m.workerRequests,
        workerCpuP50Ms: m.workerCpuP50Ms,
        workerCpuP99Ms: m.workerCpuP99Ms,
        topCpuScript: m.topCpuScript,
        d1RowsRead: m.d1RowsRead,
        d1RowsWritten: m.d1RowsWritten,
        d1SizeBytes: m.d1SizeBytes > 0 ? m.d1SizeBytes : localD1Bytes,
        r2StorageBytes: m.r2StorageBytes,
        r2ClassA: m.r2ClassA,
        r2ClassB: m.r2ClassB,
      });
      const payload: CloudflareQuotasResponse = {
        success: true,
        source: 'cloudflare',
        lastUpdated,
        accountId,
        items,
      };
      cachedQuotas = { timestamp: now, data: payload };
      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'X-Cache': 'MISS' },
      });
    } catch (err: any) {
      const items = buildQuotaItems({
        workerRequests: null,
        workerCpuP50Ms: null,
        workerCpuP99Ms: null,
        topCpuScript: null,
        d1RowsRead: null,
        d1RowsWritten: null,
        d1SizeBytes: localD1Bytes,
        r2StorageBytes: null,
        r2ClassA: null,
        r2ClassB: null,
      });
      return new Response(JSON.stringify({
        success: true,
        source: 'error',
        notice: `Cloudflare GraphQL API erişim hatası: ${err.message || 'Bilinmeyen hata'}`,
        lastUpdated,
        accountId,
        items,
      } satisfies CloudflareQuotasResponse), {
        status: 200,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }
  } catch (err: any) {
    console.error('[ADMIN CLOUDFLARE QUOTAS ERROR]', err);
    return new Response(JSON.stringify({ error: 'Cloudflare kotaları alınırken sunucu hatası oluştu.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
