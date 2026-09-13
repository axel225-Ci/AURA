import React from 'react';
import { Award, Compass, Phone, Mail, Clock, ShieldCheck, Heart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const SensoryFooter: React.FC = () => {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  return (
    <footer className={`relative w-full pt-20 pb-12 px-4 sm:px-8 border-t transition-colors duration-500 ${
      isLight
        ? 'bg-[#f0e9dc] text-[#5e5346] border-[#d8ccbb]'
        : 'bg-[#080706] text-[#b8afa3] border-[#1a1611]'
    }`}>
      <div className="mx-auto max-w-6xl">
        
        {/* National Motto Banner */}
        <div className={`mb-14 border-b pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isLight ? 'border-[#d8ccbb]' : 'border-[#1f1a14]'
        }`}>
          <div className="flex items-center gap-3">
            <div className="flex h-2.5 w-6 rounded-full overflow-hidden shadow-sm">
              <span className="w-1/3 bg-[#f77f00]" />
              <span className="w-1/3 bg-[#ffffff]" />
              <span className="w-1/3 bg-[#06d6a0]" />
            </div>
            <span className={`text-xs uppercase tracking-[0.3em] font-bold ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              République de Côte d'Ivoire
            </span>
          </div>
          <div className={`font-serif italic text-sm sm:text-base font-semibold ${
            isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
          }`}>
            « Union • Discipline • Travail »
          </div>
        </div>

        <div className={`grid grid-cols-1 md:grid-cols-12 gap-10 pb-16 border-b ${
          isLight ? 'border-[#d8ccbb]' : 'border-[#1f1a14]'
        }`}>
          
          {/* Brand & Manifesto */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm ${
                isLight ? 'border-[#b38210] bg-[#ffffff]' : 'border-[#d4af37]/40 bg-[#14120e]'
              }`}>
                <span className={`font-serif text-base font-semibold ${
                  isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                }`}>A</span>
              </div>
              <div>
                <span className={`font-serif text-2xl tracking-[0.15em] block leading-tight ${
                  isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                }`}>
                  AURA
                </span>
                <span className={`text-[10px] uppercase tracking-[0.25em] ${
                  isLight ? 'text-[#857868]' : 'text-[#8c8273]'
                }`}>
                  Théâtre Culinaire d’Abidjan
                </span>
              </div>
            </div>
            <p className={`text-xs font-light leading-relaxed max-w-sm ${
              isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'
            }`}>
              Haute gastronomie sensorielle et célébration vivante des terroirs de Côte d'Ivoire.
              Chaque soir, 28 convives seulement sont accueillis pour vivre la partition créée
              par le Chef Kouassi Yao.
            </p>

            <div className={`flex items-center gap-4 text-xs pt-2 ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              <span className="flex items-center gap-1 font-medium">
                <span>★★★</span>
                <span className={isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}>
                  Étoiles d'Or & Étoile Verte Terroirs 2026
                </span>
              </span>
            </div>
          </div>

          {/* Service Hours */}
          <div className="md:col-span-3 space-y-3">
            <span className={`text-[10px] uppercase tracking-[0.25em] font-bold block ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              Services & Horaires
            </span>
            <div className="space-y-2 text-xs">
              <div>
                <span className={`block font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                  Dîner Sensoriel
                </span>
                <span className={isLight ? 'text-[#6e6254]' : 'text-[#736a5e]'}>
                  Mardi au Samedi : 19h30 — 23h30
                </span>
              </div>
              <div>
                <span className={`block font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                  Déjeuner d’Auteur
                </span>
                <span className={isLight ? 'text-[#6e6254]' : 'text-[#736a5e]'}>
                  Vendredi & Samedi : 12h00 — 14h30
                </span>
              </div>
              <div className={`text-[11px] pt-1 ${isLight ? 'text-[#857868]' : 'text-[#8c8273]'}`}>
                Fermeture hebdomadaire : Dimanche & Lundi
              </div>
            </div>
          </div>

          {/* Concierge & Address */}
          <div className="md:col-span-4 space-y-3">
            <span className={`text-[10px] uppercase tracking-[0.25em] font-bold block ${
              isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
            }`}>
              Le Sanctuaire & Conciergerie
            </span>
            <div className="space-y-2 text-xs">
              <p className={`font-medium ${isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'}`}>
                Boulevard Hassan II, Cocody Ambassades
              </p>
              <p className={isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'}>
                Baie de Cocody — Abidjan, Côte d’Ivoire
              </p>
              <p className={`text-[11px] ${isLight ? 'text-[#857868]' : 'text-[#736a5e]'}`}>
                Service voiturier sécurisé & ponton privé d'amarrage lagunaire.
              </p>
              <div className="pt-2 space-y-1">
                <a
                  href="tel:+2252722458800"
                  className={`flex items-center gap-2 text-xs hover:underline font-medium ${
                    isLight ? 'text-[#b38210]' : 'text-[#d4af37]'
                  }`}
                >
                  <Phone className="h-3 w-3" />
                  <span>+225 27 22 45 88 00</span>
                </a>
                <a
                  href="mailto:concierge@aura-abidjan.ci"
                  className={`flex items-center gap-2 text-xs transition-colors ${
                    isLight ? 'text-[#6e6254] hover:text-[#1d1814]' : 'text-[#8c8273] hover:text-[#f4eee6]'
                  }`}
                >
                  <Mail className="h-3 w-3" />
                  <span>concierge@aura-abidjan.ci</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Colophon */}
        <div className={`pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] ${
          isLight ? 'text-[#857868]' : 'text-[#635b50]'
        }`}>
          <div>
            © {new Date().getFullYear()} AURA Abidjan. Tous droits réservés. Sanctuaire Gastronomique de Côte d’Ivoire.
          </div>
          <div className="flex items-center gap-4">
            <span className={`font-bold ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>Akwaba</span>
            <span>•</span>
            <span>Tenue d'élégance requise</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
