import React, { useState } from 'react';
import { Flame, Sparkles, Copy, Check, FileText, Palette, Eye } from 'lucide-react';

export type LogoDisplayMode = 'text' | 'svg' | 'plaque';
export type LogoBgStyle = 'transparent' | 'charcoal' | 'ember' | 'ivory' | 'obsidian';

interface TandooriwalaLogoProps {
  variant?: 'hero' | 'intro' | 'header' | 'compact' | 'footer';
  className?: string;
  showBgSelector?: boolean;
  defaultMode?: LogoDisplayMode;
  defaultBg?: LogoBgStyle;
}

// Extracted text strings from the user's provided logo image
export const EXTRACTED_LOGO_DATA = {
  brandName: 'tandooriwala',
  brandNameCapitalized: 'Tandooriwala',
  tagline: 'The Great Indian Barbeque Restaurant',
  shortTagline: 'The Great Indian Tandoor',
  craftDesc: 'Handcrafted Clay Tandoor Gastronomy · Since Authentic Awadhi Heritage',
};

export const TandooriwalaLogo: React.FC<TandooriwalaLogoProps> = ({
  variant = 'hero',
  className = '',
  showBgSelector = false,
  defaultMode = 'text',
  defaultBg = 'transparent',
}) => {
  const [displayMode, setDisplayMode] = useState<LogoDisplayMode>(defaultMode);
  const [bgStyle, setBgStyle] = useState<LogoBgStyle>(defaultBg);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showExtractedPanel, setShowExtractedPanel] = useState(false);

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const getContainerBgClasses = (style: LogoBgStyle) => {
    switch (style) {
      case 'charcoal':
        return 'bg-[#181310]/90 border border-amber-600/40 shadow-[0_4px_24px_rgba(217,119,6,0.18)] backdrop-blur-md rounded-2xl p-4 sm:p-5';
      case 'ember':
        return 'bg-gradient-to-r from-amber-950/90 via-red-950/70 to-amber-950/90 border border-amber-500/60 shadow-[0_4px_30px_rgba(245,158,11,0.25)] backdrop-blur-md rounded-2xl p-4 sm:p-5';
      case 'ivory':
        return 'bg-[#fffaf3] border border-amber-300/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)] text-stone-950 rounded-2xl p-4 sm:p-5';
      case 'obsidian':
        return 'bg-black/95 border border-stone-700/60 shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md rounded-2xl p-4 sm:p-5';
      case 'transparent':
      default:
        return 'bg-transparent p-1';
    }
  };

  // Header compact text form
  if (variant === 'header') {
    return (
      <div className={`flex items-center gap-2 select-text ${className}`}>
        <div className="flex flex-col">
          {/* Logo in Pure Text Form with Flaming "oo" */}
          <div className="flex items-baseline font-black tracking-tight text-red-500 font-sans text-xl leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            <span>tand</span>
            <span className="relative inline-flex items-center justify-center text-red-500">
              <span>o</span>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] pointer-events-none text-orange-400 animate-pulse">
                🔥
              </span>
            </span>
            <span className="relative inline-flex items-center justify-center text-red-500">
              <span>o</span>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 text-[9px] pointer-events-none text-amber-400 animate-pulse delay-75">
                🔥
              </span>
            </span>
            <span>riwala</span>
          </div>
          <span className="text-[9px] font-bold tracking-wider uppercase text-amber-400 font-serif leading-tight mt-0.5">
            The Great Indian Tandoor
          </span>
        </div>
      </div>
    );
  }

  // Footer variant
  if (variant === 'footer') {
    return (
      <div className={`space-y-3 select-text ${className}`}>
        <div className="flex flex-col">
          <div className="flex items-baseline font-black tracking-tight text-red-500 font-sans text-2xl sm:text-3xl leading-none drop-shadow-md">
            <span>tand</span>
            <span className="relative inline-flex items-center justify-center">
              <span>o</span>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs pointer-events-none text-orange-400 animate-pulse">
                🔥
              </span>
            </span>
            <span className="relative inline-flex items-center justify-center">
              <span>o</span>
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs pointer-events-none text-amber-400 animate-pulse delay-100">
                🔥
              </span>
            </span>
            <span>riwala</span>
          </div>
          <span className="text-xs font-bold font-serif tracking-wider text-amber-400 mt-1">
            {EXTRACTED_LOGO_DATA.tagline}
          </span>
        </div>
        <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
          {EXTRACTED_LOGO_DATA.craftDesc}
        </p>
      </div>
    );
  }

  // Hero & Intro Variant: Fully customizable Text Form, Vector SVG, or Plaque
  return (
    <div className={`relative inline-block w-full max-w-xl ${className}`}>
      <div className={`relative transition-all duration-300 ${getContainerBgClasses(bgStyle)}`}>
        {/* Top Kicker Label (only shown if debug selector enabled) */}
        {showBgSelector && (
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-950/60 border border-red-500/40 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">
              <Flame className="w-3 h-3 text-red-400 animate-pulse" />
              <span>Extracted Logo in Pure Text Form</span>
            </div>

            {/* Quick Copy Extracted Text button */}
            <button
              onClick={() =>
                copyToClipboard(
                  `${EXTRACTED_LOGO_DATA.brandNameCapitalized} - ${EXTRACTED_LOGO_DATA.tagline}`,
                  'all'
                )
              }
              className="text-[10px] font-mono flex items-center gap-1 text-stone-400 hover:text-amber-300 transition-colors px-2 py-0.5 rounded bg-stone-900/60 border border-stone-800"
              title="Copy extracted brand name & tagline text"
            >
              {copiedText === 'all' ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy Text</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* --- MAIN LOGO PRESENTATION (TEXT FORM) --- */}
        <div className="py-2 select-text">
          {displayMode === 'text' && (
            /* Mode 1: Pure HTML/CSS Typographic Text Form with Flaming "oo" */
            <div className="space-y-1">
              <div className="flex items-baseline font-black tracking-tight text-[#E51A24] font-sans text-4xl sm:text-6xl drop-shadow-[0_2px_6px_rgba(0,0,0,0.8)]">
                <span>tand</span>
                <span className="relative inline-flex items-center justify-center">
                  <span>o</span>
                  {/* Vector Flame Horn 1 */}
                  <span className="absolute -top-4 sm:-top-5 left-1/2 -translate-x-1/2 pointer-events-none drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                    <svg
                      className="w-4 sm:w-5 h-5 sm:h-6 fill-current text-orange-400 animate-pulse"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2c1.1 2.5 3 4.5 4 7 1.3 3.3.4 7-2 9-2.2 1.8-5.8 1.8-8 0-2.4-2-3.3-5.7-2-9 1-2.5 2.9-4.5 4-7 0 3 2 4.5 4 4.5 2 0 3-1.5 0-4.5z" />
                    </svg>
                  </span>
                </span>
                <span className="relative inline-flex items-center justify-center">
                  <span>o</span>
                  {/* Vector Flame Horn 2 */}
                  <span className="absolute -top-4 sm:-top-5 left-1/2 -translate-x-1/2 pointer-events-none drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]">
                    <svg
                      className="w-4 sm:w-5 h-5 sm:h-6 fill-current text-amber-400 animate-pulse delay-100"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2c1.1 2.5 3 4.5 4 7 1.3 3.3.4 7-2 9-2.2 1.8-5.8 1.8-8 0-2.4-2-3.3-5.7-2-9 1-2.5 2.9-4.5 4-7 0 3 2 4.5 4 4.5 2 0 3-1.5 0-4.5z" />
                    </svg>
                  </span>
                </span>
                <span>riwala</span>
              </div>

              {/* Tagline in Stylized Indian Serif Font */}
              <p className="text-sm sm:text-base font-bold font-serif tracking-wider text-[#E51A24] drop-shadow-sm flex items-center gap-2">
                <span>{EXTRACTED_LOGO_DATA.tagline}</span>
              </p>
            </div>
          )}

          {displayMode === 'svg' && (
            /* Mode 2: High-Fidelity Vector SVG Form */
            <div className="w-full max-w-md py-1">
              <svg viewBox="0 0 460 110" className="w-full h-auto drop-shadow-lg">
                <defs>
                  <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#ea580c" />
                    <stop offset="60%" stopColor="#f59e0b" />
                    <stop offset="100%" stopColor="#fef08a" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Primary Text */}
                <text
                  x="0"
                  y="62"
                  fontFamily="system-ui, -apple-system, sans-serif"
                  fontWeight="900"
                  fontSize="58"
                  fill="#E51A24"
                  letterSpacing="-1.5px"
                >
                  tandooriwala
                </text>

                {/* Flame 1 rising from first 'o' */}
                <path
                  d="M178 28 C176 18 181 8 184 2 C187 8 193 16 193 24 C193 28 190 32 186 32 C182 32 178 29 178 28 Z"
                  fill="url(#flameGrad)"
                  filter="url(#glow)"
                />

                {/* Flame 2 rising from second 'o' */}
                <path
                  d="M218 28 C216 18 221 8 224 2 C227 8 233 16 233 24 C233 28 230 32 226 32 C222 32 218 29 218 28 Z"
                  fill="url(#flameGrad)"
                  filter="url(#glow)"
                />

                {/* Subtitle / Tagline Text */}
                <text
                  x="12"
                  y="94"
                  fontFamily="Playfair Display, Georgia, serif"
                  fontWeight="800"
                  fontSize="16"
                  fill="#E51A24"
                  letterSpacing="1px"
                >
                  The Great Indian Barbeque Restaurant
                </text>
              </svg>
            </div>
          )}

          {displayMode === 'plaque' && (
            /* Mode 3: Badge Plaque showing both extracted text and image side-by-side */
            <div className="flex items-center gap-4 py-2">
              <div className="px-3 py-1.5 rounded-xl bg-white border border-amber-300 shadow-md shrink-0">
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/download_3ca6c4cf.jpg`}
                  alt="Original Image Snippet"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-red-500 font-sans tracking-tight">
                  tandooriwala
                </span>
                <span className="text-xs font-serif font-bold text-red-400">
                  {EXTRACTED_LOGO_DATA.tagline}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* --- CONTROLS: Format Switcher & Background Color --- */}
        {showBgSelector && (
          <div className="mt-3 pt-3 border-t border-amber-900/30 flex flex-wrap items-center justify-between gap-2 text-xs">
            {/* Display Mode selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-mono text-stone-400 flex items-center gap-1">
                <FileText className="w-3 h-3 text-amber-400" />
                <span>Format:</span>
              </span>
              {(['text', 'svg', 'plaque'] as LogoDisplayMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setDisplayMode(mode)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                    displayMode === mode
                      ? 'bg-red-600 text-white shadow-sm'
                      : 'bg-stone-900/80 text-stone-400 hover:text-white border border-stone-800'
                  }`}
                >
                  {mode === 'text' ? 'Pure Text' : mode === 'svg' ? 'Vector SVG' : 'Image Plaque'}
                </button>
              ))}
            </div>

            {/* Background Style selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-mono text-stone-400 flex items-center gap-1">
                <Palette className="w-3 h-3 text-amber-400" />
                <span>Backdrop:</span>
              </span>
              {(['transparent', 'charcoal', 'ember', 'ivory'] as LogoBgStyle[]).map((b) => (
                <button
                  key={b}
                  onClick={() => setBgStyle(b)}
                  className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                    bgStyle === b
                      ? 'bg-amber-500 text-stone-950 shadow-sm'
                      : 'bg-stone-900/80 text-stone-400 hover:text-white border border-stone-800'
                  }`}
                >
                  {b.charAt(0).toUpperCase() + b.slice(1)}
                </button>
              ))}
            </div>

            {/* Toggle Extracted Data View */}
            <button
              onClick={() => setShowExtractedPanel((prev) => !prev)}
              className="text-[10px] text-amber-400/90 hover:text-amber-300 underline underline-offset-2 ml-auto"
            >
              {showExtractedPanel ? 'Hide Extracted Data' : 'View Extracted Text'}
            </button>
          </div>
        )}

        {/* --- EXTRACTED TEXT DETAILS PANEL --- */}
        {showExtractedPanel && (
          <div className="mt-3 p-3 rounded-xl bg-stone-950/90 border border-stone-800 space-y-2 text-xs font-mono animate-fadeIn">
            <div className="flex items-center justify-between text-stone-400 pb-1 border-b border-stone-850">
              <span className="font-bold text-amber-400">Extracted Text From Uploaded Image:</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded bg-stone-900/80 border border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-stone-500 block text-[9px] uppercase">Brand Name:</span>
                  <span className="text-white font-bold">{EXTRACTED_LOGO_DATA.brandName}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(EXTRACTED_LOGO_DATA.brandName, 'name')}
                  className="p-1 text-stone-400 hover:text-amber-300"
                  title="Copy brand name"
                >
                  {copiedText === 'name' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              <div className="p-2 rounded bg-stone-900/80 border border-stone-800 flex items-center justify-between">
                <div>
                  <span className="text-stone-500 block text-[9px] uppercase">Tagline:</span>
                  <span className="text-white font-bold">{EXTRACTED_LOGO_DATA.tagline}</span>
                </div>
                <button
                  onClick={() => copyToClipboard(EXTRACTED_LOGO_DATA.tagline, 'tagline')}
                  className="p-1 text-stone-400 hover:text-amber-300"
                  title="Copy tagline"
                >
                  {copiedText === 'tagline' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
