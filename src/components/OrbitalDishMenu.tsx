import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { Dish } from '../types';
import { SteamCanvas } from './SteamCanvas';
import { Sparkles, Flame, Wine, Compass, ChevronRight, ChevronLeft, Eye, RotateCw } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface OrbitalDishMenuProps {
  onSelectDishForConstellation?: (dish: Dish) => void;
}

export const OrbitalDishMenu: React.FC<OrbitalDishMenuProps> = ({
  onSelectDishForConstellation
}) => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [currentIndex, setCurrentIndex] = useState(0);
  const [aromaFocus, setAromaFocus] = useState(1); // 0 (diffuse aroma) to 1 (sharp focus)
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeDish = SIGNATURE_DISHES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SIGNATURE_DISHES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SIGNATURE_DISHES.length) % SIGNATURE_DISHES.length);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: y * -18, y: x * 18 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="orbital-dishes" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 ${
      isLight ? 'bg-[#f7f2e8] border-t border-[#e2d7c7]' : 'bg-[#0d0b09] border-t border-[#1a1611]'
    }`}>
      {/* Background celestial orbit lines */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center opacity-25">
        <div className="h-[680px] w-[680px] rounded-full border border-[#d4af37]/20 border-dashed animate-[spin_160s_linear_infinite]" />
        <div className="absolute h-[880px] w-[880px] rounded-full border border-[#3d3429]/40" />
      </div>

      {/* Section Eyebrow & Title */}
      <div className="relative z-10 mx-auto max-w-5xl text-center mb-12">
        <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
          Grammaire Culinaire & Transition Orbitale
        </span>
        <h2 className={`font-serif text-3xl sm:text-5xl mt-2 ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
          Le Théâtre des Plats en Mouvement
        </h2>
        <p className={`mt-3 text-sm max-w-xl mx-auto font-light ${isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'}`}>
          Au centre, le plat gravite sur une orbite invisible. L’arôme opère la mise au point sensorielle,
          révélant la chair nacrée, les sauces miroitantes et les notes de dégustation.
        </p>

        {/* Aroma Focus-Pull Interactive Controller */}
        <div className={`mt-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs shadow-sm ${
          isLight ? 'border-[#e2d7c7] bg-[#ffffff]' : 'border-[#2e271f] bg-[#14120e]/80'
        }`}>
          <Eye className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
          <span className={`uppercase tracking-wider text-[10px] ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>Mise au point olfactive :</span>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>Brume</span>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={aromaFocus}
              onChange={(e) => setAromaFocus(parseFloat(e.target.value))}
              className={`w-24 sm:w-32 cursor-pointer ${isLight ? 'accent-[#b38210]' : 'accent-[#d4af37]'}`}
            />
            <span className={`text-[10px] font-medium ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>Netteté Pure</span>
          </div>
        </div>
      </div>

      {/* Main Orbital Stage */}
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Details: Terroir & Description */}
          <div className="lg:col-span-3 order-2 lg:order-1 text-center lg:text-left space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-left-${activeDish.id}`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div>
                  <span className={`text-[10px] uppercase tracking-[0.25em] ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
                    Origine & Terroir
                  </span>
                  <div className={`mt-1 flex items-center justify-center lg:justify-start gap-2 text-xs font-serif ${
                    isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                  }`}>
                    <Compass className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                    <span>{activeDish.terroir}</span>
                  </div>
                </div>

                <div className={`border-l pl-4 py-1 text-left hidden sm:block ${
                  isLight ? 'border-[#b38210]/40' : 'border-[#d4af37]/30'
                }`}>
                  <span className={`text-[10px] uppercase tracking-[0.2em] ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>
                    Profil de Cuisson
                  </span>
                  <p className={`font-serif italic text-sm mt-1 ${isLight ? 'text-[#1d1814]' : 'text-[#e0d6c8]'}`}>
                    {activeDish.temperature}
                  </p>
                </div>

                <p className={`text-xs leading-relaxed font-light ${isLight ? 'text-[#5e5346]' : 'text-[#b0a597]'}`}>
                  {activeDish.description}
                </p>

                {/* Aroma Notes Chips */}
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8c8273] block mb-2">
                    Sillage Aromatique
                  </span>
                  <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start">
                    {activeDish.aromaNotes.map((note, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-[#3b3226] bg-[#16130f] px-2.5 py-1 text-[10px] text-[#d4af37]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Center Stage: The Floating 3D Plate with Orbital Swap Motion */}
          <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="lg:col-span-6 order-1 lg:order-2 flex flex-col items-center justify-center relative perspective-[1200px]"
          >
            {/* Orbital Navigation Controls */}
            <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between z-30 pointer-events-none px-2 sm:px-4">
              <button
                onClick={handlePrev}
                className="pointer-events-auto flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#3d3429] bg-[#14120e]/90 text-[#f4eee6] shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#d4af37] hover:text-[#d4af37] hover:scale-105"
                title="Plat précédent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                className="pointer-events-auto flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#3d3429] bg-[#14120e]/90 text-[#f4eee6] shadow-xl backdrop-blur-md transition-all duration-300 hover:border-[#d4af37] hover:text-[#d4af37] hover:scale-105"
                title="Plat suivant"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Central Orbital Dish Stage */}
            <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px] flex items-center justify-center">
              
              {/* Outer halo with gentle rotation */}
              <div className="absolute inset-0 rounded-full border border-[#d4af37]/20 border-dashed animate-[spin_80s_linear_infinite]" />
              
              {/* Warm light pool beneath the dish */}
              <div className="absolute h-64 w-64 rounded-full bg-[#c85a17]/15 blur-3xl pointer-events-none" />

              {/* AnimatePresence for Orbital Swap */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDish.id}
                  initial={{
                    x: 120,
                    scale: 0.8,
                    rotate: 15,
                    opacity: 0
                  }}
                  animate={{
                    x: 0,
                    scale: 1,
                    rotate: 0,
                    opacity: 1
                  }}
                  exit={{
                    x: -120,
                    scale: 0.8,
                    rotate: -15,
                    opacity: 0
                  }}
                  transition={{
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1]
                  }}
                  style={{
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                    transition: 'transform 0.15s ease-out'
                  }}
                  className="relative z-20 h-full w-full flex items-center justify-center cursor-grab active:cursor-grabbing group"
                >
                  {/* Plate Container with ceramic shadow & depth separation */}
                  <div className="relative h-[280px] w-[280px] sm:h-[380px] sm:w-[380px] rounded-full p-3 sm:p-5 border border-[#382f24] bg-gradient-to-br from-[#1c1914] via-[#12100d] to-[#0a0907] shadow-[0_30px_70px_rgba(0,0,0,0.85),inset_0_2px_12px_rgba(212,175,55,0.12)]">
                    
                    {/* Live Steam on hot dishes */}
                    {activeDish.steamIntensity && activeDish.steamIntensity > 0.3 && (
                      <SteamCanvas
                        intensity={activeDish.steamIntensity}
                        speed={1.1}
                        className="rounded-full"
                      />
                    )}

                    {/* Food Photo with "Aroma Reveal" Focus Pull */}
                    <div className="relative h-full w-full rounded-full overflow-hidden border border-[#2d261e]">
                      <motion.img
                        src={activeDish.image}
                        alt={activeDish.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        style={{
                          filter: `blur(${(1 - aromaFocus) * 14}px) brightness(${0.7 + aromaFocus * 0.35}) contrast(1.08)`
                        }}
                      />

                      {/* Specular highlight on plate gloss */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-60 rounded-full" />
                      
                      {/* Vignette ring */}
                      <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-[#d4af37]/30 shadow-inner" />
                    </div>

                    {/* Badge on Plate Rim */}
                    <div className="absolute -bottom-2 sm:bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-[#d4af37]/40 bg-[#16130f]/95 px-3 py-1 backdrop-blur-md shadow-xl flex items-center gap-1.5 text-[10px] text-[#d4af37]">
                      <Sparkles className="h-3 w-3" />
                      <span className="uppercase tracking-widest">{activeDish.price}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Indicator dots */}
            <div className="mt-4 flex items-center gap-2">
              {SIGNATURE_DISHES.map((d, idx) => (
                <button
                  key={d.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === currentIndex
                      ? 'w-6 bg-[#d4af37]'
                      : 'w-1.5 bg-[#3a3227] hover:bg-[#6e604f]'
                  }`}
                  aria-label={`Voir ${d.name}`}
                />
              ))}
            </div>
          </div>

          {/* Right Details: Wine Pairing & Culinary Actions */}
          <div className="lg:col-span-3 order-3 text-center lg:text-left space-y-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-right-${activeDish.id}`}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                <div>
                  <span className={`text-[10px] uppercase tracking-[0.25em] ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
                    Création No. {currentIndex + 1}
                  </span>
                  <h3 className={`font-serif text-2xl sm:text-3xl mt-1 leading-snug ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                    {activeDish.name}
                  </h3>
                  <p className={`font-serif italic text-xs mt-1 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
                    {activeDish.subtitle}
                  </p>
                </div>

                <div className={`rounded-xl border p-3.5 space-y-2 ${
                  isLight ? 'border-[#e2d7c7] bg-[#ffffff] shadow-sm' : 'border-[#2a241b] bg-[#14120e]'
                }`}>
                  <div className={`flex items-center gap-2 text-[11px] uppercase tracking-wider ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
                    <Wine className="h-3.5 w-3.5" />
                    <span>Accord Sommelier</span>
                  </div>
                  <p className={`text-xs font-light italic ${isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'}`}>
                    {activeDish.pairing}
                  </p>
                </div>

                {/* Interactive CTA to explore constellation or assemble */}
                <div className="space-y-2 pt-2">
                  {onSelectDishForConstellation && (
                    <button
                      onClick={() => onSelectDishForConstellation(activeDish)}
                      className={`w-full flex items-center justify-between rounded-lg border px-4 py-2.5 text-xs transition-all ${
                        isLight
                          ? 'border-[#d8ccbb] bg-[#ffffff] text-[#1d1814] hover:border-[#b38210] hover:bg-[#f3ede2]'
                          : 'border-[#3b3226] bg-[#1a1713] text-[#f4eee6] hover:border-[#d4af37] hover:bg-[#221e18]'
                      }`}
                    >
                      <span className="uppercase tracking-wider">Explorer la constellation</span>
                      <ChevronRight className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                    </button>
                  )}
                  <a
                    href="#reservation"
                    className={`block text-center w-full rounded-lg border px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-all ${
                      isLight
                        ? 'bg-[#b38210]/15 border-[#b38210]/40 text-[#b38210] hover:bg-[#b38210] hover:text-white'
                        : 'bg-[#d4af37]/10 border-[#d4af37]/40 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0a08]'
                    }`}
                  >
                    Déguster ce soir
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
