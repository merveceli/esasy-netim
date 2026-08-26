import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import type { Craftsman } from '../types/portal';
import {
  Users,
  Phone,
  MessageCircle,
  Star,
  Plus,
  Trash2,
  Zap
} from 'lucide-react';

export const CraftsmenDirectory: React.FC = () => {
  const {
    craftsmen,
    searchQuery,
    addCraftsman,
    deleteCraftsman,
    isAddCraftsmanModalOpen,
    setIsAddCraftsmanModalOpen
  } = usePortal();

  const [selectedCategory, setSelectedCategory] = useState<string>('HEPSI');

  const [formData, setFormData] = useState({
    name: '',
    category: 'Elektrik' as Craftsman['category'],
    phone: '',
    whatsapp: '',
    company: '',
    rating: 5,
    isEmergency724: true,
    notes: ''
  });

  const categories = [
    'HEPSI',
    'Elektrik',
    'Tesisat',
    'Asansör',
    'Jeneratör',
    'Çilingir',
    'Yangın',
    'İlaçlama/Peyzaj',
    'Güvenlik/Kamera',
    'Çatı/İzolasyon'
  ];

  const filteredCraftsmen = craftsmen.filter(c => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.company.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query) ||
      (c.notes && c.notes.toLowerCase().includes(query));

    if (!matchesSearch) return false;

    if (selectedCategory !== 'HEPSI' && c.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert('Lütfen usta adını ve telefon numarasını giriniz.');
      return;
    }

    addCraftsman({
      ...formData,
      whatsapp: formData.whatsapp || formData.phone.replace(/\D/g, '')
    });

    setIsAddCraftsmanModalOpen(false);
    setFormData({
      name: '',
      category: 'Elektrik',
      phone: '',
      whatsapp: '',
      company: '',
      rating: 5,
      isEmergency724: true,
      notes: ''
    });
  };

  return (
    <div>
      {/* Title & Actions */}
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
            Acil Durum & Nöbetçi Usta Rehberi ({filteredCraftsmen.length})
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Bina ve tesis arızalarında tek tıkla arama veya WhatsApp başlatma.
          </p>
        </div>

        <button
          onClick={() => setIsAddCraftsmanModalOpen(true)}
          className="touch-btn touch-btn-primary"
          style={{ minHeight: '42px', padding: '0 16px', fontSize: '0.88rem' }}
        >
          <Plus size={18} /> Yeni Usta / Tedarikçi Ekle
        </button>
      </div>

      {/* Category Pills */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '12px'
        }}
      >
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              border: selectedCategory === cat ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
              backgroundColor: selectedCategory === cat ? 'var(--accent-primary)' : 'var(--bg-card)',
              color: selectedCategory === cat ? '#ffffff' : 'var(--text-primary)',
              fontSize: '0.82rem',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            {cat === 'HEPSI' ? 'Tüm Ustalar' : cat}
          </button>
        ))}
      </div>

      {/* Craftsmen Card Grid */}
      {filteredCraftsmen.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <Users size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>Bu kategoride kayıtlı usta bulunamadı.</p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '16px'
          }}
        >
          {filteredCraftsmen.map(c => (
            <div
              key={c.id}
              className="glass-card"
              style={{
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                {/* Category & Emergency Tag */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: 'var(--accent-primary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {c.category}
                  </span>

                  {c.isEmergency724 && (
                    <span
                      className="badge"
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.15)',
                        color: 'var(--accent-danger)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        fontSize: '0.72rem'
                      }}
                    >
                      <Zap size={12} /> 7/24 Acil Servis
                    </span>
                  )}
                </div>

                {/* Craftsman Name */}
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0 0 4px 0' }}>{c.name}</h3>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  {c.company}
                </div>

                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', color: '#f59e0b' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < Math.floor(c.rating) ? '#f59e0b' : 'none'}
                        color="#f59e0b"
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', marginLeft: '4px' }}>
                    {c.rating.toFixed(1)} / 5.0
                  </span>
                </div>

                {/* Notes */}
                {c.notes && (
                  <p
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary)',
                      background: 'var(--bg-input)',
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      marginBottom: '14px',
                      fontStyle: 'italic'
                    }}
                  >
                    "{c.notes}"
                  </p>
                )}
              </div>

              {/* Action Buttons: Phone & WhatsApp */}
              <div style={{ display: 'flex', gap: '8px', paddingTop: '10px', borderTop: '1px solid var(--border-color)' }}>
                <a
                  href={`tel:${c.phone.replace(/\s+/g, '')}`}
                  className="touch-btn touch-btn-primary"
                  style={{ flex: 1, minHeight: '44px', fontSize: '0.85rem' }}
                >
                  <Phone size={16} /> Hemen Ara
                </a>

                <a
                  href={`https://wa.me/${c.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
                    `Merhaba ${c.name}, bina yönetimi için usta desteğine ihtiyacımız var.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="touch-btn touch-btn-whatsapp"
                  style={{ flex: 1, minHeight: '44px', fontSize: '0.85rem' }}
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>

                <button
                  onClick={() => {
                    if (window.confirm('Bu usta rehberden silinecektir.')) deleteCraftsman(c.id);
                  }}
                  className="touch-btn touch-btn-secondary"
                  style={{ padding: '0 10px', color: 'var(--accent-danger)' }}
                  title="Rehberden Sil"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD CRAFTSMAN MODAL */}
      {isAddCraftsmanModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddCraftsmanModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Rehbere Yeni Usta Ekle</h3>
              <button
                onClick={() => setIsAddCraftsmanModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Usta / Firma Adı *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Mustafa Usta (Nöbetçi Elektrikçi)"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Kategori
                  </label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <option value="Elektrik">Elektrik</option>
                    <option value="Tesisat">Tesisat</option>
                    <option value="Asansör">Asansör</option>
                    <option value="Jeneratör">Jeneratör</option>
                    <option value="Çilingir">Çilingir</option>
                    <option value="Yangın">Yangın</option>
                    <option value="İlaçlama/Peyzaj">İlaçlama/Peyzaj</option>
                    <option value="Güvenlik/Kamera">Güvenlik/Kamera</option>
                    <option value="Çatı/İzolasyon">Çatı/İzolasyon</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Şirket / Firma Adı
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Şimşek Elektrik A.Ş."
                    value={formData.company}
                    onChange={e => setFormData({ ...formData, company: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Telefon Numarası *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="0532..."
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    WhatsApp No (Ülke kodlu)
                  </label>
                  <input
                    type="text"
                    placeholder="90532..."
                    value={formData.whatsapp}
                    onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  id="emergencyCheck"
                  checked={formData.isEmergency724}
                  onChange={e => setFormData({ ...formData, isEmergency724: e.target.checked })}
                  style={{ width: '18px', height: '18px' }}
                />
                <label htmlFor="emergencyCheck" style={{ fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                  7/24 Acil Servis Desteği Veriyor
                </label>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Özel Notlar / Uzmanlık Alanı
                </label>
                <textarea
                  rows={2}
                  placeholder="Örn: Pano değişimi ve kaçak akım rölesi montajı."
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsAddCraftsmanModalOpen(false)}
                  className="touch-btn touch-btn-secondary"
                >
                  İptal
                </button>
                <button type="submit" className="touch-btn touch-btn-primary">
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
