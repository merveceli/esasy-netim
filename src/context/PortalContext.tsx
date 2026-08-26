import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type {
  Building,
  Asset,
  Craftsman,
  ResidentRequest,
  QuoteComparison,
  ThemeMode,
  FilterCategory,
  CRMStatus,
  MaintenanceStatus,
  ActivityLog,
  DailyNote,
  FeePayment,
  Expense
} from '../types/portal';
import {
  INITIAL_BUILDINGS,
  INITIAL_ASSETS,
  INITIAL_CRAFTSMEN,
  INITIAL_RESIDENT_REQUESTS,
  INITIAL_QUOTES,
  INITIAL_FEES,
  INITIAL_EXPENSES
} from '../data/mockData';
import { exportAssetsToRichExcel } from '../utils/excelExporter';

interface PortalContextType {
  theme: ThemeMode;
  toggleTheme: () => void;
  
  activeTab: string;
  setActiveTab: (tab: string) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  activeFilter: FilterCategory;
  setActiveFilter: (filter: FilterCategory) => void;

  buildings: Building[];
  assets: Asset[];
  craftsmen: Craftsman[];
  requests: ResidentRequest[];
  quotes: QuoteComparison[];
  activityLogs: ActivityLog[];
  dailyNotes: DailyNote[];
  fees: FeePayment[];
  expenses: Expense[];

  // Warning metrics
  overdueMaintenancesCount: number;
  upcomingMaintenancesCount: number;
  contractExpirationsCount: number;
  totalUrgentCount: number;

  // Modals
  isWhatsAppModalOpen: boolean;
  setIsWhatsAppModalOpen: (open: boolean) => void;
  isQuoteModalOpen: boolean;
  setIsQuoteModalOpen: (open: boolean) => void;
  isExcelModalOpen: boolean;
  setIsExcelModalOpen: (open: boolean) => void;
  isAddAssetModalOpen: boolean;
  setIsAddAssetModalOpen: (open: boolean) => void;
  isAddRequestModalOpen: boolean;
  setIsAddRequestModalOpen: (open: boolean) => void;
  isAddCraftsmanModalOpen: boolean;
  setIsAddCraftsmanModalOpen: (open: boolean) => void;

  // Notification status
  notificationPermission: string;
  requestNotificationPermission: () => void;

  // Actions
  addAsset: (asset: Omit<Asset, 'id' | 'status'>) => void;
  updateAsset: (asset: Asset) => void;
  deleteAsset: (id: string) => void;
  completeMaintenance: (assetId: string) => void;
  
  addRequest: (req: Omit<ResidentRequest, 'id' | 'createdAt'>) => void;
  updateRequestStatus: (id: string, status: CRMStatus, notes?: string, assignedCraftsmanName?: string) => void;
  deleteRequest: (id: string) => void;

  addCraftsman: (craftsman: Omit<Craftsman, 'id'>) => void;
  deleteCraftsman: (id: string) => void;

  addQuote: (quote: Omit<QuoteComparison, 'id'>) => void;

  addDailyNote: (note: Omit<DailyNote, 'id' | 'date' | 'time' | 'isDone'>) => void;
  toggleDailyNote: (id: string) => void;
  deleteDailyNote: (id: string) => void;

  addFeePayment: (fee: Omit<FeePayment, 'id'>) => void;
  toggleFeePayment: (id: string) => void;

  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  
  // Toast Notifications
  toasts: { id: string; type: 'success' | 'warning' | 'info' | 'error'; title: string; message: string }[];
  addToast: (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => void;
  removeToast: (id: string) => void;

  importExcelData: (pastedText: string) => { success: boolean; count: number; message: string };
  resetToMockData: () => void;
  exportDataToRichExcel: () => void;
}

const PortalContext = createContext<PortalContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'bina_portal_data_v4';

const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-08-25 14:30:10',
    actionType: 'TALEP',
    title: 'Yeni Sakin Arıza Talebi Alındı',
    description: 'Kardelen Evleri Daire 14 otomat ışıkları titreme şikayeti.',
    user: 'Mehmet Yılmaz'
  },
  {
    id: 'log-2',
    timestamp: '2026-08-24 10:15:00',
    actionType: 'TEKLIF',
    title: '3\'lü Tedarikçi Teklifi Eklendi',
    description: 'A Blok Asansör Yeşil Etiket revizyonu için 3 firmadan teklif alındı.',
    user: 'Mehmet Yılmaz'
  },
  {
    id: 'log-3',
    timestamp: '2026-08-20 09:00:22',
    actionType: 'BAKIM',
    title: 'Jeneratör Bakımı Tamamlandı',
    description: 'Aksa jeneratör periyodik filtre ve yağ değişimi yapıldı.',
    user: 'Sami Güneş (Aksa Servis)'
  }
];

const INITIAL_DAILY_NOTES: DailyNote[] = [
  {
    id: 'note-1',
    date: new Date().toISOString().split('T')[0],
    time: '09:30',
    content: 'Saat 15:00\'te Mustafa Usta A Blok merdiven otomatiğine bakacak.',
    isDone: false,
    priority: 'Önemli',
    buildingName: 'Kardelen Evleri A Blok'
  },
  {
    id: 'note-2',
    date: new Date().toISOString().split('T')[0],
    time: '11:00',
    content: 'Asansör yetkili servisi Erol Bey ile sözleşme yenileme görüşmesi yapılacak.',
    isDone: false,
    priority: 'Acil',
    buildingName: 'Kardelen Evleri A Blok'
  }
];

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = localStorage.getItem('bina_portal_theme');
    return (savedTheme as ThemeMode) || 'dark';
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('HEPSI');

  // Modals state
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isExcelModalOpen, setIsExcelModalOpen] = useState(false);
  const [isAddAssetModalOpen, setIsAddAssetModalOpen] = useState(false);
  const [isAddRequestModalOpen, setIsAddRequestModalOpen] = useState(false);
  const [isAddCraftsmanModalOpen, setIsAddCraftsmanModalOpen] = useState(false);

  // Entities state
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [craftsmen, setCraftsmen] = useState<Craftsman[]>([]);
  const [requests, setRequests] = useState<ResidentRequest[]>([]);
  const [quotes, setQuotes] = useState<QuoteComparison[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [dailyNotes, setDailyNotes] = useState<DailyNote[]>([]);
  const [fees, setFees] = useState<FeePayment[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [notificationPermission, setNotificationPermission] = useState<string>('default');

  // Load from local storage or initialize
  useEffect(() => {
    // Clear old incompatible storage versions
    ['bina_portal_data_v3', 'bina_portal_data_v2', 'bina_portal_data'].forEach(k => {
      if (localStorage.getItem(k)) localStorage.removeItem(k);
    });

    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setBuildings(Array.isArray(parsed.buildings) ? parsed.buildings : INITIAL_BUILDINGS);
        setAssets(Array.isArray(parsed.assets) ? parsed.assets : INITIAL_ASSETS);
        setCraftsmen(Array.isArray(parsed.craftsmen) ? parsed.craftsmen : INITIAL_CRAFTSMEN);
        setRequests(Array.isArray(parsed.requests) ? parsed.requests : INITIAL_RESIDENT_REQUESTS);
        setQuotes(Array.isArray(parsed.quotes) ? parsed.quotes : INITIAL_QUOTES);
        setActivityLogs(Array.isArray(parsed.activityLogs) ? parsed.activityLogs : INITIAL_LOGS);
        setDailyNotes(Array.isArray(parsed.dailyNotes) ? parsed.dailyNotes : INITIAL_DAILY_NOTES);
        setFees(Array.isArray(parsed.fees) ? parsed.fees : INITIAL_FEES);
        setExpenses(Array.isArray(parsed.expenses) ? parsed.expenses : INITIAL_EXPENSES);
      } catch (e) {
        console.error('localStorage parse hatası — varsayılan veriler yükleniyor', e);
        loadDefaultData();
      }
    } else {
      loadDefaultData();
    }

    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const loadDefaultData = () => {
    setBuildings(INITIAL_BUILDINGS);
    setAssets(INITIAL_ASSETS);
    setCraftsmen(INITIAL_CRAFTSMEN);
    setRequests(INITIAL_RESIDENT_REQUESTS);
    setQuotes(INITIAL_QUOTES);
    setActivityLogs(INITIAL_LOGS);
    setDailyNotes(INITIAL_DAILY_NOTES);
    setFees(INITIAL_FEES);
    setExpenses(INITIAL_EXPENSES);
  };

  // Save to local storage whenever data changes
  useEffect(() => {
    if (buildings.length > 0) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY,
        JSON.stringify({ buildings, assets, craftsmen, requests, quotes, activityLogs, dailyNotes, fees, expenses })
      );
    }
  }, [buildings, assets, craftsmen, requests, quotes, activityLogs, dailyNotes, fees, expenses]);

  // Apply root theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('bina_portal_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  // Add Log Entry
  const addLog = (actionType: ActivityLog['actionType'], title: string, description: string) => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

    const newLog: ActivityLog = {
      id: 'log-' + Date.now(),
      timestamp: dateStr,
      actionType,
      title,
      description,
      user: 'Yönetici'
    };

    setActivityLogs(prev => [newLog, ...prev]);
  };

  // Web Push Notification Handler
  const requestNotificationPermission = () => {
    if (!('Notification' in window)) {
      alert('Tarayıcınız anlık bildirim özelliğini desteklemiyor.');
      return;
    }

    Notification.requestPermission().then(permission => {
      setNotificationPermission(permission);
      if (permission === 'granted') {
        new Notification('🔔 Bina & Demirbaş Portalı', {
          body: 'Anlık bakımları ve 10 günlük alarmları uygulamaya girmeden tarayıcı bildirimi ile alacaksınız.',
          icon: '/pwa-192.png'
        });
      }
    });
  };

  // Calculate Asset Status dynamically based on today's date
  const computeAssetStatus = (nextDateStr: string): MaintenanceStatus => {
    if (!nextDateStr) return 'NORMAL';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(nextDateStr);
    target.setHours(0, 0, 0, 0);

    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'OVERDUE';
    if (diffDays <= 10) return 'UPCOMING';
    return 'NORMAL';
  };

  // Compute warning counts
  const overdueMaintenancesCount = useMemo(() => {
    return assets.filter(a => computeAssetStatus(a.nextMaintenanceDate) === 'OVERDUE').length;
  }, [assets]);

  const upcomingMaintenancesCount = useMemo(() => {
    return assets.filter(a => computeAssetStatus(a.nextMaintenanceDate) === 'UPCOMING').length;
  }, [assets]);

  const contractExpirationsCount = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return assets.filter(a => {
      if (!a.contractExpiryDate) return false;
      const target = new Date(a.contractExpiryDate);
      const diffTime = target.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays <= 30;
    }).length;
  }, [assets]);

  const totalUrgentCount = overdueMaintenancesCount + upcomingMaintenancesCount + contractExpirationsCount;

  // Actions
  const addAsset = (newAssetData: Omit<Asset, 'id' | 'status'>) => {
    const status = computeAssetStatus(newAssetData.nextMaintenanceDate);
    const newAsset: Asset = {
      ...newAssetData,
      id: 'ast-' + Date.now(),
      status
    };
    setAssets(prev => [newAsset, ...prev]);
    addLog('DEMIRBAS', `Yeni Demirbaş Eklendi: ${newAsset.name}`, `${newAsset.buildingName} için kaydı oluşturuldu.`);
  };

  const updateAsset = (updatedAsset: Asset) => {
    const status = computeAssetStatus(updatedAsset.nextMaintenanceDate);
    setAssets(prev => prev.map(a => (a.id === updatedAsset.id ? { ...updatedAsset, status } : a)));
  };

  const deleteAsset = (id: string) => {
    const found = assets.find(a => a.id === id);
    setAssets(prev => prev.filter(a => a.id !== id));
    if (found) {
      addLog('DEMIRBAS', `Demirbaş Silindi: ${found.name}`, `${found.buildingName} kaydı sistemden çıkarıldı.`);
    }
  };

  // Toast State
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'warning' | 'info' | 'error'; title: string; message: string }[]>([]);

  const addToast = (type: 'success' | 'warning' | 'info' | 'error', title: string, message: string) => {
    const id = 'toast-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const completeMaintenance = (assetId: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let assetName = '';
    let updatedNextDate = '';

    setAssets(prev =>
      prev.map(a => {
        if (a.id === assetId) {
          assetName = a.name;
          const intervalMonths = typeof a.maintenanceIntervalMonths === 'number'
            ? a.maintenanceIntervalMonths
            : parseInt(String(a.maintenanceIntervalMonths || 1), 10) || 1;

          const nextDate = new Date();
          nextDate.setMonth(nextDate.getMonth() + intervalMonths);
          updatedNextDate = nextDate.toISOString().split('T')[0];

          return {
            ...a,
            lastMaintenanceDate: todayStr,
            nextMaintenanceDate: updatedNextDate,
            status: 'NORMAL'
          };
        }
        return a;
      })
    );

    addLog('BAKIM', `Periyodik Bakım Yapıldı: ${assetName}`, `Bakım tarihi güncellendi. Yeni bakım dönemi: ${updatedNextDate}`);
    addToast('success', 'Bakım Tamamlandı! 🛠️', `${assetName} periyodik bakımı kaydedildi. Sonraki bakım: ${updatedNextDate}`);
  };

  const addRequest = (req: Omit<ResidentRequest, 'id' | 'createdAt'>) => {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newReq: ResidentRequest = {
      ...req,
      id: 'req-' + Date.now(),
      createdAt: dateStr
    };
    setRequests(prev => [newReq, ...prev]);
    addLog('TALEP', `Yeni Sakin Talebi: ${newReq.title}`, `${newReq.residentName} (${newReq.buildingName} ${newReq.flatNo}) tarafından iletildi.`);
  };

  const updateRequestStatus = (
    id: string,
    status: CRMStatus,
    notes?: string,
    assignedCraftsmanName?: string
  ) => {
    let reqTitle = '';
    setRequests(prev =>
      prev.map(r => {
        if (r.id === id) {
          reqTitle = r.title;
          return {
            ...r,
            status,
            notes: notes !== undefined ? notes : r.notes,
            assignedCraftsmanName: assignedCraftsmanName !== undefined ? assignedCraftsmanName : r.assignedCraftsmanName
          };
        }
        return r;
      })
    );

    addLog('TALEP', `Talep Durumu Değişti: '${status}'`, `"${reqTitle}" konulu sakin talebinin yeni durumu: ${status}`);
  };

  const deleteRequest = (id: string) => {
    setRequests(prev => prev.filter(r => r.id !== id));
  };

  const addCraftsman = (cData: Omit<Craftsman, 'id'>) => {
    const newCraftsman: Craftsman = {
      ...cData,
      id: 'crf-' + Date.now()
    };
    setCraftsmen(prev => [newCraftsman, ...prev]);
    addLog('USTA', `Yeni Usta Kaydı: ${newCraftsman.name}`, `${newCraftsman.category} kategorisinde rehbere eklendi.`);
  };

  const deleteCraftsman = (id: string) => {
    setCraftsmen(prev => prev.filter(c => c.id !== id));
  };

  const addQuote = (qData: Omit<QuoteComparison, 'id'>) => {
    const newQuote: QuoteComparison = {
      ...qData,
      id: 'quote-' + Date.now()
    };
    setQuotes(prev => [newQuote, ...prev]);
    addLog('TEKLIF', `Yeni 3'lü Teklif Karşılaştırması: ${newQuote.title}`, `${newQuote.buildingName} için 3 tedarikçi teklifi kaydedildi.`);
  };

  const addDailyNote = (note: Omit<DailyNote, 'id' | 'date' | 'time' | 'isDone'>) => {
    const now = new Date();
    const dateStr = now.toISOString().split('T')[0];
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newNote: DailyNote = {
      ...note,
      id: 'note-' + Date.now(),
      date: dateStr,
      time: timeStr,
      isDone: false
    };

    setDailyNotes(prev => [newNote, ...prev]);
  };

  const toggleDailyNote = (id: string) => {
    setDailyNotes(prev => prev.map(n => (n.id === id ? { ...n, isDone: !n.isDone } : n)));
  };

  const deleteDailyNote = (id: string) => {
    setDailyNotes(prev => prev.filter(n => n.id !== id));
  };

  const addFeePayment = (feeData: Omit<FeePayment, 'id'>) => {
    const newFee: FeePayment = {
      ...feeData,
      id: 'fee-' + Date.now()
    };
    setFees(prev => [newFee, ...prev]);
  };

  const toggleFeePayment = (id: string) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let resName = '';
    let isPaidNow = false;
    setFees(prev =>
      prev.map(f => {
        if (f.id === id) {
          resName = f.residentName;
          isPaidNow = !f.isPaid;
          return {
            ...f,
            isPaid: !f.isPaid,
            paidDate: !f.isPaid ? todayStr : undefined
          };
        }
        return f;
      })
    );

    addLog('FINANS', `Aidat Ödeme Durumu Değişti`, `${resName} aidatı ${isPaidNow ? 'ÖDENDİ' : 'ÖDENMEDİ'} olarak işaretlendi.`);
  };

  const addExpense = (expData: Omit<Expense, 'id'>) => {
    const newExp: Expense = {
      ...expData,
      id: 'exp-' + Date.now()
    };
    setExpenses(prev => [newExp, ...prev]);
    addLog('FINANS', `Yeni Bina Harcaması Kaydedildi`, `${newExp.title} - ${newExp.amount.toLocaleString('tr-TR')} ₺ (${newExp.buildingName})`);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const importExcelData = (pastedText: string) => {
    if (!pastedText.trim()) {
      return { success: false, count: 0, message: 'Metin kutusu boş!' };
    }

    const lines = pastedText.trim().split('\n');
    let importedCount = 0;
    const newAssets: Asset[] = [];

    lines.forEach((line, index) => {
      const cols = line.split('\t').map(c => c.trim());
      if (cols.length >= 2) {
        const buildingName = cols[0] || 'Genel Bina';
        const assetName = cols[1] || `Demirbaş ${index + 1}`;
        const category = (cols[2] as Asset['category']) || 'Diğer';
        const brand = cols[3] || '-';
        const location = cols[4] || 'Ortak Alan';
        const nextDate = cols[5] || new Date().toISOString().split('T')[0];
        const techPhone = cols[6] || '-';

        const status = computeAssetStatus(nextDate);

        newAssets.push({
          id: 'ast-xl-' + Date.now() + '-' + index,
          buildingId: 'bld-1',
          buildingName,
          name: assetName,
          category,
          brand,
          model: '-',
          serialNo: 'XL-IMPORT',
          location,
          installDate: new Date().toISOString().split('T')[0],
          warrantyExpiryDate: '',
          contractExpiryDate: '',
          lastMaintenanceDate: '',
          nextMaintenanceDate: nextDate,
          maintenanceIntervalMonths: 1,
          status,
          technicianName: 'Excel Yetkilisi',
          technicianPhone: techPhone,
          notes: 'Excel kopyala-yapıştır ile aktarıldı.'
        });
        importedCount++;
      }
    });

    if (newAssets.length > 0) {
      setAssets(prev => [...newAssets, ...prev]);
      addLog('DEMIRBAS', `Excel Toplu Aktarım Yapıldı`, `${importedCount} adet demirbaş kaydı saniyeler içinde yüklendi.`);
      return { success: true, count: importedCount, message: `${importedCount} adet kayıt başarıyla aktarıldı.` };
    }

    return { success: false, count: 0, message: 'Geçerli sütun formatı bulunamadı.' };
  };

  const resetToMockData = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    loadDefaultData();
  };

  const exportDataToRichExcel = () => {
    exportAssetsToRichExcel(assets);
  };

  return (
    <PortalContext.Provider
      value={{
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        searchQuery,
        setSearchQuery,
        activeFilter,
        setActiveFilter,
        buildings,
        assets,
        craftsmen,
        requests,
        quotes,
        activityLogs,
        dailyNotes,
        fees,
        expenses,
        overdueMaintenancesCount,
        upcomingMaintenancesCount,
        contractExpirationsCount,
        totalUrgentCount,
        isWhatsAppModalOpen,
        setIsWhatsAppModalOpen,
        isQuoteModalOpen,
        setIsQuoteModalOpen,
        isExcelModalOpen,
        setIsExcelModalOpen,
        isAddAssetModalOpen,
        setIsAddAssetModalOpen,
        isAddRequestModalOpen,
        setIsAddRequestModalOpen,
        isAddCraftsmanModalOpen,
        setIsAddCraftsmanModalOpen,
        notificationPermission,
        requestNotificationPermission,
        addAsset,
        updateAsset,
        deleteAsset,
        completeMaintenance,
        addRequest,
        updateRequestStatus,
        deleteRequest,
        addCraftsman,
        deleteCraftsman,
        addQuote,
        addDailyNote,
        toggleDailyNote,
        deleteDailyNote,
        addFeePayment,
        toggleFeePayment,
        addExpense,
        deleteExpense,
        toasts,
        addToast,
        removeToast,
        importExcelData,
        resetToMockData,
        exportDataToRichExcel
      }}
    >
      {children}
    </PortalContext.Provider>
  );
};

export const usePortal = () => {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return context;
};
