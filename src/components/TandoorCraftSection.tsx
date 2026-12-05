import React, { useState } from 'react';
import { Flame, Clock, Sparkles, ChefHat, CheckCircle2 } from 'lucide-react';
import { CHEF_STORIES } from '../data/menuData';

export const TandoorCraftSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState(3);

  const stages = [
    {
      sec: '0 Sec',
      title: 'Hand Slap & Clay Wall Grip',
      desc: 'The leavened dough is tossed in air by hand, placed on a round cloth gaddi, and slapped against the incandescent inner clay wall.',
      temp: '900°F (482°C)',
      status: 'Adhesion',
    },
    {
      sec: '20 Sec',
      title: 'Steam Chamber Puffing',
      desc: 'Instant internal steam pockets inflate the dough like a pillow, separating delicate paper-thin bread layers inside.',
      temp: '880°F',
      status: 'Expansion',
    },
    {
      sec: '45 Sec',
      title: 'Charcoal Leopard Blistering',
      desc: 'Hardwood charcoal smoke caramelizes the wheat sugars, creating signature crispy charred dark leopard spots.',
      temp: '890°F',
      status: 'Caramelization',
    },
    {
      sec: '55 Sec',
      title: 'Skewer Release & Ghee Glaze',
      desc: 'Extracted swiftly with long brass jodi skewers, instantly brushed with melting cultured desi ghee, roasted garlic and fresh coriander.',
      temp: 'Warm Serve',
      status: 'Glistening Finish',
    },
  ];

  return (
    <section id="tandoor-craft" className="py-24 bg-black/30 backdrop-blur-[2px] border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Lead */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-widest font-mono">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>THE SOUL OF TANDOORIWALA</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-serif tracking-tight leading-tight">
              Forged in 900° Clay Ovens
            </h2>
            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Before modern iron stoves and commercial ovens, there was the clay pit. At Tandooriwala, we honor centuries of culinary heritage using hand-thrown earthen tandoors cured with mustard oil and unrefined jaggery.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800">
              <p className="text-2xl font-bold text-amber-400 font-serif tabular-nums">480°C</p>
              <h3 className="text-sm font-semibold text-white mt-1">Sustained Internal Heat</h3>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                Clay walls retain radiant thermal mass, sealing juices instantly so chicken remains tender inside.
              </p>
            </div>
            <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800">
              <p className="text-2xl font-bold text-amber-400 font-serif tabular-nums">100%</p>
              <h3 className="text-sm font-semibold text-white mt-1">Lump Charcoal Smoke</h3>
              <p className="text-xs text-stone-400 mt-1.5 leading-relaxed">
                Natural applewood and acacia coals impart that deep, irreplaceable earthy aroma without artificial liquid smoke.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 55-Second Naan Baking Timeline */}
        <div className="p-6 sm:p-8 rounded-2xl bg-stone-900/70 border border-stone-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-stone-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>INTERACTIVE BAKING CHRONOLOGY</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-serif mt-1">
                The 55-Second Naan Transformation
              </h3>
            </div>
            <span className="text-xs text-stone-400">
              Click a stage to inspect heat & technique
            </span>
          </div>

          {/* Stepper Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {stages.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStage(idx)}
                  className={`text-left p-4 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg shadow-amber-950/20'
                      : 'bg-stone-950/60 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className={isSelected ? 'text-amber-400 font-bold' : 'text-stone-500'}>
                      {stage.sec}
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-stone-900 text-stone-300">
                      {stage.temp}
                    </span>
                  </div>
                  <h4 className="text-sm font-semibold text-stone-200">{stage.title}</h4>
                </button>
              );
            })}
          </div>

          {/* Detailed Active Stage Preview Box */}
          <div className="p-6 rounded-xl bg-stone-950/90 border border-stone-800/90 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Stage {activeStage + 1} of 4 · {stages[activeStage].status}</span>
              </div>
              <h4 className="text-xl font-bold text-white font-serif">
                {stages[activeStage].title}
              </h4>
              <p className="text-sm text-stone-300 leading-relaxed">
                {stages[activeStage].desc}
              </p>
            </div>

            <div className="md:col-span-4 p-4 rounded-lg bg-stone-900 border border-stone-800 space-y-2 text-xs">
              <div className="flex justify-between text-stone-400">
                <span>Pit Temperature:</span>
                <span className="font-mono text-amber-300 font-bold">{stages[activeStage].temp}</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Primary Factor:</span>
                <span className="text-stone-200">Radiant Clay Convection</span>
              </div>
              <div className="flex justify-between text-stone-400">
                <span>Steam Generation:</span>
                <span className="text-emerald-400">Instant Cellular Evaporation</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Craftsmanship Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {CHEF_STORIES.map((story, i) => (
            <div
              key={i}
              className="p-6 rounded-xl bg-stone-900/50 border border-stone-800 space-y-3"
            >
              <p className="text-xs font-mono text-amber-400 uppercase">{story.subtitle}</p>
              <h3 className="text-lg font-bold text-white font-serif">{story.title}</h3>
              <p className="text-xs text-stone-400 leading-relaxed">{story.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
