import React, { useState } from 'react';
import { X, Flame, Clock, Plus, Minus, Check, Star } from 'lucide-react';
import { MenuItem } from '../types';

interface DishDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, spiceChoice: string) => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSpice, setSelectedSpice] = useState(item?.spiceLevel || 'Medium');
  const [added, setAdded] = useState(false);

  if (!item) return null;

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedSpice);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden shadow-2xl text-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-stone-950/80 text-stone-300 hover:text-white border border-stone-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header Image */}
        <div className="relative aspect-[16/9] w-full bg-stone-950">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-black/40" />

          <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-amber-400 bg-stone-950/80 px-2 py-0.5 rounded border border-stone-700">
                  {item.categoryLabel}
                </span>
                {item.tag && (
                  <span className="text-xs font-mono text-stone-300 bg-amber-950/80 px-2 py-0.5 rounded border border-amber-600/40">
                    {item.tag}
                  </span>
                )}
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif">{item.name}</h3>
              {item.hindiName && (
                <p className="text-sm text-amber-400/90 font-serif">{item.hindiName}</p>
              )}
            </div>

            <div className="text-2xl font-bold font-mono text-white bg-stone-950/90 px-3 py-1.5 rounded-lg border border-stone-700 tabular-nums">
              ${(item.price * quantity).toFixed(2)}
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          <p className="text-sm text-stone-300 leading-relaxed">
            {item.description}
          </p>

          {/* Quick Specifications */}
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-stone-950 border border-stone-800 text-xs">
            <div>
              <span className="text-stone-500 block">Preparation:</span>
              <span className="font-semibold text-stone-200 mt-0.5 block">{item.cookTime || '15 mins'}</span>
            </div>
            <div>
              <span className="text-stone-500 block">Tandoor Heat:</span>
              <span className="font-mono text-amber-400 mt-0.5 block">{item.tandoorTemp || 'Wood Charcoal'}</span>
            </div>
            <div>
              <span className="text-stone-500 block">Dietary Profile:</span>
              <span className={`font-semibold mt-0.5 block ${item.isVeg ? 'text-emerald-400' : 'text-stone-300'}`}>
                {item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
              </span>
            </div>
          </div>

          {/* Ingredients list */}
          {item.ingredients && item.ingredients.length > 0 && (
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-2">
                Handpicked Ingredients & Spices
              </span>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {item.ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded bg-stone-950 border border-stone-800 text-stone-300"
                  >
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Spice Preference */}
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 block mb-2">
              Select Desired Spice Intensity
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(['Mild', 'Medium', 'Fiery Desi'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedSpice(lvl)}
                  className={`py-2 px-3 rounded-lg text-xs font-medium border text-center transition-all ${
                    selectedSpice === lvl
                      ? 'bg-amber-500/10 border-amber-500 text-amber-300 font-bold'
                      : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and Add Action */}
          <div className="flex items-center justify-between gap-4 pt-3 border-t border-stone-800">
            {/* Quantity Stepper */}
            <div className="flex items-center gap-3 bg-stone-950 border border-stone-800 rounded-lg p-1.5">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded bg-stone-900 hover:bg-stone-800 flex items-center justify-center text-stone-300 hover:text-white"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-sm font-bold text-white w-6 text-center tabular-nums">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded bg-stone-900 hover:bg-stone-800 flex items-center justify-center text-stone-300 hover:text-white"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Submit Add */}
            <button
              onClick={handleAdd}
              className={`flex-1 py-3 px-6 rounded-lg font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                added
                  ? 'bg-emerald-600 text-white'
                  : 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-lg shadow-amber-950/40'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Order Tray!</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add {quantity} to Tray (${(item.price * quantity).toFixed(2)})</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
