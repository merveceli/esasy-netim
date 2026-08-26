import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Sparkles, RefreshCw, Key } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const DEFAULT_GEMINI_KEY = (import.meta as any).env?.VITE_GEMINI_API_KEY || '';

export const AIAssistantWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('esas_gemini_api_key') || DEFAULT_GEMINI_KEY;
  });
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'ai',
      text: 'Merhaba! Ben Esas Profesyonel Yönetim Yapay Zeka Müzakere Asistanıyım. 🏢\n\nSahada ustalarla, kamera/asansör firmalarıyla pazarlık yaparken veya sorun yaşadığınızda bana sorabilirsiniz. Karşı tarafı ikna edecek profesyonel mesajlar hazırlarım.',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const saveApiKey = (key: string) => {
    const trimmed = key.trim();
    setApiKey(trimmed);
    localStorage.setItem('esas_gemini_api_key', trimmed);
    setShowKeyInput(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userText = inputMessage.trim();
    const userMsg: ChatMessage = {
      id: 'usr-' + Date.now(),
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Call Google Gemini API
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `Sen "Esas Profesyonel Yönetim" firmasının kıdemli saha müzakere uzmanı ve bina yönetim danışmanısın. Kullanıcı bir bina yöneticisidir. Sahada ustalarla, tedarikçilerle (kamera, asansör, hidrofor vb.) veya sakinlerle görüşürken ona rehberlik et. Karşı tarafı ikna edecek net, profesyonel, hukuki ve kurumsal cevaplar ve WhatsApp mesaj şablonları öner.
                    
Kullanıcının Sorusu / Durumu:
${userText}`
                  }
                ]
              }
            ]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error?.message || 'Gemini API yanıt vermedi.');
      }

      const aiReplyText =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        'Yanıt alınamadı. Lütfen tekrar deneyin.';

      const aiMsg: ChatMessage = {
        id: 'ai-' + Date.now(),
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Gemini AI Error:', err);
      setMessages(prev => [
        ...prev,
        {
          id: 'err-' + Date.now(),
          sender: 'ai',
          text: `⚠️ Bağlantı Hatası: ${err.message || 'API isteği başarısız oldu.'}\n\nLütfen API Key'inizi kontrol edin.`,
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(o => !o)}
        style={{
          position: 'fixed',
          bottom: '84px',
          right: '18px',
          zIndex: 400,
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
          color: '#ffffff',
          border: 'none',
          boxShadow: '0 6px 20px rgba(139, 92, 246, 0.45)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.2s ease'
        }}
        title="Esas AI Müzakere Asistanı"
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.08)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
      >
        {isOpen ? <X size={26} /> : <Bot size={28} />}
      </button>

      {/* Floating Chat Modal */}
      {isOpen && (
        <div
          className="glass-card"
          style={{
            position: 'fixed',
            bottom: '148px',
            right: '18px',
            zIndex: 400,
            width: 'min(380px, calc(100vw - 36px))',
            height: '500px',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            borderRadius: 'var(--radius-lg)',
            boxShadow: '0 12px 35px rgba(0, 0, 0, 0.5)',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-surface)',
            animation: 'slideUp 0.25s ease'
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '12px 16px',
              background: 'linear-gradient(135deg, #7c3aed 0%, #4c1d95 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Sparkles size={18} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, margin: 0, lineHeight: 1.1 }}>
                  ESAS AI ASİSTAN
                </h4>
                <span style={{ fontSize: '0.68rem', opacity: 0.85 }}>Saha Müzakere Danışmanı (Gemini)</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                onClick={() => setShowKeyInput(k => !k)}
                style={{ background: 'none', border: 'none', color: '#fff', opacity: 0.8, cursor: 'pointer', padding: '4px' }}
                title="API Anahtarı Ayarla"
              >
                <Key size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{ background: 'none', border: 'none', color: '#fff', opacity: 0.8, cursor: 'pointer', padding: '4px' }}
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* API Key Modal Bar */}
          {showKeyInput && (
            <div style={{ padding: '10px 12px', background: 'var(--bg-input)', borderBottom: '1px solid var(--border-color)', display: 'flex', gap: '6px' }}>
              <input
                type="password"
                placeholder="Gemini API Key..."
                defaultValue={apiKey}
                onKeyDown={e => {
                  if (e.key === 'Enter') saveApiKey((e.target as HTMLInputElement).value);
                }}
                style={{
                  flex: 1,
                  fontSize: '0.78rem',
                  padding: '6px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--border-color)',
                  background: 'var(--bg-surface)',
                  color: 'var(--text-primary)'
                }}
              />
              <button
                onClick={e => {
                  const input = (e.currentTarget.previousElementSibling as HTMLInputElement).value;
                  saveApiKey(input);
                }}
                className="touch-btn touch-btn-primary"
                style={{ minHeight: '30px', padding: '0 10px', fontSize: '0.75rem' }}
              >
                Kaydet
              </button>
            </div>
          )}

          {/* Messages Feed */}
          <div
            style={{
              flex: 1,
              padding: '14px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: 'var(--bg-primary)'
            }}
          >
            {messages.map(m => {
              const isAi = m.sender === 'ai';
              return (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isAi ? 'flex-start' : 'flex-end',
                    maxWidth: '88%',
                    alignSelf: isAi ? 'flex-start' : 'flex-end'
                  }}
                >
                  <div
                    style={{
                      padding: '10px 14px',
                      borderRadius: isAi ? '14px 14px 14px 2px' : '14px 14px 2px 14px',
                      background: isAi ? 'var(--bg-surface)' : 'var(--accent-primary)',
                      color: isAi ? 'var(--text-primary)' : '#ffffff',
                      border: isAi ? '1px solid var(--border-color)' : 'none',
                      fontSize: '0.84rem',
                      lineHeight: 1.45,
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {m.text}
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '3px', padding: '0 4px' }}>
                    {m.timestamp}
                  </span>
                </div>
              );
            })}

            {isLoading && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '0.8rem', padding: '6px' }}>
                <RefreshCw size={14} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                <span>Yapay zeka yanıt oluşturuyor...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSendMessage}
            style={{
              padding: '10px 12px',
              background: 'var(--bg-surface)',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              gap: '8px',
              alignItems: 'center'
            }}
          >
            <input
              type="text"
              placeholder="Saha sorununu veya pazarlık konusunu yazın..."
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '9px 12px',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-color)',
                background: 'var(--bg-input)',
                color: 'var(--text-primary)',
                fontSize: '0.84rem'
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="touch-btn touch-btn-purple"
              style={{ minHeight: '38px', width: '38px', padding: 0, borderRadius: 'var(--radius-md)', opacity: !inputMessage.trim() ? 0.5 : 1 }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
