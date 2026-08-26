import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarView: React.FC = () => {
  const { assets } = usePortal();
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // August 2026

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthNames = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Map assets by maintenance date
  const getAssetsForDay = (dayNumber: number) => {
    const formattedDay = String(dayNumber).padStart(2, '0');
    const formattedMonth = String(currentDate.getMonth() + 1).padStart(2, '0');
    const targetDateStr = `${currentDate.getFullYear()}-${formattedMonth}-${formattedDay}`;

    return assets.filter(a => a.nextMaintenanceDate === targetDateStr);
  };

  return (
    <div>
      {/* Title & Navigation */}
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
            🗓️ İnteraktif Bakım & Sözleşme Ajandası Takvimi
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Görsel takvim üzerinde gün gün planlanmış bakımlar ve son tarihler.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={handlePrevMonth} className="touch-btn touch-btn-secondary" style={{ minHeight: '38px', padding: '0 10px' }}>
            <ChevronLeft size={18} />
          </button>
          <span style={{ fontSize: '1rem', fontWeight: 700, minWidth: '130px', textAlign: 'center' }}>
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </span>
          <button onClick={handleNextMonth} className="touch-btn touch-btn-secondary" style={{ minHeight: '38px', padding: '0 10px' }}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="glass-card" style={{ padding: '16px' }}>
        {/* Days of Week Header */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', fontWeight: 700, fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
          <div>Paz</div>
          <div>Pzt</div>
          <div>Sal</div>
          <div>Çar</div>
          <div>Per</div>
          <div>Cum</div>
          <div>Cmt</div>
        </div>

        {/* Calendar Days */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '6px' }}>
          {/* Empty cells before month start */}
          {[...Array((firstDayOfWeek + 6) % 7)].map((_, i) => (
            <div key={`empty-${i}`} style={{ minHeight: '80px', background: 'transparent' }} />
          ))}

          {/* Days of Month */}
          {[...Array(daysInMonth)].map((_, i) => {
            const dayNum = i + 1;
            const dayAssets = getAssetsForDay(dayNum);
            const hasOverdue = dayAssets.some(a => a.status === 'OVERDUE');

            return (
              <div
                key={dayNum}
                style={{
                  minHeight: '85px',
                  padding: '6px',
                  borderRadius: 'var(--radius-sm)',
                  background: dayAssets.length > 0 ? (hasOverdue ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)') : 'var(--bg-input)',
                  border: dayAssets.length > 0 ? (hasOverdue ? '1px solid var(--accent-danger)' : '1px solid var(--accent-primary)') : '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {dayNum}
                </div>

                {dayAssets.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    {dayAssets.map(a => (
                      <div
                        key={a.id}
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          padding: '2px 4px',
                          borderRadius: '3px',
                          backgroundColor: a.status === 'OVERDUE' ? 'var(--accent-danger)' : a.status === 'UPCOMING' ? 'var(--accent-warning)' : 'var(--accent-primary)',
                          color: '#ffffff',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                        title={`${a.name} (${a.buildingName})`}
                      >
                        {a.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
