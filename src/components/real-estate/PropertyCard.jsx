import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { optImg, FALLBACK_ARCH_IMG } from '../../utils/image';
import { ArrowUpRight } from 'lucide-react';

export default function PropertyCard({ property, onClick }) {
  const { formatPrice, openPropertyPage } = useStore();
  const initialSrc = optImg(
    property.images?.hero || property.images?.gallery?.[0],
    860,
    75
  );
  const [imgSrc, setImgSrc] = useState(initialSrc);

  const handleClick = () => {
    if (onClick) onClick();
    else openPropertyPage(property.id);
  };

  const specsLine = [
    property.specs?.bedrooms > 0 ? `${property.specs.bedrooms} BHK` : null,
    property.specs?.sqft ? `${property.specs.sqft.toLocaleString('en-IN')} sq.ft.` : null,
    `${formatPrice(property.price)}${property.priceType === 'rent' ? '/mo' : ''}`
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <button
      type="button"
      onClick={handleClick}
      className="surface-card group rounded-2xl overflow-hidden text-left cursor-pointer flex flex-col w-full active:scale-[0.985]"
    >
      {/* Clean Optimized Photograph (Zero Overlays) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E7DFD2]">
        <img
          src={imgSrc}
          alt={property.title}
          onError={() => {
            if (imgSrc !== FALLBACK_ARCH_IMG) setImgSrc(FALLBACK_ARCH_IMG);
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Calm Airy Details */}
      <div className="p-5 sm:p-6 flex items-start justify-between gap-3 w-full">
        <div className="min-w-0 space-y-1">
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#9A7840] font-semibold block truncate">
            {property.location.microMarket} · {property.location.city}
          </span>
          <h3 className="font-cormorant text-[1.45rem] sm:text-[1.6rem] font-medium text-[#191613] leading-snug group-hover:text-[#9A7840] transition-colors line-clamp-1">
            {property.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#6E6458] truncate">
            {specsLine}
          </p>
        </div>

        <span className="mt-4 w-9 h-9 rounded-full border border-[#E2D9C9] text-[#191613] group-hover:bg-[#191613] group-hover:border-[#191613] group-hover:text-[#FFFDFA] flex items-center justify-center shrink-0 transition-colors">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}
