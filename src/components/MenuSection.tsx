import React, { useState, useMemo } from 'react';
import { Search, Flame, Plus, Check, Star, Info, Sparkles } from 'lucide-react';
import { FoodCategory, MenuItem } from '../types';
import { MENU_ITEMS, CATEGORIES } from '../data/menuData';

interface MenuSectionProps {
  selectedCategory: FoodCategory;
  onSelectCategory: (cat: FoodCategory) => void;
  onAddToCart: (item: MenuItem) => void;
  addedItemId: string | null;
  onOpenDishDetail: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onAddToCart,
  addedItemId,
  onOpenDishDetail,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [spiceFilter, setSpiceFilter] = useState<'all' | 'Mild' | 'Medium' | 'Fiery Desi'>('all');

  // Filtered menu items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Veg filter
      if (vegOnly && !item.isVeg) {
        return false;
      }
      // Spice filter
      if (spiceFilter !== 'all' && item.spiceLevel !== spiceFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesIngredients = item.ingredients?.some((ing) => ing.toLowerCase().includes(q));
        if (!matchesName && !matchesDesc && !matchesIngredients) {
          return false;
        }
      }
      return true;
    });
  }, [selectedCategory, vegOnly, spiceFilter, searchQuery]);

  return (
    <section id="menu" className="py-20 max-w-7xl mx-auto px-6">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-widest mb-2 font-mono">
          <Flame className="w-3.5 h-3.5" />
          <span>Interactive Culinary Catalogue</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-bold text-white font-serif tracking-tight">
          Explore The Full Menu
        </h2>
        <p className="text-sm sm:text-base text-stone-400 mt-2">
          Handcrafted recipes from our clay tandoor pit masters, Awadhi khansamas, and flaming wok chefs.
        </p>
      </div>

      {/* Controls & Filter Bar */}
      <div className="space-y-4 mb-8">
        {/* Category Tabs (Segmented control) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id as FoodCategory)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-amber-500 text-stone-950 shadow-md shadow-amber-950/40'
                    : 'bg-stone-900/90 text-stone-400 hover:text-white hover:bg-stone-850 border border-stone-800'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                    isActive ? 'bg-amber-600 text-white' : 'bg-stone-800 text-stone-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Sub-filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3 rounded-xl bg-stone-900/80 border border-stone-800">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes (e.g. butter chicken, seekh, naan, biryani, hakka)..."
              className="w-full pl-9 pr-4 py-1.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            {/* Veg toggle */}
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${
                vegOnly
                  ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                  : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-300'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${vegOnly ? 'bg-emerald-400' : 'bg-stone-600'}`} />
              <span>Vegetarian Only</span>
            </button>

            {/* Spice Filter dropdown / pill */}
            <select
              value={spiceFilter}
              onChange={(e) => setSpiceFilter(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-medium bg-stone-950 border border-stone-800 text-stone-300 rounded-lg focus:outline-none focus:border-amber-500"
            >
              <option value="all">All Spice Levels</option>
              <option value="Mild">Mild</option>
              <option value="Medium">Medium</option>
              <option value="Fiery Desi">Fiery Desi</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Dishes */}
      {filteredItems.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-stone-900/40 border border-stone-800">
          <p className="text-base text-stone-300 font-medium">No dishes match your filter criteria.</p>
          <p className="text-xs text-stone-500 mt-1">Try resetting your search query or vegetarian toggle.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setVegOnly(false);
              setSpiceFilter('all');
              onSelectCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-lg bg-amber-500 text-stone-950 font-semibold text-xs"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isAdded = addedItemId === item.id;

            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between rounded-xl overflow-hidden bg-stone-900/60 border border-stone-800 hover:border-stone-700 transition-all duration-200 hover:bg-stone-900/90 hover:shadow-xl"
              >
                <div>
                  {/* Dish Image */}
                  <div
                    onClick={() => onOpenDishDetail(item)}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-stone-950 cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/30" />

                    {/* Veg / Non-veg indicator */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span
                        className={`flex items-center justify-center w-5 h-5 rounded border ${
                          item.isVeg ? 'border-emerald-500 bg-stone-950/80' : 'border-red-500 bg-stone-950/80'
                        }`}
                        title={item.isVeg ? 'Pure Vegetarian' : 'Non-Vegetarian'}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-emerald-400' : 'bg-red-400'}`}
                        />
                      </span>

                      {item.tag && (
                        <span className="text-[10px] font-mono tracking-wide text-amber-300 bg-amber-950/80 border border-amber-600/40 px-2 py-0.5 rounded">
                          {item.tag}
                        </span>
                      )}
                    </div>

                    {/* Price Tag */}
                    <div className="absolute bottom-3 right-3 text-sm font-bold text-white bg-stone-950/90 backdrop-blur-sm border border-stone-700/80 px-2.5 py-1 rounded-md font-mono tabular-nums">
                      ${item.price.toFixed(2)}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5">
                    {/* Unboxed Metadata Line with separators */}
                    <div className="flex items-center gap-2 text-xs text-stone-400 mb-1.5">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className={item.spiceLevel === 'Fiery Desi' ? 'text-orange-400' : 'text-stone-300'}>
                        {item.spiceLevel}
                      </span>
                      {item.tandoorTemp && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-amber-400/90">{item.tandoorTemp}</span>
                        </>
                      )}
                    </div>

                    {/* Dish Name */}
                    <div className="cursor-pointer" onClick={() => onOpenDishDetail(item)}>
                      <h3 className="text-lg font-bold text-white font-serif group-hover:text-amber-400 transition-colors">
                        {item.name}
                      </h3>
                      {item.hindiName && (
                        <p className="text-xs text-amber-500/80 font-serif mt-0.5">
                          {item.hindiName}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-stone-400 mt-2.5 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    {/* Key Ingredients Pill-free preview */}
                    {item.ingredients && item.ingredients.length > 0 && (
                      <div className="mt-3 text-[11px] text-stone-400 pt-2 border-t border-stone-800/80">
                        <span className="text-stone-400 font-medium">Ingredients: </span>
                        {item.ingredients.slice(0, 3).join(', ')}
                        {item.ingredients.length > 3 && '...'}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-5 pt-0 flex items-center justify-between gap-3 border-t border-stone-800/40">
                  <button
                    onClick={() => onOpenDishDetail(item)}
                    className="flex items-center gap-1 text-xs text-stone-400 hover:text-white transition-colors py-2"
                  >
                    <Info className="w-3.5 h-3.5 text-stone-500" />
                    <span>View Recipe Details</span>
                  </button>

                  <button
                    onClick={() => onAddToCart(item)}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-all shadow-md ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-stone-950'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Added to Tray</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Tray</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
