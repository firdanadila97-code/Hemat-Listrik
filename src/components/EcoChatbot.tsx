import { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Zap,
  RotateCcw,
  Loader2,
  AlertCircle,
  Minimize2,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface EcoChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'model',
    text: 'Halo! Saya EcoBot, asisten energi EcoVolt Indonesia. Tanyakan apa saja seputar cara memangkas tagihan listrik, simulasi panel surya atap, atau rekomendasi perangkat rumah pintar.',
  },
];

const QUICK_PROMPTS = [
  'Cara hemat listrik AC di rumah?',
  'Estimasi hemat Solar Panel 1.000 Wp?',
  'Produk terbaik untuk daya 1.300 VA?',
];

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ecovolt-${crypto.randomUUID().slice(0, 12)}`;
  }
  return `ecovolt-${Date.now().toString(36)}`;
}

function renderSafeMessageText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export function EcoChatbot({ isOpen, onToggle, onClose }: EcoChatbotProps) {
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorHint, setErrorHint] = useState<string | null>(null);
  const [noticeMsg, setNoticeMsg] = useState<string | null>(null);
  const [lastFailedText, setLastFailedText] = useState<string | null>(null);

  const scrollEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  const sendMessage = async (rawText: string, isRetry = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setErrorHint(null);
    setLastFailedText(null);
    setInputValue('');

    const baseMessages =
      isRetry && messages[messages.length - 1]?.role === 'user'
        ? messages.slice(0, -1)
        : messages;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...baseMessages, userMsg];
    setMessages(nextHistory);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sessionId,
          messages: nextHistory.map(({ role, text }) => ({ role, text })),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        error?: string;
        hint?: string;
        notice?: string;
      };

      if (!response.ok || !data.reply) {
        setErrorHint(data.hint ?? null);
        throw new Error(
          data.error || 'Gagal mendapatkan balasan dari server chatbot.'
        );
      }

      setNoticeMsg(data.notice ?? null);

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: 'model',
          text: data.reply as string,
        },
      ]);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Koneksi ke server chatbot terputus. Silakan coba lagi.';
      setErrorMsg(message);
      setLastFailedText(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleRetry = () => {
    if (!lastFailedText) return;
    void sendMessage(lastFailedText, true);
  };

  const handleResetChat = () => {
    setSessionId(createSessionId());
    setMessages(INITIAL_MESSAGES);
    setErrorMsg(null);
    setErrorHint(null);
    setNoticeMsg(null);
    setLastFailedText(null);
    setInputValue('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Open Chatbot Panel */}
      {isOpen && (
        <section
          aria-label="Chatbot Asisten Energi EcoBot"
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] h-[520px] max-h-[calc(100vh-7rem)] bg-white rounded-2xl border border-slate-200/90 shadow-[0_24px_60px_-18px_rgba(6,95,70,0.32)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#065F46] text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-xl bg-emerald-900 border border-emerald-700/80 flex items-center justify-center shrink-0">
                <Zap
                  className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]"
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <h2 className="text-sm font-bold text-white leading-tight truncate">
                  EcoBot Indonesia
                </h2>
                <p className="text-[11px] text-emerald-200 leading-tight truncate">
                  Asisten Hemat Listrik &amp; Panel Surya
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleResetChat}
                title="Mulai ulang percakapan"
                aria-label="Mulai ulang percakapan"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-200 hover:text-white hover:bg-emerald-800/80 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Tutup chatbot"
                aria-label="Tutup chatbot"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-emerald-200 hover:text-white hover:bg-emerald-800/80 transition-colors cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {noticeMsg && (
            <div
              role="status"
              className="px-3.5 py-2 bg-amber-50 border-b border-amber-200/80 text-[11px] text-amber-950 flex items-start justify-between gap-2 shrink-0"
            >
              <p className="leading-snug">{noticeMsg}</p>
              <button
                type="button"
                onClick={() => setNoticeMsg(null)}
                aria-label="Tutup pemberitahuan"
                className="text-amber-700 hover:text-amber-950 shrink-0 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Message List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F9FAFB]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? 'bg-[#065F46] text-white rounded-br-sm'
                        : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                    }`}
                  >
                    {renderSafeMessageText(msg.text)}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs text-slate-600 inline-flex items-center gap-2">
                  <Loader2
                    className="w-3.5 h-3.5 text-[#10B981] animate-spin"
                    aria-hidden="true"
                  />
                  <span>EcoBot sedang menyiapkan jawaban...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-950 flex items-start gap-2.5"
              >
                <AlertCircle
                  className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex-1">
                  <p className="font-semibold leading-relaxed">{errorMsg}</p>
                  {errorHint && (
                    <p className="mt-1 text-amber-900/85 leading-relaxed">
                      {errorHint}
                    </p>
                  )}
                  {lastFailedText && (
                    <button
                      type="button"
                      onClick={handleRetry}
                      className="mt-2 font-semibold text-[#065F46] hover:underline cursor-pointer"
                    >
                      Coba kirim ulang
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Quick Starter Questions (shown when conversation just started) */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-medium text-slate-500">
                  Pertanyaan cepat:
                </p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3.5 py-2 text-xs font-medium text-[#065F46] bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 rounded-xl transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200/80 flex items-center gap-2 shrink-0"
          >
            <label htmlFor="ecobot-input" className="sr-only">
              Tulis pertanyaan untuk EcoBot
            </label>
            <input
              ref={inputRef}
              id="ecobot-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              placeholder="Tulis pertanyaan hemat energi..."
              className="flex-1 px-3.5 py-2.5 text-sm bg-[#F9FAFB] border border-slate-200 focus:border-[#065F46] focus:bg-white focus:ring-2 focus:ring-emerald-500/15 rounded-xl outline-none transition-all disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              aria-label="Kirim pesan"
              className="w-10 h-10 rounded-xl bg-[#065F46] hover:bg-[#10B981] disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Chatbot Launcher Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Tutup chatbot EcoBot' : 'Buka chatbot EcoBot'}
        className="inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-[#065F46] hover:bg-[#10B981] text-white font-semibold text-sm shadow-[0_12px_30px_-10px_rgba(6,95,70,0.55)] active:scale-[0.98] transition-all duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
      >
        {isOpen ? (
          <>
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Tutup EcoBot</span>
          </>
        ) : (
          <>
            <MessageSquare
              className="w-4 h-4 text-[#F59E0B]"
              aria-hidden="true"
            />
            <span>Tanya EcoBot</span>
          </>
        )}
      </button>
    </div>
  );
}
