import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { playCurtainChime } from '../utils/theaterAudio';

interface TheatricalCurtainOnboardingProps {
  isOpen: boolean;
  onOpenCurtain: () => void;
}

export const TheatricalCurtainOnboarding: React.FC<TheatricalCurtainOnboardingProps> = ({
  isOpen,
  onOpenCurtain,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isFinished, setIsFinished] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setIsFinished(true);
      return;
    }

    // Reset when triggered
    setIsFinished(false);
    setIsOpening(false);

    // Brief pause to establish the theatrical atmosphere, then automatically open
    const openTimer = setTimeout(() => {
      setIsOpening(true);
      playCurtainChime();
    }, 450);

    // Conclude animation and release pointer-events / remove from DOM
    const finishTimer = setTimeout(() => {
      setIsFinished(true);
      onOpenCurtain();
    }, 2400);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
    };
  }, [isOpen, onOpenCurtain]);

  if (isFinished && !isOpening) {
    return null;
  }

  return (
    <div
      id="theater-curtain-onboarding"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* 1. Backdrop Glow behind parting curtains: golden stage radiance */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={isOpening ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3, ease: 'easeOut' }}
        className="absolute inset-0 bg-[#080204]"
      />

      {/* Stage light spotlight from above */}
      <motion.div
        initial={{ opacity: 0.5 }}
        animate={isOpening ? { opacity: 0 } : { opacity: 0.5 }}
        transition={{ duration: 1.4 }}
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(245, 215, 110, 0.4) 0%, rgba(190, 130, 20, 0.15) 50%, transparent 70%)',
        }}
      />

      {/* Light burst effect that expands when curtains part */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={isOpening ? { opacity: [0, 0.8, 0], scale: [0.6, 2.2, 3.5] } : { opacity: 0 }}
        transition={{ duration: 1.9, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[50vw] h-[90vh] rounded-full bg-[radial-gradient(ellipse,rgba(255,235,160,0.7)_0%,rgba(212,175,55,0.35)_40%,transparent_75%)] blur-2xl" />
      </motion.div>

      {/* 2. LEFT VELVET CURTAIN */}
      <motion.div
        initial={{ x: '0%', scaleX: 1 }}
        animate={
          isOpening
            ? {
                x: '-104%',
                scaleX: 0.3,
                transition: { duration: 1.9, ease: [0.22, 1, 0.36, 1] },
              }
            : { x: '0%', scaleX: 1 }
        }
        style={{ originX: 0 }}
        className="absolute top-0 bottom-0 left-0 w-[51.5vw] h-full shadow-[30px_0_70px_rgba(0,0,0,0.95)] z-20 overflow-hidden"
      >
        {/* Repeating realistic velvet folds */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                #180306 0px,
                #2e080e 24px,
                #4c0f17 48px,
                #691621 68px,
                #3a0b12 88px,
                #1e0408 112px,
                #120204 136px
              )
            `,
          }}
        />

        {/* Velvet sheen / vertical specular highlights */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-color-dodge"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent 0px,
                rgba(255, 215, 120, 0.15) 55px,
                rgba(255, 240, 180, 0.3) 68px,
                transparent 85px,
                transparent 136px
              )
            `,
          }}
        />

        {/* Ambient velvet vignette & depth shadowing */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

        {/* Gold braided border trim along the inner curtain edge */}
        <div className="absolute top-0 bottom-0 right-0 w-3 sm:w-4 bg-gradient-to-b from-[#f5d77f] via-[#d4af37] to-[#8a6814] shadow-[0_0_20px_rgba(212,175,55,0.7)]">
          <div
            className="w-full h-full opacity-60"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 0, transparent 6px)',
            }}
          />
        </div>

        {/* Left Golden Tieback Rope & Tassel */}
        <div className="absolute left-6 sm:left-14 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex flex-col items-center">
          <motion.div
            animate={{ rotate: [0, 2, -2, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            <div className="w-10 h-16 rounded-full border-2 border-[#f5d77f]/70 border-t-transparent shadow-lg" />
            <div className="w-5 h-5 rounded-full bg-gradient-to-b from-[#f5d77f] to-[#b38210] border border-[#fef08a] shadow-md -mt-1" />
            <div className="w-6 h-14 bg-gradient-to-b from-[#d4af37] via-[#f5d77f] to-[#8a6814] rounded-b-md shadow-lg flex justify-center overflow-hidden">
              <div
                className="w-full h-full opacity-50"
                style={{
                  backgroundImage: 'repeating-linear-gradient(90deg, #5c4308 0px, transparent 2px, transparent 4px)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* 3. RIGHT VELVET CURTAIN */}
      <motion.div
        initial={{ x: '0%', scaleX: 1 }}
        animate={
          isOpening
            ? {
                x: '104%',
                scaleX: 0.3,
                transition: { duration: 1.9, ease: [0.22, 1, 0.36, 1] },
              }
            : { x: '0%', scaleX: 1 }
        }
        style={{ originX: 1 }}
        className="absolute top-0 bottom-0 right-0 w-[51.5vw] h-full shadow-[-30px_0_70px_rgba(0,0,0,0.95)] z-20 overflow-hidden"
      >
        {/* Repeating realistic velvet folds */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                #120204 0px,
                #1e0408 24px,
                #3a0b12 48px,
                #691621 68px,
                #4c0f17 88px,
                #2e080e 112px,
                #180306 136px
              )
            `,
          }}
        />

        {/* Velvet sheen / vertical specular highlights */}
        <div
          className="absolute inset-0 opacity-40 mix-blend-color-dodge"
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent 0px,
                transparent 55px,
                rgba(255, 240, 180, 0.3) 68px,
                rgba(255, 215, 120, 0.15) 85px,
                transparent 136px
              )
            `,
          }}
        />

        {/* Ambient velvet vignette & depth shadowing */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-transparent to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black/85" />

        {/* Gold braided border trim along the inner curtain edge */}
        <div className="absolute top-0 bottom-0 left-0 w-3 sm:w-4 bg-gradient-to-b from-[#f5d77f] via-[#d4af37] to-[#8a6814] shadow-[0_0_20px_rgba(212,175,55,0.7)]">
          <div
            className="w-full h-full opacity-60"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 0, transparent 6px)',
            }}
          />
        </div>

        {/* Right Golden Tieback Rope & Tassel */}
        <div className="absolute right-6 sm:right-14 top-1/2 -translate-y-1/2 pointer-events-none hidden sm:flex flex-col items-center">
          <motion.div
            animate={{ rotate: [0, -2, 2, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            <div className="w-10 h-16 rounded-full border-2 border-[#f5d77f]/70 border-t-transparent shadow-lg" />
            <div className="w-5 h-5 rounded-full bg-gradient-to-b from-[#f5d77f] to-[#b38210] border border-[#fef08a] shadow-md -mt-1" />
            <div className="w-6 h-14 bg-gradient-to-b from-[#d4af37] via-[#f5d77f] to-[#8a6814] rounded-b-md shadow-lg flex justify-center overflow-hidden">
              <div
                className="w-full h-full opacity-50"
                style={{
                  backgroundImage: 'repeating-linear-gradient(90deg, #5c4308 0px, transparent 2px, transparent 4px)',
                }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* 4. THEATRICAL PELMET / CANTONNIÈRE (TOP DRAPERY & GOLDEN FRINGES) */}
      <motion.div
        initial={{ y: '0%' }}
        animate={
          isOpening
            ? {
                y: '-108%',
                transition: { duration: 1.7, ease: [0.25, 1, 0.5, 1] },
              }
            : { y: '0%' }
        }
        className="absolute top-0 left-0 right-0 z-30 pointer-events-none"
      >
        {/* Top velvet bar with golden horizontal border */}
        <div className="relative h-16 sm:h-20 w-full bg-gradient-to-b from-[#180306] via-[#33080f] to-[#20050a] shadow-2xl overflow-hidden border-b-2 border-[#d4af37]/80">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'repeating-linear-gradient(90deg, #000 0px, #000 20px, transparent 20px, transparent 40px)',
            }}
          />
        </div>

        {/* Scalloped drapes with golden bead fringes */}
        <div className="flex w-full justify-around -mt-1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="relative flex-1 h-8 sm:h-11 bg-gradient-to-b from-[#2e080e] to-[#120204] rounded-b-[40px] sm:rounded-b-[55px] border-b-2 border-x border-[#d4af37]/60 shadow-lg"
            >
              {/* Golden hanging fringe point */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-full flex flex-col items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-[#f5d77f] shadow-[0_0_6px_#f5d77f]" />
                <div className="w-0.5 h-3 bg-gradient-to-b from-[#f5d77f] to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};
