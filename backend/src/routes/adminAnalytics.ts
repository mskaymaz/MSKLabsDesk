/**
 * MSKLabsDesk — Ziyaretçi & Coğrafi Analitik API Servisi
 * File: backend/src/routes/adminAnalytics.ts
 * Cloudflare Edge & GA4 Data API v1beta Uyumlu
 */

import { AuthEnv, verifyAuthToken } from '../utils/auth';
import { fetchGA4Analytics } from '../utils/ga4';

export interface AnalyticsBreakdownItem {
  name: string;
  code?: string;
  users: number;
  percentage: number;
}

export interface AnalyticsSummaryResponse {
  success: boolean;
  period: 'realtime' | 'today' | '7d' | '30d';
  activeUsers: number;
  pageViews: number;
  sessions: number;
  totalCountries: number;
  totalCities: number;
  countries: AnalyticsBreakdownItem[];
  cities: AnalyticsBreakdownItem[];
  languages?: AnalyticsBreakdownItem[];
  source: 'ga4' | 'cache' | 'unconfigured' | 'error';
  notice?: string;
  lastUpdated: string;
}

interface AnalyticsEnv extends AuthEnv {
  DB: D1Database;
  GA4_PROPERTY_ID?: string;
  GA4_SERVICE_ACCOUNT_KEY?: string;
}

// 5 dakikalık Edge bellek önbelleği
const cache = new Map<string, { timestamp: number; data: AnalyticsSummaryResponse }>();
const CACHE_TTL_MS = 5 * 60 * 1000;

/**
 * GA4 yapılandırması eksik veya API erişimi başarısız olduğunda sahte sayı üretmeden boş durum döner.
 */
function buildEmptyAnalytics(
  period: 'realtime' | 'today' | '7d' | '30d'
): Omit<AnalyticsSummaryResponse, 'success' | 'source' | 'notice' | 'lastUpdated'> {
  return {
    period,
    activeUsers: 0,
    pageViews: 0,
    sessions: 0,
    totalCountries: 0,
    totalCities: 0,
    countries: [],
    cities: [],
    languages: [],
  };
}

/**
 * GET /api/v1/admin/analytics/summary
 * Parametreler: period = realtime | today | 7d | 30d, refresh = 1 | true
 */
export async function handleAdminGetAnalyticsSummary(request: Request, env: AnalyticsEnv): Promise<Response> {
  try {
    const admin = await verifyAuthToken(request, env.ADMIN_JWT_SECRET);
    if (!admin) {
      return new Response(JSON.stringify({ error: 'Yetkisiz erişim. Geçerli oturum gereklidir.' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    const url = new URL(request.url);
    const rawPeriod = (url.searchParams.get('period') || 'today').toLowerCase();
    const period: 'realtime' | 'today' | '7d' | '30d' =
      ['realtime', 'today', '7d', '30d'].includes(rawPeriod) ? (rawPeriod as any) : 'today';

    const forceRefresh = url.searchParams.get('refresh') === '1' || url.searchParams.get('refresh') === 'true';

    // 1. Önbellek kontrolü
    const cacheKey = `analytics_${period}`;
    const now = Date.now();
    const cachedEntry = cache.get(cacheKey);

    if (!forceRefresh && cachedEntry && (now - cachedEntry.timestamp < CACHE_TTL_MS)) {
      return new Response(JSON.stringify(cachedEntry.data), {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'X-Cache': 'HIT',
        },
      });
    }

    // 2. Canlı GA4 verisi çekmeyi dene
    const hasGa4Config = Boolean(env.GA4_PROPERTY_ID && env.GA4_SERVICE_ACCOUNT_KEY);
    let periodData: Omit<AnalyticsSummaryResponse, 'success' | 'source' | 'notice' | 'lastUpdated'> | null = null;
    let source: 'ga4' | 'unconfigured' | 'error' = hasGa4Config ? 'error' : 'unconfigured';
    let notice: string | undefined;

    if (hasGa4Config) {
      periodData = await fetchGA4Analytics(env, period);
      if (periodData) {
        source = 'ga4';
      } else {
        notice = 'GA4 Data API bağlantısı kurulamadı; sahte veri yerine boş durum döndürüldü.';
      }
    } else {
      notice = 'GA4 API kimlik bilgileri (GA4_PROPERTY_ID / GA4_SERVICE_ACCOUNT_KEY) yapılandırılmadı.';
    }

    if (!periodData) {
      periodData = buildEmptyAnalytics(period);
    }

    const lastUpdated = new Date().toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    const responsePayload: AnalyticsSummaryResponse = {
      success: true,
      ...periodData,
      source,
      ...(notice ? { notice } : {}),
      lastUpdated,
    };

    // Yalnızca canlı GA4 yanıtı geldiğinde önbelleğe yaz
    if (source === 'ga4') {
      cache.set(cacheKey, { timestamp: now, data: { ...responsePayload, source: 'cache' } });
    }

    return new Response(JSON.stringify(responsePayload), {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'X-Cache': 'MISS',
      },
    });
  } catch (err: any) {
    console.error('[ADMIN ANALYTICS ERROR]', err);
    return new Response(JSON.stringify({ error: 'Analitik verileri derlenirken sunucu hatası oluştu.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
}
