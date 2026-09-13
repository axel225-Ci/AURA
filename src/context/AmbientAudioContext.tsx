import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { ambientAudio } from '../services/ambientAudioEngine';

interface AmbientAudioContextType {
  volume: number; // 0 to 1
  isMuted: boolean;
  isPlaying: boolean;
  hasStarted: boolean;
  setVolume: (volume: number) => void;
  setIsMuted: (muted: boolean) => void;
  toggleMute: () => void;
  togglePlay: () => void;
  triggerClink: () => void;
}

const AmbientAudioContext = createContext<AmbientAudioContextType | undefined>(undefined);

const STORAGE_KEY_VOLUME = 'aura_soundscape_volume';
const STORAGE_KEY_MUTED = 'aura_soundscape_muted';

export const AmbientAudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [volume, setVolumeState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_VOLUME);
      return saved !== null ? Math.max(0, Math.min(1, parseFloat(saved))) : 0.35;
    } catch {
      return 0.35;
    }
  });

  const [isMuted, setIsMutedState] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_MUTED);
      return saved === 'true';
    } catch {
      return false;
    }
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const lastScrollY = useRef(0);
  const lastScrollTime = useRef(Date.now());

  // Initialize engine state
  useEffect(() => {
    ambientAudio.init({ volume, isMuted });
  }, []);

  const setVolume = useCallback((newVol: number) => {
    const clamped = Math.max(0, Math.min(1, newVol));
    setVolumeState(clamped);
    ambientAudio.setVolume(clamped);
    if (clamped > 0 && isMuted) {
      setIsMutedState(false);
      ambientAudio.setMuted(false);
    }
    try {
      localStorage.setItem(STORAGE_KEY_VOLUME, clamped.toString());
    } catch {
      // non-blocking
    }
  }, [isMuted]);

  const setIsMuted = useCallback((muted: boolean) => {
    setIsMutedState(muted);
    ambientAudio.setMuted(muted);
    try {
      localStorage.setItem(STORAGE_KEY_MUTED, muted ? 'true' : 'false');
    } catch {
      // non-blocking
    }
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted(!isMuted);
    // If unmuting for the first time, ensure engine starts
    if (isMuted && !isPlaying) {
      ambientAudio.start().then((started) => {
        if (started) {
          setIsPlaying(true);
          setHasStarted(true);
        }
      });
    }
  }, [isMuted, isPlaying, setIsMuted]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      ambientAudio.pause();
      setIsPlaying(false);
    } else {
      ambientAudio.start().then((started) => {
        if (started) {
          setIsPlaying(true);
          setHasStarted(true);
          if (isMuted) {
            setIsMuted(false);
          }
        }
      });
    }
  }, [isPlaying, isMuted, setIsMuted]);

  const triggerClink = useCallback(() => {
    ambientAudio.playCutleryOrCrystalClink(0.25);
  }, []);

  // Scroll listener: activates audio & modulates presence with scroll dynamics
  useEffect(() => {
    const handleScroll = () => {
      const now = Date.now();
      const currentY = window.scrollY;
      const dt = Math.max(1, now - lastScrollTime.current);
      const dy = currentY - lastScrollY.current;
      const velocity = (dy / dt) * 100; // pixels per decisecond

      lastScrollY.current = currentY;
      lastScrollTime.current = now;

      // Handle user scroll in audio engine
      ambientAudio.handleUserScroll(velocity);

      if (!hasStarted && ambientAudio.getIsRunning()) {
        setHasStarted(true);
        setIsPlaying(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [hasStarted]);

  return (
    <AmbientAudioContext.Provider
      value={{
        volume,
        isMuted,
        isPlaying,
        hasStarted,
        setVolume,
        setIsMuted,
        toggleMute,
        togglePlay,
        triggerClink,
      }}
    >
      {children}
    </AmbientAudioContext.Provider>
  );
};

export const useAmbientAudio = () => {
  const context = useContext(AmbientAudioContext);
  if (!context) {
    throw new Error('useAmbientAudio must be used within an AmbientAudioProvider');
  }
  return context;
};
