import React, { useState } from 'react';
import { Calendar, Users, Clock, MapPin, CheckCircle, Sparkles } from 'lucide-react';
import { ReservationDetails } from '../types';

interface ReservationSectionProps {
  onSuccess?: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<ReservationDetails>({
    name: '',
    phone: '',
    email: '',
    guests: 2,
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '19:30',
    seatingArea: 'Indoor Clay Tandoor View',
    specialRequests: '',
  });

  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    details: ReservationDetails;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const bookingId = `TW-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedBooking({
      id: bookingId,
      details: { ...formData },
    });
    if (onSuccess) onSuccess();
  };

  return (
    <section id="reservations" className="py-24 bg-black/20 backdrop-blur-[2px] border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Hospitality Context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-500 uppercase tracking-widest font-mono">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>TABLE RESERVATIONS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif tracking-tight">
              Reserve Your Tandoor Experience
            </h2>

            <p className="text-sm sm:text-base text-stone-300 leading-relaxed">
              Dine in the warmth of our live clay ovens. We recommend the <strong className="text-amber-400">Indoor Clay Tandoor View</strong> to watch our masters slap smoking naans onto glowing embers and pull sizzling kebabs from the coals.
            </p>

            <div className="p-5 rounded-xl bg-stone-900/80 border border-stone-800 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Tandooriwala Ristorante</p>
                  <p className="text-stone-400">42 Grand Spice Promenade, Heritage Quarter</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Service Hours</p>
                  <p className="text-stone-400">Lunch: 12:00 PM – 3:30 PM</p>
                  <p className="text-stone-400">Dinner: 6:00 PM – 11:30 PM (Daily)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold text-white">Large Feasts & Banquets</p>
                  <p className="text-stone-400">Parties of 8 or more receive a complimentary Tandoori Platter.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Reservation Form or Confirmed Ticket */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <div className="p-8 rounded-2xl bg-stone-900 border border-amber-600/40 text-stone-200 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none" />
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white font-serif">Table Confirmed!</h3>
                    <p className="text-xs text-stone-400">Booking Reference: <span className="font-mono text-amber-400 font-bold">{confirmedBooking.id}</span></p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-stone-950 border border-stone-800 text-xs mb-6">
                  <div>
                    <p className="text-stone-500">Date</p>
                    <p className="font-semibold text-white mt-0.5">{confirmedBooking.details.date}</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Time</p>
                    <p className="font-semibold text-white mt-0.5">{confirmedBooking.details.time}</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Party Size</p>
                    <p className="font-semibold text-white mt-0.5">{confirmedBooking.details.guests} Guests</p>
                  </div>
                  <div>
                    <p className="text-stone-500">Seating</p>
                    <p className="font-semibold text-amber-300 mt-0.5 truncate">{confirmedBooking.details.seatingArea}</p>
                  </div>
                </div>

                <p className="text-xs text-stone-300 mb-6">
                  A confirmation SMS has been prepared for <strong className="text-white">{confirmedBooking.details.name}</strong> ({confirmedBooking.details.phone}). We have reserved your table by the clay tandoor.
                </p>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setConfirmedBooking(null)}
                    className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    Modify / Book Another Table
                  </button>
                  <a
                    href="#menu"
                    className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg text-xs transition-colors"
                  >
                    Pre-Order Menu Items
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl bg-stone-900/90 border border-stone-800 shadow-xl space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 234-5678"
                      className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">
                      Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">
                      Time Slot *
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      <option value="12:30">12:30 PM (Lunch)</option>
                      <option value="13:30">01:30 PM (Lunch)</option>
                      <option value="18:30">06:30 PM (Dinner)</option>
                      <option value="19:30">07:30 PM (Peak Dinner)</option>
                      <option value="20:30">08:30 PM (Peak Dinner)</option>
                      <option value="21:30">09:30 PM (Late Dinner)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1.5">
                      Guests *
                    </label>
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white focus:outline-none focus:border-amber-500"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">
                    Preferred Atmosphere
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      'Indoor Clay Tandoor View',
                      'Charcoal Garden Patio',
                      'Private Maharaja Dining',
                    ].map((area) => (
                      <button
                        type="button"
                        key={area}
                        onClick={() => setFormData({ ...formData, seatingArea: area as any })}
                        className={`p-2.5 rounded-lg text-xs font-medium border text-left transition-colors ${
                          formData.seatingArea === area
                            ? 'bg-amber-500/10 border-amber-500 text-amber-300'
                            : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-300'
                        }`}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">
                    Special Dietary or Occasion Notes
                  </label>
                  <input
                    type="text"
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    placeholder="e.g. Birthday celebration, Jain dietary preference, extra garlic naan"
                    className="w-full px-3.5 py-2.5 bg-stone-950 border border-stone-800 rounded-lg text-xs text-white placeholder-stone-600 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs tracking-wider uppercase transition-all shadow-lg shadow-amber-950/40"
                >
                  Confirm Table Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
