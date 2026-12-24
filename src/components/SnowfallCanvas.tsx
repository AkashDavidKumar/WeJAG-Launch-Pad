import React, { useEffect, useRef } from 'react';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  driftFreq: number;
  opacity: number;
}

export const SnowfallCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const motionScale = prefersReducedMotion ? 0.25 : 1;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const createFlakes = (): Snowflake[] => {
      const count = Math.min(95, Math.max(50, Math.floor(width / 16)));
      const flakes: Snowflake[] = [];
      for (let i = 0; i < count; i++) {
        const isMedium = Math.random() >= 0.6;
        flakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isMedium ? 1.8 + Math.random() * 1.6 : 0.9 + Math.random() * 1.1,
          speedY: (isMedium ? 0.7 + Math.random() * 0.65 : 0.32 + Math.random() * 0.4) * motionScale,
          driftPhase: Math.random() * Math.PI * 2,
          driftAmp: isMedium ? 0.55 : 0.22,
          driftFreq: 0.008 + Math.random() * 0.012,
          opacity: isMedium ? 0.5 + Math.random() * 0.35 : 0.3 + Math.random() * 0.3,
        });
      }
      return flakes;
    };

    let flakes = createFlakes();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      flakes = createFlakes();
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId = 0;
    let tick = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 1;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x += Math.sin(tick * f.driftFreq * motionScale + f.driftPhase) * f.driftAmp;

        if (f.y > height + 8) {
          f.y = -8;
          f.x = Math.random() * width;
        }
        if (f.x > width + 8) f.x = -8;
        if (f.x < -8) f.x = width + 8;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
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
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
};
