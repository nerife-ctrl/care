'use client';

import { useState, useEffect, useRef } from 'react';
import { getOrCreateSession, sendMessage, getSessionMessages } from '@/actions/chat';
import { ChatSender, ChatMessage } from '@prisma/client';
import { useTranslations } from 'next-intl';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from "next/image";
import { localizePath } from '@/i18n/config';
import { useCareiDict, useCareiLocale } from '@/i18n/useCareiDict';

function generateId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

interface ChatWidgetProps {
  enabled: boolean;
  storeName: string;
  storeIcon: string;
}

export default function ChatWidget({ enabled, storeName, storeIcon }: ChatWidgetProps) {
  const t = useTranslations('ChatWidget');
  const locale = useCareiLocale();
  const dict = useCareiDict();
  const [isOpen, setIsOpen] = useState(false);
  const [guestId, setGuestId] = useState<string>('');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const pathname = usePathname();
  const isCartDrawerOpen = useCartStore((state) => state.isOpen);
  const isWishlistDrawerOpen = useWishlistStore((state) => state.isOpen);
  const [newMessage, setNewMessage] = useState('');
  const [hasRegistered, setHasRegistered] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!enabled) return;

    const existingId = localStorage.getItem('chat_guest_id');
    const savedName = localStorage.getItem('chat_guest_name');
    const savedEmail = localStorage.getItem('chat_guest_email');

    if (existingId && savedName && savedEmail) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGuestId(existingId);
      setGuestName(savedName);
      setGuestEmail(savedEmail);
      setHasRegistered(true);
    }
  }, [enabled]);

  // Hydrate existing chat session ONLY when the user explicitly opens the widget
  useEffect(() => {
    if (!enabled || !isOpen || !hasRegistered || !guestId || sessionId) return;

    let cancelled = false;
    const initChat = async () => {
      try {
        const session = await getOrCreateSession(
          guestId,
          guestName || undefined,
          guestEmail || undefined
        );
        if (cancelled) return;
        setSessionId(session.id);
        const msgs = await getSessionMessages(session.id, guestId);
        if (!cancelled) {
          setMessages(msgs);
        }
      } catch (err) {
        console.error('Failed to init chat session:', err);
        if (!cancelled) setSessionId(null);
      }
    };

    initChat();
    return () => {
      cancelled = true;
    };
  }, [enabled, isOpen, hasRegistered, guestId, guestName, guestEmail, sessionId]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim()) return;

    const id = guestId || localStorage.getItem('chat_guest_id') || generateId();
    localStorage.setItem('chat_guest_id', id);
    localStorage.setItem('chat_guest_name', guestName);
    localStorage.setItem('chat_guest_email', guestEmail);
    setGuestId(id);
    setHasRegistered(true);

    try {
      const session = await getOrCreateSession(id, guestName, guestEmail);
      setSessionId(session.id);
      const msgs = await getSessionMessages(session.id, id);
      setMessages(msgs);
    } catch (err) {
      console.error('Failed to create session on register:', err);
      setSessionId(null);
      alert(t('connection_error'));
    }
  };

  // Polling for new messages when open (paused when tab is hidden)
  useEffect(() => {
    if (!isOpen || !sessionId || !guestId) return;

    const interval = setInterval(async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      const msgs = await getSessionMessages(sessionId, guestId);
      if (msgs.length > messages.length) {
        setMessages(msgs);
      }
    }, 20000); // Poll every 20 seconds while open and visible

    return () => clearInterval(interval);
  }, [isOpen, sessionId, messages.length, guestId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newMessage.trim() || !sessionId) return;

    const contentToSend = newMessage.trim();
    const tempMsg = {
      id: 'temp-' + Date.now(),
      sessionId,
      sender: ChatSender.CUSTOMER,
      content: contentToSend,
      createdAt: new Date(),
    } as ChatMessage;

    setMessages([...messages, tempMsg]);
    setNewMessage('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    let savedMsg: any = tempMsg;
    try {
      savedMsg = await sendMessage(sessionId, guestId, contentToSend);
    } catch (e) {
      console.error('Send message failed', e);
    }
    setMessages(prev => prev.map(m => m.id === tempMsg.id ? savedMsg : m));
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewMessage(e.target.value);
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!enabled || pathname?.startsWith('/admin')) return null;

  const isCheckoutOrCart = pathname?.includes('/checkout') || pathname?.includes('/cart');
  const isQuotePage = pathname?.includes('/demander-un-devis') || pathname?.includes('/devis');
  const isAnyDrawerOpen = isCartDrawerOpen || isWishlistDrawerOpen;

  let visibilityClasses = '';
  if (isAnyDrawerOpen) {
    visibilityClasses = 'hidden';
  } else if (isCheckoutOrCart) {
    visibilityClasses = 'hidden lg:block';
  }

  return (
    <div className={`fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 font-sans ${visibilityClasses}`}>
      {!isOpen && (
        <div className="flex flex-col items-end gap-2.5">
          {!isQuotePage && (
            <Link
              href={localizePath('/demander-un-devis', locale)}
              aria-label={dict.header.requestQuote}
              className="lg:hidden inline-flex items-center gap-1.5 h-11 px-3.5 rounded-2xl bg-[#0B1120] hover:bg-[#1e293b] text-white text-xs font-extrabold shadow-xl shadow-slate-950/30 ring-2 ring-white/90 border border-slate-700/80 transition-all active:scale-95"
            >
              <svg className="w-4 h-4 text-[#FB923C] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>{dict.backToTop.floatingQuoteLabel}</span>
            </Link>
          )}
          <button
            onClick={() => setIsOpen(true)}
            aria-label={t('open_chat') || "Ouvrir le chat"}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white shadow-xl shadow-orange-600/30 ring-2 ring-white/90 transition-all hover:scale-105 flex items-center justify-center relative cursor-pointer"
          >
            <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-emerald-400 ring-2 ring-white" />
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
            </svg>
          </button>
        </div>
      )}

      {isOpen && (
        <div className="bg-white w-[calc(100vw-2rem)] sm:w-96 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-slate-200" style={{ height: '500px', maxHeight: '78vh' }}>
          {/* Header */}
          <div className="bg-[#0B1120] p-4 text-white flex justify-between items-center border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1.5 flex items-center justify-center overflow-hidden ring-1 ring-white/15">
                {storeIcon ? (
                  <img src={storeIcon} alt={storeName || "Store"} className="w-full h-full object-contain" />
                ) : (
                  <span className="text-[#EA580C] font-bold text-xl">{storeName.charAt(0)}</span>
                )}
              </div>
              <div>
                <h3 className="font-bold leading-tight">{storeName}</h3>
                <p className="text-xs text-slate-300">{t('we_reply_quickly')}</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Fermer le chat" className="text-slate-300 hover:text-white transition cursor-pointer">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          {/* Body */}
          {!hasRegistered ? (
            <div className="flex-1 p-6 bg-slate-50 flex flex-col justify-center">
              <h4 className="font-bold text-slate-900 mb-2">{t('welcome')}</h4>
              <p className="text-sm text-slate-600 mb-4">{t('please_enter_details')}</p>
              <form onSubmit={handleRegister} className="flex flex-col gap-3">
                <input
                  type="text"
                  required
                  placeholder={t('your_name')}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#EA580C] focus:border-[#EA580C] focus:outline-none text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder={t('your_email')}
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#EA580C] focus:border-[#EA580C] focus:outline-none text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-[#EA580C] text-white font-semibold py-2.5 rounded-xl hover:bg-[#C2410C] transition mt-2 cursor-pointer"
                >
                  {t('start_chat')}
                </button>
              </form>
            </div>
          ) : (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3">
                {messages.length === 0 && (
                  <div className="text-center text-slate-500 text-sm mt-8">
                    {t('send_message_prompt')}
                  </div>
                )}
                {messages.map((msg) => {
                  const isCustomer = msg.sender === ChatSender.CUSTOMER;
                  return (
                    <div key={msg.id} className={`flex flex-col ${isCustomer ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm whitespace-pre-wrap break-words leading-relaxed ${isCustomer ? 'bg-[#EA580C] text-white rounded-br-none' : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-none'
                        }`}>
                        {msg.content}
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1 px-1">
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-3 bg-white border-t border-slate-200">
                <form onSubmit={handleSend} className="flex items-end gap-2">
                  <textarea
                    ref={textareaRef}
                    value={newMessage}
                    onChange={handleTextareaChange}
                    onKeyDown={handleKeyDown}
                    placeholder={t('your_message')}
                    rows={1}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#EA580C] focus:border-[#EA580C] transition resize-none max-h-32 min-h-[40px] leading-relaxed"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    aria-label="Envoyer"
                    className="bg-[#EA580C] text-white p-2.5 rounded-xl hover:bg-[#C2410C] disabled:opacity-50 disabled:hover:bg-[#EA580C] transition flex items-center justify-center shrink-0 h-[40px] w-[40px] cursor-pointer"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                    </svg>
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
