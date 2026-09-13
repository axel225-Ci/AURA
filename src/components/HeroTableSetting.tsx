import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Flame, RefreshCw, Compass, ArrowDown, Info, ShieldCheck } from 'lucide-react';
import { LightMode } from '../types';
import { SteamCanvas } from './SteamCanvas';
import { useTheme } from '../context/ThemeContext';

interface HeroTableSettingProps {
  lightMode: LightMode;
  onNavigateToSection: (id: string) => void;
}

interface TableItemDetail {
  id: string;
  name: string;
  artisan: string;
  description: string;
}

const TABLE_DETAILS: Record<string, TableItemDetail> = {
  plate: {
    id: 'plate',
    name: 'Assiette d’Argile Noire d’Abengourou',
    artisan: 'Maîtres Potiers de l’Indénié — Façonnée main & cuite au feu de bois',
    description: 'Terre rouge enrichie de sédiments lagunaires et poudrée d’or fin 24 carats.'
  },
  napkin: {
    id: 'napkin',
    name: 'Tissu Pagne Baoulé & Lin Naturel',
    artisan: 'Tisserands traditionnels de Bomizambo — Teinture indigo & écorce',
    description: 'Fibre noble tissée sur métier traditionnel selon les motifs royaux Akan.'
  },
  cutlery: {
    id: 'cutlery',
    name: 'Couverts Forgés & Bois d’Ébène',
    artisan: 'Forge d’Art d’Abidjan — Finition brute martelée',
    description: 'Équilibrés au milligramme près, associés à un manche en bois précieux de nos forêts.'
  },
  glass: {
    id: 'glass',
    name: 'Calice en Cristal Soufflé Bouche',
    artisan: 'Verrerie d’Art — Bord buvant 0.6mm serti d’or',
    description: 'Conçu pour faire respirer les grands nectars et flacons rares du continent.'
  },
  candle: {
    id: 'candle',
    name: 'Bougie à la Cire Végétale & Miel de Savane',
    artisan: 'Apiculteurs du Bandama — Cire brute naturelle',
    description: 'Flamme chaleureuse libérant des effluves subtils de fleurs de caféier et de propolis.'
  }
};

export const HeroTableSetting: React.FC<HeroTableSettingProps> = ({
  lightMode,
  onNavigateToSection
}) => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [key, setKey] = useState(0); // for replay
  const [activeItem, setActiveItem] = useState<TableItemDetail | null>(null);
  const [candleLit, setCandleLit] = useState(true);

  const resetTable = () => {
    setActiveItem(null);
    setKey((prev) => prev + 1);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-12 px-4 sm:px-8">
      {/* Background Ambience / Tablecloth texture */}
      <div className={`pointer-events-none absolute inset-0 z-0 transition-colors duration-500 ${isLight ? 'bg-[#fbf8f2]' : 'bg-[#0b0a08]'}`}>
        {/* Radial light pool depending on lightMode */}
        <div
          className={`absolute inset-0 transition-opacity duration-1000 ${
            isLight
              ? 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(212,175,55,0.18)_0%,rgba(251,248,242,0.95)_75%)]'
              : lightMode === 'crepuscule'
              ? 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(247,127,0,0.18)_0%,rgba(11,10,8,0.95)_70%)]'
              : lightMode === 'nuit'
              ? 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(212,175,55,0.12)_0%,rgba(7,6,5,0.98)_75%)]'
              : 'bg-[radial-gradient(ellipse_at_50%_40%,rgba(225,200,160,0.14)_0%,rgba(14,12,10,0.95)_70%)]'
          }`}
        />
        {/* Subtle linen weave texture lines */}
        <div className={`absolute inset-0 opacity-[0.04] ${isLight ? 'bg-[linear-gradient(90deg,#1d1814_1px,transparent_1px),linear-gradient(0deg,#1d1814_1px,transparent_1px)]' : 'bg-[linear-gradient(90deg,#f4eee6_1px,transparent_1px),linear-gradient(0deg,#f4eee6_1px,transparent_1px)]'} bg-[size:48px_48px]`} />
      </div>

      {/* Floating Header Tag with National Motto */}
      <div className="relative z-10 mx-auto text-center space-y-2">
        <motion.div
          key={`sub-${key}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`inline-flex items-center gap-3 px-4 py-1.5 rounded-full border backdrop-blur-md text-[11px] uppercase tracking-[0.35em] ${
            isLight
              ? 'border-[#b38210]/40 bg-[#ffffff]/80 text-[#b38210]'
              : 'border-[#d4af37]/30 bg-[#14120e]/80 text-[#d4af37]'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#f77f00] animate-pulse" />
          <span>Haute Gastronomie d'Ivoire</span>
          <span className={isLight ? 'text-[#a89988]' : 'text-[#8c8273]'}>|</span>
          <span className={`font-serif italic capitalize tracking-normal ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>Abidjan • Cocody</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className={`text-[10px] uppercase tracking-[0.3em] font-mono flex items-center justify-center gap-2 ${
            isLight ? 'text-[#6e6254]' : 'text-[#a89e90]'
          }`}
        >
          <span>Union</span>
          <span>•</span>
          <span>Discipline</span>
          <span>•</span>
          <span>Travail</span>
        </motion.div>
      </div>

      {/* Central Interactive Table Scene — "THE TABLE IS SET" */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-5xl py-6">
        <div className={`relative mx-auto aspect-[16/10] sm:aspect-[16/9] max-h-[580px] w-full rounded-2xl border backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center transition-all ${
          isLight
            ? 'border-[#e2d7c7] bg-[#ffffff]/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)]'
            : 'border-[#2b251d]/40 bg-[#12100d]/60 shadow-[0_20px_60px_rgba(0,0,0,0.7)]'
        }`}>
          
          {/* Subtle Steam over the center plate */}
          <SteamCanvas intensity={0.65} speed={0.9} className="opacity-75" />

          {/* Table Elements Group */}
          <div className="relative h-full w-full flex items-center justify-center">

            {/* 1. Linen & Baoule Napkin — drifts in from top-left */}
            <motion.div
              key={`napkin-${key}`}
              initial={{ x: -140, y: -90, rotate: -25, opacity: 0 }}
              animate={{ x: 0, y: 0, rotate: -8, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveItem(TABLE_DETAILS.napkin)}
              className="group absolute -left-2 sm:left-8 top-1/4 sm:top-1/3 cursor-pointer z-20"
              title="Toucher l'étoffe Baoulé"
            >
              <div className="relative h-32 w-14 sm:h-44 sm:w-20 rounded-md bg-[#252019] border border-[#d4af37]/40 shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105 group-hover:border-[#d4af37]">
                {/* Traditional geometric pattern stripes */}
                <div className="absolute inset-y-2 left-3 w-[2px] bg-[#f77f00]/60" />
                <div className="absolute inset-y-2 left-6 w-[2px] bg-[#d4af37]/70" />
                <div className="absolute inset-y-2 left-9 w-[1px] bg-[#06d6a0]/50" />
                <div className="absolute bottom-3 left-2 right-2 flex justify-center">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#d4af37]">Baoulé</span>
                </div>
              </div>
            </motion.div>

            {/* 2. Forged Silverware & Ebony: Fork */}
            <motion.div
              key={`fork-${key}`}
              initial={{ x: -100, y: 40, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveItem(TABLE_DETAILS.cutlery)}
              className="group absolute left-14 sm:left-32 top-1/4 sm:top-[28%] cursor-pointer z-20 flex flex-col items-center"
              title="Couverts forgés au manche d'ébène"
            >
              <div className="h-32 sm:h-48 w-4 sm:w-5 flex flex-col items-center justify-between transition-transform duration-500 group-hover:translate-y-[-4px]">
                <div className="w-full flex justify-between px-0.5">
                  <div className="h-8 sm:h-12 w-[2px] bg-gradient-to-b from-[#d4af37] to-[#605545]" />
                  <div className="h-8 sm:h-12 w-[2px] bg-gradient-to-b from-[#d4af37] to-[#605545]" />
                  <div className="h-8 sm:h-12 w-[2px] bg-gradient-to-b from-[#d4af37] to-[#605545]" />
                </div>
                <div className="h-20 sm:h-32 w-[3px] rounded-full bg-gradient-to-b from-[#8c8273] to-[#120f0b]" />
              </div>
            </motion.div>

            {/* 3. Center Gourmet Plate — descends with subtle rotational settling */}
            <motion.div
              key={`plate-${key}`}
              initial={{ scale: 0.4, y: -60, rotate: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveItem(TABLE_DETAILS.plate)}
              className="group relative cursor-pointer z-20 flex items-center justify-center"
              title="Inspecter l'assiette en argile d'Abengourou"
            >
              {/* Outer Plate Shadow & Glow */}
              <div className="relative h-56 w-56 sm:h-80 sm:w-80 rounded-full border border-[#d4af37]/40 bg-gradient-to-br from-[#1a1713] via-[#14120e] to-[#0d0c09] p-4 sm:p-6 shadow-[0_25px_60px_rgba(0,0,0,0.9),inset_0_2px_15px_rgba(212,175,55,0.12)] transition-all duration-700 group-hover:border-[#d4af37] group-hover:shadow-[0_25px_60px_rgba(212,175,55,0.25)]">
                
                {/* Ceramic Rim Rings */}
                <div className="h-full w-full rounded-full border border-[#382d1f] bg-[#110f0c] p-4 sm:p-6 flex items-center justify-center relative overflow-hidden">
                  
                  {/* Subtle speckled pottery glaze effect */}
                  <div className="absolute inset-0 bg-noise opacity-40 pointer-events-none" />

                  {/* Inner Tasting Well with subtle gold rim */}
                  <div className="h-32 w-32 sm:h-44 sm:w-44 rounded-full border border-[#d4af37]/30 bg-[#16130f] flex flex-col items-center justify-center text-center p-3 relative shadow-inner">
                    
                    {/* Live Culinary Sauce droplet swirl graphic */}
                    <svg className="absolute inset-0 h-full w-full opacity-75" viewBox="0 0 100 100">
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="38"
                        fill="none"
                        stroke="#d4af37"
                        strokeWidth="0.75"
                        strokeDasharray="4 6"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
                      />
                      <motion.path
                        d="M 30 50 Q 50 30 70 50 Q 50 70 30 50"
                        fill="none"
                        stroke="#f77f00"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, delay: 1.2, ease: 'easeInOut' }}
                      />
                    </svg>

                    {/* Typography laid upon the plate */}
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold">
                      AURA
                    </span>
                    <span className="font-serif italic text-xs sm:text-sm text-[#f4eee6] mt-0.5">
                      Abidjan
                    </span>
                    <div className="mt-1 flex items-center gap-1 text-[9px] tracking-wider text-[#d4af37]">
                      <span>★</span>
                      <span>★</span>
                      <span>★</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* 4. Forged Knife & Spoon (right of plate) */}
            <motion.div
              key={`knife-${key}`}
              initial={{ x: 100, y: 40, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 1.3, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveItem(TABLE_DETAILS.cutlery)}
              className="group absolute right-14 sm:right-32 top-1/4 sm:top-[28%] cursor-pointer z-20 flex items-center gap-2 sm:gap-4"
              title="Couverts forgés"
            >
              {/* Knife */}
              <div className="h-32 sm:h-48 w-2 sm:w-3 rounded-full bg-gradient-to-b from-[#d4af37] via-[#594d3c] to-[#120f0b] transition-transform duration-500 group-hover:translate-y-[-4px]" />
              {/* Tasting Spoon */}
              <div className="h-28 sm:h-40 w-3 sm:w-4 flex flex-col items-center transition-transform duration-500 group-hover:translate-y-[-4px]">
                <div className="h-8 sm:h-12 w-full rounded-full border border-[#d4af37]/60 bg-[#221e18]" />
                <div className="h-20 sm:h-28 w-[3px] bg-[#3a3227]" />
              </div>
            </motion.div>

            {/* 5. Crystal Wine Chalice — top right */}
            <motion.div
              key={`glass-${key}`}
              initial={{ y: -120, scale: 0.7, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveItem(TABLE_DETAILS.glass)}
              className="group absolute right-4 sm:right-16 top-4 sm:top-10 cursor-pointer z-20"
              title="Calice en cristal soufflé"
            >
              <div className="relative h-20 w-16 sm:h-28 sm:w-20 rounded-t-full border border-[#f4eee6]/20 bg-gradient-to-b from-white/10 to-transparent backdrop-blur-[1px] shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:border-[#d4af37]/60 group-hover:scale-105 flex flex-col items-center justify-end pb-2">
                {/* Liquid meniscus reflection */}
                <div className="h-4 w-10 sm:w-12 rounded-full border border-[#d4af37]/30 bg-[#7a2818]/25 mb-3" />
                <div className="h-10 w-[2px] bg-white/20" />
                <div className="h-[2px] w-8 rounded-full bg-white/30" />
              </div>
            </motion.div>

            {/* 6. Beeswax Candle with flickering flame — top left */}
            <motion.div
              key={`candle-${key}`}
              initial={{ y: -100, scale: 0.6, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                setActiveItem(TABLE_DETAILS.candle);
                setCandleLit(!candleLit);
              }}
              className="group absolute left-4 sm:left-16 top-4 sm:top-10 cursor-pointer z-20 flex flex-col items-center"
              title="Bougie cire de savane (cliquez pour allumer/éteindre)"
            >
              {/* Flame */}
              {candleLit && (
                <div className="relative mb-1 flex items-center justify-center">
                  <div className="h-4 w-2.5 sm:h-5 sm:w-3 rounded-full bg-gradient-to-t from-[#c85a17] via-[#f59e0b] to-[#fff7ed] animate-warm-pulse shadow-[0_0_16px_rgba(245,158,11,0.8)]" />
                  <div className="absolute h-10 w-10 rounded-full bg-[#f59e0b]/10 blur-md pointer-events-none" />
                </div>
              )}
              {/* Wax cylinder */}
              <div className="h-14 sm:h-20 w-5 sm:w-7 rounded-sm border border-[#423728] bg-gradient-to-b from-[#d9be8c] via-[#a88a59] to-[#403525] shadow-lg transition-transform duration-500 group-hover:scale-105" />
              <div className="mt-1 text-[8px] uppercase tracking-widest text-[#8c8273]">
                {candleLit ? 'Cire de Savane' : 'Éteinte'}
              </div>
            </motion.div>

          </div>

          {/* Interactive Inspection Tooltip / Drawer */}
          <AnimatePresence>
            {activeItem && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-xs z-30 rounded-xl border border-[#d4af37]/40 bg-[#16130f]/95 backdrop-blur-md p-4 text-left shadow-2xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#d4af37] font-semibold">
                      Détail de la Table
                    </span>
                    <h4 className="font-serif text-base text-[#f4eee6] mt-0.5">{activeItem.name}</h4>
                  </div>
                  <button
                    onClick={() => setActiveItem(null)}
                    className="text-xs text-[#8c8273] hover:text-[#f4eee6] p-1"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs text-[#d4af37]/80 mt-1 italic font-serif">{activeItem.artisan}</p>
                <p className="text-xs text-[#b8afa3] mt-2 leading-relaxed">{activeItem.description}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Controls Overlay inside Table */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2">
            <button
              onClick={resetTable}
              className="flex items-center gap-1.5 rounded-full border border-[#3a3227] bg-[#1a1713]/80 px-3 py-1 text-[11px] text-[#b8afa3] transition-colors hover:border-[#d4af37] hover:text-[#d4af37]"
              title="Redresser la table (relancer l'animation)"
            >
              <RefreshCw className="h-3 w-3" />
              <span className="hidden sm:inline">Redresser la Table</span>
            </button>
          </div>
        </div>
      </div>

      {/* Haute Gastronomie Headline & Call to action */}
      <div className="relative z-10 mx-auto max-w-4xl text-center px-4">
        <motion.div
          key={`text-${key}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className={`font-serif text-3xl sm:text-5xl md:text-6xl tracking-tight font-normal leading-[1.1] ${
            isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
          }`}>
            Là où chaque plat est une{' '}
            <span className={`italic font-light ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
              célébration de la terre d'Ivoire
            </span>
          </h1>

          <p className={`mx-auto mt-4 max-w-2xl text-sm sm:text-base font-light leading-relaxed ${
            isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'
          }`}>
            Sous la partition du Chef Kouassi Yao, la haute gastronomie s’élève au rythme de nos terroirs sacrés,
            de la lagune d'Assinie aux savanes de Korhogo, sublimée par les vertus d'Union, de Discipline et de Travail.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigateToSection('reservation')}
              className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-7 py-3 text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-500 ${
                isLight
                  ? 'border-[#b38210] bg-[#b38210] text-white hover:bg-transparent hover:text-[#b38210] shadow-md'
                  : 'border-[#d4af37] bg-[#d4af37] text-[#0b0a08] hover:bg-transparent hover:text-[#d4af37] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]'
              }`}
            >
              <span>Réserver Votre Table</span>
              <Sparkles className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-45" />
            </button>

            <button
              onClick={() => onNavigateToSection('orbital-dishes')}
              className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs uppercase tracking-[0.2em] transition-all duration-300 ${
                isLight
                  ? 'border-[#d8ccbb] bg-[#ffffff]/90 text-[#1d1814] hover:border-[#b38210] hover:bg-[#f3ede2]'
                  : 'border-[#3a3227] bg-[#14120e]/80 text-[#f4eee6] hover:border-[#d4af37]/60 hover:bg-[#1f1b14]'
              }`}
            >
              <span>Explorer les Créations</span>
              <ArrowDown className={`h-3.5 w-3.5 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Service Coordinates */}
      <div className={`relative z-10 mx-auto mt-8 flex flex-wrap items-center justify-between gap-4 max-w-5xl w-full border-t pt-4 text-[11px] tracking-wider ${
        isLight ? 'border-[#e2d7c7] text-[#6e6254]' : 'border-[#2a241b]/60 text-[#8c8273]'
      }`}>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className={isLight ? 'text-[#1d1814] font-medium' : 'text-[#f4eee6]'}>
            Service du Soir : 19h30 — 23h30
          </span>
        </div>
        <div className={`font-serif italic font-medium ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
          « Akwaba à la Table d’AURA »
        </div>
        <div>
          Boulevard Hassan II, Cocody — Abidjan, Côte d'Ivoire
        </div>
      </div>
    </section>
  );
};
