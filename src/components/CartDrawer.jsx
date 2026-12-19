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
        customer: {
          name,
          phone,
          email: user?.email || 'client@vyaraestates.in'
        },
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
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setShortlistOpen(false)}
      />

      <div className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-5 border-b border-[#C59B51]/25 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-[#58111A]" />
            <h3 className="font-cinzel text-base font-bold text-[#58111A] tracking-wider uppercase">
              Site-Visit Shortlist ({inquiryBasket.length})
            </h3>
          </div>
          <button
            onClick={() => setShortlistOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#EFE8DA] text-[#58111A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#FAF7F2] px-5 py-2.5 border-b border-[#C59B51]/15 text-left">
          <div className="flex items-center gap-1.5 text-xs text-[#58111A] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B51]" />
            <span>Complimentary Chauffeur Itinerary Included</span>
          </div>
        </div>

        {/* Shortlisted Properties */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {inquiryBasket.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <BookmarkCheck className="w-12 h-12 text-[#7C2335]/40 mx-auto" />
              <h4 className="font-cormorant text-2xl font-bold text-[#58111A]">Shortlist Is Empty</h4>
              <p className="text-xs text-[#7C2335]">
                Tap "Visit List" on any property card to group multiple residences into a private tour.
              </p>
              <button
                onClick={() => setShortlistOpen(false)}
                className="btn-luxury-primary !py-2 !px-5 !text-xs mt-2 cursor-pointer"
              >
                Browse Residences
              </button>
            </div>
          ) : (
            inquiryBasket.map(({ property }) => (
              <div
                key={property.id}
                onClick={() => {
                  setShortlistOpen(false);
                  openPropertyPage(property.id);
                }}
                className="p-3.5 rounded-2xl bg-white border border-[#C59B51]/25 flex gap-3.5 shadow-sm text-left cursor-pointer hover:border-[#C59B51]"
              >
                <img
                  src={property.images.hero}
                  alt={property.title}
                  className="w-20 h-24 object-cover rounded-xl bg-[#EFE8DA] shrink-0"
                />

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-cormorant text-base font-bold text-[#58111A] leading-snug line-clamp-1">
                        {property.title}
                      </h4>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeFromInquiryBasket(property.id);
                        }}
                        className="text-[#7C2335]/60 hover:text-red-700 p-1 cursor-pointer"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[10px] text-[#C59B51] font-bold flex items-center gap-1 mt-0.5">
                      <MapPin className="w-2.5 h-2.5" />
                      {property.location.microMarket}, {property.location.city}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="font-cormorant text-base font-bold text-[#58111A]">
                      {formatPrice(property.price)}
                    </span>
                    <span className="text-[10px] text-[#7C2335]">
                      {property.specs.sqft?.toLocaleString('en-IN')} sq.ft.
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Multi-Property Chauffeur Booking Form */}
        {inquiryBasket.length > 0 && (
          <form onSubmit={handleBookMultiTour} className="p-5 border-t border-[#C59B51]/25 bg-white space-y-3 text-left">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#58111A] uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-[#C59B51]" />
              <span>Schedule Consolidated Tour</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="!px-3 !py-2 rounded-xl border border-[#C59B51]/35 text-xs bg-[#FAF7F2]"
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="!px-3 !py-2 rounded-xl border border-[#C59B51]/35 text-xs bg-[#FAF7F2]"
              />
            </div>

            <input
              type="date"
              value={visitDate}
              onChange={(e) => setVisitDate(e.target.value)}
              className="w-full !px-3 !py-2 rounded-xl border border-[#C59B51]/35 text-xs bg-[#FAF7F2]"
            />

            <button
              type="submit"
              className="btn-luxury-primary w-full !py-3 !text-xs flex items-center justify-center gap-2 shadow-xl cursor-pointer"
            >
              <span>Confirm Tour ({inquiryBasket.length} Properties)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
