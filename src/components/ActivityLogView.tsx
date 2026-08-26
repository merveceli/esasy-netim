import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { History, Wrench, PhoneCall, Plus, Shield } from 'lucide-react';

export const ActivityLogView: React.FC = () => {
  const { activityLogs, searchQuery } = usePortal();
  const [selectedActionType, setSelectedActionType] = useState<string>('HEPSI');

  const getActionBadge = (type: string) => {
    switch (type) {
      case 'BAKIM':
        return <span className="badge badge-normal"><Wrench size={12} /> BAKIM YAPILDI</span>;
      case 'TALEP':
        return <span className="badge badge-upcoming"><PhoneCall size={12} /> TALEP CRM</span>;
      case 'DEMIRBAS':
        return <span className="badge" style={{ background: 'rgba(59, 130, 246, 0.15)', color: '#60a5fa' }}><Plus size={12} /> DEMİRBAŞ</span>;
      case 'TEKLIF':
        return <span className="badge" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#c084fc' }}><Shield size={12} /> TEKLİF</span>;
      default:
        return <span className="badge badge-normal">İŞLEM</span>;
    }
  };

  const filteredLogs = activityLogs.filter(log => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      log.title.toLowerCase().includes(query) ||
      log.description.toLowerCase().includes(query) ||
      log.timestamp.includes(query);

    if (!matchesSearch) return false;

    if (selectedActionType !== 'HEPSI' && log.actionType !== selectedActionType) {
      return false;
    }
    return true;
  });

  return (
    <div>
      {/* Title */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>
            📅 Gün Gün Operasyon & Tarihçe Veritabanı ({filteredLogs.length})
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Portal üzerinde yapılan tüm bakım, usta arama ve talep kayıtlarının zamana bağlı tarihçesi.
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', overflowX: 'auto', paddingBottom: '4px' }}>
        {['HEPSI', 'BAKIM', 'TALEP', 'DEMIRBAS', 'TEKLIF'].map(t => (
          <button
            key={t}
            onClick={() => setSelectedActionType(t)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              border: selectedActionType === t ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
              backgroundColor: selectedActionType === t ? 'var(--accent-primary)' : 'var(--bg-card)',
              color: selectedActionType === t ? '#ffffff' : 'var(--text-primary)',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {t === 'HEPSI' ? 'Tüm Tarihçe' : t}
          </button>
        ))}
      </div>

      {/* Timeline List */}
      {filteredLogs.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <History size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>Tarihçede herhangi bir işlem kaydı bulunamadı.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredLogs.map(log => (
            <div
              key={log.id}
              className="glass-card"
              style={{
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--text-secondary)',
                    minWidth: '130px',
                    fontFamily: 'monospace'
                  }}
                >
                  🕒 {log.timestamp}
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{log.title}</h4>
                    {getActionBadge(log.actionType)}
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
                    {log.description}
                  </p>
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Yönetici: <strong>{log.user}</strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
