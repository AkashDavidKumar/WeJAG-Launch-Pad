import React, { useEffect, useRef } from 'react';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
  gravity: number;
}

const FESTIVE_COLORS = [
  '#FFD54F', // Warm Gold
  '#FF9800', // Amber
  '#FF3D00', // Crimson
  '#00E5FF', // Electric Cyan
  '#FFF8E1', // Warm White
];

export const FireworksCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];
    let lastLaunchTime = 0;
    let animationFrameId = 0;

    const launchRocket = (forceFlank?: 'left' | 'right') => {
      const flank = forceFlank ?? (Math.random() < 0.5 ? 'left' : 'right');
      // Frame the upper-left and upper-right night sky without blocking center logo/headline
      const startX =
        flank === 'left'
          ? width * (0.06 + Math.random() * 0.16)
          : width * (0.78 + Math.random() * 0.16);
      const startY = height * 0.56;
      const targetY = height * (0.08 + Math.random() * 0.18);
      const travelY = startY - targetY;
      const speedY = -(Math.sqrt(2 * 0.13 * travelY) + 0.4);

      rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 1.1,
        vy: speedY,
        targetY,
        color: FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)],
        trail: [],
      });
    };

    const explodeRocket = (rocket: Rocket) => {
      const count = 48;
      const secondaryColor = FESTIVE_COLORS[Math.floor(Math.random() * FESTIVE_COLORS.length)];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
        const speed = 1.4 + Math.random() * 4.2;
        sparks.push({
          x: rocket.x,
          y: rocket.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.012 + Math.random() * 0.012,
          color: i % 3 === 0 ? secondaryColor : rocket.color,
          size: 1.5 + Math.random() * 1.9,
          gravity: 0.055,
        });
      }
    };

    if (!prefersReducedMotion) {
      setTimeout(() => launchRocket('left'), 350);
      setTimeout(() => launchRocket('right'), 1050);
    }

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion) {
        if (time - lastLaunchTime > 1900) {
          launchRocket();
          lastLaunchTime = time;
        }
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 9) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.13;

        for (let t = 0; t < r.trail.length; t++) {
          const pt = r.trail[t];
          const progress = (t + 1) / r.trail.length;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.4 * progress, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 213, 79, ${progress * 0.72})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF8E1';
        ctx.shadowBlur = 10;
        ctx.shadowColor = r.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (r.vy >= -0.7 || r.y <= r.targetY) {
          explodeRocket(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.985;
        s.vy *= 0.985;
        s.vy += s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
};
