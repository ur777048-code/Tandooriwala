import React from 'react';
import { Flame, MapPin, Clock, Phone, Mail, ShieldCheck } from 'lucide-react';
import { TandooriwalaLogo } from './TandooriwalaLogo';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  return (
    <footer className="bg-black/45 border-t border-amber-900/30 text-stone-400 py-16 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-stone-800/80">
          {/* Brand Info with Official Logo */}
          <div className="space-y-4">
            <TandooriwalaLogo variant="footer" />
            <button
              onClick={onReplayIntro}
              className="text-xs text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5 underline underline-offset-4"
            >
              Replay Naan Steam Animation
            </button>
          </div>

          {/* Quick Nav */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Culinary Selections
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Tandoori Specialties</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Charcoal BBQ Platters</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Dum Saffron Biryanis</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Kolkata Kathi Rolls</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Melt-in-Mouth Awadhi Kebabs</a>
              </li>
              <li>
                <a href="#categories" className="hover:text-amber-400 transition-colors">Indo-Chinese Flame Woks</a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Ristorante Location
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <span>42 Grand Spice Promenade, Heritage Quarter</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p>Open Daily</p>
                  <p className="text-stone-400">12:00 PM – 3:30 PM · 6:00 PM – 11:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+1 (555) 826-3667 (TANDOOR)</span>
              </div>
            </div>
          </div>

          {/* Commitments & Trust */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white font-mono">
              Our Commitments
            </h4>
            <div className="p-4 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-stone-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Pure Cultured Desi Ghee</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero Artificial Food Colors</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Natural Hardwood Lump Charcoal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>© {new Date().getFullYear()} Tandooriwala Ristorante. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <span>Clay Oven Heritage</span>
            <span aria-hidden="true">·</span>
            <span>Table Reservations</span>
            <span aria-hidden="true">·</span>
            <span>Catering & Feasts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
