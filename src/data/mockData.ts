import type { Building, Asset, Craftsman, ResidentRequest, QuoteComparison, WhatsAppTemplate, FeePayment, Expense } from '../types/portal';

export const INITIAL_BUILDINGS: Building[] = [
  {
    id: 'bld-1',
    name: 'Kardelen Evleri A Blok',
    code: 'KARD-A',
    address: 'Atatürk Mah. Ihlamur Sk. No:14 Ataşehir / İstanbul',
    totalFlats: 42,
    managerName: 'Mehmet Yılmaz',
    phone: '0532 555 0123',
    notes: '24 saat güvenlikli, çift asansörlü, kapalı otoparklı.'
  },
  {
    id: 'bld-2',
    name: 'Zümrüt Yaşam Sitesi',
    code: 'ZUMR-01',
    address: 'Barbaros Cad. Lale Sok. No:8 Kadıköy / İstanbul',
    totalFlats: 64,
    managerName: 'Ayşe Kaya',
    phone: '0533 444 9876',
    notes: 'Yüzme havuzlu, jeneratörlü 3 bloklu site.'
  },
  {
    id: 'bld-3',
    name: 'Güneş İş Merkezi & Plaza',
    code: 'GNES-PLZ',
    address: 'Büyükdere Cad. No:105 Levent / İstanbul',
    totalFlats: 28,
    managerName: 'Serkan Öztürk',
    phone: '0535 111 2233',
    notes: 'Ticari plaza, VRF klima ve yangın algılama sistemli.'
  }
];

export const INITIAL_ASSETS: Asset[] = [
  {
    id: 'ast-1',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    name: 'Asansör #1 (Yolcu - 10 Kişilik)',
    category: 'Asansör',
    brand: 'KONE',
    model: 'MonoSpace 500',
    serialNo: 'KN-2022-8874',
    location: 'A Blok Ana Giriş',
    installDate: '2022-03-15',
    warrantyExpiryDate: '2026-09-15',
    contractExpiryDate: '2026-09-10',
    lastMaintenanceDate: '2026-07-20',
    nextMaintenanceDate: '2026-08-22',
    maintenanceIntervalMonths: 1,
    status: 'OVERDUE',
    technicianName: 'Ahmet Usta (KONE Servis)',
    technicianPhone: '0532 999 1122',
    costPerMaintenance: 3500,
    notes: 'Aylık periyodik yeşil etiket bakımı yapılması gerekiyor.'
  },
  {
    id: 'ast-2',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    name: 'Otomatik Tam Güç Jeneratör',
    category: 'Jeneratör',
    brand: 'AKSA / Aksa Power',
    model: 'APD-150A',
    serialNo: 'AKSA-9941-X',
    location: 'Bodrum Kat Jeneratör Odası',
    installDate: '2021-06-10',
    warrantyExpiryDate: '2025-06-10',
    contractExpiryDate: '2026-09-05',
    lastMaintenanceDate: '2026-05-30',
    nextMaintenanceDate: '2026-08-30',
    maintenanceIntervalMonths: 3,
    status: 'UPCOMING',
    technicianName: 'Sami Güneş (Aksa Yetkili Bayi)',
    technicianPhone: '0533 777 4411',
    costPerMaintenance: 6200,
    notes: 'Yağ ve filtre değişimi ile 15 dk test çalıştırması yapılacak.'
  },
  {
    id: 'ast-3',
    buildingId: 'bld-2',
    buildingName: 'Zümrüt Yaşam Sitesi',
    name: 'İkiz Hidrofor Su Deposu Pompası',
    category: 'Tesisat/Hidrofor',
    brand: 'WILO',
    model: 'Helix V1604',
    serialNo: 'WILO-55410',
    location: 'B Blok Bodrum Tesisat Odası',
    installDate: '2023-01-20',
    warrantyExpiryDate: '2027-01-20',
    contractExpiryDate: '2026-12-01',
    lastMaintenanceDate: '2026-06-01',
    nextMaintenanceDate: '2026-09-02',
    maintenanceIntervalMonths: 3,
    status: 'UPCOMING',
    technicianName: 'Kemal Usta (Tesisat & Hidrofor)',
    technicianPhone: '0535 333 8899',
    costPerMaintenance: 2800,
    notes: 'Genleşme tankı basıncı kontrol edilecek.'
  },
  {
    id: 'ast-4',
    buildingId: 'bld-2',
    buildingName: 'Zümrüt Yaşam Sitesi',
    name: 'Yangın Algılama & Sprinkler Panosu',
    category: 'Yangın Söndürme',
    brand: 'Siemens',
    model: 'FC722 Desigo',
    serialNo: 'SM-FC-7712',
    location: 'Güvenlik Odası',
    installDate: '2023-08-10',
    warrantyExpiryDate: '2026-08-20',
    contractExpiryDate: '2026-08-20',
    lastMaintenanceDate: '2026-02-10',
    nextMaintenanceDate: '2026-10-10',
    maintenanceIntervalMonths: 6,
    status: 'NORMAL',
    technicianName: 'Yangın Güvenlik A.Ş.',
    technicianPhone: '0216 444 0 999',
    costPerMaintenance: 4500,
    notes: 'Yıllık yangın tüpü dolumları ve duman sensör testi.'
  },
  {
    id: 'ast-5',
    buildingId: 'bld-3',
    buildingName: 'Güneş İş Merkezi & Plaza',
    name: 'CCTV Güvenlik Kamera Sistemi (32 Kanal)',
    category: 'Güvenlik/Kamera',
    brand: 'Hikvision',
    model: 'DS-9632NI-I8',
    serialNo: 'HK-99201-CAM',
    location: 'Sistem Odası Kat 1',
    installDate: '2022-11-05',
    warrantyExpiryDate: '2026-11-05',
    contractExpiryDate: '2026-09-20',
    lastMaintenanceDate: '2026-06-15',
    nextMaintenanceDate: '2026-12-15',
    maintenanceIntervalMonths: 6,
    status: 'NORMAL',
    technicianName: 'Erkan Bilişim & Kamera',
    technicianPhone: '0532 100 2030',
    costPerMaintenance: 3000,
    notes: 'NVR disk sağlık kontrolü ve kamera lens temizliği.'
  }
];

export const INITIAL_CRAFTSMEN: Craftsman[] = [
  {
    id: 'crf-1',
    name: 'Mustafa Usta (Nöbetçi Elektrikçi)',
    category: 'Elektrik',
    phone: '0532 888 1234',
    whatsapp: '905328881234',
    company: 'Şimşek Elektrik & Panolar',
    rating: 4.9,
    isEmergency724: true,
    notes: '7/24 Acil bina pano arızaları, daire sigorta atması ve aydınlatma.'
  },
  {
    id: 'crf-2',
    name: 'Hasan Usta (Su & Tesisat)',
    category: 'Tesisat',
    phone: '0533 777 5678',
    whatsapp: '905337775678',
    company: 'Mavi Su Tesisat & Kırmadan Kaçak Tespiti',
    rating: 4.8,
    isEmergency724: true,
    notes: 'Termal kamera ile su kaçağı tespiti, tıkalı gider açma.'
  },
  {
    id: 'crf-3',
    name: 'Erol Bey (KONE Asansör Bölge Sorumlusu)',
    category: 'Asansör',
    phone: '0535 444 9911',
    whatsapp: '905354449911',
    company: 'KONE Asansör Servis A.Ş.',
    rating: 5.0,
    isEmergency724: true,
    notes: 'Asansörde kalma durumlarında acil kurtarma ve aylık bakım.'
  },
  {
    id: 'crf-4',
    name: 'Bora Çilingir (Hızlı Anahtar)',
    category: 'Çilingir',
    phone: '0536 222 3344',
    whatsapp: '905362223344',
    company: 'Güven Çilingir & Kilit',
    rating: 4.7,
    isEmergency724: true,
    notes: 'Bina kapı otomatı, daire kapısı açma, çipli göstergeç kopyalama.'
  },
  {
    id: 'crf-5',
    name: 'Zirve İlaçlama & Peyzaj',
    category: 'İlaçlama/Peyzaj',
    phone: '0216 333 4455',
    whatsapp: '902163334455',
    company: 'Zirve Hijyen Hizmetleri',
    rating: 4.6,
    isEmergency724: false,
    notes: 'Bahçe çim biçme, ağaç budama ve ortak alan haşere ilaçlama.'
  }
];

export const INITIAL_RESIDENT_REQUESTS: ResidentRequest[] = [
  {
    id: 'req-1',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    flatNo: 'Daire 14 (3. Kat)',
    residentName: 'Burak Demir',
    residentPhone: '0532 777 1100',
    category: 'Arıza',
    title: 'Otomat Işıkları Yana Kalmıyor / Titriyor',
    description: '3. kat merdiven otomatiği sürekli yanıp sönüyor, gece karanlık kalıyor.',
    priority: 'Yüksek',
    status: 'Usta Arandı',
    createdAt: '2026-08-25 14:30',
    assignedCraftsmanId: 'crf-1',
    assignedCraftsmanName: 'Mustafa Usta (Nöbetçi Elektrikçi)',
    notes: 'Mustafa Usta bilgilendirildi, akşam saat 19:00 civarı bakacak.'
  },
  {
    id: 'req-2',
    buildingId: 'bld-2',
    buildingName: 'Zümrüt Yaşam Sitesi',
    flatNo: 'Daire 8 (B Blok Kat 2)',
    residentName: 'Selin Yılmaz',
    residentPhone: '0533 999 8877',
    category: 'Arıza',
    title: 'Otopark Giriş Kumandası & Bariyer Okumuyor',
    description: 'Bariyer kumandaya yanıt vermiyor, el ile açmak zorunda kalıyoruz.',
    priority: 'Orta',
    status: 'Bekliyor',
    createdAt: '2026-08-25 18:15',
    notes: 'Güvenlik firmasına haber verilecek.'
  },
  {
    id: 'req-3',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    flatNo: 'Daire 2 (Zemin Kat)',
    residentName: 'Orhan Can',
    residentPhone: '0535 666 4433',
    category: 'Temizlik',
    title: 'Gider Kokusunun Sığınak Katından Gelmesi',
    description: 'Sığınak tarafındaki rögar kapağından koku geliyor.',
    priority: 'Acil',
    status: 'İşlemde',
    createdAt: '2026-08-24 09:00',
    assignedCraftsmanId: 'crf-2',
    assignedCraftsmanName: 'Hasan Usta (Su & Tesisat)',
    notes: 'Hasan Usta vidanjör ile temizlik başlattı.'
  },
  {
    id: 'req-4',
    buildingId: 'bld-3',
    buildingName: 'Güneş İş Merkezi & Plaza',
    flatNo: 'Ofis 102',
    residentName: 'Kemal Aksoy',
    residentPhone: '0532 444 1122',
    category: 'Arıza',
    title: 'Klima İç Ünite Su Sızdırıyor',
    description: 'VRF klima toplantı odası tavanından damlatma yapıyor.',
    priority: 'Orta',
    status: 'Çözüldü',
    createdAt: '2026-08-20 11:00',
    assignedCraftsmanId: 'crf-1',
    assignedCraftsmanName: 'Mustafa Usta',
    notes: 'Drenaj hortumu temizlendi ve test edildi.'
  }
];

export const INITIAL_QUOTES: QuoteComparison[] = [
  {
    id: 'quote-1',
    title: 'A Blok Asansör Yeşil Etiket Revizyonu & Halat Değişimi',
    category: 'Asansör Revizyonu',
    buildingName: 'Kardelen Evleri A Blok',
    date: '2026-08-24',
    description: 'Makine dairesi halat değişimi, kuyu dibi tampon kontrolü ve pano güncellemesi teklif kıyaslaması.',
    status: 'Açık',
    options: [
      {
        id: 'opt-1',
        vendorName: 'KONE Asansör Yetkili Servis',
        vendorPhone: '0535 444 9911',
        price: 48000,
        currency: '₺',
        warrantyMonths: 24,
        completionDays: 3,
        details: 'Orijinal KONE parçalar, 2 yıl tam garanti, yeşil etiket onay garantili.',
        isRecommended: true
      },
      {
        id: 'opt-2',
        vendorName: 'Atlas Asansör Mühendislik',
        vendorPhone: '0532 111 8899',
        price: 39500,
        currency: '₺',
        warrantyMonths: 12,
        completionDays: 5,
        details: 'Yerli muadil halat ve tamir takımı, 1 yıl garanti.',
        isRecommended: false
      },
      {
        id: 'opt-3',
        vendorName: 'Güven Asansör Teknik',
        vendorPhone: '0533 333 4455',
        price: 44000,
        currency: '₺',
        warrantyMonths: 18,
        completionDays: 4,
        details: 'İthal halat, 18 ay garanti, işçilik dahil.',
        isRecommended: false
      }
    ]
  },
  {
    id: 'quote-2',
    title: 'Çatı İzolasyonu & Membran Yenileme',
    category: 'Çatı & İzolasyon',
    buildingName: 'Zümrüt Yaşam Sitesi',
    date: '2026-08-22',
    description: '300 m² teras çatı çift kat polyester keçeli membran uygulaması.',
    status: 'Açık',
    options: [
      {
        id: 'q2-opt-1',
        vendorName: 'Yılmaz İzolasyon & Yapı',
        vendorPhone: '0532 777 9900',
        price: 85000,
        currency: '₺',
        warrantyMonths: 60,
        completionDays: 7,
        details: 'Standart 4mm Standart membran, 5 yıl sızdırmazlık garantisi.',
        isRecommended: false
      },
      {
        id: 'q2-opt-2',
        vendorName: 'İzoTek Yapı Çözümleri',
        vendorPhone: '0535 999 1122',
        price: 72000,
        currency: '₺',
        warrantyMonths: 36,
        completionDays: 5,
        details: '3mm Membran, 3 yıl garanti, malzeme ve işçilik dahil.',
        isRecommended: true
      },
      {
        id: 'q2-opt-3',
        vendorName: 'Bora İnşaat & Çatı',
        vendorPhone: '0533 222 6677',
        price: 94000,
        currency: '₺',
        warrantyMonths: 120,
        completionDays: 8,
        details: 'Bitümlü likit membran + keçe, 10 yıl fabrika garantili.',
        isRecommended: false
      }
    ]
  }
];

export const DEFAULT_WHATSAPP_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'tpl-1',
    title: 'Asansör Bakım & Kesinti Duyurusu',
    category: 'Bakım',
    templateText: `📢 *BİNA YÖNETİMİ DUYURUSU* 📢\n\nSayın *{BINA_ADI}* Sakinleri,\n\n{TARİH} tarihinde saat {SAAT} arasında asansörlerimizde periyodik güvenlik bakımı yapılacaktır.\n\nBakım süresince asansörler geçici olarak kullanım dışı kalacaktır. Yaşanacak aksaklık için anlayışınız için teşekkür ederiz.\n\nİletişim: {YÖNETİCİ_TEL}`
  },
  {
    id: 'tpl-2',
    title: 'Su / Elektrik Kesintisi Bildirimi',
    category: 'Kesinti',
    templateText: `🚨 *ACİL KESİNTİ BİLDİRİMİ* 🚨\n\nSayın *{BINA_ADI}* Sakinleri,\n\n{AÇIKLAMA} nedeniyle {TARİH} saat {SAAT} aralığında kesinti yaşanacaktır.\n\nHassas cihazlarınızı prizden çekmeniz ve su vanalarını kontrol etmeniz önemle rica olunur.\n\nBina Yönetimi`
  },
  {
    id: 'tpl-3',
    title: 'Aidat & Gecikme Hatırlatması',
    category: 'Aidat',
    templateText: `💳 *AİDAT HATIRLATMASI* 💳\n\nSayın *{BINA_ADI}* Kat Malikleri,\n\n{DÖNEM} ayı bina işletme avansı ve aidat ödemelerinin son günü {SON_TARİH} tarihidir.\n\nÖdemelerin bina IBAN hesabına açıklama kısmına Daire No yazılarak yatırılmasını rica ederiz.\n\nİBAN: TR00 0000 0000 0000 0000 0000 00\nBina Yönetimi`
  },
  {
    id: 'tpl-4',
    title: 'Genel Kurul Toplantı Çağrısı',
    category: 'Genel Kurul',
    templateText: `🏛️ *OLAĞAN KAT MALİKLERİ KURULU ÇAĞRISI* 🏛️\n\nSayın *{BINA_ADI}* Malikleri,\n\nYıllık olağan kurul toplantımız {TARİH} günü saat {SAAT}'de {YER} adresinde yapılacaktır.\n\nTüm maliklerimizin katılımı önem arz etmektedir. Nisap sağlanamaması halinde ikinci toplantı {İKİNCİ_TARİH} tarihinde yapılacaktır.\n\nSaygılarımızla,\nBina Yönetimi`
  }
];

export const INITIAL_FEES: FeePayment[] = [
  {
    id: 'fee-1',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    flatNo: 'Daire 1 (Zemin Kat)',
    residentName: 'Ahmet Yıldız',
    residentPhone: '0532 111 2233',
    monthPeriod: 'Ağustos 2026',
    amount: 1200,
    dueDate: '2026-08-31',
    isPaid: true,
    paidDate: '2026-08-05'
  },
  {
    id: 'fee-2',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    flatNo: 'Daire 14 (3. Kat)',
    residentName: 'Burak Demir',
    residentPhone: '0532 777 1100',
    monthPeriod: 'Ağustos 2026',
    amount: 1200,
    dueDate: '2026-08-31',
    isPaid: false
  },
  {
    id: 'fee-3',
    buildingId: 'bld-2',
    buildingName: 'Zümrüt Yaşam Sitesi',
    flatNo: 'Daire 8 (B Blok)',
    residentName: 'Selin Yılmaz',
    residentPhone: '0533 999 8877',
    monthPeriod: 'Ağustos 2026',
    amount: 1800,
    dueDate: '2026-08-31',
    isPaid: false
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: 'exp-1',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    category: 'Asansör',
    title: 'Aylık KONE Asansör Periyodik Bakım Ücreti',
    amount: 3500,
    date: '2026-08-10',
    receiptNo: 'FAT-2026-881'
  },
  {
    id: 'exp-2',
    buildingId: 'bld-1',
    buildingName: 'Kardelen Evleri A Blok',
    category: 'Elektrik Faturası',
    title: 'Ortak Alan & Otomat Elektrik Faturası',
    amount: 4250,
    date: '2026-08-15',
    receiptNo: 'CK-99410'
  }
];
