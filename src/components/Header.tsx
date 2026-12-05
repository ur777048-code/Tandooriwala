import React from 'react';
import { ShoppingBag, Sparkles, Key, Lock, Check } from 'lucide-react';
import { SimpleAccessUser } from './SimpleAccessModal';
import { TandooriwalaLogo } from './TandooriwalaLogo';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  onReplayIntro: () => void;
  onOpenAccessModal: () => void;
  currentUser: SimpleAccessUser | null;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
  onReplayIntro,
  onOpenAccessModal,
  currentUser,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#140e0a]/85 backdrop-blur-md border-b border-amber-900/25 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="#"
          className="hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
        >
          <TandooriwalaLogo variant="header" />
        </a>

        {/* Zone 2: 4–5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-300">
          <a
            href="#categories"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Categories
          </a>
          <a
            href="#menu"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Menu Explorer
          </a>
          <a
            href="#tandoor-craft"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            The 900° Clay Tandoor
          </a>
          <a
            href="#reservations"
            className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0"
          >
            Reservations
          </a>
          <button
            onClick={onReplayIntro}
            className="flex items-center gap-1.5 text-xs text-amber-400/90 hover:text-amber-300 transition-colors whitespace-nowrap shrink-0 px-2.5 py-1 rounded-md bg-amber-500/10 hover:bg-amber-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Naan Steam Animation</span>
          </button>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Simple Access / Staff Status Button */}
          <button
            onClick={onOpenAccessModal}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              currentUser
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30'
                : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800 hover:bg-stone-850'
            }`}
            title={
              currentUser
                ? currentUser.identifier.toLowerCase() === 'ur777048@gmail.com' || currentUser.role === 'developer'
                  ? 'Logged in as Developer'
                  : `Logged in as ${currentUser.name}`
                : 'Log in or manage team access'
            }
          >
            {currentUser ? (
              <>
                <Key className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {currentUser.identifier.toLowerCase() === 'ur777048@gmail.com' || currentUser.role === 'developer'
                    ? '🛠️ Developer'
                    : currentUser.role === 'owner'
                    ? '👑 Owner'
                    : currentUser.role === 'chef'
                    ? '👨‍🍳 Chef'
                    : '📋 Staff'}
                </span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 text-stone-400" />
                <span>Staff Access</span>
              </>
            )}
          </button>

          {/* Cart Order Tray */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-4 py-2 text-xs font-semibold text-stone-950 bg-amber-500 hover:bg-amber-400 rounded-lg transition-all shadow-md shadow-amber-950/40 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Order Tray</span>
            {cartCount > 0 && (
              <span className="ml-1 px-1.5 py-0.5 text-[11px] font-bold bg-stone-950 text-amber-300 rounded-full tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
