import React from 'react';
import { PortalProvider, usePortal } from './context/PortalContext';
import { Navbar } from './components/Navbar';
import { EarlyWarningBanner } from './components/EarlyWarningBanner';
import { QuickSearchBar } from './components/QuickSearchBar';
import { AssetsAndMaintenance } from './components/AssetsAndMaintenance';
import { CraftsmenDirectory } from './components/CraftsmenDirectory';
import { ResidentCRM } from './components/ResidentCRM';
import { QuoteComparatorModal } from './components/QuoteComparatorModal';
import { WhatsAppGeneratorModal } from './components/WhatsAppGeneratorModal';
import { ExcelImportExportModal } from './components/ExcelImportExportModal';
import { DailyNotesWidget } from './components/DailyNotesWidget';
import { ActivityLogView } from './components/ActivityLogView';
import { FinanceManager } from './components/FinanceManager';
import { CalendarView } from './components/CalendarView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { ToastNotification } from './components/ToastNotification';
import { AIAssistantWidget } from './components/AIAssistantWidget';
import {
  Building2,
  Wrench,
  Users,
  MessageSquare,
  Scale,
  MessageCircle,
  FileSpreadsheet,
  AlertTriangle,
  ArrowRight,
  History,
  Wallet,
  Calendar,
  Clock,
  TrendingDown
} from 'lucide-react';

/* ──────────────────────────────────────────────────────────────
   DASHBOARD — lightweight summary with quick cards
────────────────────────────────────────────────────────────── */
const Dashboard: React.FC = () => {
  const {
    setActiveTab,
    buildings,
    assets,
    requests,
    fees,
    expenses,
    overdueMaintenancesCount,
    upcomingMaintenancesCount,
    setIsWhatsAppModalOpen,
    setIsExcelModalOpen
  } = usePortal();

  const unpaidFees   = fees.filter(f => !f.isPaid).length;
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const openRequests  = requests.filter(r => r.status !== 'Çözüldü').length;

  return (
    <div style={{ animation: 'fadeIn 0.3s ease' }}>

      {/* ── KPI Stat Cards ─────────────────────────────────────── */}
      <div className="stat-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '14px',
        marginBottom: '24px'
      }}>
        <StatCard
          label="Yönetilen Binalar"
          value={buildings.length}
          sub={`${assets.length} kayıtlı demirbaş`}
          icon={<Building2 size={20} />}
          color="var(--accent-primary)"
          onClick={() => setActiveTab('assets')}
        />
        <StatCard
          label="Açık Sakin Talepleri"
          value={openRequests}
          sub="Çözüm bekleyen arızalar"
          icon={<MessageSquare size={20} />}
          color="var(--accent-warning)"
          onClick={() => setActiveTab('crm')}
        />
        <StatCard
          label="Günü Geçen Bakımlar"
          value={overdueMaintenancesCount}
          sub="Acil müdahale bekliyor"
          icon={<AlertTriangle size={20} />}
          color="var(--accent-danger)"
          pulse={overdueMaintenancesCount > 0}
          onClick={() => setActiveTab('assets')}
        />
        <StatCard
          label="10 Günlük Bakım Alarmı"
          value={upcomingMaintenancesCount}
          sub="Yaklaşan bakım tarihleri"
          icon={<Clock size={20} />}
          color="var(--accent-warning)"
          onClick={() => setActiveTab('calendar')}
        />
        <StatCard
          label="Geciken Aidat"
          value={unpaidFees}
          sub="Tahsil edilecek"
          icon={<Wallet size={20} />}
          color="var(--accent-success)"
          onClick={() => setActiveTab('finance')}
        />
        <StatCard
          label="Toplam Harcama"
          value={`${totalExpenses.toLocaleString('tr-TR')} ₺`}
          sub="Bu dönem bina giderleri"
          icon={<TrendingDown size={20} />}
          color="var(--accent-danger)"
          onClick={() => setActiveTab('finance')}
        />
      </div>

      {/* ── Daily Notes Widget ─────────────────────────────────── */}
      <DailyNotesWidget />

      {/* ── Quick Action Cards ─────────────────────────────────── */}
      <h3 style={{ fontWeight: 700, marginBottom: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.78rem' }}>
        ⚡ Hızlı Eylemler
      </h3>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '14px',
        marginBottom: '28px'
      }}>
        <QuickActionCard
          icon={<MessageCircle size={22} color="#25d366" />}
          bg="rgba(37,211,102,0.12)"
          title="WhatsApp Duyuru Oluşturucu"
          desc="Kesinti, aidat ve genel kurul duyurusu şablonları."
          ctaColor="#25d366"
          cta="Şablon Oluştur"
          onClick={() => setIsWhatsAppModalOpen(true)}
        />
        <QuickActionCard
          icon={<FileSpreadsheet size={22} color="var(--accent-success)" />}
          bg="rgba(16,185,129,0.12)"
          title="Excel İçe Aktar / Renkli İndir"
          desc="Kopyala-yapıştır ile veri aktarın veya raporunuzu indirin."
          ctaColor="var(--accent-success)"
          cta="Excel Modülü"
          onClick={() => setIsExcelModalOpen(true)}
        />
        <QuickActionCard
          icon={<Scale size={22} color="#c084fc" />}
          bg="rgba(139,92,246,0.12)"
          title="3'lü Teklif Karşılaştırma"
          desc="Tamirat ve revizyon işleri için 3 tedarikçi fiyatını kıyaslayın."
          ctaColor="#c084fc"
          cta="Teklifleri Kıyasla"
          onClick={() => setActiveTab('quotes')}
        />
        <QuickActionCard
          icon={<Calendar size={22} color="var(--accent-primary)" />}
          bg="rgba(59,130,246,0.12)"
          title="Bakım Ajandası Takvimi"
          desc="Bu ay hangi cihazların bakımı var? Takvimden görün."
          ctaColor="var(--accent-primary)"
          cta="Takvimi Aç"
          onClick={() => setActiveTab('calendar')}
        />
        <QuickActionCard
          icon={<Users size={22} color="var(--accent-warning)" />}
          bg="rgba(245,158,11,0.12)"
          title="Usta & Firma Rehberi"
          desc="7/24 nöbetçi ustalar, doğrudan ara veya WhatsApp yaz."
          ctaColor="var(--accent-warning)"
          cta="Ustalar"
          onClick={() => setActiveTab('craftsmen')}
        />
        <QuickActionCard
          icon={<History size={22} color="var(--text-secondary)" />}
          bg="rgba(156,163,175,0.1)"
          title="Gün Gün Tarihçe Logları"
          desc="Tüm işlemlerin zaman damgalı kayıt listesi."
          ctaColor="var(--text-secondary)"
          cta="Tarihçeyi Aç"
          onClick={() => setActiveTab('history')}
        />
      </div>

      {/* ── This Week's Upcoming Maintenances ─────────────────── */}
      <UpcomingMaintenanceWidget />
    </div>
  );
};

/* ── Stat Card Component ───────────────────────────────────────── */
interface StatCardProps {
  label: string;
  value: string | number;
  sub: string;
  icon: React.ReactNode;
  color: string;
  pulse?: boolean;
  onClick?: () => void;
}
const StatCard: React.FC<StatCardProps> = ({ label, value, sub, icon, color, pulse, onClick }) => (
  <div
    className={`glass-card${pulse ? ' pulse-red-glow' : ''}`}
    style={{
      padding: '18px',
      cursor: onClick ? 'pointer' : 'default',
      borderLeft: `3px solid ${color}`
    }}
    onClick={onClick}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
      <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{label}</span>
      <div style={{ color, opacity: 0.8 }}>{icon}</div>
    </div>
    <div style={{ fontSize: '1.9rem', fontWeight: 800, color, lineHeight: 1 }}>{value}</div>
    <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '6px' }}>{sub}</div>
  </div>
);

/* ── Quick Action Card Component ──────────────────────────────── */
interface QuickActionCardProps {
  icon: React.ReactNode;
  bg: string;
  title: string;
  desc: string;
  ctaColor: string;
  cta: string;
  onClick: () => void;
}
const QuickActionCard: React.FC<QuickActionCardProps> = ({ icon, bg, title, desc, ctaColor, cta, onClick }) => (
  <div
    className="glass-card"
    style={{ padding: '18px', cursor: 'pointer', transition: 'transform 0.15s' }}
    onClick={onClick}
    onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-2px)')}
    onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
  >
    <div style={{
      width: '42px', height: '42px',
      borderRadius: 'var(--radius-md)',
      backgroundColor: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      marginBottom: '12px'
    }}>
      {icon}
    </div>
    <h4 style={{ fontSize: '0.98rem', fontWeight: 700, margin: '0 0 5px' }}>{title}</h4>
    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.45 }}>{desc}</p>
    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: ctaColor, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
      {cta} <ArrowRight size={14} />
    </span>
  </div>
);

/* ── Upcoming Maintenance Widget (next 14 days) ───────────────── */
const UpcomingMaintenanceWidget: React.FC = () => {
  const { assets } = usePortal();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcoming = assets.filter(a => {
    if (!a.nextMaintenanceDate) return false;
    const d = new Date(a.nextMaintenanceDate);
    const diff = Math.ceil((d.getTime() - today.getTime()) / 86400000);
    return diff >= -3 && diff <= 14; // show overdue up to 3 days ago too
  }).sort((a, b) => a.nextMaintenanceDate.localeCompare(b.nextMaintenanceDate)).slice(0, 6);

  if (upcoming.length === 0) return null;

  return (
    <div className="glass-card" style={{ padding: '18px' }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '14px' }}>
        📅 Yaklaşan & Geciken Bakımlar (14 Gün)
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {upcoming.map(a => {
          const d = new Date(a.nextMaintenanceDate);
          const diff = Math.ceil((d.getTime() - today.getTime()) / 86400000);
          const isOverdue = diff < 0;
          const isUrgent  = diff >= 0 && diff <= 3;
          return (
            <div key={a.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-input)',
              border: `1px solid ${isOverdue ? 'rgba(239,68,68,0.3)' : isUrgent ? 'rgba(245,158,11,0.3)' : 'var(--border-color)'}`,
              gap: '12px'
            }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{a.buildingName}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: isOverdue ? 'var(--accent-danger)' : isUrgent ? 'var(--accent-warning)' : 'var(--accent-success)' }}>
                  {isOverdue ? `${Math.abs(diff)} gün geçti` : diff === 0 ? 'Bugün!' : `${diff} gün kaldı`}
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{a.nextMaintenanceDate}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────
   TABS NAV
────────────────────────────────────────────────────────────── */
const TABS = [
  { id: 'dashboard',  label: 'Özet Paneli',        icon: <Building2 size={16} /> },
  { id: 'assets',     label: 'Demirbaş',            icon: <Wrench size={16} /> },
  { id: 'finance',    label: '💰 Aidat & Kasa',     icon: <Wallet size={16} /> },
  { id: 'calendar',   label: '🗓️ Ajanda',           icon: <Calendar size={16} /> },
  { id: 'craftsmen',  label: 'Usta Rehberi',        icon: <Users size={16} /> },
  { id: 'crm',        label: 'Sakin CRM',           icon: <MessageSquare size={16} /> },
  { id: 'quotes',     label: "3'lü Teklifler",      icon: <Scale size={16} /> },
  { id: 'history',    label: 'Tarihçe Logları',     icon: <History size={16} /> },
];

/* ──────────────────────────────────────────────────────────────
   MAIN CONTENT
────────────────────────────────────────────────────────────── */
const MainContent: React.FC = () => {
  const {
    activeTab, setActiveTab,
    assets, craftsmen, requests, quotes, activityLogs,
    toasts, removeToast
  } = usePortal();

  const tabCounts: Record<string, number | undefined> = {
    assets:    assets.length,
    craftsmen: craftsmen.length,
    crm:       requests.length,
    quotes:    quotes.length,
    history:   activityLogs.length,
  };

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '16px 16px 0' }}>
      {/* Floating In-App Toast Notifications */}
      <ToastNotification toasts={toasts} onClose={removeToast} />

      <EarlyWarningBanner />
      <QuickSearchBar />

      {/* Desktop Tab Bar */}
      <div
        className="hide-on-mobile"
        style={{
          display: 'flex', gap: '4px',
          marginBottom: '20px',
          borderBottom: '1px solid var(--border-color)',
          paddingBottom: '12px',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`tab-btn${activeTab === t.id ? ' active' : ''}`}
          >
            {t.icon}
            {t.label}
            {tabCounts[t.id] !== undefined && (
              <span style={{
                fontSize: '0.7rem', fontWeight: 700,
                background: activeTab === t.id ? 'rgba(255,255,255,0.2)' : 'var(--bg-input)',
                padding: '1px 6px', borderRadius: 'var(--radius-full)',
                color: activeTab === t.id ? '#fff' : 'var(--text-secondary)'
              }}>
                {tabCounts[t.id]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{ paddingBottom: '24px' }}>
        {activeTab === 'dashboard'  && <Dashboard />}
        {activeTab === 'assets'     && <AssetsAndMaintenance />}
        {activeTab === 'finance'    && <FinanceManager />}
        {activeTab === 'calendar'   && <CalendarView />}
        {activeTab === 'craftsmen'  && <CraftsmenDirectory />}
        {activeTab === 'crm'        && <ResidentCRM />}
        {activeTab === 'quotes'     && <QuoteComparatorModal />}
        {activeTab === 'history'    && <ActivityLogView />}
      </div>

      {/* Global Modals & Floating AI Assistant */}
      <WhatsAppGeneratorModal />
      <ExcelImportExportModal />
      <AIAssistantWidget />

      {/* Mobile Fixed Bottom Nav */}
      <MobileBottomNav />
    </div>
  );
};

/* ──────────────────────────────────────────────────────────────
   APP ROOT
────────────────────────────────────────────────────────────── */
export function App() {
  return (
    <PortalProvider>
      <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <Navbar />
        <MainContent />
      </div>
    </PortalProvider>
  );
}

export default App;
