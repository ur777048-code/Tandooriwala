import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { CartItem } from '../types';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'takeaway' | 'delivery'>('takeaway');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [tipPct, setTipPct] = useState(15);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState<{
    id: string;
    subtotal: number;
    total: number;
    itemsCount: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const tax = subtotal * 0.0825;
  const tip = (subtotal * tipPct) / 100;
  const deliveryFee = orderType === 'delivery' ? 3.99 : 0;
  const total = subtotal > 0 ? subtotal + tax + tip + deliveryFee : 0;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setOrderConfirmed({
        id: `ORD-${Math.floor(10000 + Math.random() * 90000)}`,
        subtotal,
        total,
        itemsCount: items.reduce((acc, i) => acc + i.quantity, 0),
      });
      onClearCart();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-md h-full bg-[#110e0c] border-l border-stone-800 flex flex-col justify-between text-stone-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg font-bold text-white font-serif">Your Order Tray</h3>
            <span className="text-xs px-2 py-0.5 rounded-full bg-stone-900 border border-stone-800 text-amber-400 font-mono">
              {items.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderConfirmed ? (
            <div className="p-6 rounded-2xl bg-stone-900/90 border border-emerald-500/40 text-center space-y-4 my-auto">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold text-white font-serif">Order Received!</h4>
              <p className="text-xs font-mono text-amber-400 font-bold">
                Order Reference: #{orderConfirmed.id}
              </p>
              <p className="text-xs text-stone-300 leading-relaxed">
                The pit masters have stoked the charcoal and your order is being prepared in the 900°F clay tandoor.
              </p>

              <div className="p-3 rounded-lg bg-stone-950 border border-stone-800 text-xs text-left space-y-1.5">
                <div className="flex justify-between text-stone-400">
                  <span>Total Paid:</span>
                  <span className="font-mono text-white font-bold">${orderConfirmed.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Estimated Ready Time:</span>
                  <span className="text-amber-300 font-medium">20–25 minutes</span>
                </div>
                <div className="flex justify-between text-stone-400">
                  <span>Pickup Location:</span>
                  <span className="text-stone-300">Tandooriwala Counter 1</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setOrderConfirmed(null);
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-amber-500 text-stone-950 font-bold text-xs uppercase"
              >
                Done
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 text-stone-400 space-y-3">
              <ShoppingBag className="w-12 h-12 mx-auto text-stone-700 stroke-1" />
              <p className="text-sm font-medium text-stone-300">Your order tray is empty.</p>
              <p className="text-xs text-stone-500 max-w-xs mx-auto">
                Explore our sizzling tandoori items, freshly slapped steaming naans, and rich curries.
              </p>
              <button
                onClick={onClose}
                className="mt-3 px-4 py-2 rounded-lg bg-stone-850 hover:bg-stone-800 text-amber-400 border border-stone-700 text-xs font-medium"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Item List */}
              <div className="space-y-3">
                {items.map((cartItem) => (
                  <div
                    key={cartItem.item.id}
                    className="p-3 rounded-xl bg-stone-900/80 border border-stone-800 flex gap-3 items-center justify-between"
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-stone-950 shrink-0">
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="flex-1 min-w-0 pr-2">
                      <h5 className="text-xs font-bold text-white truncate">
                        {cartItem.item.name}
                      </h5>
                      <div className="flex items-center gap-2 text-[11px] text-stone-400 mt-0.5">
                        <span className="font-mono text-amber-400 font-semibold tabular-nums">
                          ${cartItem.item.price.toFixed(2)}
                        </span>
                        {cartItem.spiceLevelChoice && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-stone-400">{cartItem.spiceLevelChoice}</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center bg-stone-950 border border-stone-800 rounded-md">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                          className="p-1 hover:text-amber-400 text-stone-400"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-mono font-bold text-white tabular-nums">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                          className="p-1 hover:text-amber-400 text-stone-400"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="p-1.5 text-stone-500 hover:text-red-400 transition-colors"
                        title="Remove dish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Options */}
              <div className="pt-2 border-t border-stone-800 space-y-3">
                <div className="grid grid-cols-2 gap-2 p-1 bg-stone-950 rounded-lg border border-stone-800 text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setOrderType('takeaway')}
                    className={`py-1.5 rounded-md transition-all ${
                      orderType === 'takeaway'
                        ? 'bg-amber-500 text-stone-950 font-bold'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Fresh Takeaway
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-1.5 rounded-md transition-all ${
                      orderType === 'delivery'
                        ? 'bg-amber-500 text-stone-950 font-bold'
                        : 'text-stone-400 hover:text-white'
                    }`}
                  >
                    Direct Delivery
                  </button>
                </div>

                {/* Customer Contact */}
                <div className="space-y-2 text-xs">
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Your Name *"
                    className="w-full px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-white placeholder-stone-600 focus:outline-none focus:border-amber-500 text-xs"
                  />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Phone for Pickup Updates *"
                    className="w-full px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-white placeholder-stone-600 focus:outline-none focus:border-amber-500 text-xs"
                  />
                  {orderType === 'delivery' && (
                    <input
                      type="text"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="Street Address, Apt / Suite *"
                      className="w-full px-3 py-2 bg-stone-950 border border-stone-800 rounded-lg text-white placeholder-stone-600 focus:outline-none focus:border-amber-500 text-xs"
                    />
                  )}
                </div>

                {/* Tip selector */}
                <div>
                  <span className="text-[11px] font-medium text-stone-400 block mb-1">
                    Gratuity for Pit Masters & Kitchen Team:
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
                    {[10, 15, 20, 0].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTipPct(t)}
                        className={`py-1 rounded border text-center transition-colors ${
                          tipPct === t
                            ? 'bg-amber-500/20 border-amber-500 text-amber-300 font-bold'
                            : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-white'
                        }`}
                      >
                        {t === 0 ? 'None' : `${t}%`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer & Checkout Action */}
        {!orderConfirmed && items.length > 0 && (
          <div className="p-5 bg-stone-950 border-t border-stone-800 space-y-3">
            <div className="space-y-1.5 text-xs text-stone-400">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono text-white tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {orderType === 'delivery' && (
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-mono text-white tabular-nums">${deliveryFee.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Estimated Tax (8.25%)</span>
                <span className="font-mono text-white tabular-nums">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Gratuity ({tipPct}%)</span>
                <span className="font-mono text-white tabular-nums">${tip.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-stone-800">
                <span>Total Amount</span>
                <span className="font-mono text-amber-400 tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-stone-700 text-stone-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-950/40"
            >
              {isSubmitting ? (
                <span>Stoking Clay Tandoor...</span>
              ) : (
                <>
                  <span>Place Order (${total.toFixed(2)})</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
