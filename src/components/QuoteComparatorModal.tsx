import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import type { VendorQuoteOption } from '../types/portal';
import { Plus, Award, Phone, ShieldCheck, Sparkles } from 'lucide-react';

export const QuoteComparatorModal: React.FC = () => {
  const { quotes, buildings, addQuote, searchQuery } = usePortal();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Asansör Revizyonu',
    buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
    date: new Date().toISOString().split('T')[0],
    description: '',
    status: 'Açık' as 'Açık' | 'Onaylandı' | 'İptal',
    options: [
      {
        id: 'opt-1',
        vendorName: '',
        vendorPhone: '',
        price: 0,
        currency: '₺',
        warrantyMonths: 12,
        completionDays: 3,
        details: '',
        isRecommended: true
      },
      {
        id: 'opt-2',
        vendorName: '',
        vendorPhone: '',
        price: 0,
        currency: '₺',
        warrantyMonths: 12,
        completionDays: 3,
        details: '',
        isRecommended: false
      },
      {
        id: 'opt-3',
        vendorName: '',
        vendorPhone: '',
        price: 0,
        currency: '₺',
        warrantyMonths: 12,
        completionDays: 3,
        details: '',
        isRecommended: false
      }
    ] as [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption]
  });

  const filteredQuotes = quotes.filter(q => {
    const query = searchQuery.toLowerCase();
    return (
      !query ||
      q.title.toLowerCase().includes(query) ||
      q.buildingName.toLowerCase().includes(query) ||
      q.category.toLowerCase().includes(query)
    );
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) {
      alert('Lütfen teklif başlığını giriniz.');
      return;
    }

    addQuote(formData);
    setIsAddModalOpen(false);
  };

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '16px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>
            3'lü Tedarikçi Teklif Karşılaştırma Paneli ({filteredQuotes.length})
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Bina harcamalarında 3 farklı firmanın fiyat ve garanti şartlarını kıyaslayın.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="touch-btn touch-btn-primary"
          style={{ minHeight: '42px', padding: '0 16px', fontSize: '0.88rem' }}
        >
          <Plus size={18} /> Yeni 3'lü Teklif Ekle
        </button>
      </div>

      {/* Quote Comparison List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {filteredQuotes.map(q => {
          // Find lowest price among options
          const validPrices = q.options.map(o => o.price).filter(p => p > 0);
          const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : 0;
          const maxWarranty = Math.max(...q.options.map(o => o.warrantyMonths));

          return (
            <div
              key={q.id}
              className="glass-card"
              style={{ padding: '20px', borderTop: '4px solid var(--accent-primary)' }}
            >
              {/* Header Info */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  marginBottom: '14px',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}
              >
                <div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                    {q.buildingName} • {q.category}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, margin: '2px 0 0 0' }}>{q.title}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
                    {q.description}
                  </p>
                </div>
                <span className="badge badge-normal" style={{ fontSize: '0.8rem' }}>
                  {q.date}
                </span>
              </div>

              {/* 3-Column Comparison Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '14px'
                }}
              >
                {q.options.map((opt, idx) => {
                  const isLowestPrice = opt.price > 0 && opt.price === minPrice;
                  const isBestWarranty = opt.warrantyMonths > 0 && opt.warrantyMonths === maxWarranty;

                  return (
                    <div
                      key={opt.id || idx}
                      style={{
                        background: isLowestPrice ? 'rgba(16, 185, 129, 0.08)' : 'var(--bg-input)',
                        border: isLowestPrice
                          ? '2px solid var(--accent-success)'
                          : '1px solid var(--border-color)',
                        borderRadius: 'var(--radius-md)',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        position: 'relative'
                      }}
                    >
                      <div>
                        {/* Highlights */}
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginBottom: '8px' }}>
                          {isLowestPrice && (
                            <span className="badge badge-normal" style={{ fontSize: '0.72rem' }}>
                              <Sparkles size={12} /> EN UYGUN FİYAT
                            </span>
                          )}
                          {isBestWarranty && (
                            <span className="badge badge-upcoming" style={{ fontSize: '0.72rem' }}>
                              <ShieldCheck size={12} /> EN UZUN GARANTİ
                            </span>
                          )}
                          {opt.isRecommended && (
                            <span
                              className="badge"
                              style={{
                                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                                color: '#c084fc',
                                fontSize: '0.72rem'
                              }}
                            >
                              <Award size={12} /> YÖNETİM ÖNERİSİ
                            </span>
                          )}
                        </div>

                        {/* Vendor Title */}
                        <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: '0 0 6px 0' }}>
                          {opt.vendorName || `Tedarikçi Firması #${idx + 1}`}
                        </h4>

                        {/* Price Tag */}
                        <div
                          style={{
                            fontSize: '1.4rem',
                            fontWeight: 800,
                            color: isLowestPrice ? 'var(--accent-success)' : 'var(--text-primary)',
                            marginBottom: '10px'
                          }}
                        >
                          {opt.price.toLocaleString('tr-TR')} {opt.currency}
                        </div>

                        {/* Spec Table */}
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div>
                            <strong>Garanti Süresi:</strong> {opt.warrantyMonths} Ay
                          </div>
                          <div>
                            <strong>İş Tamamlama:</strong> {opt.completionDays} İş Günü
                          </div>
                          <div style={{ fontStyle: 'italic', marginTop: '6px', color: 'var(--text-muted)' }}>
                            "{opt.details}"
                          </div>
                        </div>
                      </div>

                      {/* Phone Action */}
                      {opt.vendorPhone && (
                        <a
                          href={`tel:${opt.vendorPhone.replace(/\s+/g, '')}`}
                          className="touch-btn touch-btn-secondary"
                          style={{
                            minHeight: '36px',
                            fontSize: '0.78rem',
                            marginTop: '12px',
                            color: 'var(--accent-primary)'
                          }}
                        >
                          <Phone size={14} /> Teklif Sahibini Ara
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* ADD QUOTE MODAL */}
      {isAddModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddModalOpen(false)}>
          <div className="modal-container" style={{ maxWidth: '800px' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Yeni 3'lü Teklif Karşılaştırması</h3>
              <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                ✕
              </button>
            </div>

            <form onSubmit={handleAddSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    İş / Teklif Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Asansör Halat ve Pano Değişimi"
                    value={formData.title}
                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Bina Seçin
                  </label>
                  <select
                    value={formData.buildingName}
                    onChange={e => setFormData({ ...formData, buildingName: e.target.value })}
                    style={{ width: '100%', padding: '8px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  >
                    {buildings.map(b => (
                      <option key={b.id} value={b.name}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 3 Vendor Fields */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {[0, 1, 2].map(idx => (
                  <div key={idx} style={{ background: 'var(--bg-input)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                    <h5 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>
                      Firma #{idx + 1}
                    </h5>

                    <input
                      type="text"
                      placeholder="Firma Adı"
                      value={formData.options[idx].vendorName}
                      onChange={e => {
                        const newOpts = [...formData.options] as [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption];
                        newOpts[idx].vendorName = e.target.value;
                        setFormData({ ...formData, options: newOpts });
                      }}
                      style={{ width: '100%', padding: '6px 8px', marginBottom: '6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '0.8rem' }}
                    />

                    <input
                      type="number"
                      placeholder="Fiyat (TL)"
                      value={formData.options[idx].price || ''}
                      onChange={e => {
                        const newOpts = [...formData.options] as [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption];
                        newOpts[idx].price = parseFloat(e.target.value) || 0;
                        setFormData({ ...formData, options: newOpts });
                      }}
                      style={{ width: '100%', padding: '6px 8px', marginBottom: '6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '0.8rem' }}
                    />

                    <input
                      type="number"
                      placeholder="Garanti (Ay)"
                      value={formData.options[idx].warrantyMonths || ''}
                      onChange={e => {
                        const newOpts = [...formData.options] as [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption];
                        newOpts[idx].warrantyMonths = parseInt(e.target.value) || 0;
                        setFormData({ ...formData, options: newOpts });
                      }}
                      style={{ width: '100%', padding: '6px 8px', marginBottom: '6px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '0.8rem' }}
                    />

                    <input
                      type="text"
                      placeholder="Açıklama / Detay"
                      value={formData.options[idx].details}
                      onChange={e => {
                        const newOpts = [...formData.options] as [VendorQuoteOption, VendorQuoteOption, VendorQuoteOption];
                        newOpts[idx].details = e.target.value;
                        setFormData({ ...formData, options: newOpts });
                      }}
                      style={{ width: '100%', padding: '6px 8px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: '0.8rem' }}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="touch-btn touch-btn-secondary">
                  İptal
                </button>
                <button type="submit" className="touch-btn touch-btn-primary">
                  Karşılaştırmayı Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
