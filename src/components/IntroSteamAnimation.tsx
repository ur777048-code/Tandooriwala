import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Sparkles, Flame, ArrowRight, ChefHat } from 'lucide-react';
import { TandooriwalaLogo } from './TandooriwalaLogo';

interface IntroSteamAnimationProps {
  onComplete: () => void;
}

export const IntroSteamAnimation: React.FC<IntroSteamAnimationProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const noiseNodeRef = useRef<AudioNode | null>(null);

  // Web Audio synthetic sizzle sound
  const toggleSizzleAudio = () => {
    try {
      if (!audioEnabled) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(3200, ctx.currentTime);
        filter.Q.setValueAtTime(1.5, ctx.currentTime);

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.045, ctx.currentTime);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start();
        noiseNodeRef.current = noise;
        setAudioEnabled(true);
      } else {
        if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
        }
        setAudioEnabled(false);
      }
    } catch {
      setAudioEnabled(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Timer progression
  useEffect(() => {
    const startTime = Date.now();
    const duration = 4600;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        clearInterval(interval);
        onComplete();
      }
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  // HTML5 Canvas: Gentle wisps of aromatic smoke rising from the hot food items
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    interface SmokeParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      maxRadius: number;
      opacity: number;
      life: number;
      maxLife: number;
      color: string;
    }

    const particles: SmokeParticle[] = [];

    // Right-side food origins on the dark slate flat lay
    const origins = [
      { getX: () => width * 0.68, getY: () => height * 0.45, spread: 70 }, // Tandoori Chicken
      { getX: () => width * 0.88, getY: () => height * 0.22, spread: 75 }, // Garlic Butter Naan
      { getX: () => width * 0.82, getY: () => height * 0.72, spread: 65 }, // Lamb Seekh Kebabs
    ];

    const spawnSmoke = () => {
      const origin = origins[Math.floor(Math.random() * origins.length)];
      const x = origin.getX() + (Math.random() - 0.5) * origin.spread;
      const y = origin.getY() + (Math.random() - 0.5) * (origin.spread * 0.5);

      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 0.7 - 0.25,
        vy: -(Math.random() * 1.5 + 0.9),
        radius: Math.random() * 6 + 4,
        maxRadius: Math.random() * 32 + 22,
        opacity: Math.random() * 0.35 + 0.18,
        life: 0,
        maxLife: Math.random() * 85 + 65,
        color: Math.random() > 0.4 ? 'rgba(255, 245, 230,' : 'rgba(255, 230, 205,',
      });
    };

    // Pre-populate particles
    for (let i = 0; i < 35; i++) spawnSmoke();

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (Math.random() > 0.12) spawnSmoke();
      if (Math.random() > 0.35) spawnSmoke();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        p.x += p.vx + Math.sin(p.life * 0.05) * 0.6;
        p.y += p.vy;

        const ratio = p.life / p.maxLife;
        const currentRadius = p.radius + (p.maxRadius - p.radius) * ratio;

        let alpha = 0;
        if (ratio < 0.2) {
          alpha = (ratio / 0.2) * p.opacity;
        } else {
          alpha = p.opacity * (1 - (ratio - 0.2) / 0.8);
        }

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, currentRadius);
        gradient.addColorStop(0, `${p.color}${Math.max(0, alpha * 0.95)})`);
        gradient.addColorStop(0.5, `${p.color}${Math.max(0, alpha * 0.45)})`);
        gradient.addColorStop(1, `${p.color}0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0a0807] text-[#ede8e1] overflow-hidden select-none">
      {/* 1. Cinematic Overhead Flat Lay Background on Dark Slate Tabletop */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}assets/images/hero_tandoori_flatlay_welcome_1793535210574.jpg`}
          alt="Cinematic overhead flat lay of authentic Indian tandoori specialties on dark slate tabletop"
          className="w-full h-full object-cover object-right lg:object-center scale-102 transition-transform duration-1000 ease-out"
          referrerPolicy="no-referrer"
        />

        {/* Cinematic Vignettes & Contrast Scrims for Negative Space */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0807] via-[#0a0807]/90 to-transparent lg:w-3/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807] via-transparent to-black/60" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0a0807]/30 to-[#0a0807]/80" />
      </div>

      {/* 2. Live Canvas Layer: Gentle Wisps of Aromatic Smoke over the hot food */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen"
      />

      {/* 3. Top Bar Navigation & Controls */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 pt-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs tracking-wider text-amber-400 font-mono bg-stone-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-amber-500/30">
          <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
          <span>AUTHENTIC CLAY TANDOOR · 900°F</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSizzleAudio}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-950/80 backdrop-blur-md hover:bg-stone-900 border border-amber-500/30 text-xs font-medium text-amber-200 transition-colors"
            title="Toggle authentic tandoor sizzle sound"
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5 text-amber-400" /> : <VolumeX className="w-3.5 h-3.5 text-stone-400" />}
            <span className="hidden sm:inline">{audioEnabled ? 'Sizzle Sound On' : 'Enable Sizzle'}</span>
          </button>

          <button
            onClick={onComplete}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs tracking-wide shadow-lg shadow-amber-950/60 transition-all hover:scale-105"
          >
            <span>Enter Ristorante</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 4. Left Side Negative Space: Welcome Presentation */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 flex-1 flex items-center">
        <div className="max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Grand Welcome to Royal Tandooriwala</span>
          </div>

          {/* Official Front Logo in Extracted Text Form */}
          <div className="animate-fadeIn py-1">
            <TandooriwalaLogo variant="hero" showBgSelector={false} defaultBg="transparent" defaultMode="text" />
          </div>

          <p className="text-lg sm:text-xl text-amber-400/95 font-serif italic">
            Where Charcoal Smoke Meets Royal Culinary Mastery
          </p>

          <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-md">
            Behold the feast on dark slate: freshly charred tandoori chicken, succulent lamb seekh kebabs, blistered garlic butter naan, and emerald mint chutney with fragrant smoke rising from the coals.
          </p>

          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={onComplete}
              className="px-5 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
            >
              <span>Explore The Feast</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs text-stone-400 font-mono">
              Auto-entering in {Math.max(1, Math.ceil((100 - progress) / 25))}s
            </span>
          </div>
        </div>
      </div>

      {/* 5. Bottom Progress Bar */}
      <div className="relative z-20 w-full max-w-md mx-auto px-6 pb-6 text-center">
        <div className="w-full bg-stone-900/80 backdrop-blur-md h-1.5 rounded-full overflow-hidden mb-2 border border-stone-800">
          <div
            className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-orange-500 transition-all duration-75 ease-out rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-stone-400 font-mono">
          <span>Stoking the clay pit...</span>
          <span className="text-amber-400">{progress}%</span>
        </div>
      </div>
    </div>
  );
};
