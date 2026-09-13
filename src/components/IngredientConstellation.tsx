import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { Dish } from '../types';
import { Sparkles, Compass, MapPin, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface IngredientConstellationProps {
  selectedDish?: Dish;
}

export const IngredientConstellation: React.FC<IngredientConstellationProps> = ({
  selectedDish = SIGNATURE_DISHES[0]
}) => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [activeIngredientIndex, setActiveIngredientIndex] = useState<number | null>(0);
  const dish = selectedDish || SIGNATURE_DISHES[0];

  const activeIngredient = activeIngredientIndex !== null ? dish.ingredients[activeIngredientIndex] : null;

  return (
    <section id="ingredient-constellation" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f6f0e4] border-[#e2d7c7]' : 'bg-[#0d0b09] border-[#1e1913]'
    }`}>
      {/* Background Starfield / Dust */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-noise opacity-30" />
      
      {/* Radial soft amber glow behind constellation */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-[#d4af37]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-5xl text-center mb-12">
        <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
          Cartographie Céleste du Terroir
        </span>
        <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
          La Constellation des Ingrédients
        </h2>
        <p className={`mt-3 text-sm max-w-lg mx-auto font-light ${isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'}`}>
          Chaque création est un écosystème en gravitation. Explorez les origines géographiques,
          les cueillettes sauvages et les terroirs reliés au cœur du plat.
        </p>
        <p className={`mt-2 text-xs font-serif italic ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]/80'}`}>
          Plat en observation : {dish.name}
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Constellation Interactive Diagram */}
          <div className="lg:col-span-8 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px]">
            
            {/* SVG Connecting Filaments */}
            <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 500 500">
              <defs>
                <linearGradient id="filament-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#c85a17" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Orbit rings */}
              <circle cx="250" cy="250" r="140" fill="none" stroke="#2a241b" strokeWidth="1" strokeDasharray="3 6" />
              <circle cx="250" cy="250" r="190" fill="none" stroke="#221e18" strokeWidth="1" />

              {/* Filament lines to each node */}
              {dish.ingredients.map((ing, idx) => {
                const rad = (ing.angle * Math.PI) / 180;
                const targetX = 250 + Math.cos(rad) * ing.distance;
                const targetY = 250 + Math.sin(rad) * ing.distance;
                const isActive = activeIngredientIndex === idx;

                return (
                  <g key={idx}>
                    <motion.line
                      x1="250"
                      y1="250"
                      x2={targetX}
                      y2={targetY}
                      stroke={isActive ? 'url(#filament-glow)' : '#3d3429'}
                      strokeWidth={isActive ? 2 : 1}
                      strokeDasharray={isActive ? 'none' : '4 4'}
                      animate={{
                        opacity: isActive ? 1 : 0.4
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    {/* Pulsing particle traveling along the active filament */}
                    {isActive && (
                      <motion.circle
                        r="3"
                        fill="#d4af37"
                        initial={{ cx: 250, cy: 250 }}
                        animate={{ cx: [250, targetX], cy: [250, targetY] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Center Dish Node */}
            <div className="relative z-20 h-28 w-28 sm:h-36 sm:w-36 rounded-full p-2 border border-[#d4af37]/40 bg-[#16130f] shadow-[0_0_35px_rgba(212,175,55,0.15)] flex items-center justify-center">
              <div className="h-full w-full rounded-full overflow-hidden border border-[#3a3227]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-2 rounded-full bg-[#0b0a08] border border-[#d4af37]/50 px-2 py-0.5 text-[9px] uppercase tracking-widest text-[#d4af37]">
                Le Cœur
              </div>
            </div>

            {/* Orbiting Ingredient Satellite Nodes */}
            {dish.ingredients.map((ing, idx) => {
              const rad = (ing.angle * Math.PI) / 180;
              // Map 500x500 svg coordinates to percentage for responsiveness
              const leftPercent = 50 + ((Math.cos(rad) * ing.distance) / 250) * 45;
              const topPercent = 50 + ((Math.sin(rad) * ing.distance) / 250) * 45;
              const isActive = activeIngredientIndex === idx;

              return (
                <motion.button
                  key={idx}
                  onClick={() => setActiveIngredientIndex(idx)}
                  onMouseEnter={() => setActiveIngredientIndex(idx)}
                  style={{
                    left: `${leftPercent}%`,
                    top: `${topPercent}%`
                  }}
                  whileHover={{ scale: 1.15 }}
                  className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center cursor-pointer transition-all duration-300 focus:outline-none`}
                  title={ing.name}
                >
                  <div
                    className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? 'border-[#d4af37] bg-[#241f17] shadow-[0_0_20px_rgba(212,175,55,0.5)]'
                        : 'border-[#3d3429] bg-[#14120e] group-hover:border-[#d4af37]/60'
                    }`}
                  >
                    <span className="text-[11px] font-serif text-[#d4af37]">
                      {idx + 1}
                    </span>
                  </div>
                  <span
                    className={`mt-1.5 whitespace-nowrap text-[10px] sm:text-xs tracking-wider transition-colors ${
                      isActive
                        ? 'text-[#d4af37] font-medium'
                        : 'text-[#8c8273] group-hover:text-[#f4eee6]'
                    }`}
                  >
                    {ing.name}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Ingredient Inspector Card */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              {activeIngredient ? (
                <motion.div
                  key={activeIngredient.name}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35 }}
                  className={`rounded-2xl border p-6 sm:p-7 space-y-4 shadow-xl transition-all ${
                    isLight
                      ? 'border-[#e2d7c7] bg-[#ffffff]'
                      : 'border-[#2e261d] bg-[#14120e]'
                  }`}
                >
                  <div className={`flex items-center gap-2 text-xs uppercase tracking-[0.25em] ${
                    isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                  }`}>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Rôle dans l’assiette</span>
                  </div>

                  <h3 className={`font-serif text-2xl ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                    {activeIngredient.name}
                  </h3>

                  <div className={`inline-block rounded-md border px-3 py-1 text-xs ${
                    isLight
                      ? 'border-[#e2d7c7] bg-[#f7f2e8] text-[#b38210]'
                      : 'border-[#3a3227] bg-[#1a1713] text-[#d4af37]'
                  }`}>
                    {activeIngredient.role}
                  </div>

                  <div className={`space-y-2 pt-2 border-t ${isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'}`}>
                    <div className={`flex items-start gap-2 text-xs ${isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'}`}>
                      <MapPin className={`h-4 w-4 shrink-0 mt-0.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                      <div>
                        <span className={`text-[10px] uppercase tracking-wider block ${isLight ? 'text-[#857868]' : 'text-[#8c8273]'}`}>
                          Terroir & Provenance
                        </span>
                        <span className={`font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                          {activeIngredient.origin}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className={`text-xs italic font-serif leading-relaxed ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>
                    « Cueillie dans le respect des cycles lunaires, cette matière première apporte la tension
                    aromatique indispensable à l’harmonie de la création. »
                  </p>
                </motion.div>
              ) : (
                <div className={`rounded-2xl border p-6 text-center text-xs ${
                  isLight ? 'border-[#e2d7c7] bg-[#ffffff] text-[#857868]' : 'border-[#252019] bg-[#12100d] text-[#8c8273]'
                }`}>
                  Survolez ou cliquez sur une étoile pour révéler son terroir
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
