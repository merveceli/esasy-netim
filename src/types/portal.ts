export type MaintenanceStatus = 'NORMAL' | 'UPCOMING' | 'OVERDUE';
export type CRMStatus = 'Bekliyor' | 'Usta Arandı' | 'İşlemde' | 'Çözüldü';
export type PriorityLevel = 'Düşük' | 'Orta' | 'Yüksek' | 'Acil';
export type ThemeMode = 'dark' | 'light';

export type FilterCategory = 'HEPSI' | 'ACIL' | 'DEMIRBAS' | 'USTALAR' | 'CRM' | 'TEKLIF' | 'LOGS' | 'FINANCE' | 'CALENDAR';

export interface Building {
  id: string;
  name: string;
  code: string;
  address: string;
  totalFlats: number;
  managerName: string;
  phone: string;
  notes?: string;
}

export interface Asset {
  id: string;
  buildingId: string;
  buildingName: string;
  name: string;
  category: 'Asansör' | 'Jeneratör' | 'Yangın Söndürme' | 'Tesisat/Hidrofor' | 'Güvenlik/Kamera' | 'Çatı/İzolasyon' | 'Diğer';
  brand: string;
  model: string;
  serialNo: string;
  location: string;
  installDate: string;
  warrantyExpiryDate: string;
  contractExpiryDate: string;
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  maintenanceIntervalMonths: number;
  status: MaintenanceStatus;
  technicianName: string;
  technicianPhone: string;
  costPerMaintenance?: number;
  notes?: string;
}

export interface Craftsman {
  id: string;
  name: string;
  category: 'Elektrik' | 'Tesisat' | 'Asansör' | 'Jeneratör' | 'Çilingir' | 'Yangın' | 'İlaçlama/Peyzaj' | 'Güvenlik/Kamera' | 'Çatı/İzolasyon' | 'Diğer';
  phone: string;
  whatsapp: string;
  company: string;
  rating: number;
  isEmergency724: boolean;
  notes?: string;
}

export interface ResidentRequest {
  id: string;
  buildingId: string;
  buildingName: string;
  flatNo: string;
  residentName: string;
  residentPhone: string;
  category: 'Arıza' | 'Temizlik' | 'Otopark' | 'Gürültü' | 'Diğer';
  title: string;
  description: string;
  priority: PriorityLevel;
  status: CRMStatus;
  createdAt: string;
  assignedCraftsmanId?: string;
  assignedCraftsmanName?: string;
  notes?: string;
}

export interface VendorQuoteOption {
  id: string;
  vendorName: string;
  vendorPhone: string;
  price: number;
  currency: string;
  warrantyMonths: number;
  completionDays: number;
  details: string;
  isRecommended?: boolean;
}

export interface QuoteComparison {
  id: string;
  title: string;
  category: string;
  buildingName: string;
  date: string;
  description: string;
  status: 'Açık' | 'Onaylandı' | 'İptal';
  options: [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption];
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category: 'Kesinti' | 'Genel Kurul' | 'Aidat' | 'Bakım' | 'Acil Duyuru';
  templateText: string;
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  actionType: 'BAKIM' | 'TALEP' | 'DEMIRBAS' | 'USTA' | 'TEKLIF' | 'SISTEM' | 'FINANS';
  title: string;
  description: string;
  user: string;
}

export interface DailyNote {
  id: string;
  date: string;
  time: string;
  content: string;
  isDone: boolean;
  priority: 'Normal' | 'Önemli' | 'Acil';
  buildingName?: string;
}

export interface FeePayment {
  id: string;
  buildingId: string;
  buildingName: string;
  flatNo: string;
  residentName: string;
  residentPhone: string;
  monthPeriod: string; // Örn: Ağustos 2026
  amount: number;
  dueDate: string;
  isPaid: boolean;
  paidDate?: string;
}

export interface Expense {
  id: string;
  buildingId: string;
  buildingName: string;
  category: 'Asansör' | 'Elektrik Faturası' | 'Su Faturası' | 'Personel Maaşı' | 'Temizlik Malzemesi' | 'Peyzaj' | 'Diğer';
  title: string;
  amount: number;
  date: string;
  receiptNo?: string;
  notes?: string;
}
