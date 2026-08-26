import React from 'react';
import { usePortal } from '../context/PortalContext';
import { LayoutDashboard, Wrench, MessageSquare, Wallet, Calendar, MessageCircle } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    setIsWhatsAppModalOpen,
    totalUrgentCount
  } = usePortal();

  const navItems = [
    { id: 'dashboard', label: 'Özet', icon: LayoutDashboard, badge: totalUrgentCount },
    { id: 'assets', label: 'Demirbaş', icon: Wrench },
    { id: 'finance', label: 'Aidat/Kasa', icon: Wallet },
    { id: 'calendar', label: 'Ajanda', icon: Calendar },
    { id: 'crm', label: 'CRM', icon: MessageSquare },
    { id: 'announcement', label: 'Duyuru', icon: MessageCircle, isAction: true }
  ];

  return (
    <nav
      className="hide-on-desktop"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '68px',
        backgroundColor: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-color)',
        zIndex: 900,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 4px',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)'
      }}
    >
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => {
              if (item.isAction) {
                setIsWhatsAppModalOpen(true);
              } else {
                setActiveTab(item.id);
              }
            }}
            style={{
              flex: 1,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: 'none',
              color: isActive
                ? 'var(--accent-primary)'
                : item.isAction
                ? '#25d366'
                : 'var(--text-secondary)',
              cursor: 'pointer',
              position: 'relative',
              gap: '3px'
            }}
          >
            <div style={{ position: 'relative' }}>
              <Icon size={20} />
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-8px',
                    backgroundColor: 'var(--accent-danger)',
                    color: '#ffffff',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <span
              style={{
                fontSize: '0.7rem',
                fontWeight: isActive || item.isAction ? 700 : 500
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
