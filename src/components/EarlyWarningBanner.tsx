import React from 'react';
import { usePortal } from '../context/PortalContext';
import { AlertTriangle, Clock, ShieldAlert, ArrowRight, CheckCircle } from 'lucide-react';

export const EarlyWarningBanner: React.FC = () => {
  const {
    overdueMaintenancesCount,
    upcomingMaintenancesCount,
    contractExpirationsCount,
    setActiveFilter,
    setActiveTab,
    activeFilter
  } = usePortal();

  const handleFilterClick = (filter: any) => {
    setActiveFilter(filter);
    setActiveTab('assets');
  };

  if (overdueMaintenancesCount === 0 && upcomingMaintenancesCount === 0 && contractExpirationsCount === 0) {
    return (
      <div
        className="glass-card"
        style={{
          padding: '14px 18px',
          marginBottom: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          borderColor: 'rgba(16, 185, 129, 0.3)',
          background: 'rgba(16, 185, 129, 0.05)'
        }}
      >
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(16, 185, 129, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#10b981'
          }}
        >
          <CheckCircle size={20} />
        </div>
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--accent-success)', margin: 0 }}>
            Tüm Sistemler Güncel & Güvende
          </h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Yaklaşan acil bakım veya süresi dolan sözleşme bulunmuyor.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="glass-card"
      style={{
        padding: '16px 20px',
        marginBottom: '20px',
        borderLeft: '4px solid var(--accent-danger)'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        {/* Banner Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            className={overdueMaintenancesCount > 0 ? 'pulse-red-glow' : ''}
            style={{
              width: '42px',
              height: '42px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: overdueMaintenancesCount > 0 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: overdueMaintenancesCount > 0 ? 'var(--accent-danger)' : 'var(--accent-warning)'
            }}
          >
            <AlertTriangle size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>
              10 GÜNLÜK ERKEN UYARI & BAKIM ALARMI
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
              Unutulma riski yüksek olan periyodik bakımlar ve garanti/sözleşme yenilemeleri.
            </p>
          </div>
        </div>

        {/* Warning Badges & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          {overdueMaintenancesCount > 0 && (
            <button
              onClick={() => handleFilterClick('ACIL')}
              className="badge badge-overdue"
              style={{
                padding: '8px 14px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                border: 'none',
                animation: 'pulse-red 2s infinite'
              }}
            >
              <AlertTriangle size={15} />
              <span>{overdueMaintenancesCount} Bakım Günü Geçti!</span>
            </button>
          )}

          {upcomingMaintenancesCount > 0 && (
            <button
              onClick={() => handleFilterClick('ACIL')}
              className="badge badge-upcoming"
              style={{ padding: '8px 14px', fontSize: '0.85rem', cursor: 'pointer', border: 'none' }}
            >
              <Clock size={15} />
              <span>{upcomingMaintenancesCount} Bakıma 10 Gün Kaldı</span>
            </button>
          )}

          {contractExpirationsCount > 0 && (
            <button
              onClick={() => handleFilterClick('ACIL')}
              className="badge badge-upcoming"
              style={{ padding: '8px 14px', fontSize: '0.85rem', cursor: 'pointer', border: 'none' }}
            >
              <ShieldAlert size={15} />
              <span>{contractExpirationsCount} Sözleşme Bitiyor</span>
            </button>
          )}

          <button
            onClick={() => handleFilterClick('ACIL')}
            className="touch-btn touch-btn-primary"
            style={{ minHeight: '36px', padding: '0 14px', fontSize: '0.8rem' }}
          >
            {activeFilter === 'ACIL' ? 'Acil Liste Açık' : 'Acilleri İncele'}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
