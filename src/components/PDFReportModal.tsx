import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { FileText, Printer } from 'lucide-react';

export const PDFReportModal: React.FC = () => {
  const { assets, buildings, requests, overdueMaintenancesCount } = usePortal();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>(buildings[0]?.id || '');

  const building = buildings.find(b => b.id === selectedBuildingId) || buildings[0];
  const buildingAssets = assets.filter(a => a.buildingId === selectedBuildingId);
  const buildingRequests = requests.filter(r => r.buildingId === selectedBuildingId);

  const todayStr = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="touch-btn touch-btn-secondary"
        style={{ minHeight: '38px', padding: '0 12px', fontSize: '0.8rem', border: '1px solid var(--accent-primary)', color: 'var(--accent-primary)' }}
        title="Yönetim Kurulu İçin PDF Raporu Oluştur"
      >
        <FileText size={16} />
        <span className="hide-on-mobile">Resmi PDF Raporu Üret</span>
      </button>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-container" style={{ maxWidth: '800px' }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(59, 130, 246, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-primary)'
                  }}
                >
                  <FileText size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
                    Resmi Bina Yönetim & Bakım Raporu (PDF)
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Genel kurul ve denetim toplantıları için basılabilir kurumsal rapor.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                ✕
              </button>
            </div>

            {/* Building Selector */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                Rapor Hazırlanacak Bina:
              </label>
              <select
                value={selectedBuildingId}
                onChange={e => setSelectedBuildingId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)'
                }}
              >
                {buildings.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.name} ({b.totalFlats} Daire)
                  </option>
                ))}
              </select>
            </div>

            {/* Printable Formal Document Preview */}
            <div
              id="printable-pdf-report"
              style={{
                background: '#ffffff',
                color: '#0f172a',
                padding: '30px',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'Georgia, serif',
                border: '1px solid #cbd5e1',
                maxHeight: '400px',
                overflowY: 'auto'
              }}
            >
              {/* Report Header */}
              <div style={{ borderBottom: '3px double #1e3a8a', paddingBottom: '16px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                    🏢 ESAS PROFESYONEL YÖNETİM
                  </div>
                  <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1e3a8a', margin: 0, textTransform: 'uppercase' }}>
                    {building?.name}
                  </h1>
                  <div style={{ fontSize: '0.85rem', color: '#475569', marginTop: '4px' }}>
                    {building?.address} • Yönetici: {building?.managerName} ({building?.phone})
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#64748b' }}>
                  <div><strong>RAPOR TARİHİ:</strong> {todayStr}</div>
                  <div><strong>DURUM:</strong> RESMİ DENETİM RAPORU</div>
                </div>
              </div>

              {/* Summary Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px', background: '#f8fafc', padding: '14px', borderRadius: '6px', border: '1px solid #e2e8f0' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Kayıtlı Demirbaş</div>
                  <strong style={{ fontSize: '1.1rem', color: '#1e293b' }}>{buildingAssets.length} Adet</strong>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Acil Bakım / Gecikme</div>
                  <strong style={{ fontSize: '1.1rem', color: overdueMaintenancesCount > 0 ? '#dc2626' : '#059669' }}>
                    {buildingAssets.filter(a => a.status === 'OVERDUE').length} Adet
                  </strong>
                </div>
                <div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Açık Sakin Talebi</div>
                  <strong style={{ fontSize: '1.1rem', color: '#2563eb' }}>
                    {buildingRequests.filter(r => r.status !== 'Çözüldü').length} Adet
                  </strong>
                </div>
              </div>

              {/* Asset Status Table */}
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: '8px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px' }}>
                1. Demirbaş Cihaz & Periyodik Bakım Listesi
              </h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', marginBottom: '20px' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', color: '#334155' }}>
                    <th style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'left' }}>Cihaz Adı</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'left' }}>Kategori / Marka</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'center' }}>Sonraki Bakım</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'center' }}>Durum</th>
                    <th style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'left' }}>Yetkili Servis</th>
                  </tr>
                </thead>
                <tbody>
                  {buildingAssets.map(a => (
                    <tr key={a.id}>
                      <td style={{ border: '1px solid #cbd5e1', padding: '6px', fontWeight: 'bold' }}>{a.name}</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '6px' }}>{a.category} ({a.brand})</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'center' }}>{a.nextMaintenanceDate}</td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '6px', textAlign: 'center', fontWeight: 'bold', color: a.status === 'OVERDUE' ? '#dc2626' : a.status === 'UPCOMING' ? '#d97706' : '#059669' }}>
                        {a.status === 'OVERDUE' ? 'GÜNÜ GEÇTİ' : a.status === 'UPCOMING' ? '10 GÜN KALDI' : 'GÜNCEL'}
                      </td>
                      <td style={{ border: '1px solid #cbd5e1', padding: '6px' }}>{a.technicianName} ({a.technicianPhone})</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Signatures */}
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '40px', paddingTop: '20px', borderTop: '1px dashed #cbd5e1', fontSize: '0.82rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <div><strong>Bina Yöneticisi</strong></div>
                  <div style={{ marginTop: '30px' }}>Mehmet Yılmaz (İmza)</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div><strong>Denetim Kurulu Başkanı</strong></div>
                  <div style={{ marginTop: '30px' }}>Ahmet Kaya (İmza)</div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button onClick={() => setIsModalOpen(false)} className="touch-btn touch-btn-secondary">
                Kapat
              </button>
              <button onClick={handlePrint} className="touch-btn touch-btn-primary">
                <Printer size={16} /> Yazdır / PDF İndir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
