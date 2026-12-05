import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FoodCategoryHighlights } from './components/FoodCategoryHighlights';
import { MenuSection } from './components/MenuSection';
import { TandoorCraftSection } from './components/TandoorCraftSection';
import { ReservationSection } from './components/ReservationSection';
import { OrderDrawer } from './components/OrderDrawer';
import { DishDetailModal } from './components/DishDetailModal';
import { IntroSteamAnimation } from './components/IntroSteamAnimation';
import { Footer } from './components/Footer';
import { BackgroundThemeSelector, BgTheme } from './components/BackgroundThemeSelector';
import { SimpleAccessModal, SimpleAccessUser } from './components/SimpleAccessModal';
import { FoodCategory, MenuItem, CartItem } from './types';

export default function App() {
  // Opening animation showing the Tandooriwala logo and steam rising from freshly baked naan
  const [showIntroAnimation, setShowIntroAnimation] = useState(true);

  // Background atmosphere theme
  const [bgTheme, setBgTheme] = useState<BgTheme>('theme-clay-hearth');

  // Simple Authorized Users List (persisted in localStorage)
  const [authorizedUsers, setAuthorizedUsers] = useState<SimpleAccessUser[]>(() => {
    try {
      const saved = localStorage.getItem('tandooriwala_simple_users');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Strictly sanitize ur777048@gmail.com so it is never displayed as owner
          return parsed.map((u: SimpleAccessUser) =>
            u.identifier.toLowerCase() === 'ur777048@gmail.com'
              ? { ...u, role: 'developer' as const, name: 'Developer' }
              : u
          );
        }
      }
    } catch {
      // ignore
    }
    return [
      { id: 'u-dev', identifier: 'ur777048@gmail.com', role: 'developer', name: 'Developer' },
      { id: 'u-owner', identifier: 'owner@tandooriwala.com', role: 'owner', name: 'Restaurant Owner' },
      { id: 'u-chef', identifier: '1234', role: 'chef', name: 'Head Chef Ustad' },
      { id: 'u-mgr', identifier: 'manager@tandooriwala.com', role: 'manager', name: 'Floor Manager' },
    ];
  });

  // Current Logged In Session (defaults to Developer)
  const [currentUser, setCurrentUser] = useState<SimpleAccessUser | null>(() => {
    try {
      const saved = localStorage.getItem('tandooriwala_current_user');
      if (saved) {
        const parsed: SimpleAccessUser = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          if (parsed.identifier?.toLowerCase() === 'ur777048@gmail.com') {
            return { ...parsed, role: 'developer' as const, name: 'Developer' };
          }
          return parsed;
        }
      }
    } catch {
      // ignore
    }
    return { id: 'u-dev', identifier: 'ur777048@gmail.com', role: 'developer', name: 'Developer' };
  });

  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);

  // Proactively sanitize stale localStorage on mount so cached data cannot display ur777048@gmail.com as owner
  useEffect(() => {
    try {
      const savedUserStr = localStorage.getItem('tandooriwala_current_user');
      if (savedUserStr) {
        const parsed = JSON.parse(savedUserStr);
        if (parsed?.identifier?.toLowerCase() === 'ur777048@gmail.com' && (parsed.role !== 'developer' || parsed.name !== 'Developer')) {
          const sanitized = { ...parsed, role: 'developer' as const, name: 'Developer' };
          localStorage.setItem('tandooriwala_current_user', JSON.stringify(sanitized));
          setCurrentUser(sanitized);
        }
      }
      const savedListStr = localStorage.getItem('tandooriwala_simple_users');
      if (savedListStr) {
        const parsedList = JSON.parse(savedListStr);
        if (Array.isArray(parsedList)) {
          const sanitizedList = parsedList.map((u: SimpleAccessUser) =>
            u.identifier?.toLowerCase() === 'ur777048@gmail.com'
              ? { ...u, role: 'developer' as const, name: 'Developer' }
              : u
          );
          localStorage.setItem('tandooriwala_simple_users', JSON.stringify(sanitizedList));
          setAuthorizedUsers(sanitizedList);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tandooriwala_simple_users', JSON.stringify(authorizedUsers));
    } catch {
      // ignore
    }
  }, [authorizedUsers]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('tandooriwala_current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('tandooriwala_current_user');
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  const handleLogin = (user: SimpleAccessUser) => {
    if (user.identifier.toLowerCase() === 'ur777048@gmail.com') {
      setCurrentUser({ ...user, role: 'developer', name: 'Developer' });
    } else {
      setCurrentUser(user);
    }
    setIsAccessModalOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleAddUser = (user: SimpleAccessUser) => {
    setAuthorizedUsers((prev) => [user, ...prev]);
  };

  const handleRemoveUser = (id: string) => {
    setAuthorizedUsers((prev) => prev.filter((u) => u.id !== id));
  };

  // Cart & Ordering State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  // Navigation & Filtering
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('all');
  const [selectedDishDetail, setSelectedDishDetail] = useState<MenuItem | null>(null);

  // Add item to cart with feedback
  const handleAddToCart = (item: MenuItem, quantity: number = 1, spiceChoice?: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        if (spiceChoice) updated[existingIndex].spiceLevelChoice = spiceChoice;
        return updated;
      }
      return [
        ...prevCart,
        {
          item,
          quantity,
          spiceLevelChoice: spiceChoice || item.spiceLevel,
        },
      ];
    });

    setAddedItemId(item.id);
    setTimeout(() => {
      setAddedItemId(null);
    }, 1200);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.item.id === itemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => prev.filter((ci) => ci.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleCategorySelect = (category?: FoodCategory | string) => {
    if (category) {
      setSelectedCategory(category as FoodCategory);
    }
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  return (
    <div
      className={`min-h-screen ${bgTheme} transition-colors duration-500 flex flex-col selection:bg-amber-600/30 selection:text-amber-200`}
    >
      {/* 1. At First: Logo & Freshly Baked Steaming Naan Animation */}
      {showIntroAnimation && (
        <IntroSteamAnimation onComplete={() => setShowIntroAnimation(false)} />
      )}

      {/* 2. Top Navigation Bar with Simple Staff Access */}
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => {
          const el = document.getElementById('reservations');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        onReplayIntro={() => setShowIntroAnimation(true)}
        onOpenAccessModal={() => setIsAccessModalOpen(true)}
        currentUser={currentUser}
      />

      {/* Main Landing Page Content */}
      <main className="flex-1">
        {/* 3. Hero Section with Live Naan Steam Simulation & Category Fast-Tracks */}
        <Hero
          onExploreMenu={handleCategorySelect}
          onOpenReservation={() => {
            const el = document.getElementById('reservations');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          onReplayIntro={() => setShowIntroAnimation(true)}
        />

        {/* 4. Highlighted Food Categories: Chinese, Tandoori, BBQ, Biryani, Rolls, Kebabs, Curries, Naan */}
        <FoodCategoryHighlights
          onSelectCategory={handleCategorySelect}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          addedItemId={addedItemId}
        />

        {/* 5. The Art of the 900° Clay Tandoor & 55-Second Naan Baking */}
        <TandoorCraftSection />

        {/* 6. Full Interactive Menu Explorer */}
        <MenuSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          addedItemId={addedItemId}
          onOpenDishDetail={(item) => setSelectedDishDetail(item)}
        />

        {/* 7. Table Reservation Experience */}
        <ReservationSection />
      </main>

      {/* 8. Dish Detail & Customization Modal */}
      <DishDetailModal
        item={selectedDishDetail}
        onClose={() => setSelectedDishDetail(null)}
        onAddToCart={handleAddToCart}
      />

      {/* 9. Slide-out Cart & Takeaway/Delivery Drawer */}
      <OrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* 10. Single Simple Access & Share Modal (Gmail or Passcode) */}
      <SimpleAccessModal
        isOpen={isAccessModalOpen}
        onClose={() => setIsAccessModalOpen(false)}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={handleLogout}
        authorizedUsers={authorizedUsers}
        onAddUser={handleAddUser}
        onRemoveUser={handleRemoveUser}
      />

      {/* 11. Background Atmosphere Selector */}
      <BackgroundThemeSelector
        currentTheme={bgTheme}
        onThemeChange={(theme) => setBgTheme(theme)}
      />

      {/* 12. Footer */}
      <Footer onReplayIntro={() => setShowIntroAnimation(true)} />
    </div>
  );
}
