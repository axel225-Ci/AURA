import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Volume1, VolumeX, Sparkles, Utensils, Music2, Users } from 'lucide-react';
import { useAmbientAudio } from '../context/AmbientAudioContext';
import { useTheme } from '../context/ThemeContext';

interface AudioVolumeControlProps {
  compact?: boolean;
  inline?: boolean;
}

export const AudioVolumeControl: React.FC<AudioVolumeControlProps> = ({ compact = false, inline = false }) => {
  const { volume, isMuted, isPlaying, setVolume, toggleMute, triggerClink } = useAmbientAudio();
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === 'light';

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    if (inline) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, inline]);

  const effectiveMuted = isMuted || volume === 0;

  const getVolumeIcon = () => {
    if (effectiveMuted) return <VolumeX className="h-3.5 w-3.5 text-[#a89e90]" />;
    if (volume < 0.4) return <Volume1 className="h-3.5 w-3.5 text-[#d4af37]" />;
    return <Volume2 className="h-3.5 w-3.5 text-[#d4af37]" />;
  };

  if (inline) {
    return (
      <div
        className={`w-full rounded-2xl border p-3.5 space-y-2.5 transition-all ${
          isLight
            ? 'border-[#d8ccbb] bg-[#f4eee6]/80 text-[#1d1814]'
            : 'border-[#2d251d] bg-[#14110e]/90 text-[#f4eee6]'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getVolumeIcon()}
            <span className="text-xs font-serif uppercase tracking-wider font-semibold">
              Ambiance Gastronomique
            </span>
          </div>
          <button
            type="button"
            onClick={toggleMute}
            className={`text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full border transition-colors ${
              effectiveMuted
                ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#d4af37]'
                : isLight
                ? 'border-[#d8ccbb] text-[#6e6254]'
                : 'border-[#332b21] text-[#b8afa3]'
            }`}
          >
            {effectiveMuted ? 'Activer' : 'Muet'}
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between items-center text-[11px] opacity-75">
            <span>Jazz feutré & murmures</span>
            <span className="font-mono text-[#d4af37]">
              {effectiveMuted ? '0%' : `${Math.round(volume * 100)}%`}
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.02"
            value={effectiveMuted ? 0 : volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#d4af37] bg-[#d8ccbb] dark:bg-[#28221b]"
          />
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-[#d8ccbb]/30 dark:border-[#2d251d] text-[10px] opacity-70">
          <span>S'active avec le défilement</span>
          <button
            type="button"
            onClick={triggerClink}
            className="hover:text-[#d4af37] text-[10px] font-medium transition-colors"
          >
            Tinter un verre 🍷
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-xs transition-all duration-300 ${
          isLight
            ? 'border-[#d8ccbb] bg-[#ede5d6] text-[#5e5346] hover:border-[#b38210] hover:text-[#1d1814]'
            : 'border-[#2d251d] bg-[#14110e] text-[#b8afa3] hover:border-[#d4af37]/60 hover:text-[#f5d77f]'
        } ${isOpen ? (isLight ? 'border-[#b38210] ring-1 ring-[#b38210]' : 'border-[#d4af37] ring-1 ring-[#d4af37]') : ''}`}
        title="Ambiance sonore du restaurant (Jazz, murmures & couverts)"
        aria-label="Contrôle du volume d'ambiance"
        aria-expanded={isOpen}
      >
        {getVolumeIcon()}

        {/* Dynamic Equalizer Bars when active */}
        {!effectiveMuted && isPlaying ? (
          <div className="flex items-end gap-0.5 h-3 px-0.5">
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[pulse_1.2s_ease-in-out_infinite] h-2.5" />
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-1.5" />
            <span className="w-0.5 bg-[#d4af37] rounded-full animate-[pulse_1.5s_ease-in-out_infinite] h-3" />
          </div>
        ) : (
          <span className="text-[10px] uppercase font-mono tracking-wider opacity-70">
            {effectiveMuted ? 'Mute' : `${Math.round(volume * 100)}%`}
          </span>
        )}
      </button>

      {/* Elegant Popover Panel */}
      {isOpen && (
        <div
          className={`absolute right-0 top-full mt-2 w-64 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl z-50 transition-all ${
            isLight
              ? 'border-[#d8ccbb] bg-[#f9f6f0]/95 text-[#1d1814] shadow-[#d8ccbb]/40'
              : 'border-[#382f25] bg-[#120f0c]/95 text-[#f4eee6] shadow-black/80'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#d8ccbb]/40 dark:border-[#2d251d]">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#d4af37]" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Ambiance de Salle
              </span>
            </div>
            <button
              onClick={toggleMute}
              className={`text-[10px] px-2 py-0.5 rounded-full border transition-colors ${
                effectiveMuted
                  ? 'border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]'
                  : isLight
                  ? 'border-[#d8ccbb] text-[#6e6254] hover:border-[#1d1814]'
                  : 'border-[#332b21] text-[#998f82] hover:border-[#f4eee6]'
              }`}
            >
              {effectiveMuted ? 'Réactiver' : 'Muet'}
            </button>
          </div>

          {/* Volume Slider */}
          <div className="pt-3 pb-2 space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[11px] opacity-70">Volume sonore</span>
              <span className="font-mono text-xs font-medium text-[#d4af37]">
                {effectiveMuted ? '0%' : `${Math.round(volume * 100)}%`}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={effectiveMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#d4af37] bg-[#d8ccbb] dark:bg-[#28221b]"
            />
          </div>

          {/* Sensory Layers Indicator */}
          <div className="mt-3 pt-3 border-t border-[#d8ccbb]/40 dark:border-[#2d251d] space-y-1.5">
            <div className="text-[10px] uppercase tracking-widest opacity-60 font-medium">
              Composantes Sonores
            </div>
            <div className="grid grid-cols-1 gap-1 text-[11px]">
              <div className="flex items-center justify-between py-0.5">
                <span className="flex items-center gap-1.5 opacity-80">
                  <Music2 className="h-3 w-3 text-[#d4af37]" />
                  Jazz feutré & contrebasse
                </span>
                <span className="text-[9px] text-[#22c55e]">Actif</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="flex items-center gap-1.5 opacity-80">
                  <Users className="h-3 w-3 text-[#d4af37]" />
                  Murmures & chuchotements
                </span>
                <span className="text-[9px] text-[#22c55e]">Actif</span>
              </div>
              <div className="flex items-center justify-between py-0.5">
                <span className="flex items-center gap-1.5 opacity-80">
                  <Utensils className="h-3 w-3 text-[#d4af37]" />
                  Tintement couverts & cristal
                </span>
                <button
                  type="button"
                  onClick={triggerClink}
                  className="text-[9px] underline hover:text-[#d4af37] opacity-90"
                  title="Faire tinter un verre ou couvert"
                >
                  Tinter 🍷
                </button>
              </div>
            </div>
          </div>

          <div className="mt-3 text-[10px] opacity-60 text-center italic">
            Réagit délicatement au défilement de la page
          </div>
        </div>
      )}
    </div>
  );
};
