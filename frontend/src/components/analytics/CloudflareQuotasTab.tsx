import React, { useEffect, useState } from 'react';
import { Cloud, RotateCw, AlertTriangle, CheckCircle2, Info, ShieldAlert } from 'lucide-react';
import { api } from '../../services/api';
import type { CloudflareQuotaItem, CloudflareQuotasResponse } from '../../types';

const OVERAGE_BADGE: Record<CloudflareQuotaItem['overageType'], { text: string; bg: string; color: string }> = {
  hard_stop: { text: 'Kota bitince durur', bg: 'rgba(59, 130, 246, 0.14)', color: '#60a5fa' },
  auto_bill: { text: 'Aşımda otomatik ücretlenir', bg: 'rgba(245, 158, 11, 0.16)', color: '#fbbf24' },
  free: { text: 'Aşımı ücretsiz', bg: 'rgba(34, 197, 94, 0.15)', color: '#4ade80' },
};

function getBarColor(pct: number | null, overageType: CloudflareQuotaItem['overageType']): string {
  if (overageType === 'free') return '#22c55e';
  if (pct === null) return '#64748b';
  if (pct >= 90) return '#ef4444';
  if (pct >= 70) return '#f59e0b';
  return '#3b82f6';
}

export const CloudflareQuotasTab: React.FC = () => {
  const [data, setData] = useState<CloudflareQuotasResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const loadQuotas = async (forceRefresh = false) => {
    if (forceRefresh) setRefreshing(true);
    else if (!data) setLoading(true);
    setError(null);
    try {
      const res = await api.getCloudflareQuotas(forceRefresh);
      setData(res);
    } catch (err: any) {
      setError(err.message || 'Cloudflare kotaları yüklenemedi.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadQuotas(false);
  }, []);

  const items = data?.items || [];

  return (
    <div className="admin-panel-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '8px',
            background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
          }}>
            <Cloud size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Cloudflare Ücretsiz Plan Kota & Kullanım Takibi
              </h2>
              {data?.source === 'cloudflare' || data?.source === 'cache' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(34, 197, 94, 0.15)', color: '#4ade80', fontWeight: 600 }}>
                  <CheckCircle2 size={12} /> {data.source === 'cache' ? 'Canlı (Önbellek)' : 'Canlı API'}
                </span>
              ) : data?.source === 'unconfigured' ? (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '2px 8px', borderRadius: '999px', background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24', fontWeight: 600 }}>
                  <Info size={12} /> Token Bekleniyor
                </span>
              ) : null}
            </div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Hesap: <code>{data?.accountId || '—'}</code> {data?.lastUpdated ? `• Son güncelleme: ${data.lastUpdated}` : ''}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="admin-btn admin-btn-sm"
          onClick={() => loadQuotas(true)}
          disabled={refreshing}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', fontSize: '12px' }}
        >
          <RotateCw size={13} className={refreshing ? 'spin-animation' : ''} />
          <span>Yenile</span>
        </button>
      </div>

      {error && (
        <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(239, 68, 68, 0.12)', color: '#f87171', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={15} />
          <span>{error}</span>
        </div>
      )}

      {!error && data?.notice && (
        <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(245, 158, 11, 0.12)', color: '#fbbf24', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={15} style={{ flexShrink: 0 }} />
          <span>{data.notice}</span>
        </div>
      )}

      {loading && !data ? (
        <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
          Cloudflare kotaları yükleniyor...
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {items.map((item) => {
            const badge = OVERAGE_BADGE[item.overageType];
            const barColor = getBarColor(item.percentage, item.overageType);
            const pctText = item.percentage !== null ? `%${item.percentage.toLocaleString('tr-TR')}` : '—';
            const barWidth = item.percentage !== null ? Math.min(100, Math.max(item.percentage, item.used ? 2 : 0)) : 0;

            return (
              <div
                key={item.id}
                style={{
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      padding: '2px 7px',
                      borderRadius: '5px',
                      background: 'rgba(148, 163, 184, 0.14)',
                      color: 'var(--text-primary)',
                    }}>
                      {item.service}
                    </span>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {item.label}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      {item.paidAndOverageNote}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {item.usedDisplay} / {item.limitDisplay}
                    </span>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '2px 7px',
                      borderRadius: '6px',
                      background: 'rgba(148, 163, 184, 0.15)',
                      color: barColor,
                      minWidth: '46px',
                      textAlign: 'center',
                    }}>
                      {pctText}
                    </span>
                  </div>
                </div>

                <div style={{ width: '100%', height: '5px', background: 'var(--border-subtle)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${barWidth}%`, height: '100%', background: barColor, borderRadius: '3px', transition: 'width 0.3s ease' }} />
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', fontSize: '11px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{item.behaviorNote}</span>
                  <span style={{ padding: '2px 7px', borderRadius: '5px', background: badge.bg, color: badge.color, fontWeight: 600 }}>
                    {badge.text}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
