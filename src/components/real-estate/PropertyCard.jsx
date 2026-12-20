import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { ArrowUpRight } from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85';

export default function PropertyCard({ property, onClick, className = '' }) {
  const { formatPrice, openPropertyPage } = useStore();
  const [imgSrc, setImgSrc] = useState(
    property.images?.hero || property.images?.gallery?.[0] || FALLBACK_IMG
  );

  const handleClick = (e) => {
    if (onClick) onClick(e);
    else openPropertyPage(property.id);
  };

  const specsLine = [
    property.specs?.bedrooms > 0 ? `${property.specs.bedrooms} BHK` : null,
    property.specs?.sqft ? `${property.specs.sqft.toLocaleString('en-IN')} sq.ft.` : null,
    `${formatPrice(property.price)}${property.priceType === 'rent' ? ' / mo' : ''}`
  ]
    .filter(Boolean)
    .join('  ·  ');

  return (
    <article
      className={`group cursor-pointer text-left flex flex-col gap-5 ${className}`}
      onClick={handleClick}
    >
      {/* Pure Unblemished Architectural Photograph */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[#110E0B] border border-[#D4AF6A]/14 group-hover:border-[#D4AF6A]/42 transition-colors duration-500">
        <img
          src={imgSrc}
          alt={property.title}
          onError={() => {
            if (imgSrc !== FALLBACK_IMG) setImgSrc(FALLBACK_IMG);
          }}
          className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080706]/35 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
      </div>

      {/* Calm Airy Editorial Metadata */}
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="space-y-1.5 min-w-0">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF6A]/90 font-medium block truncate">
            {property.location.microMarket} &nbsp;·&nbsp; {property.location.city}
          </span>
          <h3 className="font-cormorant text-2xl sm:text-[1.85rem] font-normal text-[#F5EFE4] group-hover:text-[#F3DEA6] transition-colors duration-300 leading-tight truncate">
            {property.title}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#B2A591] font-light tracking-wide">
            {specsLine}
          </p>
        </div>

        <span className="mt-5 w-8 h-8 rounded-full border border-[#D4AF6A]/25 text-[#F3DEA6]/70 group-hover:border-[#F3DEA6] group-hover:text-[#F3DEA6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex items-center justify-center shrink-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </article>
  );
}
