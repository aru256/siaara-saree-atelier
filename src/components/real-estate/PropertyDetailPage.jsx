import React, { useState, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import { optImg, FALLBACK_ARCH_IMG } from '../../utils/image';
import { PROPERTY_TYPES, POSSESSION_STATUS } from '../../data/properties';
import { ArrowLeft, Phone, MessageCircle, Mail, MapPin, Check } from 'lucide-react';

export default function PropertyDetailPage() {
  const { properties, activePropertyId, goBackToCatalog, formatPrice } = useStore();
  const property = properties.find((p) => p.id === activePropertyId) || properties[0];

  const [mediaTab, setMediaTab] = useState('photos');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // Reset gallery when switching to another residence
  useEffect(() => {
    setMediaTab('photos');
    setActivePhotoIdx(0);
  }, [property?.id]);

  if (!property) return null;

  const typeMeta = PROPERTY_TYPES[property.propertyType] || { label: 'Residence' };

  const galleryImages =
    mediaTab === 'floorPlans' && property.images?.floorPlans?.length > 0
      ? property.images.floorPlans
      : property.images?.gallery?.length > 0
      ? property.images.gallery
      : [property.images?.hero || FALLBACK_ARCH_IMG];

  const currentImg = optImg(galleryImages[activePhotoIdx] || galleryImages[0], 1280, 78);

  const similarProperties = properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const aScore = (a.location.city === property.location.city ? 2 : 0) + (a.propertyType === property.propertyType ? 1 : 0);
      const bScore = (b.location.city === property.location.city ? 2 : 0) + (b.propertyType === property.propertyType ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  const whatsappMessage = encodeURIComponent(
    `Hello Vyara Estates, I would like to arrange a private viewing for ${property.title} (${property.location.city}).`
  );

  return (
    <div className="w-full bg-[#F7F3EC] text-[#191613] pt-24 sm:pt-28 pb-14">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 text-left">
        {/* Back Control */}
        <button
          type="button"
          onClick={goBackToCatalog}
          className="inline-flex items-center gap-2 min-h-[44px] pr-4 text-xs font-medium uppercase tracking-[0.18em] text-[#4B433B] hover:text-[#9A7840] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Residences</span>
        </button>

        {/* Title & Guide Valuation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E2D9C9]">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-[#9A7840] font-semibold block">
              {typeMeta.label} · {property.location.microMarket}, {property.location.city}
            </span>
            <h1 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-tight">
              {property.title}
            </h1>
            {property.subtitle && (
              <p className="text-sm sm:text-base text-[#6E6458] leading-relaxed">
                {property.subtitle}
              </p>
            )}
          </div>

          <div className="md:text-right shrink-0">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6458] block">
              {property.priceType === 'rent' ? 'Indicative Lease' : 'Guide Valuation'}
            </span>
            <div className="font-cormorant text-3xl sm:text-4xl font-medium text-[#191613]">
              {formatPrice(property.price)}
              {property.priceType === 'rent' && (
                <span className="text-base text-[#6E6458]"> / mo</span>
              )}
            </div>
          </div>
        </div>

        {/* Light Gallery */}
        <div className="py-8 sm:py-10 space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => { setMediaTab('photos'); setActivePhotoIdx(0); }}
                className={`min-h-[40px] px-4 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  mediaTab === 'photos'
                    ? 'bg-[#191613] text-[#FFFDFA]'
                    : 'bg-[#FFFDFA] text-[#4B433B] border border-[#E2D9C9]'
                }`}
              >
                Photos ({property.images?.gallery?.length || 1})
              </button>
              {property.images?.floorPlans?.length > 0 && (
                <button
                  type="button"
                  onClick={() => { setMediaTab('floorPlans'); setActivePhotoIdx(0); }}
                  className={`min-h-[40px] px-4 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    mediaTab === 'floorPlans'
                      ? 'bg-[#191613] text-[#FFFDFA]'
                      : 'bg-[#FFFDFA] text-[#4B433B] border border-[#E2D9C9]'
                  }`}
                >
                  Floor Plan
                </button>
              )}
            </div>
            <span className="text-xs text-[#6E6458]">
              {property.specs.facing} · Built {property.specs.yearBuilt}
            </span>
          </div>

          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#E7DFD2] border border-[#E2D9C9]">
            <img
              src={currentImg}
              alt={property.title}
              onError={(e) => { e.currentTarget.src = FALLBACK_ARCH_IMG; }}
              className="w-full h-full object-cover"
              decoding="async"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={`w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    activePhotoIdx === idx
                      ? 'border-[#191613] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={optImg(img, 320, 68)} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clean Specification Strip */}
        <div className="py-8 border-y border-[#E2D9C9] grid grid-cols-2 sm:grid-cols-4 gap-6">
          {property.specs.bedrooms > 0 && (
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#6E6458] block mb-1">Configuration</span>
              <span className="font-cormorant text-2xl text-[#191613]">{property.specs.bedrooms} BHK</span>
            </div>
          )}
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6E6458] block mb-1">Area</span>
            <span className="font-cormorant text-2xl text-[#191613]">
              {property.specs.sqft?.toLocaleString('en-IN')} sq.ft.
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6E6458] block mb-1">Possession</span>
            <span className="font-cormorant text-2xl text-[#191613]">
              {POSSESSION_STATUS[property.specs.possessionStatus] || 'Immediate'}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6E6458] block mb-1">RERA Ref</span>
            <span className="text-xs font-medium text-[#9A7840] block pt-1.5 break-all">
              {property.specs.reraNumber}
            </span>
          </div>
        </div>

        {/* Highlights + Direct Contact Card */}
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-10">
            {property.features?.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold">
                  Architectural Highlights
                </h2>
                <ul className="space-y-3">
                  {property.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#4B433B] leading-relaxed">
                      <Check className="w-4 h-4 text-[#9A7840] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {property.location?.landmarks?.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold">
                  Nearby Landmarks
                </h2>
                <ul className="space-y-2.5">
                  {property.location.landmarks.map((lm, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-[#4B433B]">
                      <MapPin className="w-4 h-4 text-[#9A7840] shrink-0" />
                      <span>{lm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#EFE9DF] border border-[#E2D9C9] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#9A7840] font-semibold block">
                Private Viewing
              </span>
              <h3 className="font-cormorant text-3xl text-[#191613] leading-snug">
                Arrange an appointment
              </h3>
              <p className="text-sm text-[#6E6458] leading-relaxed">
                This residence is shown by private appointment only. Contact our desk directly for viewing availability.
              </p>
            </div>

            <div className="space-y-3 pt-1">
              <a href="tel:+919820054321" className="btn-primary-dark w-full">
                <Phone className="w-4 h-4" />
                <span>Call Advisor</span>
              </a>

              <a
                href={`https://wa.me/919820054321?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-dark w-full bg-[#FFFDFA]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={`mailto:concierge@vyaraestates.in?subject=${encodeURIComponent(`Private Viewing: ${property.title}`)}`}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 text-xs font-medium text-[#4B433B] hover:text-[#9A7840] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>concierge@vyaraestates.in</span>
              </a>
            </div>
          </div>
        </div>

        {/* Comparable Residences */}
        {similarProperties.length > 0 && (
          <div className="pt-12 border-t border-[#E2D9C9]">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block mb-2">
              Continue Exploring
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl text-[#191613] mb-8">
              Similar Residences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {similarProperties.map((sp) => (
                <PropertyCard key={sp.id} property={sp} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
