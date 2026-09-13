import React, { useState } from 'react';
import { motion } from 'motion/react';
import { RESTAURANT_EXPERIENCES } from '../data/restaurantData';
import { Sparkles, ArrowUpRight, Flame, Wine, Compass, ShieldCheck } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const ExperiencesBento: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [activeExpId, setActiveExpId] = useState<string>(RESTAURANT_EXPERIENCES[0].id);

  return (
    <section id="experiences" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f8f4ec] border-[#e2d7c7]' : 'bg-[#0d0b09] border-[#1a1612]'
    }`}>
      <div className="relative z-10 mx-auto max-w-6xl">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
            isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
          }`}>
            Scénographie des Espaces
          </span>
          <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${
            isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
          }`}>
            La Mosaïque des Expériences
          </h2>
          <p className={`mt-3 text-sm font-light ${isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'}`}>
            De la pulsation fiévreuse de la cuisine ouverte à la confidence feutrée de notre salon d’hiver,
            choisissez le cadre de votre immersion à Abidjan.
          </p>
        </div>

        {/* Dynamic Expanding Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[340px]">
          {RESTAURANT_EXPERIENCES.map((exp, index) => {
            const isActive = activeExpId === exp.id;
            
            // Dynamic span calculation based on active item
            const colSpan = isActive
              ? 'md:col-span-7'
              : index % 2 === 0
              ? 'md:col-span-5'
              : 'md:col-span-5';

            return (
              <motion.div
                key={exp.id}
                layout
                onClick={() => setActiveExpId(exp.id)}
                onMouseEnter={() => setActiveExpId(exp.id)}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border transition-all duration-500 ${colSpan} ${
                  isActive
                    ? isLight
                      ? 'border-[#b38210] shadow-xl ring-2 ring-[#b38210]/40'
                      : 'border-[#d4af37]/70 shadow-[0_20px_50px_rgba(0,0,0,0.8)] ring-1 ring-[#d4af37]/30'
                    : isLight
                    ? 'border-[#e2d7c7] bg-[#ffffff] opacity-95 hover:opacity-100 hover:border-[#b38210]/60'
                    : 'border-[#29221a] bg-[#12100d] opacity-85 hover:opacity-100 hover:border-[#4d3e2e]'
                }`}
              >
                {/* Background Image */}
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Dark luxury vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between z-10">
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full border border-white/25 bg-black/60 px-3 py-1 text-[10px] uppercase tracking-widest text-[#f5d77f] backdrop-blur-md">
                      {exp.eyebrow}
                    </span>
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
                        isActive
                          ? 'border-[#d4af37] bg-[#d4af37] text-black font-bold'
                          : 'border-white/30 bg-black/50 text-white group-hover:border-[#d4af37]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl text-white">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-200 font-light line-clamp-2">
                      {exp.description}
                    </p>
                    
                    {/* Active expanded highlight */}
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="pt-2 text-xs text-[#f5d77f] flex items-center gap-2 border-t border-white/20 mt-2 font-medium"
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>{exp.highlight}</span>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
