import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Heart, MapPin, Maximize2, Tag, TrendingUp, Crown, Home, Building } from 'lucide-react';
import { PROPERTY_TYPES, POSSESSION_STATUS } from '../../data/properties';

const typeIcons = {
  villa: Home,
  apartment: Building,
  penthouse: Crown,
  land: MapPin,
  commercial: Building,
  farmhouse: Home,
  rowHouse: Home,
  studio: Maximize2
};

const statusConfig = {
  readyToMove: { label: 'Ready to Move', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  underConstruction: { label: 'Under Construction', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  preLaunch: { label: 'Pre-Launch', className: 'bg-violet-100 text-violet-800 border-violet-200' },
  launched: { label: 'Launched', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  soldOut: { label: 'Sold Out', className: 'bg-gray-100 text-gray-800 border-gray-200' },
  resale: { label: 'Resale', className: 'bg-orange-100 text-orange-800 border-orange-200' }
};

export default function PropertyCard({ property, variant = 'default', onClick, className = '' }) {
  const { 
    isInWishlist, 
    toggleWishlist, 
    formatPrice, 
    addToInquiryBasket,
    inquiryBasket,
    openPropertyPage
  } = useStore();

  const isWishlisted = isInWishlist?.(property.id) || false;
  const isInBasket = inquiryBasket?.some(item => item.propertyId === property.id) || false;
  const TypeIcon = typeIcons[property.propertyType] || Home;
  const status = statusConfig[property.status] || statusConfig.readyToMove;
  const discountPercent = property.originalPrice && property.price < property.originalPrice 
    ? Math.round(((property.originalPrice - property.price) / property.originalPrice) * 100) 
    : 0;

  const handleClick = (e) => {
    if (onClick) onClick(e);
    else openPropertyPage(property.id);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleWishlist(property.id);
  };

  const handleInquiryBasket = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToInquiryBasket(property);
  };

  return (
    <article 
      className={`property-card group flex flex-col justify-between bg-white rounded-2xl border border-[#C59B51]/25 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer ${className}`}
      onClick={handleClick}
    >
      <div>
        <div className="relative overflow-hidden aspect-[4/3] bg-[#EFE8DA]">
          <img
            src={property.images?.hero || property.images?.gallery?.[0] || 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?auto=format&fit=crop&w=800&q=80'}
            alt={property.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />

          <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider shadow-md border ${status.className}`}>
            {status.label}
          </span>

          <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-white/90 text-[#58111A] text-[9px] font-semibold uppercase tracking-wider shadow-md flex items-center gap-1">
            <TypeIcon className="w-2.5 h-2.5" />
            {PROPERTY_TYPES[property.propertyType]?.label || 'Property'}
          </span>

          <button
            onClick={handleWishlist}
            className={`absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full ${isWishlisted ? 'bg-[#58111A] text-white' : 'bg-white/90 text-[#58111A] hover:bg-white'} flex items-center justify-center transition-all shadow-md`}
            title={isWishlisted ? "Remove from Favorites" : "Add to Favorites"}
            aria-label={isWishlisted ? "Remove from Favorites" : "Add to Favorites"}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            onClick={handleInquiryBasket}
            className={`absolute bottom-2.5 left-2.5 w-7 h-7 rounded-full ${isInBasket ? 'bg-[#D4A843] text-white' : 'bg-white/90 text-[#58111A] hover:bg-white'} flex items-center justify-center transition-all shadow-md`}
            title={isInBasket ? "Remove from Inquiry List" : "Add to Inquiry List"}
            aria-label={isInBasket ? "Remove from Inquiry List" : "Add to Inquiry List"}
          >
            <Tag className="w-3.5 h-3.5" />
          </button>
          {(property.isFeatured || property.isExclusive) && (
            <div className="absolute top-2.5 left-2.5 right-2.5 flex justify-between pointer-events-none">
              {property.isExclusive && (
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[8px] font-bold uppercase tracking-wider shadow-md animate-pulse">
                  <Crown className="w-2.5 h-2.5 inline mr-0.5" /> Exclusive
                </span>
              )}
              {property.isFeatured && !property.isExclusive && (
                <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#C59B51] to-[#E4C58B] text-[#2B070D] text-[8px] font-bold uppercase tracking-wider shadow-md">
                  <TrendingUp className="w-2.5 h-2.5 inline mr-0.5" /> Featured
                </span>
              )}
            </div>
          )}
        </div>

        <div className="p-3 sm:p-4 pb-2 text-left">
          <div className="flex items-center justify-between text-[9px] sm:text-[10px] text-[#7C2335] mb-1 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1 text-[#C59B51] font-bold">
              <MapPin className="w-2.5 h-2.5" />
              {property.location.microMarket}, {property.location.city}
            </span>
            <span className="flex items-center gap-0.5 text-amber-800 font-bold bg-amber-50 px-1.5 py-0.5 rounded text-[9px]">
              {property.inquiryCount || 0} inquiries
            </span>
          </div>

          <h3 
            className="font-cormorant text-sm sm:text-base font-bold text-[#58111A] hover:text-[#C59B51] transition-colors cursor-pointer truncate leading-snug"
            title={property.title}
          >
            {property.title}
          </h3>

          {property.subtitle && (
            <p className="text-[10px] text-[#7C2335] mt-0.5 line-clamp-1 truncate">
              {property.subtitle}
            </p>
          )}

          <div className="flex items-center gap-3 mt-2 text-[10px] sm:text-[11px] text-[#7C2335]">
            {property.specs.bedrooms > 0 && (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-[#EFE8DA] rounded flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-[#58111A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" /></svg>
                </span>
                {property.specs.bedrooms} BHK
              </span>
            )}
            {property.specs.sqft && (
              <span className="flex items-center gap-1">
                <span className="w-3 h-3 bg-[#EFE8DA] rounded flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-[#58111A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
                </span>
                {property.specs.sqft.toLocaleString()} sqft
              </span>
            )}
            {property.pricePerSqft && (
              <span className="text-[#C59B51] font-semibold">
                {formatPrice(property.pricePerSqft)}/sqft
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 pt-2 border-t border-[#C59B51]/15 flex items-end justify-between mt-auto gap-2">
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-cormorant text-base sm:text-lg font-bold text-[#58111A] leading-none">
              {formatPrice(property.price)}
            </span>
            {discountPercent > 0 && (
              <span className="text-[9px] sm:text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1 py-0.2 rounded leading-none">
                {discountPercent}% OFF
              </span>
            )}
            {property.priceType === 'rent' && (
              <span className="text-[9px] sm:text-[10px] text-[#7C2335]/60">/month</span>
            )}
          </div>
          {property.originalPrice && property.price < property.originalPrice && (
            <span className="text-[10px] sm:text-[11px] text-[#7C2335]/60 line-through mt-0.5 leading-none">
              {formatPrice(property.originalPrice)}
            </span>
          )}
          {property.possessionStatus && property.status !== 'readyToMove' && (
            <span className="text-[9px] text-[#C59B51] font-medium mt-0.5 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C59B51]" />
              Possession: {POSSESSION_STATUS[property.possessionStatus] || property.possessionStatus}
            </span>
          )}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            openPropertyPage(property.id);
          }}
          className="px-2.5 sm:px-3.5 py-1.5 rounded-full bg-[#58111A] hover:bg-[#3B0910] text-[#FAF7F2] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center gap-1 shadow-sm shrink-0 hover:scale-105"
          title="View Details"
        >
          <Maximize2 className="w-3 h-3 text-[#E4C58B]" />
          <span>View</span>
        </button>
      </div>
    </article>
  );
}