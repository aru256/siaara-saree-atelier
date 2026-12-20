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
  readyToMove: { label: 'Ready to Move', className: 'bg-emerald-950/85 text-emerald-200 border-emerald-400/40' },
  underConstruction: { label: 'Under Construction', className: 'bg-amber-950/85 text-amber-200 border-amber-400/40' },
  preLaunch: { label: 'Pre-Launch', className: 'bg-violet-950/85 text-violet-200 border-violet-400/40' },
  launched: { label: 'Now Selling', className: 'bg-blue-950/85 text-blue-200 border-blue-400/40' },
  soldOut: { label: 'Sold Out', className: 'bg-stone-900/85 text-stone-200 border-stone-500/40' },
  resale: { label: 'Resale', className: 'bg-orange-950/85 text-orange-200 border-orange-400/40' }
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
      className={`property-card obsidian-card group rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1.5 ${
        isList ? 'flex flex-col md:flex-row' : 'flex flex-col justify-between'
      } ${className}`}
      onClick={handleClick}
    >
      {/* Media */}
      <div
        className={`relative overflow-hidden bg-[#0E0B09] shrink-0 ${
          isList ? 'w-full md:w-80 lg:w-96 aspect-[4/3] md:aspect-auto md:min-h-[255px]' : 'aspect-[4/3]'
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

        <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/85 via-transparent to-black/35 pointer-events-none" />

        {/* Top Badges Row */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-start justify-between gap-1.5 pointer-events-none">
          <div className="flex flex-wrap items-center gap-1.5">
            {property.isExclusive && (
              <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-[#F0D69A] to-[#C89E4F] text-[#090807] text-[9px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1">
                <Crown className="w-2.5 h-2.5" /> Exclusive
              </span>
            )}
            {property.isFeatured && !property.isExclusive && (
              <span className="px-2 py-0.5 rounded-full bg-[#14100C]/90 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[9px] font-bold uppercase tracking-wider shadow-md flex items-center gap-1 backdrop-blur-md">
                <TrendingUp className="w-2.5 h-2.5 text-[#D4AF6A]" /> Featured
              </span>
            )}
            <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold uppercase tracking-wider shadow-md border backdrop-blur-md ${status.className}`}>
              {status.label}
            </span>
          </div>

          <span className="px-2 py-0.5 rounded-full bg-[#090807]/85 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[9px] font-semibold uppercase tracking-wider shadow-md flex items-center gap-1 shrink-0 backdrop-blur-md">
            <TypeIcon className="w-2.5 h-2.5" />
            {PROPERTY_TYPES[property.propertyType]?.label || 'Residence'}
          </span>
        </div>

        {/* Bottom Actions over Image */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
          <button
            onClick={handleInquiryBasket}
            className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all shadow-lg cursor-pointer backdrop-blur-md ${
              isInBasket
                ? 'bg-[#D4AF6A] text-[#090807]'
                : 'bg-[#090807]/75 text-[#F6F1E7] border border-[#D4AF6A]/40 hover:bg-[#D4AF6A] hover:text-[#090807]'
            }`}
            title={isInBasket ? 'Remove from Visit Shortlist' : 'Shortlist for Site Visit'}
          >
            {isInBasket ? <Check className="w-3 h-3" /> : <Tag className="w-3 h-3 text-[#D4AF6A]" />}
            <span>{isInBasket ? 'Shortlisted' : 'Visit List'}</span>
          </button>

          <button
            onClick={handleWishlist}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-lg cursor-pointer backdrop-blur-md ${
              isWishlisted
                ? 'bg-[#D4AF6A] text-[#090807]'
                : 'bg-[#090807]/75 text-[#F6F1E7] border border-[#D4AF6A]/40 hover:bg-[#D4AF6A] hover:text-[#090807]'
            }`}
            title={isWishlisted ? 'Remove from Favorites' : 'Save Residence'}
            aria-label={isWishlisted ? 'Remove from Favorites' : 'Save Residence'}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Details Column */}
      <div className="flex-1 flex flex-col justify-between">
        <div className="p-4 sm:p-5 pb-3 text-left">
          <div className="flex items-center justify-between gap-2 text-[10px] mb-1.5 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1 text-[#F2DB9F] font-bold truncate">
              <MapPin className="w-3 h-3 shrink-0 text-[#D4AF6A]" />
              <span className="truncate">{property.location.microMarket}, {property.location.city}</span>
            </span>
            {property.specs?.reraNumber && (
              <span className="flex items-center gap-0.5 text-emerald-300 font-bold bg-emerald-950/70 border border-emerald-400/35 px-1.5 py-0.5 rounded text-[9px] shrink-0">
                <ShieldCheck className="w-2.5 h-2.5" /> RERA
              </span>
            )}
          </div>

          <h3
            className="font-cormorant text-xl sm:text-2xl font-bold text-[#F6F1E7] group-hover:text-[#F2DB9F] transition-colors truncate leading-snug"
            title={property.title}
          >
            {property.title}
          </h3>

          {property.subtitle && (
            <p className="text-[11px] text-[#B9AE9C] mt-0.5 line-clamp-1 font-light">
              {property.subtitle}
            </p>
          )}

          {/* Specs Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-[#EDE5D6] font-medium">
            {property.specs.bedrooms > 0 && (
              <span className="flex items-center gap-1 bg-white/[0.06] px-2.5 py-0.5 rounded-md border border-[#D4AF6A]/20">
                <Home className="w-3 h-3 text-[#D4AF6A]" />
                {property.specs.bedrooms} BHK
              </span>
            )}
            {property.specs.sqft && (
              <span className="flex items-center gap-1 bg-white/[0.06] px-2.5 py-0.5 rounded-md border border-[#D4AF6A]/20">
                <Layers className="w-3 h-3 text-[#D4AF6A]" />
                {property.specs.sqft.toLocaleString('en-IN')} sq.ft.
              </span>
            )}
            {property.specs.facing && (
              <span className="flex items-center gap-1 text-[#B9AE9C] text-[10px]">
                <Compass className="w-3 h-3 text-[#D4AF6A]" />
                {property.specs.facing.split(' ')[0]}
              </span>
            )}
          </div>

          {isList && property.features?.length > 0 && (
            <div className="hidden md:flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-[#D4AF6A]/15">
              {property.features.slice(0, 3).map((feat, idx) => (
                <span key={idx} className="text-[10px] text-[#D8CEC0] bg-white/[0.05] px-2.5 py-0.5 rounded-full border border-[#D4AF6A]/20">
                  • {feat}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Price Footer */}
        <div className="p-4 sm:px-5 pt-3 border-t border-[#D4AF6A]/18 flex items-end justify-between mt-auto gap-2 bg-black/25">
          <div className="flex flex-col text-left">
            <div className="flex items-baseline gap-1.5">
              <span className="font-cormorant text-2xl font-bold text-gold-gradient leading-none">
                {formatPrice(property.price)}
              </span>
              {property.priceType === 'rent' && (
                <span className="text-[10px] text-[#B9AE9C] font-semibold">/ mo</span>
              )}
              {discountPercent > 0 && (
                <span className="text-[9px] font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-400/35 px-1.5 py-0.5 rounded leading-none">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 mt-1">
              {property.originalPrice && property.price < property.originalPrice && (
                <span className="text-[10px] text-[#B9AE9C]/70 line-through leading-none">
                  {formatPrice(property.originalPrice)}
                </span>
              )}
              {property.pricePerSqft && property.priceType !== 'rent' && (
                <span className="text-[10px] text-[#D4AF6A] font-semibold">
                  {formatPrice(property.pricePerSqft, { compact: false })}/sq.ft.
                </span>
              )}
              {property.specs.possessionStatus && property.status !== 'readyToMove' && (
                <span className="text-[9px] text-[#B9AE9C]">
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
            className="btn-luxury-primary !px-3.5 !py-1.5 !text-[10px] shrink-0"
            title="Inspect Property Dossier"
          >
            <Maximize2 className="w-3 h-3" />
            <span>View</span>
          </button>
        </div>
      </div>
    </article>
  );
}
