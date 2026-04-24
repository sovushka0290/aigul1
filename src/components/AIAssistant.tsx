import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, X, MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '../lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  isValidated?: boolean;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Привет, дорогая! Я Aura — твой заботливый проводник в мир технологий. Я здесь, чтобы помочь тебе во всём разобраться, по-простому и без спешки. С чего начнем наше приключение? (´｡• ᵕ •｡`) ♡' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    const historyForAI = [...messages, userMessage];
    setMessages(historyForAI);
    setInput('');
    setIsLoading(true);

    try {
      const persona = localStorage.getItem('aigul_user_profile') || 'новый участник';
      
      // Send to our secure backend API proxy
      const apiMessages = historyForAI.slice(1).map(m => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages, persona }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || `Server error: ${res.status}`);
      }

      const data = await res.json();

      if (data.text) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.text,
          isValidated: true
        }]);
      }
    } catch (error) {
      console.error('Chat Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: '### Критическая ошибка ядра\n\nКоллега, не удалось связаться с модулем логики. Проверь окружение или попробуй через минуту.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-50"
      >
        <motion.button
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          id="ai-toggle"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-[#1A1A1A] text-white p-5 rounded-full shadow-2xl hover:shadow-[#1A1A1A]/20 transition-all flex items-center justify-center group"
        >
          {isOpen ? <X size={24} /> : (
            <div className="flex items-center space-x-3">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] px-2 hidden group-hover:block">Ask Aura</span>
              <MessageCircle size={24} />
            </div>
          )}
        </motion.button>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 right-4 md:bottom-32 md:right-12 w-[calc(100vw-32px)] md:w-[480px] h-[600px] md:h-[680px] bg-white rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.15)] z-50 flex flex-col overflow-hidden border border-[#1A1A1A]/10"
          >
            <div className="p-8 border-b border-[#1A1A1A]/5 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white shrink-0">
                  <Sparkles size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] font-black opacity-30 mb-1">Lead Developer & Mentor</div>
                  <h3 className="font-serif italic text-2xl">Aura AI</h3>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="opacity-20 hover:opacity-100 transition-opacity">
                <X size={20} />
              </button>
            </div>

            <div 
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-8 space-y-8 bg-white"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex flex-col max-w-[90%]",
                    m.role === 'user' ? "ml-auto items-end" : "mr-auto items-start"
                  )}
                >
                  <div
                    className={cn(
                      "p-6 text-base font-sans leading-relaxed whitespace-pre-wrap max-w-none shadow-sm",
                      m.role === 'user' 
                        ? "bg-[#1A1A1A] text-white rounded-2xl rounded-tr-none" 
                        : "bg-white text-[#1A1A1A] border border-[#1A1A1A]/10 rounded-2xl rounded-tl-none prose prose-slate prose-p:leading-relaxed prose-p:mb-4 prose-a:text-blue-600"
                    )}
                  >
                    <Markdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        code({node, inline, className, children, ...props}: any) {
                          const text = String(children).replace(/\n$/, '');
                          return inline ? (
                            <code 
                              {...props} 
                              className={cn("bg-[#1A1A1A]/10 text-rose-600 px-1.5 py-0.5 rounded cursor-pointer transition-colors hover:bg-[#1A1A1A]/20", className)}
                              title="Нажми, чтобы скопировать"
                              onClick={() => {
                                navigator.clipboard.writeText(text);
                                // Optional: simple haptic feedback or visual cue could go here
                              }}
                            >
                              {children}
                            </code>
                          ) : (
                            <code {...props} className={className}>
                              {children}
                            </code>
                          )
                        }
                      }}
                    >
                      {m.content}
                    </Markdown>
                    {m.isValidated && m.role === 'assistant' && (
                      <div className="mt-3 flex items-center space-x-1 text-[9px] uppercase tracking-widest font-bold text-emerald-600 opacity-60">
                        <CheckCircle2 size={10} />
                        <span>Verified by AIgul Agent</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex flex-col items-start space-y-2 opacity-40">
                  <div className="text-[9px] uppercase tracking-widest font-bold">Aura is thinking & validating...</div>
                  <div className="flex space-x-2">
                    <div className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full animate-bounce delay-100" />
                    <div className="w-1.5 h-1.5 bg-[#1A1A1A] rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-white border-t border-[#1A1A1A]/5 flex items-center space-x-4">
              <input
                id="ai-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Задай вопрос Aura..."
                className="flex-1 px-6 py-4 bg-[#F7F7F7]/50 border border-[#1A1A1A]/5 rounded-full text-xs outline-none focus:ring-1 focus:ring-[#1A1A1A] transition-all"
              />
              <button
                id="ai-send"
                onClick={handleSend}
                disabled={isLoading}
                className="bg-[#1A1A1A] text-white rounded-full px-8 py-4 text-[10px] uppercase font-bold tracking-[0.2em] hover:opacity-80 disabled:opacity-30 transition-all shadow-lg shrink-0"
              >
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


