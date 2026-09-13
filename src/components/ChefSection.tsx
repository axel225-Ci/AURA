import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Sparkles, RefreshCw, Feather, ShieldCheck, Flame } from 'lucide-react';
import { IVORIAN_MOTTO } from '../data/restaurantData';
import { useTheme } from '../context/ThemeContext';

export const ChefSection: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';
  const [signatureKey, setSignatureKey] = useState(0);

  const replaySignature = () => {
    setSignatureKey((prev) => prev + 1);
  };

  return (
    <section id="chef" className={`relative w-full py-28 px-4 sm:px-8 overflow-hidden transition-colors duration-500 border-t ${
      isLight ? 'bg-[#f7f2e8] border-[#e2d7c7]' : 'bg-[#0b0a08] border-[#1a1612]'
    }`}>
      {/* Background Graphic Watermark */}
      <div className={`pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 select-none text-[18vw] font-serif italic ${
        isLight ? 'opacity-[0.05] text-[#1d1814]' : 'opacity-[0.03] text-[#f4eee6]'
      }`}>
        Kouassi
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        
        {/* National Motto Seal of Côte d'Ivoire */}
        <div className={`mb-14 rounded-2xl border p-6 sm:p-8 shadow-2xl relative overflow-hidden transition-all ${
          isLight
            ? 'border-[#e2d7c7] bg-[#ffffff] shadow-lg'
            : 'border-[#382c1e] bg-[#14110d]/90 shadow-2xl'
        }`}>
          {/* Subtle Côte d'Ivoire tricolor accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f77f00] via-[#ffffff] to-[#06d6a0]" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] mb-1 font-semibold">
                <span className="h-2 w-2 rounded-full bg-[#f77f00]" />
                <span className={isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}>
                  Devise Nationale de la République de Côte d'Ivoire
                </span>
              </div>
              <h3 className={`font-serif text-2xl sm:text-4xl tracking-wide ${
                isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
              }`}>
                « Union • Discipline • Travail »
              </h3>
              <p className={`text-xs mt-1 font-light max-w-xl ${
                isLight ? 'text-[#5e5346]' : 'text-[#a89e90]'
              }`}>
                La haute gastronomie d'AURA ne s'inspire d'aucun artifice étranger. Elle puise sa grandeur
                dans les trois vertus cardinales de notre patrie.
              </p>
            </div>

            <div className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs ${
              isLight
                ? 'border-[#b38210]/40 bg-[#fbf7ee] text-[#b38210]'
                : 'border-[#d4af37]/40 bg-[#1d1812] text-[#d4af37]'
            }`}>
              <ShieldCheck className="h-4 w-4" />
              <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">Sanctuaire Culinaire Abidjan</span>
            </div>
          </div>

          {/* Tripartite Pillars */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 pt-6 border-t ${
            isLight ? 'border-[#e2d7c7]' : 'border-[#272017]'
          }`}>
            {IVORIAN_MOTTO.pillars.map((pillar, idx) => (
              <div key={pillar.title} className={`space-y-1.5 border-l-2 pl-4 ${
                isLight ? 'border-[#b38210]/60' : 'border-[#d4af37]/40'
              }`}>
                <span className={`text-[10px] font-mono uppercase tracking-widest block font-bold ${
                  isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                }`}>
                  Pilier 0{idx + 1}
                </span>
                <h4 className={`font-serif text-lg ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                  {pillar.title}
                </h4>
                <p className={`text-[11px] font-serif italic ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]/90'}`}>
                  {pillar.concept}
                </p>
                <p className={`text-xs font-light leading-relaxed ${isLight ? 'text-[#5e5346]' : 'text-[#b8afa3]'}`}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: Multi-Surface Deconstructed Chef Portrait (Chef Kouassi Yao) */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Background offset textured card */}
            <div className={`absolute -top-4 -left-4 sm:-top-6 sm:-left-6 h-full w-full rounded-2xl border -rotate-2 pointer-events-none ${
              isLight ? 'border-[#d8ccbb] bg-[#eae3d5]' : 'border-[#d4af37]/20 bg-[#16130f]/60'
            }`} />

            {/* Primary Portrait Canvas with multi-planar split mask */}
            <div className={`relative z-10 w-full max-w-md rounded-2xl overflow-hidden border shadow-2xl ${
              isLight ? 'border-[#e2d7c7] bg-[#ffffff]' : 'border-[#382f24] bg-[#12100d]'
            }`}>
              
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=1000&q=85"
                  alt="Chef Kouassi Yao"
                  className="h-full w-full object-cover contrast-115 brightness-100 transition-all duration-700 hover:scale-105"
                />
                
                {/* Atmospheric gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                {/* Floating Architectural Badge */}
                <div className="absolute top-4 left-4 rounded-xl border border-[#d4af37]/40 bg-black/80 backdrop-blur-md p-3 text-left">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-[#d4af37]">
                    <Award className="h-3.5 w-3.5" />
                    <span>Honneur & Distinctions</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1 text-[#d4af37] text-xs">
                    <span>★</span><span>★</span><span>★</span>
                    <span className="text-[10px] text-zinc-300 font-sans ml-1">Étoiles d'Or</span>
                  </div>
                  <div className="mt-0.5 text-[10px] text-emerald-400 flex items-center gap-1">
                    <span>☘</span>
                    <span>Étoile Verte Terroirs Durables</span>
                  </div>
                </div>

                {/* Sub-surface detail chip: Focus Geste */}
                <div className="absolute bottom-4 right-4 rounded-lg border border-[#3a3227] bg-black/80 backdrop-blur-md px-3 py-1.5 text-[11px] text-[#f4eee6] font-mono">
                  « Le feu d’ébène et la braise de nos ancêtres »
                </div>
              </div>
            </div>

            {/* Secondary Floating Detail Plane (Plating Close-up with Flame) */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute -bottom-8 -right-4 sm:-right-8 z-20 h-36 w-36 sm:h-44 sm:w-44 rounded-xl border border-[#d4af37]/50 overflow-hidden shadow-2xl hidden sm:block"
            >
              <img
                src="https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=400&q=80"
                alt="Geste au feu du chef Kouassi Yao"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-2">
                <span className="text-[9px] uppercase tracking-wider text-[#d4af37] font-semibold flex items-center gap-1">
                  <Flame className="h-2.5 w-2.5 text-[#f77f00]" />
                  <span>Maîtrise du Feu</span>
                </span>
              </div>
            </motion.div>

          </div>

          {/* Right: Narrative Philosophy & Animated SVG Signature */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className={`text-[11px] uppercase tracking-[0.35em] font-semibold ${
                isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
              }`}>
                L’Âme Culinaire & Le Maître des Lieux
              </span>
              <h2 className={`font-serif text-3xl sm:text-5xl mt-2 font-normal ${
                isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
              }`}>
                Chef Kouassi Yao
              </h2>
              <p className={`font-serif italic text-sm mt-1 font-medium ${
                isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
              }`}>
                Grand Maître Cuisinier & Gardien des Saveurs d’Ivoire
              </p>
            </div>

            <p className={`text-sm leading-relaxed font-light ${
              isLight ? 'text-[#473e35]' : 'text-[#b8afa3]'
            }`}>
              « En Côte d'Ivoire, nourrir l'autre est un acte sacré d'hospitalité et de fraternité : c'est le cœur
              même de l’Akwaba. Notre terre n’a rien à envier aux plus grands sanctuaires gastronomiques de la planète.
              Quand la langouste d'Assinie rencontre le beurre de cacao pur de San Pedro et la braise de nos forêts,
              nous ne cuisinons plus seulement : nous célébrons l’histoire vivante de notre peuple. »
            </p>

            <p className={`text-sm leading-relaxed font-light ${
              isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
            }`}>
              Natif du pays Baoulé, ayant perfectionné son art dans les laboratoires gastronomiques les plus réputés,
              le Chef Kouassi Yao a installé chez AURA à Cocody un théâtre sensoriel où chaque plat rend hommage
              à la splendeur des terroirs ivoiriens.
            </p>

            {/* Chef Manifesto Pillars */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className={`border-l pl-3 ${isLight ? 'border-[#b38210]/60' : 'border-[#d4af37]/40'}`}>
                <span className={`font-serif text-lg font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                  01. L’Or de la Terre
                </span>
                <p className={`text-xs mt-0.5 ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>
                  Cacao, igname, manioc & vanille d’altitude
                </p>
              </div>
              <div className={`border-l pl-3 ${isLight ? 'border-[#b38210]/60' : 'border-[#d4af37]/40'}`}>
                <span className={`font-serif text-lg font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                  02. La Braise Pure
                </span>
                <p className={`text-xs mt-0.5 ${isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}`}>
                  Le feu de bois précieux qui sublime sans altérer
                </p>
              </div>
            </div>

            {/* Live Drawn SVG Cursive Signature */}
            <div className={`pt-4 border-t flex items-center justify-between ${
              isLight ? 'border-[#e2d7c7]' : 'border-[#221c15]'
            }`}>
              <div>
                <div className={`flex items-center gap-2 text-[10px] uppercase tracking-widest mb-1 ${
                  isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
                }`}>
                  <Feather className={`h-3 w-3 ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`} />
                  <span>Signature du Chef Kouassi Yao</span>
                </div>
                
                {/* SVG Animated Signature Drawing with strokeDasharray */}
                <svg
                  key={signatureKey}
                  className="h-16 w-60 sm:h-20 sm:w-72"
                  viewBox="0 0 300 100"
                  fill="none"
                >
                  <motion.path
                    d="M 25 70 Q 35 20 60 40 T 90 55 Q 115 15 135 60 T 175 45 Q 200 75 240 35 M 40 60 L 255 58 M 150 25 Q 185 85 220 65"
                    stroke={isLight ? '#b38210' : '#d4af37'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </div>

              <button
                onClick={replaySignature}
                className={`flex items-center gap-1 rounded-full border p-2 text-xs transition-colors ${
                  isLight
                    ? 'border-[#d8ccbb] bg-[#ffffff] text-[#6e6254] hover:border-[#b38210] hover:text-[#b38210]'
                    : 'border-[#2d251d] bg-[#14120e] text-[#8c8273] hover:border-[#d4af37] hover:text-[#d4af37]'
                }`}
                title="Redessiner la signature"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
