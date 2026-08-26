import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  message: string;
}

interface ToastNotificationProps {
  toasts: ToastMessage[];
  onClose: (id: string) => void;
}

export const ToastNotification: React.FC<ToastNotificationProps> = ({ toasts, onClose }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: '76px',
        right: '16px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        maxWidth: '360px',
        width: 'calc(100vw - 32px)',
        pointerEvents: 'none'
      }}
    >
      {toasts.map(toast => {
        const isSuccess = toast.type === 'success';
        const isWarning = toast.type === 'warning';
        const isError = toast.type === 'error';

        const borderColor = isSuccess
          ? '#10b981'
          : isWarning
          ? '#f59e0b'
          : isError
          ? '#ef4444'
          : '#3b82f6';

        const iconColor = borderColor;

        return (
          <div
            key={toast.id}
            className="glass-card"
            style={{
              pointerEvents: 'auto',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              padding: '12px 16px',
              borderLeft: `4px solid ${borderColor}`,
              background: 'var(--bg-surface)',
              boxShadow: 'var(--shadow-lg)',
              animation: 'slideFromRight 0.25s ease',
              borderRadius: 'var(--radius-md)'
            }}
          >
            <div style={{ color: iconColor, marginTop: '2px', flexShrink: 0 }}>
              {isSuccess && <CheckCircle2 size={20} />}
              {isWarning && <AlertTriangle size={20} />}
              {isError && <AlertTriangle size={20} />}
              {!isSuccess && !isWarning && !isError && <Info size={20} />}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                {toast.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: 1.35 }}>
                {toast.message}
              </div>
            </div>

            <button
              onClick={() => onClose(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: '2px',
                flexShrink: 0
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
