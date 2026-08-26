import React from 'react';
import { usePortal } from '../context/PortalContext';
import { Search, X, Filter, AlertOctagon, Wrench, Users, MessageSquare, Scale } from 'lucide-react';
import type { FilterCategory } from '../types/portal';

export const QuickSearchBar: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    activeFilter,
    setActiveFilter,
    totalUrgentCount
  } = usePortal();

  const filterChips: { key: FilterCategory; label: string; icon: any; badge?: number }[] = [
    { key: 'HEPSI', label: 'Tüm Kayıtlar', icon: Filter },
    { key: 'ACIL', label: 'Acil Alarmlar', icon: AlertOctagon, badge: totalUrgentCount },
    { key: 'DEMIRBAS', label: 'Demirbaş & Bakım', icon: Wrench },
    { key: 'USTALAR', label: 'Usta Rehberi', icon: Users },
    { key: 'CRM', label: 'Sakin CRM', icon: MessageSquare },
    { key: 'TEKLIF', label: '3\'lü Teklifler', icon: Scale }
  ];

  return (
    <div
      style={{
        marginBottom: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}
    >
      {/* Search Input Box */}
      <div style={{ position: 'relative', width: '100%' }}>
        <div
          className="glass-card"
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '4px 16px',
            borderRadius: 'var(--radius-md)',
            border: searchQuery ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)'
          }}
        >
          <Search size={20} color="var(--text-secondary)" style={{ flexShrink: 0, marginRight: '10px' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Akıllı Arama: Bina adı, marka, usta, not veya arıza detayında ara..."
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.95rem',
              padding: '12px 0',
              fontFamily: 'inherit'
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                padding: '4px',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>

      {/* Filter Category Chips */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none'
        }}
      >
        {filterChips.map(chip => {
          const Icon = chip.icon;
          const isActive = activeFilter === chip.key;
          return (
            <button
              key={chip.key}
              onClick={() => setActiveFilter(chip.key)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: 'var(--radius-full)',
                border: isActive ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                backgroundColor: isActive ? 'var(--accent-primary)' : 'var(--bg-card)',
                color: isActive ? '#ffffff' : 'var(--text-primary)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease',
                flexShrink: 0
              }}
            >
              <Icon size={15} />
              <span>{chip.label}</span>
              {chip.badge !== undefined && chip.badge > 0 && (
                <span
                  style={{
                    backgroundColor: isActive ? '#ffffff' : 'var(--accent-danger)',
                    color: isActive ? 'var(--accent-danger)' : '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    borderRadius: 'var(--radius-full)'
                  }}
                >
                  {chip.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
