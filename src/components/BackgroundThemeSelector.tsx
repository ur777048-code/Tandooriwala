import React from 'react';
import { Palette, Sparkles, Flame } from 'lucide-react';

export type BgTheme =
  | 'theme-clay-hearth'
  | 'theme-royal-saffron'
  | 'theme-smoked-charcoal'
  | 'theme-warm-parchment';

interface BackgroundThemeSelectorProps {
  currentTheme: BgTheme;
  onThemeChange: (theme: BgTheme) => void;
}

export const BackgroundThemeSelector: React.FC<BackgroundThemeSelectorProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  const themes: { id: BgTheme; label: string; preview: string; desc: string }[] = [
    {
      id: 'theme-clay-hearth',
      label: 'Artisanal Clay Hearth',
      preview: 'from-amber-700 to-amber-950',
      desc: 'Terracotta, cinnamon & clay oven glow',
    },
    {
      id: 'theme-royal-saffron',
      label: 'Royal Saffron Sandstone',
      preview: 'from-amber-500 to-orange-950',
      desc: 'Regal saffron spice & golden jali lattice',
    },
    {
      id: 'theme-smoked-charcoal',
      label: 'Smoked Obsidian Charcoal',
      preview: 'from-stone-900 to-stone-950',
      desc: 'Deep black coals with burning embers',
    },
    {
      id: 'theme-warm-parchment',
      label: 'Warm Ivory Sandalwood',
      preview: 'from-amber-100 to-amber-200',
      desc: 'Daylight fine-dining luxury palette',
    },
  ];

  return (
    <aside aria-label="Background Atmosphere Controls" className="fixed bottom-5 left-5 z-40 hidden sm:block">
      <div className="flex items-center gap-1.5 p-1.5 rounded-xl bg-stone-950/85 backdrop-blur-md border border-amber-600/30 shadow-2xl shadow-black/80">
        <div className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono text-amber-400">
          <Palette className="w-3.5 h-3.5" />
          <span className="hidden lg:inline text-[11px] font-semibold tracking-wider uppercase">Background:</span>
        </div>

        <div className="flex items-center gap-1">
          {themes.map((t) => {
            const isSelected = currentTheme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                title={`${t.label} (${t.desc})`}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-stone-950 font-bold shadow-md shadow-amber-950/40 scale-102'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900/80'
                }`}
              >
                <span
                  className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${t.preview} border border-white/20`}
                />
                <span className="text-[11px] whitespace-nowrap">{t.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
