import React, { useEffect, useRef } from 'react';

interface SteamCanvasProps {
  intensity?: number;
  showEmbers?: boolean;
  className?: string;
  speed?: number;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  maxOpacity: number;
  vx: number;
  vy: number;
  growth: number;
  life: number;
  maxLife: number;
  color: string;
}

export const SteamCanvas: React.FC<SteamCanvasProps> = ({
  intensity = 0.8,
  showEmbers = true,
  className = '',
  speed = 1.0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const particles: Particle[] = [];
    const embers: Particle[] = [];

    const resize = () => {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth || 300;
      canvas.height = canvas.offsetHeight || 300;
    };
    resize();
    window.addEventListener('resize', resize);

    const createSteamParticle = (): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      const spread = w * 0.45;
      return {
        x: w * 0.5 + (Math.random() - 0.5) * spread,
        y: h * 0.85 + (Math.random() - 0.5) * 20,
        radius: 8 + Math.random() * 16,
        opacity: 0,
        maxOpacity: (0.04 + Math.random() * 0.08) * intensity,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(0.5 + Math.random() * 0.8) * speed,
        growth: 0.15 + Math.random() * 0.25,
        life: 0,
        maxLife: 160 + Math.random() * 120,
        color: '245, 237, 226', // Warm off-white steam
      };
    };

    const createEmberParticle = (): Particle => {
      const w = canvas.width;
      const h = canvas.height;
      return {
        x: w * 0.5 + (Math.random() - 0.5) * (w * 0.5),
        y: h * 0.8 + (Math.random() - 0.5) * 40,
        radius: 0.8 + Math.random() * 1.6,
        opacity: 0,
        maxOpacity: 0.5 + Math.random() * 0.4,
        vx: (Math.random() - 0.5) * 0.6,
        vy: -(0.8 + Math.random() * 1.2) * speed,
        growth: -0.003,
        life: 0,
        maxLife: 120 + Math.random() * 80,
        color: Math.random() > 0.4 ? '212, 175, 55' : '235, 120, 60', // Gold or ember orange
      };
    };

    let tick = 0;
    const loop = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn steam particles gently
      if (tick % Math.max(3, Math.floor(6 / intensity)) === 0 && particles.length < 55 * intensity) {
        particles.push(createSteamParticle());
      }

      // Spawn embers occasionally
      if (showEmbers && tick % 12 === 0 && embers.length < 20) {
        embers.push(createEmberParticle());
      }

      // Update and draw steam
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx + Math.sin(tick * 0.02 + p.life * 0.03) * 0.35;
        p.y += p.vy;
        p.radius += p.growth;

        // Fade in, then fade out
        const progress = p.life / p.maxLife;
        if (progress < 0.25) {
          p.opacity = (progress / 0.25) * p.maxOpacity;
        } else {
          p.opacity = (1 - (progress - 0.25) / 0.75) * p.maxOpacity;
        }

        if (p.life >= p.maxLife || p.opacity <= 0) {
          particles.splice(i, 1);
          continue;
        }

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        gradient.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
        gradient.addColorStop(0.5, `rgba(${p.color}, ${p.opacity * 0.45})`);
        gradient.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw embers
      if (showEmbers) {
        for (let i = embers.length - 1; i >= 0; i--) {
          const e = embers[i];
          e.life++;
          e.x += e.vx + Math.sin(tick * 0.04 + e.life * 0.05) * 0.4;
          e.y += e.vy;

          const progress = e.life / e.maxLife;
          if (progress < 0.2) {
            e.opacity = (progress / 0.2) * e.maxOpacity;
          } else {
            e.opacity = (1 - (progress - 0.2) / 0.8) * e.maxOpacity;
          }

          if (e.life >= e.maxLife || e.opacity <= 0) {
            embers.splice(i, 1);
            continue;
          }

          ctx.fillStyle = `rgba(${e.color}, ${e.opacity})`;
          ctx.shadowColor = `rgba(${e.color}, 0.8)`;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(e.x, e.y, Math.max(0.4, e.radius), 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity, showEmbers, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 z-20 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
};
