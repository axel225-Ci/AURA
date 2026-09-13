import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PLATING_LAYERS } from '../data/restaurantData';
import { Play, Pause, RotateCcw, Sparkles, Thermometer, ChefHat, Check } from 'lucide-react';
import { SteamCanvas } from './SteamCanvas';
import { useTheme } from '../context/ThemeContext';

export const DishAssembly: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [currentStep, setCurrentStep] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= 5) {
            setIsPlaying(false);
            return 5;
          }
          return prev + 1;
        });
      }, 2200);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const resetAssembly = () => {
    setIsPlaying(false);
    setCurrentStep(1);
  };

  const activeLayer = PLATING_LAYERS[currentStep - 1];

  return (
    <section id="dish-assembly" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#fbf8f2] border-[#e2d7c7]' : 'bg-[#0b0a08] border-[#1f1b15]'
    }`}>
      {/* Editorial Title */}
      <div className="relative z-10 mx-auto max-w-4xl text-center mb-12">
        <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
          isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
        }`}>
          L’Atelier du Geste — Démonstration
        </span>
        <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${
          isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
        }`}>
          Le Dressage Couche par Couche
        </h2>
        <p className={`mt-3 text-sm max-w-xl mx-auto font-light leading-relaxed ${
          isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
        }`}>
          Assistez en direct à l’architecture de notre Garba Royal au Thon de Bassam.
          Chaque composant se dépose selon une température exacte, un geste précis et une harmonie chromatique.
        </p>

        {/* Assembly Controls Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`flex items-center gap-2 rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] transition-all font-medium ${
              isLight
                ? 'border-[#b38210] bg-[#b38210]/15 text-[#b38210] hover:bg-[#b38210] hover:text-white'
                : 'border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0a08]'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>Dressage Automatique</span>
              </>
            )}
          </button>

          <button
            onClick={resetAssembly}
            className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs transition-all ${
              isLight
                ? 'border-[#d8ccbb] bg-[#ffffff] text-[#6e6254] hover:border-[#b38210] hover:text-[#1d1814]'
                : 'border-[#382f24] bg-[#14120e] text-[#8c8273] hover:border-[#d4af37] hover:text-[#f4eee6]'
            }`}
            title="Recommencer le dressage"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Réinitialiser</span>
          </button>
        </div>

        {/* Step Indicator Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {PLATING_LAYERS.map((layer) => (
            <button
              key={layer.step}
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep(layer.step);
              }}
              className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-all duration-300 ${
                layer.step === currentStep
                  ? isLight
                    ? 'border border-[#b38210] bg-[#b38210]/20 text-[#b38210] font-semibold'
                    : 'border border-[#d4af37] bg-[#d4af37]/20 text-[#d4af37] font-medium'
                  : layer.step < currentStep
                  ? isLight
                    ? 'border border-[#d8ccbb] bg-[#ffffff] text-[#1d1814]'
                    : 'border border-[#382f24] bg-[#1a1713] text-[#f4eee6]'
                  : isLight
                  ? 'border border-transparent bg-[#eae3d5] text-[#857868]'
                  : 'border border-transparent bg-[#14120e] text-[#6b6255] hover:text-[#b8afa3]'
              }`}
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full text-[10px] border border-current">
                {layer.step < currentStep ? '✓' : layer.step}
              </span>
              <span className="hidden sm:inline text-[11px]">{layer.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Dressage Visual Canvas and Steps Details */}
      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Plating Presentation */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            <div className={`relative h-[320px] w-[320px] sm:h-[420px] sm:w-[420px] rounded-full p-4 border flex items-center justify-center overflow-hidden transition-all ${
              isLight
                ? 'border-[#e2d7c7] bg-[#f5efe4] shadow-[0_25px_50px_rgba(0,0,0,0.08)]'
                : 'border-[#2b251d] bg-[#110f0c] shadow-[0_25px_60px_rgba(0,0,0,0.85)]'
            }`}>
              
              {/* Ceramic Plate Texture */}
              <div className={`absolute inset-4 rounded-full border p-4 flex items-center justify-center ${
                isLight
                  ? 'border-[#d6c8b2] bg-gradient-to-br from-[#ffffff] via-[#f7f2e8] to-[#eee5d3]'
                  : 'border-[#3b3226]/80 bg-gradient-to-br from-[#1c1915] via-[#12100d] to-[#090806]'
              }`}>
                
                {/* Live Steam during hot steps */}
                {currentStep >= 3 && (
                  <SteamCanvas intensity={currentStep >= 4 ? 0.9 : 0.5} speed={1.0} />
                )}

                {/* Layer 1: Base Plate Ceramic (Step 1+) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className={`absolute inset-8 rounded-full border flex items-center justify-center shadow-inner ${
                    isLight
                      ? 'border-[#d8ccbb] bg-[#faf6ee]'
                      : 'border-[#382f24] bg-[#181512]'
                  }`}
                >
                  <div className="h-full w-full rounded-full border border-[#d4af37]/20 flex items-center justify-center relative">
                    <span className={`text-[10px] uppercase tracking-[0.2em] font-mono ${
                      isLight ? 'text-[#8c7e6c]' : 'text-[#554d42]'
                    }`}>
                      ARGILE D'ABENGOUROU 48°C
                    </span>
                  </div>
                </motion.div>

                {/* Layer 2: L’Attiéké d’Or Aéré (Step 2+) */}
                <AnimatePresence>
                  {currentStep >= 2 && (
                    <motion.div
                      key="layer-attieke"
                      initial={{ scale: 0.2, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 0.95, rotate: 0 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute h-48 w-48 sm:h-60 sm:w-60 rounded-full bg-gradient-to-tr from-[#e5d5b7] via-[#cfbc96] to-[#dfceab] border border-[#c4ae80]/50 flex items-center justify-center shadow-md"
                    >
                      {/* Grain pattern simulation */}
                      <svg className="h-full w-full p-3 opacity-60" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="38" fill="none" stroke="#b39762" strokeWidth="1" strokeDasharray="3 3" />
                        <circle cx="50" cy="50" r="26" fill="none" stroke="#a08249" strokeWidth="1.5" strokeDasharray="4 2" />
                        <circle cx="50" cy="50" r="14" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="2 3" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Layer 3: Cœur de Thon Rouge de Grand-Bassam (Step 3+) */}
                <AnimatePresence>
                  {currentStep >= 3 && (
                    <motion.div
                      key="layer-thon"
                      initial={{ y: -60, scale: 0.4, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
                      className="relative z-20 h-24 w-24 sm:h-32 sm:w-32 rounded-full overflow-hidden border-2 border-[#dc5c2c]/80 shadow-[0_12px_28px_rgba(220,92,44,0.4)]"
                    >
                      <img
                        src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80"
                        alt="Thon Rouge de Grand-Bassam"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Layer 4: Réduction d'Huile Rouge & Akpi (Step 4+) */}
                <AnimatePresence>
                  {currentStep >= 4 && (
                    <motion.div
                      key="layer-sauce"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.6 }}
                      className="absolute inset-0 z-25 pointer-events-none flex items-center justify-center"
                    >
                      <svg className="h-64 w-64 sm:h-72 sm:w-72" viewBox="0 0 200 200">
                        <motion.path
                          d="M 50 100 C 60 40, 140 40, 150 100 C 160 160, 40 160, 50 100"
                          fill="none"
                          stroke="#c83f12"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 1.2, ease: 'easeInOut' }}
                        />
                        {/* Drops of sauce */}
                        <motion.circle cx="45" cy="85" r="3.5" fill="#c83f12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8 }} />
                        <motion.circle cx="155" cy="115" r="4.5" fill="#c83f12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.0 }} />
                        <motion.circle cx="100" cy="165" r="3" fill="#c83f12" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 }} />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Layer 5: Touche Finale d'Or Pur & Pousses de Bissap (Step 5) */}
                <AnimatePresence>
                  {currentStep === 5 && (
                    <motion.div
                      key="layer-herbs"
                      initial={{ scale: 1.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.65, ease: 'easeOut' }}
                      className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center"
                    >
                      <div className="relative h-44 w-44">
                        {/* Gold specs */}
                        <div className="absolute top-6 left-12 h-2.5 w-2.5 rounded-full bg-[#d4af37] shadow-[0_0_10px_#d4af37] animate-ping" />
                        <div className="absolute bottom-8 right-10 h-2 w-2 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]" />
                        {/* Purple Bissap shoots */}
                        <div className="absolute top-10 right-14 h-2.5 w-3.5 rounded-full bg-[#831843] shadow-[0_0_6px_rgba(131,24,67,0.5)] rotate-45" />
                        <div className="absolute bottom-12 left-10 h-3 w-2 rounded-full bg-[#9d174d] -rotate-12" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            </div>
            
            <span className={`mt-3 text-[11px] italic font-serif ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>
              Garba Royal au Thon Rouge de Grand-Bassam — Vue zénithale du dressage
            </span>
          </div>

          {/* Right Step Narrative Explanation */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45 }}
                className={`rounded-2xl border p-6 sm:p-8 space-y-4 transition-all ${
                  isLight
                    ? 'border-[#e2d7c7] bg-[#ffffff] shadow-md'
                    : 'border-[#2b251d] bg-[#14120e] shadow-xl'
                }`}
              >
                <div className={`flex items-center justify-between border-b pb-4 ${
                  isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
                }`}>
                  <div className="flex items-center gap-2">
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      isLight ? 'bg-[#b38210] text-white' : 'bg-[#d4af37] text-[#0b0a08]'
                    }`}>
                      {activeLayer.step}
                    </span>
                    <span className={`text-xs uppercase tracking-[0.25em] font-semibold ${
                      isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                    }`}>
                      Étape {activeLayer.step} sur 5
                    </span>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs ${
                    isLight ? 'text-[#6e6254]' : 'text-[#a89e90]'
                  }`}>
                    <Thermometer className="h-3.5 w-3.5 text-[#dc5c2c]" />
                    <span>{activeLayer.temperature}</span>
                  </div>
                </div>

                <h3 className={`font-serif text-2xl ${
                  isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                }`}>
                  {activeLayer.title}
                </h3>

                <div className={`rounded-lg p-3 text-xs font-mono ${
                  isLight
                    ? 'bg-[#f7f2e8] text-[#b38210] border border-[#e2d7c7]'
                    : 'bg-[#1a1713] text-[#d4af37]'
                }`}>
                  {activeLayer.element}
                </div>

                <p className={`text-xs sm:text-sm leading-relaxed font-light ${
                  isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'
                }`}>
                  {activeLayer.description}
                </p>

                {/* Progress bar */}
                <div className="pt-2">
                  <div className={`h-1 w-full rounded-full overflow-hidden ${
                    isLight ? 'bg-[#e8ded0]' : 'bg-[#221e18]'
                  }`}>
                    <div
                      className="h-full bg-gradient-to-r from-[#c85a17] to-[#d4af37] transition-all duration-500"
                      style={{ width: `${(activeLayer.step / 5) * 100}%` }}
                    />
                  </div>
                </div>

                <div className={`flex items-center justify-between pt-2 text-[11px] ${
                  isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                }`}>
                  <span>Geste : Précision Haute Horlogerie</span>
                  <span className={`font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                    {activeLayer.step === 5 ? 'Dressage Parachevé' : 'En cours de création...'}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
