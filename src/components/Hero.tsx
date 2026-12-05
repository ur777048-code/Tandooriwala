import React, { useEffect, useRef, useState } from 'react';
import { Flame, Sparkles, ChefHat, Play, ArrowRight, Volume2, VolumeX, Eye } from 'lucide-react';
import { TandooriwalaLogo } from './TandooriwalaLogo';

interface HeroProps {
  onExploreMenu: (categoryId?: string) => void;
  onOpenReservation: () => void;
  onReplayIntro: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreMenu,
  onOpenReservation,
  onReplayIntro,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [smokeIntensity, setSmokeIntensity] = useState<'normal' | 'aromatic'>('normal');
  const [activeDishHighlight, setActiveDishHighlight] = useState<string | null>(null);

  // HTML5 Canvas: Gentle wisps of aromatic smoke & steam rising from the right-side feast
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 1200);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    interface SmokeWisp {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      maxRadius: number;
      opacity: number;
      life: number;
      maxLife: number;
      curveFactor: number;
      color: string;
    }

    const wisps: SmokeWisp[] = [];

    // Right-side coordinates matching the hot food items in the flat lay
    // 1. Tandoori Chicken (around x: 65%, y: 46%)
    // 2. Garlic Naan (around x: 86%, y: 24%)
    // 3. Lamb Seekh Kebabs (around x: 82%, y: 72%)
    const foodOrigins = [
      { name: 'chicken', getX: () => width * 0.65, getY: () => height * 0.46, spread: 55 },
      { name: 'naan', getX: () => width * 0.86, getY: () => height * 0.24, spread: 65 },
      { name: 'kebabs', getX: () => width * 0.82, getY: () => height * 0.72, spread: 60 },
    ];

    const spawnWisp = () => {
      // Pick random food origin
      const origin = foodOrigins[Math.floor(Math.random() * foodOrigins.length)];
      const isAromatic = smokeIntensity === 'aromatic';

      const originX = origin.getX() + (Math.random() - 0.5) * origin.spread;
      const originY = origin.getY() + (Math.random() - 0.5) * (origin.spread * 0.5);

      wisps.push({
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * (isAromatic ? 0.9 : 0.5) - 0.2, // subtle drift
        vy: -(Math.random() * (isAromatic ? 1.6 : 1.1) + 0.6),
        radius: Math.random() * 6 + 4,
        maxRadius: Math.random() * 32 + (isAromatic ? 28 : 20),
        opacity: Math.random() * 0.28 + (isAromatic ? 0.22 : 0.12),
        life: 0,
        maxLife: Math.random() * 80 + (isAromatic ? 90 : 65),
        curveFactor: (Math.random() - 0.5) * 0.05,
        color: Math.random() > 0.4 ? 'rgba(255, 245, 230,' : 'rgba(255, 230, 200,',
      });
    };

    // Prepopulate smoke
    for (let i = 0; i < 28; i++) spawnWisp();

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      const spawnThreshold = smokeIntensity === 'aromatic' ? 0.08 : 0.25;
      if (Math.random() > spawnThreshold) spawnWisp();
      if (smokeIntensity === 'aromatic' && Math.random() > 0.2) spawnWisp();

      for (let i = wisps.length - 1; i >= 0; i--) {
        const w = wisps[i];
        w.life++;
        w.x += w.vx + Math.sin(w.life * 0.04 + w.curveFactor) * 0.6;
        w.y += w.vy;

        const ratio = w.life / w.maxLife;
        const currentRadius = w.radius + (w.maxRadius - w.radius) * ratio;

        let alpha = 0;
        if (ratio < 0.25) {
          alpha = (ratio / 0.25) * w.opacity;
        } else {
          alpha = w.opacity * (1 - (ratio - 0.25) / 0.75);
        }

        const grad = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, currentRadius);
        grad.addColorStop(0, `${w.color}${alpha})`);
        grad.addColorStop(0.5, `${w.color}${alpha * 0.45})`);
        grad.addColorStop(1, `${w.color}0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(w.x, w.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        if (w.life >= w.maxLife) {
          wisps.splice(i, 1);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [smokeIntensity]);

  const toggleAromaticSmoke = () => {
    setSmokeIntensity((prev) => (prev === 'normal' ? 'aromatic' : 'normal'));
  };

  return (
    <section className="relative overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center border-b border-amber-900/30">
      {/* 1. Full-Bleed Overhead Flat Lay Background on Dark Slate Tabletop */}
      <div className="absolute inset-0 z-0 bg-[#0c0a09]">
        <img
          src={`${import.meta.env.BASE_URL}assets/images/hero_tandoori_flatlay_welcome_1793535210574.jpg`}
          alt="Cinematic overhead flat lay of authentic Indian tandoori specialties on dark slate tabletop"
          className="w-full h-full object-cover object-right lg:object-center opacity-90 transition-transform duration-1000 ease-out hover:scale-102"
          referrerPolicy="no-referrer"
        />

        {/* Ambient Gradient Masks to guarantee 4.5:1 text contrast on the left negative space */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09] via-[#0c0a09]/90 to-transparent lg:w-3/5 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-black/40 pointer-events-none" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-[#0c0a09]/30 to-[#0c0a09]/70 pointer-events-none" />
      </div>

      {/* 2. Interactive Real-Time Smoke & Steam Canvas Layer over the Feast */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 pointer-events-none mix-blend-screen"
      />

      {/* 3. Negative Space Content Layer (Left Side) */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 py-16 lg:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clean Dark Slate Negative Space with Typography */}
          <div className="lg:col-span-7 space-y-6">
            {/* Official Front Logo in Extracted Text Form */}
            <div className="pt-1">
              <TandooriwalaLogo variant="hero" showBgSelector={false} defaultBg="transparent" defaultMode="text" />
            </div>

            {/* Welcome Kicker */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-stone-900/90 backdrop-blur-md border border-amber-500/40 text-xs font-semibold text-amber-300">
              <Flame className="w-4 h-4 text-amber-500 animate-pulse" />
              <span>AUTHENTIC CLAY TANDOOR & ROYAL AWADHI CUISINE</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white font-serif tracking-tight leading-[1.14] text-wrap balance">
              Welcome to <span className="text-amber-400 font-serif">Tandooriwala</span>
              <span className="block text-2xl sm:text-3xl lg:text-4xl font-normal text-stone-200 mt-2 font-serif italic">
                Forged in 900° Clay Ovens
              </span>
            </h1>

            {/* Narrative Prose */}
            <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-xl">
              Experience the ritual of authentic tandoori gastronomy. Freshly slapped garlic naans blistering with melted ghee, tender seekh kebabs infused with royal spices, and char-grilled chicken kissed by hardwood charcoal smoke.
            </p>

            {/* Quick Food Category Fast-Tracks */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400/90 mb-2.5 font-mono">
                Featured Categories on the Table
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { id: 'tandoori', label: 'Tandoori Items' },
                  { id: 'bbq', label: 'Charcoal BBQ' },
                  { id: 'biryani', label: 'Dum Biryani' },
                  { id: 'rolls', label: 'Kathi Rolls' },
                  { id: 'kebabs', label: 'Awadhi Kebabs' },
                  { id: 'curries', label: 'Authentic Curries' },
                  { id: 'chinese', label: 'Indo-Chinese Wok' },
                  { id: 'naan', label: 'Fresh Naan' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => onExploreMenu(cat.id)}
                    className="px-3 py-1.5 rounded-md bg-stone-900/95 backdrop-blur-sm border border-stone-800 text-stone-300 hover:text-amber-300 hover:border-amber-500/60 transition-all font-medium whitespace-nowrap shadow-sm"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#menu"
                className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm tracking-wide shadow-lg shadow-amber-950/60 transition-all hover:-translate-y-0.5"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenReservation}
                className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-stone-900/90 hover:bg-stone-850 border border-stone-700 text-white font-medium text-sm transition-all shadow-md"
              >
                <ChefHat className="w-4 h-4 text-amber-400" />
                <span>Reserve a Table</span>
              </button>

              <button
                onClick={onReplayIntro}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-amber-400/90 hover:text-amber-300 transition-colors"
                title="Watch the opening welcome animation again"
              >
                <Play className="w-3.5 h-3.5 fill-amber-400" />
                <span>Replay Welcome Intro</span>
              </button>
            </div>

            {/* Trust Metrics Adjacency */}
            <div className="pt-6 border-t border-stone-800/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-serif tabular-nums">900°F</p>
                <p className="text-xs text-stone-400 mt-0.5">Charcoal Heat</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-serif tabular-nums">55 Sec</p>
                <p className="text-xs text-stone-400 mt-0.5">Fresh Naan Bake</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-bold text-white font-serif tabular-nums">32 Spices</p>
                <p className="text-xs text-stone-400 mt-0.5">Royal Awadhi Blend</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Feast Callouts */}
          <div className="lg:col-span-5 flex flex-col items-end justify-between self-stretch pointer-events-auto">
            {/* Live Smoke & Sizzle Control Pill */}
            <div className="hidden sm:flex items-center gap-2 p-2 rounded-xl bg-stone-950/80 backdrop-blur-md border border-amber-500/30 text-xs shadow-xl mb-auto">
              <div className="flex items-center gap-2 text-amber-300 font-mono px-2">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                <span>Aromatic Smoke: {smokeIntensity === 'aromatic' ? 'Dense & Sizzling' : 'Gentle Wisps'}</span>
              </div>
              <button
                onClick={toggleAromaticSmoke}
                className="px-3 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 text-[11px] font-semibold transition-all"
              >
                {smokeIntensity === 'aromatic' ? 'Gentle Smoke' : 'Stoke Sizzle Smoke'}
              </button>
            </div>

            {/* Hot Feast Dish Guide on Right */}
            <div className="hidden lg:block w-72 p-4 rounded-xl bg-stone-950/85 backdrop-blur-md border border-stone-800/90 shadow-2xl space-y-2.5 mt-auto">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>The Right-Side Feast</span>
                </span>
                <span className="text-stone-400 text-[10px]">Overhead Flat Lay</span>
              </div>

              <div className="space-y-1.5 text-xs text-stone-300">
                <div className="flex items-center justify-between p-1.5 rounded hover:bg-stone-900/80 transition-colors">
                  <span className="font-medium text-white">Char-Grilled Tandoori Murgh</span>
                  <span className="text-[11px] text-amber-400 font-mono">900°F Clay</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded hover:bg-stone-900/80 transition-colors">
                  <span className="font-medium text-white">Succulent Lamb Seekh</span>
                  <span className="text-[11px] text-amber-400 font-mono">Iron Skewers</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded hover:bg-stone-900/80 transition-colors">
                  <span className="font-medium text-white">Blistered Garlic Butter Naan</span>
                  <span className="text-[11px] text-amber-400 font-mono">55s Bake</span>
                </div>
                <div className="flex items-center justify-between p-1.5 rounded hover:bg-stone-900/80 transition-colors">
                  <span className="font-medium text-white">Mint Chutney & Spiced Onions</span>
                  <span className="text-[11px] text-emerald-400 font-mono">Brass Bowl</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
