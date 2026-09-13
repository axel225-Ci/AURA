import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Menu, X, Sun, Moon, Monitor } from 'lucide-react';
import { LightMode } from '../types';
import { useTheme } from '../context/ThemeContext';
import { AudioVolumeControl } from './AudioVolumeControl';

interface NavigationProps {
  lightMode: LightMode;
  setLightMode: (mode: LightMode) => void;
  onNavigateToSection: (id: string) => void;
  onReplayCurtain?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onNavigateToSection,
  onReplayCurtain,
}) => {
  const { themeMode, resolvedTheme, setThemeMode } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'orbital-dishes', label: 'Plats d’Ivoire' },
    { id: 'dish-assembly', label: 'Dressage' },
    { id: 'ingredient-constellation', label: 'Terroirs' },
    { id: 'menu-editorial', label: 'La Carte' },
    { id: 'kitchen-acts', label: '5 Actes' },
    { id: 'chef', label: 'Le Chef' },
    { id: 'experiences', label: 'Espaces' },
    { id: 'galerie', label: 'Galerie' },
  ];

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigateToSection(id);
  };

  const isLight = resolvedTheme === 'light';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? isLight
            ? 'bg-[#fbf8f2]/95 py-3 backdrop-blur-md border-b border-[#e2d7c7] shadow-sm'
            : 'bg-[#0b0a08]/90 py-3 backdrop-blur-md border-b border-[#221c15] shadow-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8">
        
        {/* Brand Monogram */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-3 text-left group focus:outline-none"
        >
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-500 group-hover:scale-105 ${
              isLight
                ? 'border-[#b38210]/40 bg-[#f3ede2]'
                : 'border-[#d4af37]/40 bg-[#16130f]'
            }`}
          >
            <span className={`font-serif text-sm font-bold ${isLight ? 'text-[#b38210]' : 'text-[#d4af37]'}`}>
              A
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span
                className={`font-serif text-lg tracking-[0.15em] font-semibold block leading-tight ${
                  isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
                }`}
              >
                AURA
              </span>
              <span className="text-[10px] text-[#f77f00] font-mono font-bold">• CI</span>
            </div>
            <span
              className={`text-[9px] uppercase tracking-[0.25em] block font-light ${
                isLight ? 'text-[#6e6254]' : 'text-[#8c8273]'
              }`}
            >
              Théâtre Culinaire | Abidjan
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-xs uppercase tracking-[0.2em] transition-colors duration-300 focus:outline-none ${
                isLight
                  ? 'text-[#5e5346] hover:text-[#b38210] font-medium'
                  : 'text-[#b8afa3] hover:text-[#d4af37]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Controls: 3-WAY THEME SELECTOR (SYSTEM / LIGHT / DARK) + Reserve CTA */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Reserve Table CTA */}
          <button
            onClick={() => handleNavClick('reservation')}
            className={`group inline-flex items-center gap-2 rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold shadow-md transition-all duration-300 ${
              isLight
                ? 'border-[#b38210] bg-[#b38210] text-white hover:bg-[#1d1814] hover:border-[#1d1814]'
                : 'border-[#d4af37] bg-[#d4af37] text-[#0b0a08] hover:bg-white hover:border-white shadow-[0_0_15px_rgba(212,175,55,0.25)]'
            }`}
          >
            <span>Réserver</span>
            <Sparkles className="h-3 w-3" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle & Quick Theme Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          {/* Ambient Sound Volume Control */}
          <AudioVolumeControl compact />

          {/* Quick theme cycle for mobile */}
          <button
            onClick={() => {
              if (themeMode === 'system') setThemeMode('light');
              else if (themeMode === 'light') setThemeMode('dark');
              else setThemeMode('system');
            }}
            className={`p-2 rounded-full border ${
              isLight
                ? 'border-[#d8ccbb] bg-[#ede5d6] text-[#1d1814]'
                : 'border-[#2d251d] bg-[#14110e] text-[#d4af37]'
            }`}
            title={`Changer de thème (Actuel: ${themeMode})`}
          >
            {themeMode === 'light' ? (
              <Sun className="h-4 w-4" />
            ) : themeMode === 'dark' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Monitor className="h-4 w-4" />
            )}
          </button>

          <button
            onClick={() => handleNavClick('reservation')}
            className={`rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-wider font-bold ${
              isLight ? 'bg-[#b38210] text-white' : 'bg-[#d4af37] text-[#0b0a08]'
            }`}
          >
            Table
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg ${
              isLight ? 'text-[#1d1814]' : 'text-[#f4eee6]'
            }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Curtain Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className={`lg:hidden border-b px-6 py-6 overflow-hidden ${
              isLight
                ? 'bg-[#fbf8f2] border-[#e2d7c7]'
                : 'bg-[#0e0c0a] border-[#221c15]'
            }`}
          >
            {/* Theme selector in mobile drawer */}
            <div className="mb-6 pb-4 border-b border-[#e2d7c7]/30 flex items-center justify-between">
              <span className={`text-xs uppercase tracking-wider font-semibold ${isLight ? 'text-[#5e5346]' : 'text-[#8c8273]'}`}>
                Mode d'affichage
              </span>
              <div
                className={`flex items-center rounded-full border p-1 text-xs ${
                  isLight ? 'border-[#d8ccbb] bg-[#ede5d6]' : 'border-[#2d251d] bg-[#14110e]'
                }`}
              >
                <button
                  onClick={() => setThemeMode('system')}
                  className={`px-2 py-1 rounded-full text-[10px] ${
                    themeMode === 'system'
                      ? isLight ? 'bg-white font-bold text-[#1d1814]' : 'bg-[#2b241c] text-[#d4af37]'
                      : 'text-[#8c8273]'
                  }`}
                >
                  Système
                </button>
                <button
                  onClick={() => setThemeMode('light')}
                  className={`px-2 py-1 rounded-full text-[10px] ${
                    themeMode === 'light'
                      ? 'bg-[#b38210] text-white font-bold'
                      : 'text-[#8c8273]'
                  }`}
                >
                  Clair
                </button>
                <button
                  onClick={() => setThemeMode('dark')}
                  className={`px-2 py-1 rounded-full text-[10px] ${
                    themeMode === 'dark'
                      ? isLight ? 'bg-[#1d1814] text-white' : 'bg-[#d4af37] text-black font-bold'
                      : 'text-[#8c8273]'
                  }`}
                >
                  Sombre
                </button>
              </div>
            </div>

            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left text-sm uppercase tracking-widest font-serif ${
                    isLight
                      ? 'text-[#1d1814] hover:text-[#b38210]'
                      : 'text-[#f4eee6] hover:text-[#d4af37]'
                  }`}
                >
                  {link.label}
                </button>
              ))}

              {/* Mobile Audio Soundscape Slider */}
              <div className="pt-2">
                <AudioVolumeControl inline />
              </div>

              <div className="pt-4 border-t border-[#e2d7c7]/30 space-y-2">
                {onReplayCurtain && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onReplayCurtain();
                    }}
                    className={`w-full py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 border transition-colors ${
                      isLight
                        ? 'border-[#d8ccbb] text-[#1d1814] bg-[#f3ede2]'
                        : 'border-[#2d251d] text-[#f4eee6] bg-[#14110e]'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
                    <span>Rejouer le Lever de Rideau</span>
                  </button>
                )}

                <button
                  onClick={() => handleNavClick('reservation')}
                  className={`w-full py-3 rounded-full text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 ${
                    isLight
                      ? 'bg-[#b38210] text-white'
                      : 'bg-[#d4af37] text-[#0b0a08]'
                  }`}
                >
                  <span>Réserver Votre Table</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
