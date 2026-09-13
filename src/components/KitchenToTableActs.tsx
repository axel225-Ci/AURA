import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KITCHEN_ACTS } from '../data/restaurantData';
import { Flame, Clock, Compass, Eye, Sparkles, ChevronRight } from 'lucide-react';
import { SteamCanvas } from './SteamCanvas';
import { useTheme } from '../context/ThemeContext';

export const KitchenToTableActs: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [currentActIndex, setCurrentActIndex] = useState(0);
  const [fireIntensity, setFireIntensity] = useState(0.7); // For Act 2
  const [clocheLifted, setClocheLifted] = useState(false); // For Act 4

  const act = KITCHEN_ACTS[currentActIndex];

  return (
    <section id="kitchen-acts" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#fcfaf6] border-[#e2d7c7]' : 'bg-[#0e0c0a] border-[#1f1b15]'
    }`}>
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(200,90,23,0.06)_0%,transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
            isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
          }`}>
            Chorégraphie en Cinq Temps
          </span>
          <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${
            isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
          }`}>
            De la Terre à la Table
          </h2>
          <p className={`mt-3 text-sm font-light leading-relaxed ${
            isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
          }`}>
            Chaque service est une représentation théâtrale en cinq actes silencieux,
            où les éléments bruts s’élèvent vers l’instant pur de la dégustation.
          </p>

          {/* Act Progress Stepper */}
          <div className="mt-8 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto py-2">
            {KITCHEN_ACTS.map((a, idx) => (
              <button
                key={a.number}
                onClick={() => {
                  setCurrentActIndex(idx);
                  if (idx !== 3) setClocheLifted(false);
                }}
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-all duration-300 ${
                  idx === currentActIndex
                    ? isLight
                      ? 'border border-[#b38210] bg-[#ffffff] text-[#b38210] font-semibold shadow-md'
                      : 'border border-[#d4af37] bg-[#221c15] text-[#d4af37] font-medium shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                    : isLight
                    ? 'border border-[#e2d7c7] bg-[#f0e9dc] text-[#6e6254] hover:text-[#1d1814]'
                    : 'border border-[#2d261e] bg-[#12100d] text-[#8c8273] hover:text-[#f4eee6]'
                }`}
              >
                <span className="font-mono text-[10px]">{a.number}</span>
                <span className="hidden md:inline font-serif">{a.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Act Stage with 5 UNIQUE Interaction Mechanics */}
        <div className={`relative rounded-3xl border p-6 sm:p-10 shadow-2xl overflow-hidden transition-all ${
          isLight
            ? 'border-[#e2d7c7] bg-[#ffffff] shadow-xl'
            : 'border-[#2b241b] bg-[#13110e] shadow-2xl'
        }`}>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Act Visual Stage with Unique Transition per Act */}
            <div className="lg:col-span-7 relative">
              <div className={`relative aspect-[16/11] w-full rounded-2xl overflow-hidden border ${
                isLight ? 'border-[#e2d7c7] bg-[#f5efe4]' : 'border-[#332b21] bg-[#0b0a08]'
              }`}>
                
                {/* Act-specific visual layers */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={act.number}
                    initial={{
                      opacity: 0,
                      scale: currentActIndex === 0 ? 0.92 : currentActIndex === 1 ? 1.08 : 1,
                      x: currentActIndex === 2 ? 40 : currentActIndex === 3 ? -40 : 0
                    }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <img
                      src={act.image}
                      alt={act.title}
                      className="h-full w-full object-cover"
                      style={{
                        filter: currentActIndex === 1
                          ? `brightness(${0.8 + fireIntensity * 0.4}) contrast(1.15)`
                          : 'brightness(0.9) contrast(1.05)'
                      }}
                    />

                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    {/* ACT 1: Terroir mist & dew particles */}
                    {currentActIndex === 0 && (
                      <SteamCanvas intensity={0.4} speed={0.5} showEmbers={false} />
                    )}

                    {/* ACT 2: Fire Braise & Embers slider effect */}
                    {currentActIndex === 1 && (
                      <div className="absolute inset-0 pointer-events-none">
                        <SteamCanvas intensity={fireIntensity} speed={1.4} showEmbers={true} />
                        <div
                          className="absolute inset-0 bg-[#c85a17]/20 mix-blend-color-dodge transition-opacity duration-300"
                          style={{ opacity: fireIntensity }}
                        />
                      </div>
                    )}

                    {/* ACT 3: Geometric dressage blueprint overlay */}
                    {currentActIndex === 2 && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-8">
                        <svg className="h-full w-full opacity-40" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="35" fill="none" stroke="#d4af37" strokeWidth="0.5" strokeDasharray="2 3" />
                          <line x1="50" y1="5" x2="50" y2="95" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 3" />
                          <line x1="5" y1="50" x2="95" y2="50" stroke="#d4af37" strokeWidth="0.4" strokeDasharray="3 3" />
                        </svg>
                      </div>
                    )}

                    {/* ACT 4: Interactive Silver Cloche Lift */}
                    {currentActIndex === 3 && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <AnimatePresence>
                          {!clocheLifted ? (
                            <motion.button
                              onClick={() => setClocheLifted(true)}
                              initial={{ y: 0, opacity: 1 }}
                              exit={{ y: -120, opacity: 0 }}
                              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                              className={`group relative z-30 flex flex-col items-center cursor-pointer rounded-2xl border backdrop-blur-md px-8 py-6 shadow-2xl ${
                                isLight
                                  ? 'border-[#b38210]/60 bg-[#ffffff]/95'
                                  : 'border-[#d4af37]/60 bg-[#16130f]/95'
                              }`}
                            >
                              <div className="h-16 w-24 rounded-t-full border border-[#d4af37] bg-gradient-to-b from-[#e5d4b5] to-[#7d6c52] shadow-inner mb-3 flex items-center justify-center">
                                <div className="h-3 w-3 rounded-full bg-[#d4af37] -mt-10" />
                              </div>
                              <span className={`text-xs uppercase tracking-[0.25em] font-semibold ${
                                isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                              }`}>
                                Lever la Cloche d'Argent
                              </span>
                              <span className={`text-[10px] mt-1 font-serif italic ${
                                isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                              }`}>
                                Cliquez pour révéler la création
                              </span>
                            </motion.button>
                          ) : (
                            <div className="absolute bottom-4 left-4 rounded-full bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1 text-[11px] text-[#d4af37]">
                              Cloche d’orfèvre levée à la minute
                            </div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}

                    {/* ACT 5: Candlelit Table Warmth */}
                    {currentActIndex === 4 && (
                      <div className="absolute inset-0 bg-radial from-[#d4af37]/15 to-transparent pointer-events-none" />
                    )}

                  </motion.div>
                </AnimatePresence>

                {/* Corner Act Badge */}
                <div className={`absolute top-4 left-4 z-20 rounded-full border backdrop-blur-md px-3 py-1 text-[11px] font-mono ${
                  isLight
                    ? 'border-[#e2d7c7] bg-[#ffffff]/90 text-[#b38210]'
                    : 'border-[#3d3429] bg-[#12100d]/85 text-[#d4af37]'
                }`}>
                  {act.timeframe}
                </div>
              </div>
            </div>

            {/* Act Narrative & Dedicated Interactive Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className={`text-xs uppercase tracking-[0.3em] font-semibold ${
                  isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                }`}>
                  {act.number}
                </span>
                <h3 className={`font-serif text-3xl sm:text-4xl mt-1 ${
                  isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                }`}>
                  {act.title}
                </h3>
                <p className={`text-xs font-serif italic mt-1 ${
                  isLight ? 'text-[#b38210]' : 'text-[#d4af37]/90'
                }`}>
                  {act.subtitle}
                </p>
              </div>

              {/* Chef Quote for the Act */}
              <blockquote className={`border-l-2 pl-4 text-sm sm:text-base font-serif italic leading-relaxed ${
                isLight
                  ? 'border-[#b38210] text-[#3d352e]'
                  : 'border-[#d4af37] text-[#e3dad0]'
              }`}>
                {act.quote}
              </blockquote>

              {/* Sensory Focus */}
              <div className={`rounded-xl border p-4 space-y-1.5 ${
                isLight ? 'border-[#e2d7c7] bg-[#f7f2e8]' : 'border-[#2d261e] bg-[#171410]'
              }`}>
                <span className={`text-[10px] uppercase tracking-[0.2em] block ${
                  isLight ? 'text-[#857868]' : 'text-[#8c8273]'
                }`}>
                  Empreinte Sensorielle :
                </span>
                <p className={`text-xs font-light ${isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'}`}>
                  {act.sensoryFocus}
                </p>
              </div>

              {/* Dedicated Act Interactive Mechanics */}
              <div className="pt-2">
                {currentActIndex === 1 && (
                  <div className={`rounded-xl border p-4 space-y-2 ${
                    isLight ? 'border-[#e2d7c7] bg-[#fbf5eb]' : 'border-[#3d2719] bg-[#1a140e]'
                  }`}>
                    <div className="flex items-center justify-between text-xs text-[#c85a17]">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Flame className="h-4 w-4 text-[#c85a17]" />
                        <span>Contrôler la Braise de Sarments :</span>
                      </span>
                      <span className="font-mono text-[11px]">{Math.round(fireIntensity * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.2"
                      max="1.5"
                      step="0.1"
                      value={fireIntensity}
                      onChange={(e) => setFireIntensity(parseFloat(e.target.value))}
                      className="w-full accent-[#c85a17] cursor-pointer"
                    />
                  </div>
                )}

                {currentActIndex === 3 && (
                  <button
                    onClick={() => setClocheLifted(!clocheLifted)}
                    className={`w-full rounded-xl border py-3 text-xs uppercase tracking-widest transition-colors font-medium ${
                      isLight
                        ? 'border-[#b38210]/40 bg-[#b38210]/15 text-[#b38210] hover:bg-[#b38210] hover:text-white'
                        : 'border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0a08]'
                    }`}
                  >
                    {clocheLifted ? 'Reposer la cloche d’argent' : 'Dévoiler le service à cloche'}
                  </button>
                )}

                {currentActIndex !== 1 && currentActIndex !== 3 && (
                  <button
                    onClick={() => setCurrentActIndex((prev) => (prev + 1) % KITCHEN_ACTS.length)}
                    className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors font-medium ${
                      isLight ? 'text-[#b38210] hover:text-[#1d1814]' : 'text-[#d4af37] hover:text-[#f4eee6]'
                    }`}
                  >
                    <span>Passer à l’acte suivant</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
