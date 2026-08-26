import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { FileSpreadsheet, Download, Upload, Check, AlertCircle, Copy } from 'lucide-react';

export const ExcelImportExportModal: React.FC = () => {
  const {
    isExcelModalOpen,
    setIsExcelModalOpen,
    importExcelData,
    exportDataToRichExcel,
    assets
  } = usePortal();

  const [pastedText, setPastedText] = useState('');
  const [resultMessage, setResultMessage] = useState<{ success?: boolean; text?: string }>({});

  const sampleExcelSnippet = `Kardelen Evleri A Blok	Yolcu Asansörü #2	Asansör	KONE	A Blok Kat -1	2026-09-01	0532 999 1122
Zümrüt Yaşam Sitesi	Ortak Alan Kamera NVR	Güvenlik/Kamera	Hikvision	Sistem Odası	2026-09-15	0533 111 2233
Güneş Plaza	Yangın Duman Sensör Panosu	Yangın Söndürme	Siemens	Tüm Katlar	2026-08-28	0216 444 0 999`;

  const handleImport = () => {
    const res = importExcelData(pastedText);
    setResultMessage({
      success: res.success,
      text: res.message
    });

    if (res.success) {
      setTimeout(() => {
        setIsExcelModalOpen(false);
        setPastedText('');
        setResultMessage({});
      }, 1500);
    }
  };

  const handlePasteSample = () => {
    setPastedText(sampleExcelSnippet);
  };

  if (!isExcelModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsExcelModalOpen(false)}>
      <div
        className="modal-container"
        style={{ maxWidth: '720px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-success)'
              }}
            >
              <FileSpreadsheet size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
                Excel İçe / Dışa Aktarma Modülü
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                Excel'den kopyaladığınız satırları direkt yapıştırın veya renkli Excel indirin.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsExcelModalOpen(false)}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        {/* Status Message */}
        {resultMessage.text && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '14px',
              backgroundColor: resultMessage.success ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: resultMessage.success ? 'var(--accent-success)' : 'var(--accent-danger)',
              fontSize: '0.85rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {resultMessage.success ? <Check size={18} /> : <AlertCircle size={18} />}
            <span>{resultMessage.text}</span>
          </div>
        )}

        {/* Guidance */}
        <div
          style={{
            background: 'var(--bg-input)',
            padding: '12px 16px',
            borderRadius: 'var(--radius-sm)',
            fontSize: '0.8rem',
            marginBottom: '14px',
            lineHeight: '1.4'
          }}
        >
          <strong>Format Rehberi (Sekme / Tab ile Ayrılmış Excel Sütunları):</strong>
          <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
            <code style={{ background: 'var(--bg-card)', padding: '2px 6px', borderRadius: '4px' }}>
              Bina Adı [TAB] Demirbaş Adı [TAB] Kategori [TAB] Marka/Model [TAB] Konum [TAB] Bakım Tarihi (YYYY-AA-GG) [TAB] Yetkili Tel
            </code>
          </div>
        </div>

        {/* Paste Area */}
        <div style={{ marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              Excel Hücrelerini Buraya Yapıştırın (Ctrl + V):
            </label>

            <button
              onClick={handlePasteSample}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--accent-primary)',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <Copy size={13} /> Örnek Veri Yükle
            </button>
          </div>

          <textarea
            rows={6}
            value={pastedText}
            onChange={e => setPastedText(e.target.value)}
            placeholder="Excel'de sütunları seçip kopyalayın (Ctrl+C) ve buraya yapıştırın (Ctrl+V)..."
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontFamily: 'monospace',
              fontSize: '0.82rem'
            }}
          />
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px' }}>
          <button
            onClick={exportDataToRichExcel}
            className="touch-btn touch-btn-success"
            style={{ fontSize: '0.85rem' }}
          >
            <Download size={16} /> Mevcut {assets.length} Kaydı Biçimli Renkli Excel İndir (.xls)
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => setIsExcelModalOpen(false)}
              className="touch-btn touch-btn-secondary"
            >
              İptal
            </button>
            <button onClick={handleImport} className="touch-btn touch-btn-primary">
              <Upload size={16} /> Saniyeler İçinde İçe Aktar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
