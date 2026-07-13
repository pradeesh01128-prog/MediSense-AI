import React, { useEffect, useRef } from 'react';

interface BackgroundProps {
  reducedMotion: boolean;
  theme: 'light' | 'dark';
}

export default function AnatomicalBackground({ reducedMotion, theme }: BackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; alpha: number }[] = [];
    const particleCount = 25;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.3 + 0.1,
      });
    }

    const handleResize = () => {
      if (canvas) {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
      }
    };

    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particle network lines
      ctx.strokeStyle = theme === 'dark' ? 'rgba(14, 165, 233, 0.05)' : 'rgba(14, 165, 233, 0.08)';
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce boundaries
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.fillStyle = theme === 'dark' 
          ? `rgba(14, 165, 233, ${p1.alpha})` 
          : `rgba(2, 132, 199, ${p1.alpha})`;
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect near particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion, theme]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Immersive UI Radial Glowing Blobs */}
      {theme === 'dark' && (
        <>
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
        </>
      )}

      {/* Soft pulsing radial glow synced to heartbeat */}
      <div 
        className={`absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-sky-400/10 dark:bg-sky-500/10 blur-3xl transition-transform ${
          reducedMotion ? '' : 'animate-heartbeat'
        }`}
      />
      <div 
        className={`absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-teal-400/10 dark:bg-teal-500/10 blur-3xl transition-transform ${
          reducedMotion ? '' : 'animate-heartbeat'
        }`}
        style={{ animationDelay: '0.6s' }}
      />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
        style={{
          backgroundImage: `radial-gradient(${theme === 'dark' ? '#38bdf8' : '#0284c7'} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Particle network Canvas */}
      {!reducedMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      )}

      {/* Slow rotating SVG DNA Helix on the upper-right corner */}
      <div 
        className={`absolute top-12 right-12 w-32 h-32 opacity-10 dark:opacity-20 transition-transform ${
          reducedMotion ? 'rotate-45' : 'animate-spin-slow'
        }`}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full text-sky-500 dark:text-sky-400">
          {/* Strands */}
          <path d="M 20,50 Q 35,20 50,50 T 80,50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
          <path d="M 20,50 Q 35,80 50,50 T 80,50" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="2,2" />
          {/* Base pairs */}
          <line x1="28" y1="41" x2="28" y2="59" stroke="currentColor" strokeWidth="2" />
          <line x1="36" y1="36" x2="36" y2="64" stroke="currentColor" strokeWidth="2" />
          <line x1="44" y1="41" x2="44" y2="59" stroke="currentColor" strokeWidth="2" />
          <line x1="56" y1="59" x2="56" y2="41" stroke="currentColor" strokeWidth="2" />
          <line x1="64" y1="64" x2="64" y2="36" stroke="currentColor" strokeWidth="2" />
          <line x1="72" y1="59" x2="72" y2="41" stroke="currentColor" strokeWidth="2" />
          {/* Helix Nodes */}
          <circle cx="28" cy="41" r="3" fill="currentColor" />
          <circle cx="28" cy="59" r="3" fill="currentColor" />
          <circle cx="36" cy="36" r="3" fill="currentColor" />
          <circle cx="36" cy="64" r="3" fill="currentColor" />
          <circle cx="44" cy="41" r="3" fill="currentColor" />
          <circle cx="44" cy="59" r="3" fill="currentColor" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="56" cy="59" r="3" fill="currentColor" />
          <circle cx="56" cy="41" r="3" fill="currentColor" />
          <circle cx="64" cy="64" r="3" fill="currentColor" />
          <circle cx="64" cy="36" r="3" fill="currentColor" />
          <circle cx="72" cy="59" r="3" fill="currentColor" />
          <circle cx="72" cy="41" r="3" fill="currentColor" />
        </svg>
      </div>
    </div>
  );
}
