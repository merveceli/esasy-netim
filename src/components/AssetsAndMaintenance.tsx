import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import type { Asset, MaintenanceStatus } from '../types/portal';
import {
  Wrench,
  AlertTriangle,
  Clock,
  CheckCircle,
  Phone,
  Plus,
  Trash2,
  Building
} from 'lucide-react';

export const AssetsAndMaintenance: React.FC = () => {
  const {
    assets,
    buildings,
    searchQuery,
    activeFilter,
    completeMaintenance,
    deleteAsset,
    addAsset,
    isAddAssetModalOpen,
    setIsAddAssetModalOpen
  } = usePortal();

  // Form state for adding asset
  const [formData, setFormData] = useState({
    buildingId: buildings[0]?.id || '',
    buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
    name: '',
    category: 'Asansör' as Asset['category'],
    brand: '',
    model: '',
    serialNo: '',
    location: '',
    installDate: new Date().toISOString().split('T')[0],
    warrantyExpiryDate: '',
    contractExpiryDate: '',
    lastMaintenanceDate: new Date().toISOString().split('T')[0],
    nextMaintenanceDate: '',
    maintenanceIntervalMonths: 1,
    technicianName: '',
    technicianPhone: '',
    costPerMaintenance: 0,
    notes: ''
  });

  const getStatusBadge = (status: MaintenanceStatus) => {
    if (status === 'OVERDUE') {
      return (
        <span className="badge badge-overdue pulse-red-glow">
          <AlertTriangle size={13} /> Bakım Günü Geçti!
        </span>
      );
    }
    if (status === 'UPCOMING') {
      return (
        <span className="badge badge-upcoming">
          <Clock size={13} /> 10 Gün İçinde Bakım
        </span>
      );
    }
    return (
      <span className="badge badge-normal">
        <CheckCircle size={13} /> Güncel
      </span>
    );
  };

  // Filter assets based on search query and active filter
  const filteredAssets = assets.filter(asset => {
    // Search query
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      asset.name.toLowerCase().includes(query) ||
      asset.buildingName.toLowerCase().includes(query) ||
      asset.brand.toLowerCase().includes(query) ||
      asset.category.toLowerCase().includes(query) ||
      asset.technicianName.toLowerCase().includes(query) ||
      (asset.notes && asset.notes.toLowerCase().includes(query));

    if (!matchesSearch) return false;

    // Active filter chip
    if (activeFilter === 'ACIL') {
      return asset.status === 'OVERDUE' || asset.status === 'UPCOMING';
    }
    if (activeFilter === 'DEMIRBAS') {
      return true;
    }
    return true;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.nextMaintenanceDate) {
      alert('Lütfen demirbaş adını ve sonraki bakım tarihini giriniz.');
      return;
    }

    const b = buildings.find(item => item.id === formData.buildingId);
    addAsset({
      ...formData,
      buildingName: b ? b.name : formData.buildingName
    });

    setIsAddAssetModalOpen(false);
    setFormData({
      buildingId: buildings[0]?.id || '',
      buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
      name: '',
      category: 'Asansör',
      brand: '',
      model: '',
      serialNo: '',
      location: '',
      installDate: new Date().toISOString().split('T')[0],
      warrantyExpiryDate: '',
      contractExpiryDate: '',
      lastMaintenanceDate: new Date().toISOString().split('T')[0],
      nextMaintenanceDate: '',
      maintenanceIntervalMonths: 1,
      technicianName: '',
      technicianPhone: '',
      costPerMaintenance: 0,
      notes: ''
    });
  };

  return (
    <div>
      {/* Header & Add Button */}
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
            Demirbaş & Bakım Takip Kataloğu ({filteredAssets.length})
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Binalara ait asansör, jeneratör, hidrofor ve periyodik cihazların takibi.
          </p>
        </div>

        <button
          onClick={() => setIsAddAssetModalOpen(true)}
          className="touch-btn touch-btn-primary"
          style={{ minHeight: '42px', padding: '0 16px', fontSize: '0.88rem' }}
        >
          <Plus size={18} /> Yeni Demirbaş Ekle
        </button>
      </div>

      {filteredAssets.length === 0 ? (
        <div
          className="glass-card"
          style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}
        >
          <Wrench size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>Aradığınız kriterde demirbaş kaydı bulunamadı.</p>
        </div>
      ) : (
        <>
          {/* DESKTOP VIEW: High-density Data Table */}
          <div className="hide-on-mobile custom-table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Bina / Konum</th>
                  <th>Demirbaş Cihaz</th>
                  <th>Kategori / Marka</th>
                  <th>Sonraki Bakım</th>
                  <th>Durum</th>
                  <th>Yetkili Servis</th>
                  <th>Sözleşme Bitiş</th>
                  <th style={{ textAlign: 'right' }}>İşlemler</th>
                </tr>
              </thead>
              <tbody>
                {filteredAssets.map(asset => (
                  <tr
                    key={asset.id}
                    className={asset.status === 'OVERDUE' ? 'pulse-red-glow' : ''}
                    style={{
                      backgroundColor:
                        asset.status === 'OVERDUE'
                          ? 'rgba(239, 68, 68, 0.05)'
                          : asset.status === 'UPCOMING'
                          ? 'rgba(245, 158, 11, 0.05)'
                          : 'transparent'
                    }}
                  >
                    <td>
                      <div style={{ fontWeight: 600 }}>{asset.buildingName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {asset.location}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{asset.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Seri: {asset.serialNo}
                      </div>
                    </td>
                    <td>
                      <div>{asset.category}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                        {asset.brand} {asset.model}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 700 }}>{asset.nextMaintenanceDate || '-'}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Periyot: {asset.maintenanceIntervalMonths} Ayda Bir
                      </div>
                    </td>
                    <td>{getStatusBadge(asset.status)}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{asset.technicianName}</div>
                      {asset.technicianPhone && (
                        <a
                          href={`tel:${asset.technicianPhone.replace(/\s+/g, '')}`}
                          style={{
                            fontSize: '0.78rem',
                            color: 'var(--accent-primary)',
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Phone size={12} /> {asset.technicianPhone}
                        </a>
                      )}
                    </td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>{asset.contractExpiryDate || '-'}</div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                        <button
                          onClick={() => completeMaintenance(asset.id)}
                          className="touch-btn touch-btn-success"
                          style={{ minHeight: '32px', padding: '0 10px', fontSize: '0.75rem' }}
                          title="Bakım Yapıldı İşaretle"
                        >
                          <CheckCircle size={14} /> Bakım Yapıldı
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm('Bu demirbaş silinecektir. Emin misiniz?')) {
                              deleteAsset(asset.id);
                            }
                          }}
                          className="touch-btn touch-btn-secondary"
                          style={{ minHeight: '32px', padding: '0 8px', color: 'var(--accent-danger)' }}
                          title="Sil"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE VIEW: Vertical Card Stacking with Thumb Buttons */}
          <div className="hide-on-desktop" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {filteredAssets.map(asset => (
              <div
                key={asset.id}
                className={`glass-card ${asset.status === 'OVERDUE' ? 'pulse-red-glow' : ''}`}
                style={{
                  padding: '16px',
                  borderLeft:
                    asset.status === 'OVERDUE'
                      ? '4px solid var(--accent-danger)'
                      : asset.status === 'UPCOMING'
                      ? '4px solid var(--accent-warning)'
                      : '4px solid var(--accent-success)'
                }}
              >
                {/* Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    marginBottom: '10px'
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--text-secondary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Building size={13} /> {asset.buildingName}
                    </span>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '2px', color: 'var(--text-primary)' }}>
                      {asset.name}
                    </h3>
                  </div>
                  {getStatusBadge(asset.status)}
                </div>

                {/* Sub details */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    margin: '12px 0',
                    fontSize: '0.83rem',
                    background: 'var(--bg-input)',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)'
                  }}
                >
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>
                      Marka / Kategori
                    </span>
                    <strong>
                      {asset.brand} ({asset.category})
                    </strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.72rem' }}>
                      Sonraki Bakım Tarihi
                    </span>
                    <strong
                      style={{
                        color:
                          asset.status === 'OVERDUE'
                            ? 'var(--accent-danger)'
                            : asset.status === 'UPCOMING'
                            ? 'var(--accent-warning)'
                            : 'var(--text-primary)'
                      }}
                    >
                      {asset.nextMaintenanceDate}
                    </strong>
                  </div>
                </div>

                {/* Technician & Phone */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: '8px',
                    paddingTop: '8px',
                    borderTop: '1px solid var(--border-color)'
                  }}
                >
                  <div style={{ fontSize: '0.82rem' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.72rem' }}>Yetkili Servis</div>
                    <strong>{asset.technicianName || 'Belirtilmedi'}</strong>
                  </div>

                  {asset.technicianPhone && (
                    <a
                      href={`tel:${asset.technicianPhone.replace(/\s+/g, '')}`}
                      className="touch-btn touch-btn-secondary"
                      style={{
                        minHeight: '38px',
                        padding: '0 12px',
                        fontSize: '0.8rem',
                        color: 'var(--accent-primary)',
                        borderColor: 'var(--accent-primary)'
                      }}
                    >
                      <Phone size={15} /> Ara
                    </a>
                  )}
                </div>

                {/* Mobile Action Buttons */}
                <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                  <button
                    onClick={() => completeMaintenance(asset.id)}
                    className="touch-btn touch-btn-success"
                    style={{ flex: 1, minHeight: '42px', fontSize: '0.85rem' }}
                  >
                    <CheckCircle size={16} /> Bakımı Tamamla
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Bu demirbaş silinecektir.')) deleteAsset(asset.id);
                    }}
                    className="touch-btn touch-btn-secondary"
                    style={{ minHeight: '42px', color: 'var(--accent-danger)', padding: '0 12px' }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ADD ASSET MODAL */}
      {isAddAssetModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddAssetModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px'
              }}
            >
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
                Yeni Demirbaş / Cihaz Kaydı Ekle
              </h3>
              <button
                onClick={() => setIsAddAssetModalOpen(false)}
                style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Ait Olduğu Bina
                </label>
                <select
                  value={formData.buildingId}
                  onChange={e => {
                    const bId = e.target.value;
                    const b = buildings.find(item => item.id === bId);
                    setFormData({
                      ...formData,
                      buildingId: bId,
                      buildingName: b ? b.name : ''
                    });
                  }}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-input)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {buildings.map(b => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Demirbaş Adı *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Yolcu Asansörü A Blok"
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
                    <option value="Asansör">Asansör</option>
                    <option value="Jeneratör">Jeneratör</option>
                    <option value="Yangın Söndürme">Yangın Söndürme</option>
                    <option value="Tesisat/Hidrofor">Tesisat/Hidrofor</option>
                    <option value="Güvenlik/Kamera">Güvenlik/Kamera</option>
                    <option value="Çatı/İzolasyon">Çatı/İzolasyon</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Marka & Model
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: KONE MonoSpace"
                    value={formData.brand}
                    onChange={e => setFormData({ ...formData, brand: e.target.value })}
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
                    Bulunduğu Konum
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Bodrum Kat Pano Odası"
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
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
                    Sonraki Bakım Tarihi *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.nextMaintenanceDate}
                    onChange={e => setFormData({ ...formData, nextMaintenanceDate: e.target.value })}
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
                    Bakım Periyodu (Ay)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.maintenanceIntervalMonths}
                    onChange={e =>
                      setFormData({ ...formData, maintenanceIntervalMonths: parseInt(e.target.value) || 1 })
                    }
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
                    Sözleşme Bitiş Tarihi
                  </label>
                  <input
                    type="date"
                    value={formData.contractExpiryDate}
                    onChange={e => setFormData({ ...formData, contractExpiryDate: e.target.value })}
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
                    Yetkili Servis Tel
                  </label>
                  <input
                    type="text"
                    placeholder="0532..."
                    value={formData.technicianPhone}
                    onChange={e => setFormData({ ...formData, technicianPhone: e.target.value })}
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

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Yetkili Firma / Usta Adı
                </label>
                <input
                  type="text"
                  placeholder="Örn: KONE Yetkili Servis"
                  value={formData.technicianName}
                  onChange={e => setFormData({ ...formData, technicianName: e.target.value })}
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
                  onClick={() => setIsAddAssetModalOpen(false)}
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
