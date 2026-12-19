import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Heart, MapPin, Maximize2, Tag, TrendingUp, Crown,
  Home, Building, ShieldCheck, Compass, Layers, Check
} from 'lucide-react';
import { PROPERTY_TYPES, POSSESSION_STATUS } from '../../data/properties';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85';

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
  readyToMove: { label: 'Ready to Move', className: 'bg-emerald-950/85 text-emerald-100 border-emerald-400/40' },
  underConstruction: { label: 'Under Construction', className: 'bg-amber-950/85 text-amber-100 border-amber-400/40' },
  preLaunch: { label: 'Pre-Launch', className: 'bg-violet-950/85 text-violet-100 border-violet-400/40' },
  launched: { label: 'Now Selling', className: 'bg-blue-950/85 text-blue-100 border-blue-400/40' },
  soldOut: { label: 'Sold Out', className: 'bg-stone-900/85 text-stone-200 border-stone-500/40' },
  resale: { label: 'Resale', className: 'bg-orange-950/85 text-orange-100 border-orange-400/40' }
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

  const [imgSrc, setImgSrc] = useState(
    property.images?.hero || property.images?.gallery?.[0] || FALLBACK_IMG
  );

  const isWishlisted = isInWishlist?.(property.id) || false;
  const isInBasket = inquiryBasket?.some((item) => item.propertyId === property.id) || false;
  const TypeIcon = typeIcons[property.propertyType] || Home;
  const status = statusConfig[property.status] || statusConfig.readyToMove;
  const discountPercent =
    property.originalPrice && property.price < property.originalPrice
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

  const isList = variant === 'list';

  return (
    <article
      className={`property-card group bg-white rounded-2xl border border-[#C59B51]/25 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C59B51] transition-all duration-300 cursor-pointer ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col justify-between'
      } ${className}`}
      onClick={handleClick}
    >
      {/* Media Container */}
      <div
        className={`relative overflow-hidden bg-[#EFE8DA] shrink-0 ${
          isList ? 'w-full md:w-80 lg:w-96 aspect-[4/3] md:aspect-auto md:min-h-[250px]' : 'aspect-[4/3]'
        }`}
      >
        <img
          src={imgSrc}
          alt={property.title}
          onError={() => {
            if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
          }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />

        {/* Subtle Bottom Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B070D]/65 via-transparent to-black/25 pointer-events-none" />

        {/* Top Badges Row — Clean Flex Layout (Zero Overlap!) */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5">
            {property.isExclusive && (
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#C59B51] to-[#E4C58B] text-[#2B070D] text-[9px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                <Crown className="w-2.5 h-2.5" /> Exclusive
              </span>
            )}
            {property.isFeatured && !property.isExclusive && (
              <span className="px-2 py-0.5 rounded-full bg-white/95 text-[#58111A] text-[9px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                <TrendingUp className="w-2.5 h-2.5 text-[#C59B51]" /> Featured
              </span>
            )}
            <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider shadow-md border backdrop-blur-xs ${status.className}`}>
              {status.label}
            </span>
          </div>

          <span className="px-2 py-0.5 rounded-full bg-[#2B070D]/85 text-[#E4C58B] border border-[#C59B51]/40 text-[9px] font-semibold uppercase tracking-wider shadow-md flex items-center gap-1 shrink-0 backdrop-blur-xs">
            <TypeIcon className="w-2.5 h-2.5" />
            {PROPERTY_TYPES[property.propertyType]?.label || 'Residence'}
          </span>
        </div>

        {/* Bottom Action Buttons over Media */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
          <button
            onClick={handleInquiryBasket}
            className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-md cursor-pointer ${
              isInBasket
                ? 'bg-[#C59B51] text-[#2B070D]'
                : 'bg-white/90 text-[#58111A] hover:bg-white'
            }`}
            title={isInBasket ? 'Remove from Visit Shortlist' : 'Shortlist for Site Visit'}
          >
            {isInBasket ? <Check className="w-3 h-3" /> : <Tag className="w-3 h-3 text-[#C59B51]" />}
            <span>{isInBasket ? 'Shortlisted' : 'Visit List'}</span>
          </button>

          <button
            onClick={handleWishlist}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md cursor-pointer ${
              isWishlisted ? 'bg-[#58111A] text-[#E4C58B]' : 'bg-white/90 text-[#58111A] hover:bg-white'
            }`}
            title={isWishlisted ? 'Remove from Favorites' : 'Save Residence'}
            aria-label={isWishlisted ? 'Remove from Favorites' : 'Save Residence'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Details & Pricing Column */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="p-4 pb-2 text-left">
          <div className="flex items-center justify-between gap-2 text-[10px] text-[#7C2335] mb-1.5 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1 text-[#C59B51] font-bold truncate">
              <MapPin className="w-3 h-3 shrink-0" />
              <span className="truncate">{property.location.microMarket}, {property.location.city}</span>
            </span>
            {property.specs?.reraNumber && (
              <span className="flex items-center gap-0.5 text-emerald-800 font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-[9px] shrink-0">
                <ShieldCheck className="w-2.5 h-2.5" /> RERA
              </span>
            )}
          </div>

          <h3
            className="font-cormorant text-lg sm:text-xl font-bold text-[#58111A] group-hover:text-[#C59B51] transition-colors truncate leading-snug"
            title={property.title}
          >
            {property.title}
          </h3>

          {property.subtitle && (
            <p className="text-[11px] text-[#7C2335] mt-0.5 line-clamp-1">
              {property.subtitle}
            </p>
          )}

          {/* Specs Bar */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-3 text-[11px] text-[#58111A] font-medium">
            {property.specs.bedrooms > 0 && (
              <span className="flex items-center gap-1 bg-[#FAF7F2] px-2 py-0.5 rounded-md border border-[#C59B51]/20">
                <Home className="w-3 h-3 text-[#C59B51]" />
                {property.specs.bedrooms} BHK
              </span>
            )}
            {property.specs.sqft && (
              <span className="flex items-center gap-1 bg-[#FAF7F2] px-2 py-0.5 rounded-md border border-[#C59B51]/20">
                <Layers className="w-3 h-3 text-[#C59B51]" />
                {property.specs.sqft.toLocaleString('en-IN')} sq.ft.
              </span>
            )}
            {property.specs.facing && (
              <span className="flex items-center gap-1 text-[#7C2335] text-[10px]">
                <Compass className="w-3 h-3 text-[#C59B51]" />
                {property.specs.facing.split(' ')[0]}
              </span>
            )}
          </div>

          {/* List-view Extra Highlights */}
          {isList && property.features?.length > 0 && (
            <div className="hidden md:flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#C59B51]/15">
              {property.features.slice(0, 3).map((feat, idx) => (
                <span key={idx} className="text-[10px] text-[#7C2335] bg-[#FAF7F2] px-2.5 py-0.5 rounded-full border border-[#C59B51]/20">
                  • {feat}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Formatted Price + CTA */}
        <div className="p-4 pt-3 border-t border-[#C59B51]/15 flex items-end justify-between mt-auto gap-2 bg-[#FAF7F2]/40">
          <div className="flex flex-col text-left">
            <div className="flex items-baseline gap-1.5">
              <span className="font-cormorant text-xl sm:text-2xl font-bold text-[#58111A] leading-none">
                {formatPrice(property.price)}
              </span>
              {property.priceType === 'rent' && (
                <span className="text-[10px] text-[#7C2335] font-semibold">/ month</span>
              )}
              {discountPercent > 0 && (
                <span className="text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded leading-none">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mt-1">
              {property.originalPrice && property.price < property.originalPrice && (
                <span className="text-[10px] text-[#7C2335]/60 line-through leading-none">
                  {formatPrice(property.originalPrice)}
                </span>
              )}
              {property.pricePerSqft && property.priceType !== 'rent' && (
                <span className="text-[10px] text-[#C59B51] font-semibold">
                  {formatPrice(property.pricePerSqft, { compact: false })}/sq.ft.
                </span>
              )}
              {property.specs.possessionStatus && property.status !== 'readyToMove' && (
                <span className="text-[9px] text-[#7C2335] font-medium">
                  · {POSSESSION_STATUS[property.specs.possessionStatus] || property.specs.possessionStatus}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              openPropertyPage(property.id);
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#58111A] hover:bg-[#3B0910] text-[#FAF7F2] text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-sm shrink-0 hover:scale-105 cursor-pointer"
            title="Inspect Property Dossier"
          >
            <Maximize2 className="w-3 h-3 text-[#E4C58B]" />
            <span>View</span>
          </button>
        </div>
      </div>
    </article>
  );
}
