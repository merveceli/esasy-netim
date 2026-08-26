import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { StickyNote, Plus, Check, Trash2, Mic, MicOff } from 'lucide-react';

export const DailyNotesWidget: React.FC = () => {
  const { dailyNotes, addDailyNote, toggleDailyNote, deleteDailyNote, buildings, addToast } = usePortal();

  const [content, setContent] = useState('');
  const [priority, setPriority] = useState<'Normal' | 'Önemli' | 'Acil'>('Normal');
  const [buildingName, setBuildingName] = useState(buildings[0]?.name || 'Genel Bina');
  const [isListening, setIsListening] = useState(false);

  const startVoiceInput = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      addToast('error', 'Sesli Not Desteklenmiyor', 'Tarayıcınız sesle yazma özelliğini desteklemiyor. Lütfen Chrome, Edge veya Safari kullanın.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'tr-TR';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        addToast('info', 'Mikrofon Açıldı 🎤', 'Dinleniyor... Lütfen konuşun.');
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setContent(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
        addToast('success', 'Ses Not Edildi 📝', `"${transcript}"`);
      };

      recognition.onerror = (err: any) => {
        console.error('Speech recognition error', err);
        setIsListening(false);
        if (err.error === 'not-allowed') {
          addToast('error', 'Mikrofon İzni Engellendi 🚫', 'Lütfen tarayıcı adres çubuğundaki kilit/mikrofon simgesine basıp izin verin.');
        } else {
          addToast('warning', 'Ses Algılanamadı', `Lütfen tekrar deneyin (${err.error || 'Bilinmeyen hata'})`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e: any) {
      console.error(e);
      setIsListening(false);
      addToast('error', 'Mikrofon Hatası', 'Mikrofon başlatılamadı. İzinlerinizi kontrol edin.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    addDailyNote({
      content: content.trim(),
      priority,
      buildingName
    });

    setContent('');
  };

  const getPriorityBadge = (p: 'Normal' | 'Önemli' | 'Acil') => {
    if (p === 'Acil') {
      return (
        <span className="badge badge-overdue" style={{ fontSize: '0.72rem' }}>
          🚨 Acil
        </span>
      );
    }
    if (p === 'Önemli') {
      return (
        <span className="badge badge-upcoming" style={{ fontSize: '0.72rem' }}>
          ⚡ Önemli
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
        Normal
      </span>
    );
  };

  return (
    <div className="glass-card" style={{ padding: '20px', marginBottom: '24px' }}>
      {/* Title */}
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
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f59e0b'
            }}
          >
            <StickyNote size={22} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>
              ⚡ Hızlı Günlük Not Al ({dailyNotes.length})
            </h3>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
              Klavye ile yazın veya mikrofondan sesli konuşarak not alın.
            </p>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <input
            type="text"
            required
            placeholder={isListening ? '🎤 Dinleniyor... Lütfen Türkçe konuşun...' : "Hızlı bir not yazın veya sesli söyleyin..."}
            value={content}
            onChange={e => setContent(e.target.value)}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              border: isListening ? '2px solid var(--accent-danger)' : '1px solid var(--border-color)',
              background: 'var(--bg-input)',
              color: 'var(--text-primary)',
              fontSize: '0.9rem'
            }}
          />

          {/* Voice Microphone Button */}
          <button
            type="button"
            onClick={startVoiceInput}
            className={`touch-btn ${isListening ? 'touch-btn-danger' : 'touch-btn-secondary'}`}
            style={{ minHeight: '42px', padding: '0 12px' }}
            title="Mikrofondan Sesle Konuşarak Yaz"
          >
            {isListening ? <MicOff size={18} /> : <Mic size={18} color="var(--accent-primary)" />}
          </button>

          <button type="submit" className="touch-btn touch-btn-primary" style={{ minHeight: '42px', padding: '0 18px' }}>
            <Plus size={18} /> Ekle
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Öncelik:</span>
            {(['Normal', 'Önemli', 'Acil'] as const).map(p => (
              <button
                key={p}
                type="button"
                onClick={() => setPriority(p)}
                style={{
                  padding: '3px 10px',
                  fontSize: '0.75rem',
                  borderRadius: 'var(--radius-full)',
                  border: priority === p ? '1px solid var(--accent-primary)' : '1px solid var(--border-color)',
                  backgroundColor: priority === p ? 'var(--accent-primary)' : 'var(--bg-input)',
                  color: priority === p ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Bina:</span>
            <select
              value={buildingName}
              onChange={e => setBuildingName(e.target.value)}
              style={{
                padding: '4px 8px',
                fontSize: '0.75rem',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)'
              }}
            >
              <option value="Genel Bina">Genel / Tüm Binalar</option>
              {buildings.map(b => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </form>

      {/* Notes List */}
      {dailyNotes.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          Henüz kayıtlı günlük not bulunmuyor.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '280px', overflowY: 'auto' }}>
          {dailyNotes.map(note => (
            <div
              key={note.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                background: note.isDone ? 'rgba(255, 255, 255, 0.02)' : 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                opacity: note.isDone ? 0.6 : 1
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                <button
                  onClick={() => toggleDailyNote(note.id)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: note.isDone ? 'none' : '2px solid var(--border-color)',
                    backgroundColor: note.isDone ? 'var(--accent-success)' : 'transparent',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0
                  }}
                >
                  {note.isDone && <Check size={14} />}
                </button>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      textDecoration: note.isDone ? 'line-through' : 'none',
                      color: note.isDone ? 'var(--text-muted)' : 'var(--text-primary)'
                    }}
                  >
                    {note.content}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', gap: '8px' }}>
                    <span>📅 {note.date} - {note.time}</span>
                    {note.buildingName && <span>• 🏢 {note.buildingName}</span>}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {getPriorityBadge(note.priority)}
                <button
                  onClick={() => deleteDailyNote(note.id)}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-danger)', cursor: 'pointer', padding: '4px' }}
                  title="Notu Sil"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
