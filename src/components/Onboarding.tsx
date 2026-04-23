import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import Markdown from 'react-markdown';

interface OnboardingProps {
  onComplete: (profile: any) => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([
    { role: 'assistant', content: 'Сәлем, ару! Добро пожаловать в **AIgul**. (´｡• ᵕ •｡`) ♡ \n\nЯ Aura, твой проводник в мире возможностей. Мы создаем эту платформу специально для девушек Казахстана. \n\nПрежде чем мы начнем, расскажи: из какого ты города? И чем увлекаешься: учишься, работаешь или ищешь свой путь?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);
  const [moodColor, setMoodColor] = useState('#00AFCA'); // Default to KZ Sky Blue
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple sentiment-based mood analyzer for background reaction
    const lastMsg = messages[messages.length - 1]?.content.toLowerCase() || '';
    if (lastMsg.includes('казахстан') || lastMsg.includes('алматы') || lastMsg.includes('астана') || lastMsg.includes('кз') || lastMsg.includes('kz')) {
      setMoodColor('#00AFCA'); // Kazakhstan Sky Blue
    } else if (lastMsg.includes('школьница') || lastMsg.includes('учусь') || lastMsg.includes('привет')) {
      setMoodColor('#FFC0CB'); // Youthful/Warm Pink
    } else if (lastMsg.includes('студентка') || lastMsg.includes('университет') || lastMsg.includes('цель')) {
      setMoodColor('#E0F2FE'); // Focused/Academic Blue
    } else if (lastMsg.includes('работаю') || lastMsg.includes('профи') || lastMsg.includes('карьер')) {
      setMoodColor('#FFFACD'); // Professional/Success Gold
    } else if (lastMsg.includes('дизайн') || lastMsg.includes('творчеств')) {
       setMoodColor('#F5F3FF'); // Creative Lavender
    }
  }, [messages]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    const newMessages = [...messages, { role: 'user' as const, content: userMsg }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: newMessages.map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: `Ты — ИИ-проводник платформы AIgul, Aura (´｡• ᵕ •｡\`). 
          Твоя задача — провести теплый и дружелюбный онбординг для девушек из Казахстана. 
          
          ЦЕЛЬ: Узнать город (РК), статус (школьница, студентка, профи), сферу деятельности и цели. 
          
          ПРАВИЛА:
          1. Будь очень лаконичной, доброй и поддерживающей. Используй каомодзи.
          2. Иногда используй теплые казахские приветствия или слова поддержки (сәлем, ару, жаным), но сохраняй основной язык общения (русский).
          3. Задавай по одному вопросу за раз.
          4. Говори просто, без сложных терминов.
          5. Если всё понятно, закончи фразой: "ПРОФИЛЬ СФОРМИРОВАН".`,
        }
      });

      const responseText = response.text || "";
      
      if (responseText.includes("ПРОФИЛЬ СФОРМИРОВАН")) {
        setIsFinishing(true);
        const finalCleanText = responseText.replace("ПРОФИЛЬ СФОРМИРОВАН", "").trim();
        if (finalCleanText) {
           setMessages(prev => [...prev, { role: 'assistant', content: finalCleanText }]);
        }
        
        // Final background step to summarize the profile
        const summaryResponse = await ai.models.generateContent({
            model: "gemini-flash-latest", 
            contents: [{role: 'user', parts: [{text: `На основе этого диалога составь краткий JSON профиль пользователя (status, sphere, goals).
            ДИАЛОГ: ${JSON.stringify(newMessages)}`}]}]
        });
        
        setTimeout(() => {
          onComplete(summaryResponse.text || "{}");
        }, 3000);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: responseText }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Произошла ошибка. Давай попробуем еще раз.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden bg-white">
      {/* Background Layer: Only in Onboarding */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Mood-Responsive Glow Layer: Deeply tied to the text context */}
        <motion.div
           className="absolute inset-0 opacity-40 blur-[180px]"
           animate={{ backgroundColor: moodColor }}
           transition={{ duration: 4, ease: "easeInOut" }}
        />

        {/* Dynamic Video Background Layer (Internal to Onboarding) */}
        <div className="absolute inset-0 opacity-20 grayscale mix-blend-multiply">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://storage.googleapis.com/tf-projects/whisk/animate/50p21hqs20000.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Floating Bokeh Bubbles (Pink & Yellow & Blue) - Ultra Smooth Transitions */}
        <motion.div 
          className="absolute inset-0 overflow-hidden"
          animate={{
            filter: ["hue-rotate(0deg)", "hue-rotate(360deg)"],
          }}
          transition={{
            duration: 60, // Much slower color transition
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-[150px] opacity-[0.5]"
              style={{
                width: Math.random() * 700 + 400,
                height: Math.random() * 700 + 400,
                background: i < 3 
                  ? moodColor // First 3 bubbles follow the mood strictly
                  : i % 3 === 0 
                    ? 'radial-gradient(circle, #FFC0CB, #FF69B4)' 
                    : i % 3 === 1 
                      ? 'radial-gradient(circle, #FFFACD, #FFD700)'
                      : 'radial-gradient(circle, #E0F2FE, #7DD3FC)',
                left: `${Math.random() * 140 - 20}%`,
                top: `${Math.random() * 140 - 20}%`,
              }}
              animate={{
                x: [0, Math.random() * 300 - 150, 0],
                y: [0, Math.random() * 300 - 150, 0],
                scale: [1, 1.3, 1],
                rotate: [0, 180, 360],
              }}
              transition={{
                duration: Math.random() * 30 + 30, // Much slower, imperceptible movement
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl flex flex-col h-[85vh] z-10 relative bg-white/20 backdrop-blur-[100px] rounded-[48px] p-8 md:p-14 border border-white/40 shadow-[0_48px_120px_rgba(0,0,0,0.15)]"
      >
        <div className="mb-12 text-center">
          <div className="text-[10px] uppercase font-black tracking-[0.4em] opacity-40 mb-4 animate-pulse">Initializing Identity</div>
          <h1 className="text-4xl md:text-5xl font-serif italic tracking-tighter">AIgul Onboarding</h1>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto space-y-8 pr-4 custom-scrollbar"
        >
          <AnimatePresence>
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`p-8 text-xl font-bold leading-relaxed backdrop-blur-md ${m.role === 'user' ? 'bg-[#1A1A1A]/80 text-white rounded-3xl rounded-tr-none' : 'bg-white/40 border border-white/20 rounded-3xl rounded-tl-none font-serif italic text-gray-900 shadow-xl'}`}>
                  <Markdown>{m.content}</Markdown>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex space-x-2 p-2">
              <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce delay-100" />
              <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce delay-200" />
            </motion.div>
          )}
          {isFinishing && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center py-12"
            >
              <div className="text-[10px] uppercase font-black tracking-[0.5em] mb-4 text-emerald-600">Identity Synchronized</div>
              <div className="text-2xl font-serif italic">Твой путь начинается здесь... (✯◡✯)</div>
            </motion.div>
          )}
        </div>

        {!isFinishing && (
          <div className="mt-8 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Твой ответ..."
              className="w-full bg-white/40 backdrop-blur-md border-b-2 border-[#1A1A1A] py-6 px-6 text-xl font-serif italic outline-none focus:border-opacity-50 transition-all pr-16 rounded-t-2xl"
              autoFocus
            />
            <button
              onClick={handleSend}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
            >
              <ArrowRight size={24} />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
