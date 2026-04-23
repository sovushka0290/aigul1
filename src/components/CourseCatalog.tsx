import React from 'react';
import { BookOpen, Code, PieChart, Users, ChevronRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const COURSES = [
  {
    id: '1',
    title: 'Основы AI в бизнесе',
    description: 'Как использовать нейросети для автоматизации процессов и маркетинга.',
    level: 'Начальный',
    duration: '4 недели',
    rating: 4.9,
    students: 1240,
    icon: <PieChart className="text-blue-500" />,
    color: 'bg-blue-50'
  },
  {
    id: '2',
    title: 'Frontend-разработка: Старт',
    description: 'Изучи HTML, CSS и React с нуля. Создай свои первые веб-проекты.',
    level: 'Начальный',
    duration: '8 недель',
    rating: 4.8,
    students: 850,
    icon: <Code className="text-purple-500" />,
    color: 'bg-purple-50'
  },
  {
    id: '3',
    title: 'Аналитика данных для женщин',
    description: 'Погружение в SQL, Python и визуализацию данных для карьеры в IT.',
    level: 'Средний',
    duration: '6 недель',
    rating: 5.0,
    students: 420,
    icon: <BookOpen className="text-emerald-500" />,
    color: 'bg-emerald-50'
  },
  {
    id: '4',
    title: 'Лидерство в IT-командах',
    description: 'Soft-skills и управление проектами для будущих Team Lead.',
    level: 'Продвинутый',
    duration: '5 недель',
    rating: 4.7,
    students: 310,
    icon: <Users className="text-orange-500" />,
    color: 'bg-orange-50'
  }
];

export default function CourseCatalog() {
  return (
    <section id="courses" className="py-20 border-t border-[#1A1A1A]/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div>
          <div className="text-[10px] uppercase font-black tracking-[0.4em] opacity-40 mb-6">Step 02 / Academic Selection</div>
          <h2 className="text-5xl font-serif leading-tight">Начни обучение сегодня</h2>
        </div>
        <button id="view-all-courses" className="text-[11px] font-bold uppercase tracking-widest flex items-center space-x-3 hover:opacity-50 transition-opacity pb-1 border-b border-[#1A1A1A]">
          <span>View All Programs</span>
          <ChevronRight size={14} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#1A1A1A]/10 border border-[#1A1A1A]/10">
        {COURSES.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="group bg-white p-8 hover:bg-[#F7F7F7]/30 transition-all cursor-pointer flex flex-col h-full relative z-10"
          >
            <div className="mb-8 opacity-40 group-hover:opacity-100 transition-opacity">
              {React.cloneElement(course.icon as React.ReactElement<any>, { size: 32, strokeWidth: 1.5, className: 'text-[#1A1A1A]' })}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={10} className={cn("fill-current", star <= Math.floor(course.rating) ? "text-[#1A1A1A]" : "text-gray-200")} />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">{course.rating}</span>
              </div>
              
              <h3 className="text-3xl font-serif font-bold italic mb-6 group-hover:underline underline-offset-8 decoration-2 transition-all">{course.title}</h3>
              <p className="text-lg font-bold text-[#1A1A1A] leading-relaxed mb-12 line-clamp-3">{course.description}</p>
            </div>

            <div className="mt-auto pt-8 border-t border-[#1A1A1A]/5 flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">{course.level}</span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40">{course.duration}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

