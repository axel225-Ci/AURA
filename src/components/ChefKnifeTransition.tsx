import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles } from 'lucide-react';

interface ChefKnifeTransitionProps {
  label?: string;
  onSliceComplete?: () => void;
}

export const ChefKnifeTransition: React.FC<ChefKnifeTransitionProps> = ({
  label = 'Découpe du Chef',
  onSliceComplete
}) => {
  const [isSlicing, setIsSlicing] = useState(false);

  const triggerSlice = () => {
    if (isSlicing) return;
    setIsSlicing(true);
    setTimeout(() => {
      if (onSliceComplete) onSliceComplete();
    }, 450);
    setTimeout(() => {
      setIsSlicing(false);
    }, 900);
  };

  return (
    <div className="relative my-16 w-full overflow-hidden py-6 flex items-center justify-center">
      {/* Background divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent" />

      {/* Trigger Button / Center Node */}
      <button
        onClick={triggerSlice}
        disabled={isSlicing}
        className="group relative z-10 mx-auto flex items-center gap-3 rounded-full border border-[#d4af37]/40 bg-[#14120e] px-5 py-2 text-xs uppercase tracking-[0.25em] text-[#d4af37] transition-all duration-500 hover:border-[#d4af37] hover:bg-[#1f1b14] hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] focus:outline-none"
        title="Déclencher la découpe du chef"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37] animate-ping" />
        <span>{label}</span>
        <Sparkles className="h-3.5 w-3.5 text-[#d4af37] transition-transform duration-500 group-hover:rotate-45" />
      </button>

      {/* Slicing Kinetic Line & Flash */}
      <AnimatePresence>
        {isSlicing && (
          <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center">
            {/* The razor-sharp dynamic line traversing diagonally */}
            <motion.div
              initial={{ x: '-120%', y: '-60%', rotate: -28, opacity: 0 }}
              animate={{
                x: ['-120%', '0%', '120%'],
                y: ['-60%', '0%', '60%'],
                rotate: -28,
                opacity: [0, 1, 0]
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-[2px] w-[200vw] bg-gradient-to-r from-transparent via-[#ffffff] to-transparent shadow-[0_0_24px_rgba(255,255,255,0.9),0_0_40px_rgba(212,175,55,0.8)]"
            />

            {/* Split optical flash */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.4, 0] }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute inset-0 bg-[#f4eee6]/10 backdrop-blur-[2px]"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
