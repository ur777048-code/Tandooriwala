import React from 'react';
import { ArrowRight, Flame, Plus, Check } from 'lucide-react';
import { FoodCategory, MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface FoodCategoryHighlightsProps {
  onSelectCategory: (cat: FoodCategory) => void;
  onAddToCart: (item: MenuItem) => void;
  addedItemId: string | null;
}

export const FoodCategoryHighlights: React.FC<FoodCategoryHighlightsProps> = ({
  onSelectCategory,
  onAddToCart,
  addedItemId,
}) => {
  const baseUrl = import.meta.env.BASE_URL;

  // Category cards spotlighting the user's requested food items
  const categoryHighlights = [
    {
      id: 'tandoori' as FoodCategory,
      title: 'Tandoori Items',
      tagline: 'Smoked at 900°F over hardwood charcoal',
      image: `${baseUrl}assets/images/tandoori_platter_kebabs_1793531625479.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 't-1') || MENU_ITEMS[0],
      dishesList: 'Bhatti Da Murgh · Paneer Tikka Angara · Malai Soya Chaap · Bharwan Khumb',
      badge: 'Clay Oven Specialty',
    },
    {
      id: 'bbq' as FoodCategory,
      title: 'Charcoal BBQ',
      tagline: 'Live sigdi charcoal grilling & spiced ghee basting',
      image: `${baseUrl}assets/images/tandoori_platter_kebabs_1793531625479.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'bbq-1') || MENU_ITEMS[4],
      dishesList: 'Double Sigdi Lamb Chops · Smoky BBQ Wings · Tandooriwala Grand BBQ Platter',
      badge: 'Flame-Kissed',
    },
    {
      id: 'biryani' as FoodCategory,
      title: 'Royal Dum Biryani',
      tagline: 'Dough-sealed handis with aged saffron basmati',
      image: `${baseUrl}assets/images/royal_dum_biryani_1793531625939.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'bir-1') || MENU_ITEMS[7],
      dishesList: 'Nizami Gosht Dum Biryani · Awadhi Murgh Pukhtan · Shahi Subz Biryani',
      badge: 'Dum Pukht Sealed',
    },
    {
      id: 'rolls' as FoodCategory,
      title: 'Kathi Rolls',
      tagline: 'Flaky layered paratha wraps with tangy chutneys',
      image: `${baseUrl}assets/images/kathi_rolls_street_1793531626692.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'roll-1') || MENU_ITEMS[10],
      dishesList: 'Calcutta Chicken Kathi Roll · Paneer Tikka Kathi · Melted Galouti Roomali',
      badge: 'Flaky Paratha Wrap',
    },
    {
      id: 'kebabs' as FoodCategory,
      title: 'Melt-in-Mouth Kebabs',
      tagline: 'Awadhi royal recipes with 32 secret spices',
      image: `${baseUrl}assets/images/tandoori_platter_kebabs_1793531625479.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'keb-1') || MENU_ITEMS[13],
      dishesList: 'Lucknowi Galouti · Murgh Reshmi Seekh · Crispy Dahi Ke Kebab · Kakori',
      badge: 'Velvet Texture',
    },
    {
      id: 'curries' as FoodCategory,
      title: 'Authentic Curries',
      tagline: '24-hour slow simmered gravies & hand-churned butter',
      image: `${baseUrl}assets/images/curry_butter_chicken_1793531626882.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'cur-1') || MENU_ITEMS[17],
      dishesList: 'Purani Dilli Butter Chicken · 24-Hr Dal Tandooriwala · Nalli Rogan Josh',
      badge: 'Slow Cooked',
    },
    {
      id: 'chinese' as FoodCategory,
      title: 'Indo-Chinese Wok',
      tagline: 'High-heat wok tossed street flavors & chili crisps',
      image: `${baseUrl}assets/images/kathi_rolls_street_1793531626692.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'chi-1') || MENU_ITEMS[21],
      dishesList: 'Dragon Chilli Chicken · Smoky Hakka Noodles · Crispy Honey Chilli Lotus Stem',
      badge: 'Wok Breath (Wok Hei)',
    },
    {
      id: 'naan' as FoodCategory,
      title: 'Fresh Breads & Naan',
      tagline: 'Slapped on red-hot tandoor walls with pure ghee',
      image: `${baseUrl}assets/images/hero_steaming_naan_tandoor_1793531625009.jpg`,
      featuredItem: MENU_ITEMS.find((i) => i.id === 'nan-1') || MENU_ITEMS[24],
      dishesList: 'Steaming Butter Garlic Naan · Chilli Cheese Naan · 24-Layer Laccha Paratha',
      badge: 'Baked in 55 Seconds',
    },
  ];

  return (
    <section id="categories" className="py-20 bg-black/20 backdrop-blur-[2px] border-t border-b border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-wider mb-2">
              <Flame className="w-4 h-4" />
              <span>Culinary Pillars of Tandooriwala</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
              Highlighted Specialties
            </h2>
            <p className="text-sm sm:text-base text-stone-400 mt-2 max-w-xl">
              From searing clay oven tandooris and charcoal BBQ to sealed saffron biryanis and screaming Indo-Chinese woks.
            </p>
          </div>

          <a
            href="#menu"
            className="flex items-center gap-2 text-sm font-semibold text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap self-start md:self-auto"
          >
            <span>View 24-dish menu catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 4-column desktop grid for the highlighted food categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryHighlights.map((cat) => {
            const item = cat.featuredItem;
            const isAdded = addedItemId === item.id;

            return (
              <div
                key={cat.id}
                className="group flex flex-col justify-between rounded-xl overflow-hidden bg-stone-900/70 border border-stone-800 hover:border-amber-600/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-950/20"
              >
                <div>
                  {/* Category Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-950">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                    
                    {/* Badge as clean unboxed label */}
                    <div className="absolute top-3 left-3 text-[11px] font-mono text-amber-300 bg-stone-950/80 backdrop-blur-sm px-2.5 py-1 rounded border border-stone-700/60">
                      {cat.badge}
                    </div>

                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-xl font-bold text-white font-serif">
                        {cat.title}
                      </h3>
                    </div>
                  </div>

                  {/* Content & Descriptions */}
                  <div className="p-5 space-y-3">
                    <p className="text-xs text-amber-400/90 font-medium leading-relaxed">
                      {cat.tagline}
                    </p>

                    <div className="text-xs text-stone-400 leading-normal border-t border-stone-800/80 pt-2.5">
                      <span className="text-stone-300 font-medium">Signature dishes: </span>
                      {cat.dishesList}
                    </div>

                    {/* Featured Dish Box */}
                    <div className="p-3 rounded-lg bg-stone-950/70 border border-stone-800">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white truncate pr-2">{item.name}</span>
                        <span className="font-mono text-amber-400 font-bold tabular-nums">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Bottom Action strip */}
                <div className="p-5 pt-0 flex items-center gap-2">
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="flex-1 py-2 px-3 text-xs font-medium text-stone-300 hover:text-white bg-stone-800 hover:bg-stone-750 rounded-lg transition-colors text-center"
                  >
                    Explore Items
                  </button>

                  <button
                    onClick={() => onAddToCart(item)}
                    className={`p-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center ${
                      isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md'
                    }`}
                    title={`Add ${item.name} to order`}
                  >
                    {isAdded ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
