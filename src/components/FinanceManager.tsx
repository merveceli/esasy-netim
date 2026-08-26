import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import type { FeePayment, Expense } from '../types/portal';
import { TrendingDown, CheckCircle, Clock, MessageCircle, Plus, Trash2 } from 'lucide-react';

export const FinanceManager: React.FC = () => {
  const { fees, expenses, buildings, toggleFeePayment, addExpense, deleteExpense, searchQuery } = usePortal();

  const [activeSubTab, setActiveSubTab] = useState<'fees' | 'expenses'>('fees');
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState(false);

  const [expenseFormData, setExpenseFormData] = useState({
    buildingId: buildings[0]?.id || '',
    buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
    category: 'Asansör' as Expense['category'],
    title: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    receiptNo: '',
    notes: ''
  });

  // Financial Stats
  const totalCollectedFees = fees.filter(f => f.isPaid).reduce((sum, f) => sum + f.amount, 0);
  const totalUnpaidFees = fees.filter(f => !f.isPaid).reduce((sum, f) => sum + f.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netVaultBalance = totalCollectedFees - totalExpenses;

  const filteredFees = fees.filter(f => {
    const q = searchQuery.toLowerCase();
    return (
      !q ||
      f.residentName.toLowerCase().includes(q) ||
      f.buildingName.toLowerCase().includes(q) ||
      f.flatNo.toLowerCase().includes(q)
    );
  });

  const filteredExpenses = expenses.filter(e => {
    const q = searchQuery.toLowerCase();
    return (
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.buildingName.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );
  });

  const sendWhatsAppFeeReminder = (f: FeePayment) => {
    const text = `Sayın ${f.residentName} (${f.buildingName} ${f.flatNo}),\n\n${f.monthPeriod} ayı bina aidat ödemeniz (${f.amount.toLocaleString('tr-TR')} ₺) henüz tamamlanmamıştır.\n\nSon ödeme tarihi: ${f.dueDate}\n\nÖdemenizin bina hesabına yatırılmasını rica ederiz.\nBina Yönetimi`;
    const cleanPhone = f.residentPhone.replace(/\D/g, '');
    const fullPhone = cleanPhone.startsWith('90') ? cleanPhone : '90' + cleanPhone;
    window.open(`https://wa.me/${fullPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseFormData.title || expenseFormData.amount <= 0) {
      alert('Lütfen harcama başlığı ve geçerli bir tutar giriniz.');
      return;
    }

    const b = buildings.find(item => item.id === expenseFormData.buildingId);
    addExpense({
      ...expenseFormData,
      buildingName: b ? b.name : expenseFormData.buildingName
    });

    setIsAddExpenseModalOpen(false);
    setExpenseFormData({
      buildingId: buildings[0]?.id || '',
      buildingName: buildings[0]?.name || 'Kardelen Evleri A Blok',
      category: 'Asansör',
      title: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      receiptNo: '',
      notes: ''
    });
  };

  return (
    <div>
      {/* Title */}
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
            💰 Aidat & Gelir-Gider Kasa Takip Modülü
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Daire aidat alacakları, geciken ödemeler ve bina harcama kasası.
          </p>
        </div>

        <button
          onClick={() => setIsAddExpenseModalOpen(true)}
          className="touch-btn touch-btn-primary"
          style={{ minHeight: '42px', padding: '0 16px', fontSize: '0.88rem' }}
        >
          <Plus size={18} /> Yeni Harcama Kaydı Ekle
        </button>
      </div>

      {/* Financial Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
          marginBottom: '20px'
        }}
      >
        <div className="glass-card" style={{ padding: '16px' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            Net Kasa Bakiyesi
          </span>
          <div
            style={{
              fontSize: '1.6rem',
              fontWeight: 800,
              marginTop: '4px',
              color: netVaultBalance >= 0 ? 'var(--accent-success)' : 'var(--accent-danger)'
            }}
          >
            {netVaultBalance.toLocaleString('tr-TR')} ₺
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Toplanan Aidat - Harcamalar</div>
        </div>

        <div className="glass-card" style={{ padding: '16px' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--accent-success)', fontWeight: 600 }}>
            Toplanan Aidatlar (Tahsil Edilen)
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: 'var(--accent-success)' }}>
            {totalCollectedFees.toLocaleString('tr-TR')} ₺
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Kasaya giren toplam nakit</div>
        </div>

        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--accent-warning)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--accent-warning)', fontWeight: 600 }}>
            Bekleyen / Geciken Aidat
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: 'var(--accent-warning)' }}>
            {totalUnpaidFees.toLocaleString('tr-TR')} ₺
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tahsil edilecek alacak</div>
        </div>

        <div className="glass-card" style={{ padding: '16px', borderLeft: '4px solid var(--accent-danger)' }}>
          <span style={{ fontSize: '0.78rem', color: 'var(--accent-danger)', fontWeight: 600 }}>
            Toplam Bina Harcaması
          </span>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '4px', color: 'var(--accent-danger)' }}>
            {totalExpenses.toLocaleString('tr-TR')} ₺
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Kasadan çıkan masraflar</div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <button
          onClick={() => setActiveSubTab('fees')}
          style={{
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            border: activeSubTab === 'fees' ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
            backgroundColor: activeSubTab === 'fees' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeSubTab === 'fees' ? '#ffffff' : 'var(--text-primary)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer'
          }}
        >
          💳 Daire Aidat Ödeme Matrisi ({fees.length})
        </button>

        <button
          onClick={() => setActiveSubTab('expenses')}
          style={{
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            border: activeSubTab === 'expenses' ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
            backgroundColor: activeSubTab === 'expenses' ? 'var(--accent-primary)' : 'var(--bg-card)',
            color: activeSubTab === 'expenses' ? '#ffffff' : 'var(--text-primary)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer'
          }}
        >
          🧾 Bina Harcama Kasası ({expenses.length})
        </button>
      </div>

      {/* FEES MATRIX */}
      {activeSubTab === 'fees' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '14px' }}>
          {filteredFees.map(f => (
            <div
              key={f.id}
              className="glass-card"
              style={{
                padding: '16px',
                borderLeft: f.isPaid ? '4px solid var(--accent-success)' : '4px solid var(--accent-warning)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                  {f.buildingName} • {f.flatNo}
                </span>
                {f.isPaid ? (
                  <span className="badge badge-normal"><CheckCircle size={12} /> ÖDENDİ</span>
                ) : (
                  <span className="badge badge-upcoming"><Clock size={12} /> BEKLEYEN BORÇ</span>
                )}
              </div>

              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0 0 4px 0' }}>{f.residentName}</h4>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
                {f.amount.toLocaleString('tr-TR')} ₺ <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-secondary)' }}>({f.monthPeriod})</span>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                <button
                  onClick={() => toggleFeePayment(f.id)}
                  className={`touch-btn ${f.isPaid ? 'touch-btn-secondary' : 'touch-btn-success'}`}
                  style={{ flex: 1, minHeight: '38px', fontSize: '0.8rem' }}
                >
                  {f.isPaid ? 'Ödenmedi Yap' : 'Ödendi İşaretle'}
                </button>

                {!f.isPaid && (
                  <button
                    onClick={() => sendWhatsAppFeeReminder(f)}
                    className="touch-btn touch-btn-whatsapp"
                    style={{ minHeight: '38px', padding: '0 12px', fontSize: '0.8rem' }}
                    title="WhatsApp Borç Hatırlatması At"
                  >
                    <MessageCircle size={15} /> Hatırlat
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EXPENSES LIST */}
      {activeSubTab === 'expenses' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filteredExpenses.map(exp => (
            <div
              key={exp.id}
              className="glass-card"
              style={{
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'rgba(239, 68, 68, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-danger)'
                  }}
                >
                  <TrendingDown size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
                    {exp.buildingName} • {exp.category}
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, margin: 0 }}>{exp.title}</h4>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>📅 {exp.date} {exp.receiptNo && `• Makbuz: ${exp.receiptNo}`}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-danger)' }}>
                  -{exp.amount.toLocaleString('tr-TR')} ₺
                </div>
                <button
                  onClick={() => {
                    if (window.confirm('Bu harcama kaydı silinecektir.')) deleteExpense(exp.id);
                  }}
                  style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD EXPENSE MODAL */}
      {isAddExpenseModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddExpenseModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Yeni Bina Harcama Kaydı Ekle</h3>
              <button onClick={() => setIsAddExpenseModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                ✕
              </button>
            </div>

            <form onSubmit={handleExpenseSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                  Ait Olduğu Bina
                </label>
                <select
                  value={expenseFormData.buildingId}
                  onChange={e => {
                    const bId = e.target.value;
                    const b = buildings.find(item => item.id === bId);
                    setExpenseFormData({
                      ...expenseFormData,
                      buildingId: bId,
                      buildingName: b ? b.name : ''
                    });
                  }}
                  style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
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
                    Harcama Başlığı *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Asansör periyodik bakım faturası"
                    value={expenseFormData.title}
                    onChange={e => setExpenseFormData({ ...expenseFormData, title: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Harcama Tutarı (TL) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Örn: 3500"
                    value={expenseFormData.amount || ''}
                    onChange={e => setExpenseFormData({ ...expenseFormData, amount: parseFloat(e.target.value) || 0 })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Harcama Kategorisi
                  </label>
                  <select
                    value={expenseFormData.category}
                    onChange={e => setExpenseFormData({ ...expenseFormData, category: e.target.value as any })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  >
                    <option value="Asansör">Asansör</option>
                    <option value="Elektrik Faturası">Elektrik Faturası</option>
                    <option value="Su Faturası">Su Faturası</option>
                    <option value="Personel Maaşı">Personel Maaşı</option>
                    <option value="Temizlik Malzemesi">Temizlik Malzemesi</option>
                    <option value="Peyzaj">Peyzaj</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: '4px' }}>
                    Tarih
                  </label>
                  <input
                    type="date"
                    value={expenseFormData.date}
                    onChange={e => setExpenseFormData({ ...expenseFormData, date: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', background: 'var(--bg-input)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button type="button" onClick={() => setIsAddExpenseModalOpen(false)} className="touch-btn touch-btn-secondary">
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
