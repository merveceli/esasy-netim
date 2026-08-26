import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { QrCode, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

export const QRCodeManagerModal: React.FC = () => {
  const { assets } = usePortal();
  const [selectedAssetId, setSelectedAssetId] = useState<string>(assets[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const selectedAsset = assets.find(a => a.id === selectedAssetId) || assets[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="touch-btn touch-btn-secondary"
        style={{ minHeight: '38px', padding: '0 12px', fontSize: '0.8rem', border: '1px solid var(--accent-purple)', color: 'var(--accent-purple)' }}
        title="Demirbaşlar İçin QR Kod Etiketi Bas"
      >
        <QrCode size={16} />
        <span className="hide-on-mobile">QR Kod Etiketi Bas</span>
      </button>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-container" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(139, 92, 246, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-purple)'
                  }}
                >
                  <QrCode size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
                    Demirbaş QR Kod Etiket Basıcı & Okutma
                  </h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Makine odasındaki cihaza yapıştırılacak QR etiket üretin.
                  </p>
                </div>
              </div>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'cursor' }}>
                ✕
              </button>
            </div>

            {/* Asset Selector */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                Cihaz Seçin:
              </label>
              <select
                value={selectedAssetId}
                onChange={e => setSelectedAssetId(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-input)',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                {assets.map(a => (
                  <option key={a.id} value={a.id}>
                    {a.buildingName} - {a.name} ({a.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Printable QR Code Card */}
            {selectedAsset && (
              <div
                id="printable-qr-tag"
                style={{
                  background: '#ffffff',
                  color: '#0f172a',
                  padding: '20px',
                  borderRadius: 'var(--radius-md)',
                  border: '2px dashed #3b82f6',
                  textAlign: 'center',
                  marginBottom: '20px'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  🏢 ESAS PROFESYONEL YÖNETİM SAHA KONTROL ETİKETİ
                </div>

                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '6px 0 2px 0', color: '#0f172a' }}>
                  {selectedAsset.name}
                </h2>
                <div style={{ fontSize: '0.82rem', color: '#475569', marginBottom: '12px' }}>
                  {selectedAsset.buildingName} • {selectedAsset.location}
                </div>

                {/* Inline SVG QR Code (PDF & Print Safe) */}
                <div style={{ margin: '14px auto', width: '180px', height: '180px', background: '#ffffff', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <QRCodeSVG
                    value={`ESAS_YONETIM:${selectedAsset.id}:${selectedAsset.name}`}
                    size={160}
                    level="H"
                  />
                </div>

                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0f172a', marginTop: '8px' }}>
                  Sonraki Bakım: <span style={{ color: selectedAsset.status === 'OVERDUE' ? '#dc2626' : '#059669' }}>{selectedAsset.nextMaintenanceDate}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
                  Yetkili Servis: {selectedAsset.technicianName} ({selectedAsset.technicianPhone})
                </div>
              </div>
            )}

            {/* Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button onClick={() => setIsModalOpen(false)} className="touch-btn touch-btn-secondary">
                Kapat
              </button>
              <button onClick={handlePrint} className="touch-btn touch-btn-primary">
                <Printer size={16} /> Etiketi Yazdır / PDF İndir
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
