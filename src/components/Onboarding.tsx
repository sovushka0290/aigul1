import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, MapPin, GraduationCap, Heart, Target, Rocket, Check } from 'lucide-react';
import Markdown from 'react-markdown';

interface OnboardingProps {
  onComplete: (profile: any) => void;
}

// Step definitions
const STEPS = [
  {
    id: 'welcome',
    auraMessage: 'Сәлем, ару! Добро пожаловать в **AIgul** (´｡• ᵕ •｡`) ♡\n\nМы создаём эту платформу специально для девушек Казахстана — чтобы помочь найти свой путь в технологиях и бизнесе.\n\nДавай познакомимся поближе! Из какого ты города?',
    icon: MapPin,
    label: 'Город',
    options: [
      { text: 'Алматы', emoji: '🏔️' },
      { text: 'Астана', emoji: '🏙️' },
      { text: 'Шымкент', emoji: '☀️' },
      { text: 'Актобе', emoji: '🌾' },
      { text: 'Караганда', emoji: '⛏️' },
      { text: 'Атырау', emoji: '🛢️' },
    ],
    hasCustomInput: true,
    customPlaceholder: 'Другой город...',
  },
  {
    id: 'status',
    auraMessage: 'Отлично! А расскажи — чем сейчас занимаешься?',
    icon: GraduationCap,
    label: 'Статус',
    options: [
      { text: 'Учусь в школе', emoji: '📚' },
      { text: 'Студентка', emoji: '🎓' },
      { text: 'Работаю', emoji: '💼' },
      { text: 'В декрете', emoji: '👶' },
      { text: 'Ищу себя', emoji: '🔍' },
      { text: 'Хочу сменить профессию', emoji: '🔄' },
    ],
    hasCustomInput: true,
    customPlaceholder: 'Свой вариант...',
  },
  {
    id: 'interests',
    auraMessage: 'Супер! А что тебя вдохновляет? Выбери всё, что интересно — можно несколько:',
    icon: Heart,
    label: 'Интересы',
    multiSelect: true,
    options: [
      { text: 'Программирование', emoji: '💻' },
      { text: 'Дизайн и UX', emoji: '🎨' },
      { text: 'Искусственный интеллект', emoji: '🤖' },
      { text: 'Аналитика данных', emoji: '📊' },
      { text: 'Маркетинг', emoji: '📱' },
      { text: 'Свой бизнес', emoji: '🚀' },
      { text: 'Управление проектами', emoji: '📋' },
      { text: 'Финтех и финансы', emoji: '💰' },
    ],
    hasCustomInput: true,
    customPlaceholder: 'Что-то ещё...',
  },
  {
    id: 'dream',
    auraMessage: 'Вау, классный набор! А теперь самое интересное — расскажи о своей мечте. Кем ты видишь себя через 2-3 года?',
    icon: Target,
    label: 'Мечта',
    options: [
      { text: 'Устроиться в IT-компанию', emoji: '🏢' },
      { text: 'Создать свой стартап', emoji: '💡' },
      { text: 'Стать фрилансером', emoji: '🌍' },
      { text: 'Вырасти до руководителя', emoji: '👑' },
      { text: 'Переехать за рубеж', emoji: '✈️' },
      { text: 'Совмещать работу и семью', emoji: '⚖️' },
    ],
    hasCustomInput: true,
    customPlaceholder: 'Расскажи о своей мечте...',
    freeTextEncouraged: true,
  },
  {
    id: 'experience',
    auraMessage: 'Это здорово! Последний вопрос — какой у тебя опыт в IT и технологиях?',
    icon: Rocket,
    label: 'Опыт',
    options: [
      { text: 'Полный ноль — учусь с нуля', emoji: '🌱' },
      { text: 'Немного пробовала', emoji: '🌿' },
      { text: 'Есть базовые знания', emoji: '🌳' },
      { text: 'Уверенный уровень', emoji: '⭐' },
      { text: 'Профи, хочу расти дальше', emoji: '🔥' },
    ],
    hasCustomInput: false,
  },
];

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [multiSelected, setMultiSelected] = useState<string[]>([]);
  const [customInput, setCustomInput] = useState('');
  const [isFinishing, setIsFinishing] = useState(false);
  const [profileData, setProfileData] = useState<string | null>(null);
  const [finalMessage, setFinalMessage] = useState('');
  const [moodColor, setMoodColor] = useState('#00AFCA');
  const [showOptions, setShowOptions] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const step = STEPS[currentStep];

  useEffect(() => {
    // Delay showing options for a nice sequential effect
    setShowOptions(false);
    const timer = setTimeout(() => setShowOptions(true), 800);
    return () => clearTimeout(timer);
  }, [currentStep]);

  useEffect(() => {
    // Mood color based on step
    const colors: Record<string, string> = {
      welcome: '#00AFCA',
      status: '#FFC0CB',
      interests: '#F5F3FF',
      dream: '#FFFACD',
      experience: '#E0F2FE',
    };
    if (step) setMoodColor(colors[step.id] || '#00AFCA');
  }, [currentStep]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [currentStep, showOptions]);

  const handleOptionSelect = (option: string) => {
    if (step.multiSelect) {
      setMultiSelected(prev =>
        prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
      );
    } else {
      proceedWithAnswer(option);
    }
  };

  const handleCustomSubmit = () => {
    if (!customInput.trim()) return;
    if (step.multiSelect) {
      setMultiSelected(prev => [...prev, customInput.trim()]);
      setCustomInput('');
    } else {
      proceedWithAnswer(customInput.trim());
    }
  };

  const handleMultiConfirm = () => {
    if (multiSelected.length === 0) return;
    proceedWithAnswer(multiSelected.join(', '));
    setMultiSelected([]);
  };

  const proceedWithAnswer = (answer: string) => {
    const newAnswers = { ...answers, [step.id]: answer };
    setAnswers(newAnswers);
    setCustomInput('');

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // All steps done — generate profile
      generateProfile(newAnswers);
    }
  };

  const generateProfile = async (allAnswers: Record<string, string>) => {
    setIsFinishing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

      // Generate warm final message
      const finalResponse = await ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: [{
          role: 'user',
          parts: [{ text: `На основе этих данных напиши тёплое, вдохновляющее прощальное сообщение для девушки.
          
Данные:
- Город: ${allAnswers.welcome}
- Статус: ${allAnswers.status}
- Интересы: ${allAnswers.interests}
- Мечта: ${allAnswers.dream}
- Опыт: ${allAnswers.experience}

ПРАВИЛА:
- Максимум 3 предложения
- Используй каомодзи и тёплые казахские слова (жаным, ару)
- Подчеркни, что платформа подготовлена специально под её интересы и мечту
- Будь искренней и вдохновляющей` }]
        }],
      });

      setFinalMessage(finalResponse.text || 'Добро пожаловать на AIgul! Мы подготовили всё для тебя ♡');

      // Generate profile summary
      const summaryResponse = await ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: [{
          role: 'user',
          parts: [{ text: `Составь краткий JSON профиль пользователя на основе данных:
          Город: ${allAnswers.welcome}, Статус: ${allAnswers.status}, 
          Интересы: ${allAnswers.interests}, Мечта: ${allAnswers.dream}, 
          Опыт: ${allAnswers.experience}
          Формат: {"city","status","interests","dream","experience"}` }]
        }],
      });

      setProfileData(summaryResponse.text || JSON.stringify(allAnswers));
    } catch (error) {
      console.error(error);
      setFinalMessage('Добро пожаловать! Мы подготовили платформу специально для тебя ♡');
      setProfileData(JSON.stringify(allAnswers));
    }
  };

  // Progress percentage
  const progress = ((currentStep + (isFinishing ? 1 : 0)) / STEPS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-12 overflow-hidden bg-white">
      {/* Background Layer */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute inset-0 opacity-30 blur-[180px]"
          animate={{ backgroundColor: moodColor }}
          transition={{ duration: 4, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 opacity-15 grayscale mix-blend-multiply">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover">
            <source src="https://storage.googleapis.com/tf-projects/whisk/animate/50p21hqs20000.mp4" type="video/mp4" />
          </video>
        </div>
        <motion.div
          className="absolute inset-0 overflow-hidden"
          animate={{ filter: ["hue-rotate(0deg)", "hue-rotate(360deg)"] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full blur-[150px] opacity-[0.4]"
              style={{
                width: Math.random() * 500 + 300,
                height: Math.random() * 500 + 300,
                background: i < 2
                  ? moodColor
                  : i % 3 === 0
                    ? 'radial-gradient(circle, #FFC0CB, #FF69B4)'
                    : i % 3 === 1
                      ? 'radial-gradient(circle, #FFFACD, #FFD700)'
                      : 'radial-gradient(circle, #E0F2FE, #7DD3FC)',
                left: `${Math.random() * 140 - 20}%`,
                top: `${Math.random() * 140 - 20}%`,
              }}
              animate={{
                x: [0, Math.random() * 200 - 100, 0],
                y: [0, Math.random() * 200 - 100, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: Math.random() * 30 + 30,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl flex flex-col h-[90vh] md:h-[85vh] z-10 relative bg-white/20 backdrop-blur-[100px] rounded-[48px] p-6 md:p-14 border border-white/40 shadow-[0_48px_120px_rgba(0,0,0,0.15)]"
      >
        {/* Header */}
        <div className="mb-6 md:mb-10 text-center shrink-0">
          <h1 className="text-3xl md:text-5xl font-serif italic tracking-tighter">AIgul</h1>
          <div className="text-[10px] uppercase font-black tracking-[0.4em] opacity-40 mt-2">
            Знакомство
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-black/5 rounded-full mb-6 md:mb-8 shrink-0 overflow-hidden">
          <motion.div
            className="h-full bg-[#1A1A1A] rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>

        {/* Step indicators */}
        {!isFinishing && (
          <div className="flex items-center justify-center gap-3 mb-6 md:mb-8 shrink-0">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.id}
                  animate={{
                    scale: i === currentStep ? 1.2 : 1,
                    opacity: i <= currentStep ? 1 : 0.3,
                  }}
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-colors ${
                    i < currentStep
                      ? 'bg-[#1A1A1A] text-white'
                      : i === currentStep
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-black/5 text-black/30'
                  }`}
                >
                  {i < currentStep ? <Check size={14} /> : <Icon size={14} />}
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Content Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
          <AnimatePresence mode="wait">
            {!isFinishing ? (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Aura Message */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white shrink-0">
                    <Sparkles size={18} />
                  </div>
                  <div className="bg-white/50 backdrop-blur-md border border-white/30 rounded-3xl rounded-tl-none p-6 md:p-8 shadow-lg flex-1">
                    <p className="text-base md:text-lg font-serif italic text-gray-900 leading-relaxed">
                      <Markdown>{step.auraMessage}</Markdown>
                    </p>
                  </div>
                </div>

                {/* Options Grid */}
                {showOptions && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-4"
                  >
                    <div className={`grid gap-2 md:gap-3 ${
                      step.options.length <= 4
                        ? 'grid-cols-2'
                        : step.options.length <= 6
                          ? 'grid-cols-2 md:grid-cols-3'
                          : 'grid-cols-2 md:grid-cols-4'
                    }`}>
                      {step.options.map((option, i) => {
                        const isSelected = step.multiSelect
                          ? multiSelected.includes(option.text)
                          : false;
                        return (
                          <motion.button
                            key={option.text}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06, duration: 0.3 }}
                            whileHover={{ scale: 1.03, y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => handleOptionSelect(option.text)}
                            className={`relative p-3 md:p-4 rounded-2xl text-left transition-all border ${
                              isSelected
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-lg'
                                : 'bg-white/60 backdrop-blur-sm border-white/40 hover:bg-white/80 hover:shadow-md text-gray-800'
                            }`}
                          >
                            <span className="text-lg md:text-xl block mb-1">{option.emoji}</span>
                            <span className="text-xs md:text-sm font-bold block leading-tight">{option.text}</span>
                            {isSelected && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center"
                              >
                                <Check size={12} className="text-[#1A1A1A]" />
                              </motion.div>
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Multi-select confirm button */}
                    {step.multiSelect && multiSelected.length > 0 && (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleMultiConfirm}
                        className="w-full bg-[#1A1A1A] text-white py-4 rounded-2xl text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg"
                      >
                        Готово — выбрано {multiSelected.length}
                        <ArrowRight size={16} />
                      </motion.button>
                    )}

                    {/* Custom input */}
                    {step.hasCustomInput && (
                      <div className="relative mt-2">
                        <input
                          type="text"
                          value={customInput}
                          onChange={(e) => setCustomInput(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleCustomSubmit()}
                          placeholder={step.customPlaceholder}
                          className="w-full bg-white/50 backdrop-blur-md border border-white/30 py-4 px-6 text-sm md:text-base outline-none focus:border-[#1A1A1A]/30 transition-all rounded-2xl pr-14"
                        />
                        {customInput.trim() && (
                          <button
                            onClick={handleCustomSubmit}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
                          >
                            <ArrowRight size={16} />
                          </button>
                        )}
                      </div>
                    )}

                    {/* Encourage free text for dream step */}
                    {step.freeTextEncouraged && (
                      <p className="text-xs text-center text-gray-400 italic">
                        Можешь выбрать вариант или написать свою мечту своими словами ↑
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Show previous answers as mini-summary */}
                {Object.keys(answers).length > 0 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-wrap gap-2 pt-2"
                  >
                    {Object.entries(answers).map(([key, value]) => (
                      <div
                        key={key}
                        className="text-[10px] md:text-[11px] px-3 py-1.5 bg-[#1A1A1A]/5 rounded-full font-bold text-gray-500 truncate max-w-[200px]"
                      >
                        {value}
                      </div>
                    ))}
                  </motion.div>
                )}
              </motion.div>
            ) : (
              /* Finishing state */
              <motion.div
                key="finishing"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex flex-col items-center justify-center text-center py-8 md:py-12 space-y-8"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                >
                  <Sparkles size={48} className="text-[#1A1A1A] opacity-60" />
                </motion.div>

                {finalMessage ? (
                  <>
                    <div className="text-[10px] uppercase font-black tracking-[0.5em] text-emerald-600">
                      ✓ Профиль готов
                    </div>
                    <div className="bg-white/50 backdrop-blur-md border border-white/30 rounded-3xl p-8 shadow-lg max-w-md">
                      <p className="text-lg md:text-xl font-serif italic text-gray-900 leading-relaxed">
                        <Markdown>{finalMessage}</Markdown>
                      </p>
                    </div>
                    {profileData && (
                      <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onComplete(profileData)}
                        className="bg-[#1A1A1A] text-white px-14 py-5 text-[11px] uppercase font-bold tracking-[0.3em] rounded-full hover:shadow-2xl transition-all flex items-center gap-3"
                      >
                        Начать свой путь
                        <ArrowRight size={18} />
                      </motion.button>
                    )}
                  </>
                ) : (
                  <div className="space-y-3">
                    <div className="text-sm font-bold text-gray-400 animate-pulse">
                      Формируем твою программу...
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce [animation-delay:100ms]" />
                      <div className="w-2 h-2 bg-[#1A1A1A] rounded-full animate-bounce [animation-delay:200ms]" />
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
