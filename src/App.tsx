/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, Layout, GraduationCap, Users as UsersIcon, Globe } from 'lucide-react';
import CourseCatalog from './components/CourseCatalog';
import AIAssistant from './components/AIAssistant';
import Onboarding from './components/Onboarding';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [userProfile, setUserProfile] = useState<string | null>(null);

  useEffect(() => {
    // One-time auto-reset to start onboarding as requested
    const currentVersion = '2.0';
    const lastVersion = localStorage.getItem('aigul_app_version');
    
    if (lastVersion !== currentVersion) {
      localStorage.removeItem('aigul_onboarding_complete');
      localStorage.removeItem('aigul_user_profile');
      localStorage.setItem('aigul_app_version', currentVersion);
      // Reload is not needed since the state starts as 'showOnboarding: true'
    }

    const saved = localStorage.getItem('aigul_onboarding_complete');
    const profile = localStorage.getItem('aigul_user_profile');
    if (saved === 'true') {
      setShowOnboarding(false);
      setUserProfile(profile);
    }
  }, []);

  const handleReset = () => {
    localStorage.removeItem('aigul_onboarding_complete');
    localStorage.removeItem('aigul_user_profile');
    window.location.reload();
  };

  const handleOnboardingComplete = (profile: string) => {
    localStorage.setItem('aigul_onboarding_complete', 'true');
    localStorage.setItem('aigul_user_profile', profile);
    setUserProfile(profile);
    setShowOnboarding(false);
  };

  return (
    <div className="min-h-screen font-sans text-[#1A1A1A] overflow-x-hidden relative bg-white">
      <AnimatePresence mode="wait">
        {showOnboarding ? (
          <Onboarding key="onboarding" onComplete={handleOnboardingComplete} />
        ) : (
          <motion.div 
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative z-10"
          >
            {/* Editorial Header */}
            <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#1A1A1A]/5 h-16 md:h-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl md:text-3xl font-serif italic tracking-tighter font-black">AIgul.</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] opacity-60">
            <a href="#courses" className="hover:opacity-100 transition-opacity underline underline-offset-4">Курсы</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Менторство</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Сообщество</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Эксклюзив</a>
          </div>

          <div className="flex items-center space-x-4 md:space-x-8">
            <button id="login-btn" className="text-[10px] md:text-[11px] font-bold uppercase tracking-widest hover:opacity-50">Log In</button>
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-[#1A1A1A]/10 flex items-center justify-center text-[9px] md:text-[10px] font-bold bg-[#F7F7F7]">
              A.R.
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-16 md:pt-20">
        {/* Editorial Split Hero */}
        <section className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
          <div className="w-full lg:w-3/5 p-8 md:p-12 lg:p-24 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[9px] md:text-[11px] uppercase tracking-[0.4em] font-black mb-6 md:mb-8 opacity-40 shrink-0"
            >
              Step 01 / Introduction to IT Ecosystem
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-[110px] font-serif leading-[0.9] tracking-tighter mb-8 md:mb-12"
            >
              Стройте <br />
              <span className="italic font-light">свое</span> будущее <br />
              в технологиях.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-base md:text-lg leading-relaxed text-[#1A1A1A]/70 max-w-md mb-12 md:mb-16"
            >
              Индивидуальная траектория обучения для женщин в бизнесе и технологиях при поддержке искусственного интеллекта. Начни свой путь сегодня.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12"
            >
              <div className="border-l-2 border-[#1A1A1A] pl-4 md:pl-6 py-1">
                <div className="text-[9px] md:text-[10px] uppercase font-black opacity-30 mb-2 tracking-widest">Текущий модуль</div>
                <div className="text-lg md:text-xl font-serif italic">Введение в AI-ассистентов</div>
                <div className="mt-4 h-[2px] bg-[#1A1A1A]/10 w-full overflow-hidden">
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: '-35%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="h-full bg-[#1A1A1A] w-full" 
                  />
                </div>
              </div>
              <div className="border-l-2 border-[#1A1A1A] pl-4 md:pl-6 py-1">
                <div className="text-[9px] md:text-[10px] uppercase font-black opacity-30 mb-2 tracking-widest">Следующий этап</div>
                <div className="text-lg md:text-xl font-serif italic text-[#1A1A1A]/40">Бизнес-аналитика 2.0</div>
                <div className="mt-4 text-[9px] text-[#1A1A1A]/50 font-bold uppercase tracking-[0.15em]">
                  Доступно через 2 дня
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-full lg:w-2/5 bg-[#F7F7F7] relative overflow-hidden h-[400px] lg:h-auto"
          >
            <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
              <div className="relative z-10 space-y-4 md:space-y-6">
                <div className="h-[1px] bg-[#1A1A1A]/10 w-full" />
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-[10px] md:text-[11px] uppercase tracking-widest font-black opacity-40 mb-2">Featured Narrative</div>
                    <div className="text-2xl md:text-3xl font-serif leading-tight">Сила женского <br />лидерства в эпоху ИИ</div>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-[#1A1A1A] rounded-full flex items-center justify-center text-white shrink-0 hover:scale-110 transition-transform cursor-pointer">
                    <ArrowRight size={20} />
                  </div>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200" 
                alt="Women in Tech" 
                className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-20 grayscale"
              />
            </div>
          </motion.div>
        </section>

        {/* Editorial Content Layout */}
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 lg:py-32 space-y-20 lg:space-y-32">
          <motion.section 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col lg:flex-row gap-12 md:gap-20"
          >
            <div className="w-full lg:w-1/3">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: 48 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[2px] bg-[#1A1A1A] mb-6 md:mb-8" 
              />
              <h2 className="text-4xl md:text-6xl font-serif font-black mb-6 md:mb-8 leading-tight">Ускоряйте рост <br /> с поддержкой сообщества.</h2>
              <p className="text-gray-900 leading-relaxed text-xl font-bold italic">«Будущее индустрии зависит от того, насколько мы инклюзивны сегодня». — Редакция AIgul.</p>
            </div>
            <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
              {[
                { count: '12k', label: 'Members', desc: 'Активное сообщество профессионалов готовых делиться опытом.' },
                { count: '45+', label: 'Programs', desc: 'От базового кодинга до стратегического управления ИИ.' },
                { count: '89%', label: 'Hired', desc: 'Выпускницы находят работу в топовых технологических компаниях.' },
                { count: '150+', label: 'Partners', desc: 'Сеть компаний-партнеров, предоставляющих стажировки.' },
              ].map((stat, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="space-y-3 md:space-y-4"
                >
                  <div className="text-4xl md:text-5xl font-serif">{stat.count}</div>
                  <div className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.2em]">{stat.label}</div>
                  <p className="text-xl text-[#0D0D0D] leading-relaxed font-black">{stat.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          <CourseCatalog />
        </div>

        {/* Feature Highlights - Editorial Grid */}
        <section className="border-y border-[#1A1A1A]/5 py-16 lg:py-32 bg-[#F7F7F7]/30">
          <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {[
              { 
                title: 'Персонализация', 
                desc: 'ИИ анализирует твои цели и подбирает идеальную программу обучения.',
                tag: 'Step 01'
              },
              { 
                title: 'Глобальный нетворкинг', 
                desc: 'Доступ к закрытым чатам и ивентам для нетворкинга по всему миру.',
                tag: 'Step 02'
              },
              { 
                title: 'Реальные проекты', 
                desc: 'Отрабатывай навыки на кейсах от топовых IT-компаний.',
                tag: 'Step 03'
              }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-10 md:p-16 border-b md:border-b-0 md:border-r border-[#1A1A1A]/5 last:border-b-0 lg:last:border-r-0 hover:bg-white transition-colors group"
              >
                <div className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-6 md:mb-8">{feature.tag}</div>
                <h3 className="text-xl md:text-2xl font-serif italic mb-4 md:mb-6">{feature.title}</h3>
                <p className="text-sm text-[#1A1A1A]/60 leading-relaxed mb-6 md:mb-8">{feature.desc}</p>
                <div className="h-[1px] w-0 group-hover:w-full bg-[#1A1A1A] transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Final Statement */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="py-24 lg:py-40 text-center max-w-4xl mx-auto px-6 md:px-12"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-10 md:mb-12">
            Ваша история успеха <br /> начинается <span className="italic font-light">сейчас.</span>
          </h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            id="final-cta" 
            className="w-full sm:w-auto bg-[#1A1A1A] text-white px-12 md:px-16 py-5 md:py-6 text-[10px] md:text-[11px] uppercase font-bold tracking-[0.3em] hover:opacity-80 transition-opacity"
          >
            Become a Member
          </motion.button>
        </motion.section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#1A1A1A]/5 py-10 px-6 md:px-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
          <div className="text-center md:text-left">© 2026 AIgul Tech Narrative</div>
          <div className="hidden lg:flex gap-12">
            <span>Almaty, KZ — 14:50</span>
            <span>Verified Secure Access</span>
          </div>
          <div className="flex gap-8 items-center">
            <button 
              onClick={handleReset}
              className="text-[9px] text-red-500 hover:text-red-700 transition-colors border border-red-500/20 px-2 py-1 rounded"
            >
              Сбросить онбординг
            </button>
            <a href="#" className="hover:opacity-100">Twitter</a>
            <a href="#" className="hover:opacity-100">Instagram</a>
          </div>
        </div>
      </footer>

      <AIAssistant />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


