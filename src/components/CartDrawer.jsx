import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, Trash2, BookmarkCheck, ArrowRight, Sparkles, MapPin, Calendar } from 'lucide-react';

export default function CartDrawer() {
  const {
    inquiryBasket,
    shortlistOpen,
    setShortlistOpen,
    removeFromInquiryBasket,
    clearInquiryBasket,
    createInquiry,
    navigatePage,
    openPropertyPage,
    formatPrice,
    user
  } = useStore();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [visitDate, setVisitDate] = useState('');

  if (!shortlistOpen) return null;

  const handleBookMultiTour = (e) => {
    e.preventDefault();
    if (!name || !phone || inquiryBasket.length === 0) return;

    inquiryBasket.forEach((item) => {
      createInquiry({
        property: item.property,
        type: 'siteVisit',
        customer: { name, phone, email: user?.email || 'client@vyaraestates.in' },
        preferredDate: visitDate || 'This Weekend',
        preferredTime: '11:00 AM (Multi-Residence Chauffeur Tour)',
        notes: `Bundled private inspection itinerary (${inquiryBasket.length} properties).`
      });
    });

    clearInquiryBasket();
    setShortlistOpen(false);
    navigatePage('inquiries');
  };

  return (
    <div className="fixed inset-0 z-[120] flex justify-end">
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShortlistOpen(false)} />

      <div className="relative w-full max-w-md bg-[#120E0B]/96 backdrop-blur-2xl border-l border-[#D4AF6A]/35 h-full shadow-2xl flex flex-col z-10 text-[#F6F1E7]">
        <div className="p-5 border-b border-[#D4AF6A]/25 flex items-center justify-between bg-black/30">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-[#D4AF6A]" />
            <h3 className="font-cinzel text-base font-bold text-[#F2DB9F] tracking-wider uppercase">
              Site-Visit Shortlist ({inquiryBasket.length})
            </h3>
          </div>
          <button onClick={() => setShortlistOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 text-[#F2DB9F] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#D4AF6A]/10 px-5 py-2.5 border-b border-[#D4AF6A]/20 text-left">
          <div className="flex items-center gap-1.5 text-xs text-[#F2DB9F] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" />
            <span>Complimentary Chauffeur Itinerary Included</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {inquiryBasket.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <BookmarkCheck className="w-12 h-12 text-[#D4AF6A]/50 mx-auto" />
              <h4 className="font-cormorant text-2xl font-bold text-[#F6F1E7]">Shortlist Is Empty</h4>
              <p className="text-xs text-[#B9AE9C]">Tap "Visit List" on any residence to group multiple homes into one private tour.</p>
              <button onClick={() => setShortlistOpen(false)} className="btn-luxury-primary !py-2 !px-5 !text-xs mt-2">
                Browse Residences
              </button>
            </div>
          ) : (
            inquiryBasket.map(({ property }) => (
              <div
                key={property.id}
                onClick={() => { setShortlistOpen(false); openPropertyPage(property.id); }}
                className="p-3.5 rounded-2xl bg-[#1A1511]/90 border border-[#D4AF6A]/25 hover:border-[#F2DB9F] flex gap-3.5 text-left cursor-pointer transition-all"
              >
                <img src={property.images.hero} alt={property.title} className="w-20 h-24 object-cover rounded-xl shrink-0 border border-[#D4AF6A]/20" />
                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-cormorant text-base font-bold text-[#F6F1E7] leading-snug line-clamp-1">{property.title}</h4>
                      <button
                        onClick={(e) => { e.stopPropagation(); removeFromInquiryBasket(property.id); }}
                        className="text-[#B9AE9C] hover:text-rose-400 p-1 cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[10px] text-[#D4AF6A] font-bold flex items-center gap-1 mt-0.5">
                      <MapPin className="w-2.5 h-2.5" /> {property.location.microMarket}, {property.location.city}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-cormorant text-lg font-bold text-gold-gradient">{formatPrice(property.price)}</span>
                    <span className="text-[10px] text-[#B9AE9C]">{property.specs.sqft?.toLocaleString('en-IN')} sq.ft.</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {inquiryBasket.length > 0 && (
          <form onSubmit={handleBookMultiTour} className="p-5 border-t border-[#D4AF6A]/25 bg-black/40 space-y-3 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#F2DB9F] uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span>Schedule Consolidated Tour</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="text" required placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} className="!px-3 !py-2 rounded-xl text-xs" />
              <input type="tel" required placeholder="Phone *" value={phone} onChange={(e) => setPhone(e.target.value)} className="!px-3 !py-2 rounded-xl text-xs" />
            </div>
            <input type="date" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} className="w-full !px-3 !py-2 rounded-xl text-xs" />
            <button type="submit" className="btn-luxury-primary w-full !py-3 !text-xs shadow-xl">
              <span>Confirm Tour ({inquiryBasket.length} Properties)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
