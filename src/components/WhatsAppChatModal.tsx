import React, { useState, useEffect, useRef } from 'react';
import { ConciergeMessage } from '../types';
import { MessageSquare, Send, X, Check, Phone, Sparkles, Bot } from 'lucide-react';

interface WhatsAppChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
}

export const WhatsAppChatModal: React.FC<WhatsAppChatModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const [messages, setMessages] = useState<ConciergeMessage[]>([
    {
      id: 'msg-1',
      sender: 'concierge',
      text: 'Hello! 👋 Welcome to Ganna Express Event WhatsApp Support. How can we assist with your live sugarcane juicing event today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  if (!isOpen) return null;

  const quickQuestions = [
    'How much does a 150-guest wedding cost?',
    'What are the power & venue space needs?',
    'How do custom branded cup sleeves work?',
    'What flavors are available?'
  ];

  const sendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ConciergeMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();

      const botMsg: ConciergeMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'concierge',
        text: data.reply || 'Thanks for reaching out! Our event specialist will follow up shortly.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const botMsg: ConciergeMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'concierge',
        text: 'Thank you for your message! Our event manager is online at +1 (234) GANNA-EX. You can also lock in your date directly using our online booking form.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-end p-0 sm:p-4 animate-in fade-in">
      
      {/* WhatsApp Styled Container */}
      <div className="bg-[#E5DDD5] w-full max-w-md h-full sm:h-[620px] sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-emerald-900/20 relative">
        
        {/* Header Bar */}
        <div className="bg-[#075E54] text-white p-4 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-emerald-800 flex items-center justify-center font-bold text-white border-2 border-emerald-400">
                GE
              </div>
              <span className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#075E54] absolute bottom-0 right-0" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Ganna Express Support</h3>
              <p className="text-[11px] text-emerald-200">Online • Fast Reply Active</p>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-stone-300 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:16px_16px]">
          
          <div className="text-center my-2">
            <span className="bg-white/80 text-[10px] font-bold text-stone-600 px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
              TODAY • END-TO-END ENCRYPTED
            </span>
          </div>

          {messages.map((m) => {
            const isUser = m.sender === 'user';
            return (
              <div
                key={m.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-2xl p-3 text-xs shadow-xs relative space-y-1 ${
                    isUser
                      ? 'bg-[#DCF8C6] text-stone-900 rounded-tr-none'
                      : 'bg-white text-stone-900 rounded-tl-none border border-stone-200'
                  }`}
                >
                  <p className="leading-relaxed font-normal">{m.text}</p>
                  <div className="flex items-center justify-end gap-1 text-[9px] text-stone-500 font-medium">
                    <span>{m.timestamp}</span>
                    {isUser && <Check className="w-3 h-3 text-emerald-600" />}
                  </div>
                </div>
              </div>
            );
          })}

          {typing && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none text-xs text-stone-500 italic shadow-xs flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping" />
                <span>Ganna Express is typing...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Questions Chips */}
        <div className="p-2 bg-stone-100 border-t border-stone-200 overflow-x-auto flex gap-2 no-scrollbar">
          {quickQuestions.map((q, i) => (
            <button
              key={i}
              onClick={() => sendMessage(q)}
              className="shrink-0 bg-white hover:bg-emerald-50 text-stone-700 hover:text-[#0D4731] text-[11px] font-semibold px-3 py-1.5 rounded-full border border-stone-200 transition-colors shadow-2xs"
            >
              {q}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-white border-t border-stone-200 flex items-center gap-2">
          <input
            type="text"
            placeholder="Type your event inquiry..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-stone-100 px-4 py-2.5 rounded-full text-xs font-medium focus:outline-none focus:ring-2 focus:ring-[#075E54]"
          />
          <button
            onClick={() => sendMessage()}
            className="w-10 h-10 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white flex items-center justify-center shadow-md transition-colors cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom CTA to Booking */}
        <div className="p-2 bg-[#075E54] text-center text-xs font-bold text-white">
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="text-[#FFD700] underline cursor-pointer"
          >
            Ready to hold your event date? Click here to book online →
          </button>
        </div>

      </div>
    </div>
  );
};
