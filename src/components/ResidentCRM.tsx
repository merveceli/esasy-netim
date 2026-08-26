import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import type { CRMStatus, PriorityLevel, ResidentRequest } from '../types/portal';
import {
  MessageSquare,
  Plus,
  Clock,
  CheckCircle2,
  PhoneCall,
  Wrench,
  User,
  Trash2,
  MessageCircle
} from 'lucide-react';

export const ResidentCRM: React.FC = () => {
  const {
    requests,
    buildings,
    searchQuery,
    addRequest,
    updateRequestStatus,
    deleteRequest,
    isAddRequestModalOpen,
    setIsAddRequestModalOpen
  } = usePortal();

  const [formData, setFormData] = useState({
    buildingId: buildings[0]?.id || '',
    buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
    flatNo: '',
    residentName: '',
    residentPhone: '',
    category: 'Arıza' as ResidentRequest['category'],
    title: '',
    description: '',
    priority: 'Orta' as PriorityLevel,
    status: 'Bekliyor' as CRMStatus,
    notes: ''
  });

  const getStatusBadge = (status: CRMStatus) => {
    switch (status) {
      case 'Bekliyor':
        return (
          <span className="badge badge-upcoming" style={{ fontSize: '0.8rem' }}>
            <Clock size={13} /> Bekliyor
          </span>
        );
      case 'Usta Arandı':
        return (
          <span
            className="badge"
            style={{
              backgroundColor: 'rgba(59, 130, 246, 0.15)',
              color: '#60a5fa',
              border: '1px solid rgba(59, 130, 246, 0.3)',
              fontSize: '0.8rem'
            }}
          >
            <PhoneCall size={13} /> Usta Arandı
          </span>
        );
      case 'İşlemde':
        return (
          <span
            className="badge"
            style={{
              backgroundColor: 'rgba(139, 92, 246, 0.15)',
              color: '#c084fc',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              fontSize: '0.8rem'
            }}
          >
            <Wrench size={13} /> İşlemde
          </span>
        );
      case 'Çözüldü':
        return (
          <span className="badge badge-normal" style={{ fontSize: '0.8rem' }}>
            <CheckCircle2 size={13} /> Çözüldü
          </span>
        );
      default:
        return null;
    }
  };

  const getPriorityBadge = (priority: PriorityLevel) => {
    if (priority === 'Acil') {
      return (
        <span className="badge badge-overdue" style={{ fontSize: '0.72rem' }}>
          🚨 ACİL
        </span>
      );
    }
    if (priority === 'Yüksek') {
      return (
        <span className="badge badge-upcoming" style={{ fontSize: '0.72rem' }}>
          ⚡ Yüksek
        </span>
      );
    }
    return (
      <span
        style={{
          fontSize: '0.72rem',
          color: 'var(--text-secondary)',
          background: 'var(--bg-input)',
          padding: '2px 8px',
          borderRadius: 'var(--radius-full)'
        }}
      >
        {priority}
      </span>
    );
  };

  const filteredRequests = requests.filter(r => {
    const query = searchQuery.toLowerCase();
    return (
      !query ||
      r.title.toLowerCase().includes(query) ||
      r.buildingName.toLowerCase().includes(query) ||
      r.residentName.toLowerCase().includes(query) ||
      r.flatNo.toLowerCase().includes(query) ||
      r.description.toLowerCase().includes(query)
    );
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.residentName || !formData.flatNo) {
      alert('Lütfen talep başlığı, sakin adı ve daire numarasını doldurunuz.');
      return;
    }

    const b = buildings.find(item => item.id === formData.buildingId);
    addRequest({
      ...formData,
      buildingName: b ? b.name : formData.buildingName
    });

    setIsAddRequestModalOpen(false);
    setFormData({
      buildingId: buildings[0]?.id || '',
      buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
      flatNo: '',
      residentName: '',
      residentPhone: '',
      category: 'Arıza',
      title: '',
      description: '',
      priority: 'Orta',
      status: 'Bekliyor',
      notes: ''
    });
  };

  const sendWhatsAppStatusUpdate = (req: ResidentRequest) => {
    const text = `Sayın ${req.residentName} (${req.buildingName} ${req.flatNo}),\n\n"${req.title}" konulu talebinizin durumu: *${req.status.toUpperCase()}* olarak güncellenmiştir.\n\nAtanan Yetkili: ${req.assignedCraftsmanName || 'Bina Yönetimi'}\nNot: ${req.notes || 'Gelişmeler tarafınıza aktarılacaktır.'}\n\nİyi günler dileriz.`;
    const cleanPhone = req.residentPhone.replace(/\D/g, '');
    const fullPhone = cleanPhone.startsWith('90') ? cleanPhone : '90' + cleanPhone;
    window.open(`https://wa.me/${fullPhone}?text=${encodeURIComponent(text)}`, '_blank');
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
            Sakin Talep & Arıza Takip Paneli (Mini CRM) ({filteredRequests.length})
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Sakinlerden gelen şikayet, arıza ve isteklerin adım adım takibi.
          </p>
        </div>

        <button
          onClick={() => setIsAddRequestModalOpen(true)}
          className="touch-btn touch-btn-primary"
          style={{ minHeight: '42px', padding: '0 16px', fontSize: '0.88rem' }}
        >
          <Plus size={18} /> Yeni Sakin Talebi Ekle
        </button>
      </div>

      {filteredRequests.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
          <MessageSquare size={40} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
          <p style={{ fontSize: '1rem', fontWeight: 600 }}>Kayıtlı sakin talebi bulunmuyor.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '16px' }}>
          {filteredRequests.map(req => (
            <div
              key={req.id}
              className="glass-card"
              style={{
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderLeft:
                  req.status === 'Bekliyor'
                    ? '4px solid var(--accent-warning)'
                    : req.status === 'Çözüldü'
                    ? '4px solid var(--accent-success)'
                    : '4px solid var(--accent-primary)'
              }}
            >
              <div>
                {/* Header: Building + Status */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                      {req.buildingName}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>• {req.flatNo}</span>
                  </div>
                  {getStatusBadge(req.status)}
                </div>

                {/* Title & Priority */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, margin: 0 }}>{req.title}</h3>
                  {getPriorityBadge(req.priority)}
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                  {req.description}
                </p>

                {/* Resident Details */}
                <div
                  style={{
                    background: 'var(--bg-input)',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    marginBottom: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                      <User size={13} color="var(--accent-primary)" /> {req.residentName}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{req.createdAt}</span>
                  </div>
                  {req.assignedCraftsmanName && (
                    <div style={{ color: 'var(--accent-purple)', fontSize: '0.75rem', marginTop: '4px', fontWeight: 600 }}>
                      👨‍🔧 Atanan Usta: {req.assignedCraftsmanName}
                    </div>
                  )}
                </div>
              </div>

              {/* Status Switcher & Actions */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Durum Değiştir:
                </label>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '10px' }}>
                  {(['Bekliyor', 'Usta Arandı', 'İşlemde', 'Çözüldü'] as CRMStatus[]).map(st => (
                    <button
                      key={st}
                      onClick={() => updateRequestStatus(req.id, st)}
                      style={{
                        flex: 1,
                        padding: '6px 2px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        borderRadius: 'var(--radius-sm)',
                        border: req.status === st ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                        backgroundColor: req.status === st ? 'var(--accent-primary)' : 'var(--bg-input)',
                        color: req.status === st ? '#ffffff' : 'var(--text-secondary)',
                        cursor: 'pointer'
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => sendWhatsAppStatusUpdate(req)}
                    className="touch-btn touch-btn-whatsapp"
                    style={{ flex: 1, minHeight: '38px', fontSize: '0.8rem' }}
                    title="Sakin WhatsApp Bilgilendirmesi At"
                  >
                    <MessageCircle size={15} /> Sakine Bildir
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm('Bu talep silinecektir.')) deleteRequest(req.id);
                    }}
                    className="touch-btn touch-btn-secondary"
                    style={{ minHeight: '38px', padding: '0 10px', color: 'var(--accent-danger)' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD REQUEST MODAL */}
      {isAddRequestModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddRequestModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Yeni Sakin Talebi / Arıza Kaydı</h3>
              <button
                onClick={() => setIsAddRequestModalOpen(false)}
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
                    Sakin Adı Soyadı *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Burak Demir"
                    value={formData.residentName}
                    onChange={e => setFormData({ ...formData, residentName: e.target.value })}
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
                    Daire No / Kat *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Daire 14 (Kat 3)"
                    value={formData.flatNo}
                    onChange={e => setFormData({ ...formData, flatNo: e.target.value })}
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
                    Sakin Telefonu
                  </label>
                  <input
                    type="text"
                    placeholder="0532..."
                    value={formData.residentPhone}
                    onChange={e => setFormData({ ...formData, residentPhone: e.target.value })}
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
                    Öncelik Derecesi
                  </label>
                  <select
                    value={formData.priority}
                    onChange={e => setFormData({ ...formData, priority: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-color)',
                      background: 'var(--bg-input)',
                      color: 'var(--text-primary)'
                    }}
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Orta">Orta</option>
                    <option value="Yüksek">Yüksek</option>
                    <option value="Acil">Acil</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Talep Başlığı *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Merdiven otomatı yanmıyor"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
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
                  Talep Detayı
                </label>
                <textarea
                  rows={3}
                  placeholder="Şikayet veya arıza detayları..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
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
                  onClick={() => setIsAddRequestModalOpen(false)}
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
