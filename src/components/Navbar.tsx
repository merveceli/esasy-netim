import React, { useState, useEffect } from 'react';
import { usePortal } from '../context/PortalContext';
import { QRCodeManagerModal } from './QRCodeManagerModal';
import { PDFReportModal } from './PDFReportModal';
import {
  Building2,
  Sun,
  Moon,
  FileSpreadsheet,
  Download,
  RotateCcw,
  Smartphone,
  BellRing,
  Bell,
  Menu,
  X,
  RefreshCw,
  CheckCircle2
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    theme,
    toggleTheme,
    setIsExcelModalOpen,
    resetToMockData,
    exportDataToRichExcel,
    totalUrgentCount,
    notificationPermission,
    requestNotificationPermission
  } = usePortal();

  const [timeStr, setTimeStr] = useState<string>('');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleDateString('tr-TR', {
        day: 'numeric', month: 'long', year: 'numeric',
        weekday: 'short', hour: '2-digit', minute: '2-digit'
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener('beforeinstallprompt', handler);
    if (window.matchMedia('(display-mode: standalone)').matches) setIsInstalled(true);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Close drawer on escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsDrawerOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((res: any) => {
        if (res.outcome === 'accepted') setIsInstalled(true);
        setDeferredPrompt(null);
      });
    } else {
      alert('Safari veya Chrome menüsünden "Ana Ekrana Ekle" seçeneğini kullanarak yükleyebilirsiniz.');
    }
    setIsDrawerOpen(false);
  };

  const handleReset = () => {
    if (window.confirm('Tüm veriler varsayılan test verileri ile sıfırlanacak. Emin misiniz?')) {
      resetToMockData();
    }
    setIsDrawerOpen(false);
  };

  const drawerAction = (fn: () => void) => { fn(); setIsDrawerOpen(false); };

  return (
    <>
      {/* ── HEADER ─────────────────────────────────────────────── */}
      <header style={{
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-color)',
        position: 'sticky', top: 0, zIndex: 200,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: '0 1px 0 var(--border-color)'
      }}>
        <div style={{
          maxWidth: '1280px', margin: '0 auto',
          padding: '0 16px', height: '64px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px'
        }}>

          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '11px', flexShrink: 0 }}>
            <div style={{
              width: '42px', height: '42px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(59,130,246,0.35)', color: '#fff', flexShrink: 0
            }}>
              <Building2 size={24} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '1.05rem', fontWeight: 800, margin: 0, lineHeight: 1.1, letterSpacing: '-0.02em', color: 'var(--accent-primary)' }}>
                  ESAS PROFESYONEL YÖNETİM
                </h1>
                {totalUrgentCount > 0 && (
                  <span className="badge badge-overdue" style={{ fontSize: '0.68rem', padding: '2px 7px', animation: 'pulse-red 2s infinite' }}>
                    <BellRing size={11} /> {totalUrgentCount} Acil
                  </span>
                )}
              </div>
              <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', margin: 0 }}>
                Dijital Bina, Demirbaş & Bakım Portalı
              </p>
            </div>
          </div>

          {/* Center date — desktop only */}
          <div className="hide-on-mobile" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
            {timeStr}
          </div>

          {/* Desktop Right Actions */}
          <div className="hide-on-mobile" style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <QRCodeManagerModal />
            <PDFReportModal />

            {notificationPermission !== 'granted' && (
              <button onClick={requestNotificationPermission}
                className="touch-btn touch-btn-secondary"
                style={{ minHeight: '36px', padding: '0 11px', fontSize: '0.78rem', border: '1px solid var(--accent-warning)', color: 'var(--accent-warning)' }}
                title="Anlık bildirim al">
                <Bell size={15} /> Bildirim
              </button>
            )}

            {!isInstalled ? (
              <button onClick={handleInstall}
                className="touch-btn touch-btn-secondary"
                style={{ minHeight: '36px', padding: '0 11px', fontSize: '0.78rem', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)' }}>
                <Smartphone size={15} /> Ana Ekrana Ekle
              </button>
            ) : (
              <span className="badge badge-normal" style={{ padding: '4px 10px', fontSize: '0.72rem' }}>
                <CheckCircle2 size={12} /> PWA
              </span>
            )}

            <button onClick={() => setIsExcelModalOpen(true)}
              className="touch-btn touch-btn-secondary"
              style={{ minHeight: '36px', padding: '0 11px', fontSize: '0.78rem' }}
              title="Excel İçe/Dışa Aktar">
              <FileSpreadsheet size={15} color="var(--accent-success)" /> Excel
            </button>

            <button onClick={exportDataToRichExcel}
              className="touch-btn touch-btn-success"
              style={{ minHeight: '36px', padding: '0 11px', fontSize: '0.78rem' }}>
              <Download size={15} /> Renkli Excel
            </button>

            <button onClick={handleReset}
              className="touch-btn touch-btn-secondary"
              style={{ minHeight: '36px', width: '36px', padding: 0 }}
              title="Verileri Sıfırla">
              <RotateCcw size={15} />
            </button>

            <button onClick={toggleTheme}
              className="touch-btn touch-btn-secondary"
              style={{ minHeight: '36px', width: '36px', padding: 0, borderRadius: 'var(--radius-full)' }}>
              {theme === 'dark' ? <Sun size={17} color="#f59e0b" /> : <Moon size={17} color="#4f46e5" />}
            </button>
          </div>

          {/* Mobile Right — theme + hamburger */}
          <div className="hide-on-desktop" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {/* Urgent badge on mobile */}
            {totalUrgentCount > 0 && (
              <span className="badge badge-overdue" style={{ fontSize: '0.68rem', padding: '3px 8px' }}>
                {totalUrgentCount} Acil
              </span>
            )}

            <button onClick={toggleTheme}
              className="touch-btn touch-btn-secondary"
              style={{ minHeight: '40px', width: '40px', padding: 0, borderRadius: 'var(--radius-full)', flexShrink: 0 }}>
              {theme === 'dark' ? <Sun size={17} color="#f59e0b" /> : <Moon size={17} color="#4f46e5" />}
            </button>

            <button
              onClick={() => setIsDrawerOpen(o => !o)}
              className="touch-btn touch-btn-secondary"
              style={{ minHeight: '40px', width: '40px', padding: 0, flexShrink: 0 }}
              aria-label="Menü Aç">
              {isDrawerOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE DRAWER ──────────────────────────────────────── */}
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <div className="nav-drawer-overlay" onClick={() => setIsDrawerOpen(false)} />

          {/* Drawer Panel */}
          <div className="nav-drawer" style={{ zIndex: 300 }}>
            <div style={{ marginBottom: '4px' }}>
              <p style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                Hızlı İşlemler
              </p>
            </div>

            {/* Notification */}
            {notificationPermission !== 'granted' && (
              <button className="nav-drawer-item" onClick={() => drawerAction(requestNotificationPermission)}
                style={{ borderColor: 'var(--accent-warning)', color: 'var(--accent-warning)' }}>
                <Bell size={18} /> Anlık Bildirimleri Aç
              </button>
            )}

            {/* PWA Install */}
            <button className="nav-drawer-item" onClick={handleInstall}
              style={{ borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}>
              <Smartphone size={18} /> Ana Ekrana Ekle (PWA)
            </button>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

            {/* Excel */}
            <button className="nav-drawer-item" onClick={() => drawerAction(() => setIsExcelModalOpen(true))}>
              <FileSpreadsheet size={18} color="var(--accent-success)" /> Excel İçe Aktar
            </button>

            <button className="nav-drawer-item" onClick={() => drawerAction(exportDataToRichExcel)}
              style={{ borderColor: 'var(--accent-success)', color: 'var(--accent-success)' }}>
              <Download size={18} /> Renkli Excel İndir
            </button>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

            {/* QR + PDF (inline rendered triggers) */}
            <div style={{ display: 'flex', gap: '8px' }}>
              <QRCodeManagerModal />
              <PDFReportModal />
            </div>

            <div style={{ height: '1px', background: 'var(--border-color)', margin: '4px 0' }} />

            {/* Reset */}
            <button className="nav-drawer-item" onClick={handleReset}
              style={{ color: 'var(--accent-danger)', borderColor: 'rgba(239,68,68,0.3)' }}>
              <RefreshCw size={18} /> Verileri Sıfırla
            </button>

            <div style={{ marginTop: 'auto', paddingTop: '12px', fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              Bina Portalı v3.0 — Yönetici Paneli
            </div>
          </div>
        </>
      )}
    </>
  );
};
