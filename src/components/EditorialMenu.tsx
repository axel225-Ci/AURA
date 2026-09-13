import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EDITORIAL_MENU_ITEMS } from '../data/restaurantData';
import { Dish } from '../types';
import { Wine, Sparkles, Compass, Thermometer, ArrowUpRight } from 'lucide-react';
import { SteamCanvas } from './SteamCanvas';
import { useTheme } from '../context/ThemeContext';

export const EditorialMenu: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [activeCategory, setActiveCategory] = useState<'entrees' | 'plats' | 'desserts' | 'caves'>('entrees');
  const [hoveredDishId, setHoveredDishId] = useState<string>(
    EDITORIAL_MENU_ITEMS.find((d) => d.category === 'entrees')?.id || ''
  );

  const filteredDishes = EDITORIAL_MENU_ITEMS.filter((d) => d.category === activeCategory);
  const activeDish = EDITORIAL_MENU_ITEMS.find((d) => d.id === hoveredDishId) || filteredDishes[0];

  const categories = [
    { id: 'entrees', label: 'Préludes Végétaux & Marins', count: '02 Actes' },
    { id: 'plats', label: 'Créations de Terre & de Mer', count: '03 Pièces' },
    { id: 'desserts', label: 'Épiloques Doux & Cristaux', count: '02 Sphères' },
    { id: 'caves', label: 'Caves & Distillats Éphémères', count: '02 Nectars' },
  ] as const;

  return (
    <section id="menu-editorial" className={`relative w-full py-24 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f7f3eb] border-[#e2d7c7]' : 'bg-[#0b0a08] border-[#1a1712]'
    }`}>
      {/* Category Atmosphere Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            activeCategory === 'entrees'
              ? 'bg-[radial-gradient(ellipse_at_30%_50%,rgba(40,60,45,0.12)_0%,transparent_70%)]'
              : activeCategory === 'plats'
              ? 'bg-[radial-gradient(ellipse_at_30%_50%,rgba(160,60,25,0.12)_0%,transparent_70%)]'
              : activeCategory === 'desserts'
              ? 'bg-[radial-gradient(ellipse_at_30%_50%,rgba(212,175,55,0.12)_0%,transparent_70%)]'
              : 'bg-[radial-gradient(ellipse_at_30%_50%,rgba(80,30,60,0.12)_0%,transparent_70%)]'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8 mb-12 ${
          isLight ? 'border-[#e2d7c7]' : 'border-[#252019]'
        }`}>
          <div>
            <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              Partition Gastronomique
            </span>
            <h2 className={`font-serif text-3xl sm:text-5xl md:text-6xl mt-2 font-normal ${
              isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
            }`}>
              La Carte Éditoriale
            </h2>
          </div>
          <p className={`max-w-md text-xs sm:text-sm font-light leading-relaxed ${
            isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
          }`}>
            Un voyage en plusieurs mouvements où chaque plat célèbre les terroirs d'Ivoire.
            Survolez chaque partition pour en dévoiler la silhouette et l’esprit.
          </p>
        </div>

        {/* Category Tabs Choreography */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-14">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const first = EDITORIAL_MENU_ITEMS.find((d) => d.category === cat.id);
                  if (first) setHoveredDishId(first.id);
                }}
                className={`group relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.2em] transition-all duration-500 ${
                  isActive
                    ? isLight
                      ? 'border border-[#b38210] bg-[#ffffff] text-[#b38210] shadow-md font-semibold'
                      : 'border border-[#d4af37] bg-[#1a1611] text-[#d4af37] shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                    : isLight
                    ? 'border border-[#d8ccbb] bg-[#eae3d5] text-[#6e6254] hover:border-[#b38210] hover:text-[#1d1814]'
                    : 'border border-[#2d261e] bg-[#12100d] text-[#8c8273] hover:border-[#6b5c47] hover:text-[#f4eee6]'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-2 text-[10px] font-mono ${
                  isActive
                    ? isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                    : isLight ? 'text-[#857868]' : 'text-[#8c8273]'
                }`}>
                  [{cat.count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Two-Column Editorial Layout: Left Items / Right Live Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Kinetic Dish Typography List */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                {filteredDishes.map((dish, index) => {
                  const isHovered = dish.id === hoveredDishId;
                  return (
                    <div
                      key={dish.id}
                      onMouseEnter={() => setHoveredDishId(dish.id)}
                      onClick={() => setHoveredDishId(dish.id)}
                      className={`group relative cursor-pointer rounded-xl border p-5 sm:p-6 transition-all duration-500 ${
                        isHovered
                          ? isLight
                            ? 'border-[#b38210] bg-[#ffffff] shadow-md translate-x-2'
                            : 'border-[#d4af37]/60 bg-[#16130f] shadow-[0_10px_30px_rgba(0,0,0,0.5)] translate-x-2'
                          : isLight
                          ? 'border-[#e2d7c7] bg-[#ffffff]/60 hover:border-[#b38210]/60'
                          : 'border-[#221d17] bg-[#12100d]/60 hover:border-[#3d3429]'
                      }`}
                    >
                      {/* Active indicator dot */}
                      {isHovered && (
                        <div className={`absolute -left-2 top-1/2 -translate-y-1/2 h-4 w-1 rounded-full ${
                          isLight ? 'bg-[#b38210]' : 'bg-[#d4af37]'
                        }`} />
                      )}

                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3">
                          <span className={`font-mono text-xs ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]/70'}`}>
                            0{index + 1}
                          </span>
                          <h3
                            className={`font-serif text-lg sm:text-xl md:text-2xl transition-colors duration-300 ${
                              isHovered
                                ? isLight ? 'text-[#1d1814] font-semibold' : 'text-[#f4eee6]'
                                : isLight ? 'text-[#3d352e]' : 'text-[#c2b7a8]'
                            }`}
                          >
                            {dish.name}
                          </h3>
                        </div>

                        {/* Choreographed Animated Price */}
                        <motion.span
                          key={`price-${dish.id}-${isHovered}`}
                          initial={{ opacity: 0.7, scale: 0.95 }}
                          animate={{ opacity: 1, scale: isHovered ? 1.05 : 1 }}
                          className={`font-serif text-lg sm:text-xl font-normal whitespace-nowrap ${
                            isHovered
                              ? isLight ? 'text-[#b38210] font-semibold' : 'text-[#d4af37]'
                              : isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                          }`}
                        >
                          {dish.price}
                        </motion.span>
                      </div>

                      <p className={`mt-1.5 text-xs sm:text-sm font-serif italic ${
                        isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                      }`}>
                        {dish.subtitle}
                      </p>

                      <div className={`mt-3 flex flex-wrap items-center gap-3 text-[11px] ${
                        isLight ? 'text-[#857868]' : 'text-[#73685a]'
                      }`}>
                        <span className="flex items-center gap-1">
                          <Compass className={`h-3 w-3 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                          <span>{dish.terroir}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Thermometer className="h-3 w-3 text-[#c85a17]" />
                          <span>{dish.temperature}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Dynamic Plating Snapshot & Sommelier Note */}
          <div className="lg:col-span-5 sticky top-28">
            <AnimatePresence mode="wait">
              {activeDish && (
                <motion.div
                  key={activeDish.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`rounded-2xl border p-6 shadow-2xl overflow-hidden transition-all ${
                    isLight
                      ? 'border-[#e2d7c7] bg-[#ffffff] shadow-lg'
                      : 'border-[#332b21] bg-[#14120e] shadow-2xl'
                  }`}
                >
                  {/* Photo Container with Organic Ceramic Border & Subtle Steam */}
                  <div className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden border mb-5 ${
                    isLight ? 'border-[#e2d7c7]' : 'border-[#2e261e]'
                  }`}>
                    {activeDish.temperature === 'Chaud fumant' && (
                      <SteamCanvas intensity={0.7} speed={1.0} />
                    )}
                    <img
                      src={activeDish.image}
                      alt={activeDish.name}
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                      <span className="rounded-full bg-black/70 backdrop-blur-md px-3 py-1 border border-white/20 text-[10px] uppercase tracking-wider text-[#d4af37]">
                        {activeDish.temperature}
                      </span>
                      <span className="font-serif italic text-sm text-white">
                        {activeDish.price}
                      </span>
                    </div>
                  </div>

                  {/* Culinary Narrative */}
                  <div className="space-y-4">
                    <div>
                      <span className={`text-[10px] uppercase tracking-[0.25em] font-semibold ${
                        isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                      }`}>
                        L’Émotion de l’Assiette
                      </span>
                      <h4 className={`font-serif text-xl mt-1 ${
                        isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                      }`}>
                        {activeDish.name}
                      </h4>
                    </div>

                    <p className={`text-xs leading-relaxed font-light ${
                      isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'
                    }`}>
                      {activeDish.description}
                    </p>

                    {/* Sommelier Accord */}
                    <div className={`rounded-xl border p-3.5 space-y-1 ${
                      isLight
                        ? 'border-[#e2d7c7] bg-[#f7f2e8]'
                        : 'border-[#2e261e] bg-[#1a1713]'
                    }`}>
                      <div className={`flex items-center gap-1.5 text-[10px] uppercase tracking-wider ${
                        isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                      }`}>
                        <Wine className="h-3 w-3" />
                        <span>Accord Conseillé</span>
                      </div>
                      <p className={`text-xs font-serif italic ${
                        isLight ? 'text-[#3d352e]' : 'text-[#dcd2c3]'
                      }`}>
                        {activeDish.pairing}
                      </p>
                    </div>

                    <a
                      href="#reservation"
                      className={`flex items-center justify-center gap-2 w-full rounded-lg border py-2.5 text-xs uppercase tracking-wider font-medium transition-all ${
                        isLight
                          ? 'border-[#b38210] bg-[#b38210]/15 text-[#b38210] hover:bg-[#b38210] hover:text-white'
                          : 'border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b0a08]'
                      }`}
                    >
                      <span>Inclure dans votre dégustation</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
