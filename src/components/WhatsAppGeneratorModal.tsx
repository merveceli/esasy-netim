import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { DEFAULT_WHATSAPP_TEMPLATES } from '../data/mockData';
import { MessageCircle, Copy, Share2, Check } from 'lucide-react';

export const WhatsAppGeneratorModal: React.FC = () => {
  const { isWhatsAppModalOpen, setIsWhatsAppModalOpen, buildings } = usePortal();

  const [selectedTemplateId, setSelectedTemplateId] = useState(DEFAULT_WHATSAPP_TEMPLATES[0].id);
  const [selectedBuildingName, setSelectedBuildingName] = useState(
    buildings[0]?.name || 'Kardelen Evleri A Blok'
  );

  // Variable inputs
  const [variables, setVariables] = useState({
    TARIH: new Date().toISOString().split('T')[0],
    SAAT: '10:00 - 14:00',
    ACIKLAMA: 'Şebeke arızası ve periyodik pano bakımı',
    YONETICI_TEL: '0532 555 0123',
    DONEM: 'Ağustos 2026',
    SON_TARIH: '31.08.2026',
    YER: 'Bina Sığınağı / Toplantı Salonu',
    IKINCI_TARIH: '07.09.2026'
  });

  const [copied, setCopied] = useState(false);

  const activeTemplate =
    DEFAULT_WHATSAPP_TEMPLATES.find(t => t.id === selectedTemplateId) ||
    DEFAULT_WHATSAPP_TEMPLATES[0];

  // Generate finalized message text
  const generateMessage = () => {
    let text = activeTemplate.templateText;
    text = text.replace('{BINA_ADI}', selectedBuildingName);
    text = text.replace('{TARİH}', variables.TARIH);
    text = text.replace('{SAAT}', variables.SAAT);
    text = text.replace('{AÇIKLAMA}', variables.ACIKLAMA);
    text = text.replace('{YÖNETİCİ_TEL}', variables.YONETICI_TEL);
    text = text.replace('{DÖNEM}', variables.DONEM);
    text = text.replace('{SON_TARİH}', variables.SON_TARIH);
    text = text.replace('{YER}', variables.YER);
    text = text.replace('{İKİNCİ_TARİH}', variables.IKINCI_TARIH);
    return text;
  };

  const finalMessage = generateMessage();

  const handleCopy = () => {
    navigator.clipboard.writeText(finalMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendToWhatsAppGroup = () => {
    const encoded = encodeURIComponent(finalMessage);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  if (!isWhatsAppModalOpen) return null;

  return (
    <div className="modal-overlay" onClick={() => setIsWhatsAppModalOpen(false)}>
      <div
        className="modal-container"
        style={{ maxWidth: '750px' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '16px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#25d366',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff'
              }}
            >
              <MessageCircle size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0 }}>
                WhatsApp Duyuru & Şablon Oluşturucu
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
                Şablon seçin, bilgileri doldurun ve tek tıkla bina grubuna gönderin.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsWhatsAppModalOpen(false)}
            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
          >
            ✕
          </button>
        </div>

        {/* Template Selector Pills */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '6px' }}>
            Duyuru Şablonu Seçin:
          </label>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
            {DEFAULT_WHATSAPP_TEMPLATES.map(tpl => (
              <button
                key={tpl.id}
                onClick={() => setSelectedTemplateId(tpl.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 'var(--radius-md)',
                  border:
                    selectedTemplateId === tpl.id
                      ? '1px solid #25d366'
                      : '1px solid var(--border-color)',
                  backgroundColor:
                    selectedTemplateId === tpl.id ? 'rgba(37, 211, 102, 0.15)' : 'var(--bg-input)',
                  color: selectedTemplateId === tpl.id ? '#25d366' : 'var(--text-primary)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {tpl.title}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {/* Dynamic Input Form */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                Hedef Bina
              </label>
              <select
                value={selectedBuildingName}
                onChange={e => setSelectedBuildingName(e.target.value)}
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
                  <option key={b.id} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                Tarih & Saat
              </label>
              <div style={{ display: 'flex', gap: '6px' }}>
                <input
                  type="text"
                  value={variables.TARIH}
                  onChange={e => setVariables({ ...variables, TARIH: e.target.value })}
                  placeholder="Tarih"
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
                <input
                  type="text"
                  value={variables.SAAT}
                  onChange={e => setVariables({ ...variables, SAAT: e.target.value })}
                  placeholder="Saat aralığı"
                  style={{
                    flex: 1,
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            </div>

            {activeTemplate.category === 'Kesinti' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Kesinti Sebebi / Açıklama
                </label>
                <input
                  type="text"
                  value={variables.ACIKLAMA}
                  onChange={e => setVariables({ ...variables, ACIKLAMA: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            )}

            {activeTemplate.category === 'Aidat' && (
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
                  Son Ödeme Tarihi & Dönem
                </label>
                <input
                  type="text"
                  value={variables.SON_TARIH}
                  onChange={e => setVariables({ ...variables, SON_TARIH: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '8px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>
            )}
          </div>

          {/* Live Preview Box */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '4px' }}>
              WhatsApp İleti Önizlemesi:
            </label>
            <div
              style={{
                flex: 1,
                background: '#0b141a',
                color: '#e9edef',
                padding: '14px',
                borderRadius: 'var(--radius-md)',
                fontFamily: 'monospace',
                fontSize: '0.85rem',
                whiteSpace: 'pre-wrap',
                border: '1px solid #222d34',
                maxHeight: '220px',
                overflowY: 'auto'
              }}
            >
              {finalMessage}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
          <button onClick={handleCopy} className="touch-btn touch-btn-secondary">
            {copied ? <Check size={16} color="var(--accent-success)" /> : <Copy size={16} />}
            {copied ? 'Kopyalandı!' : 'Metni Kopyala'}
          </button>

          <button
            onClick={handleSendToWhatsAppGroup}
            className="touch-btn touch-btn-whatsapp"
            style={{ padding: '0 20px' }}
          >
            <Share2 size={18} /> Tek Tıkla WhatsApp Grubuna Gönder
          </button>
        </div>
      </div>
    </div>
  );
};
