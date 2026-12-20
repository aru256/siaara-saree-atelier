import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import { PROPERTY_TYPES, POSSESSION_STATUS } from '../../data/properties';
import { ArrowLeft, Phone, MessageCircle, Mail, MapPin, Check } from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90';

export default function PropertyDetailPage() {
  const { properties, activePropertyId, goBackToCatalog, formatPrice } = useStore();
  const property = properties.find((p) => p.id === activePropertyId) || properties[0];

  const [mediaTab, setMediaTab] = useState('photos');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  if (!property) return null;

  const typeMeta = PROPERTY_TYPES[property.propertyType] || { label: 'Residence' };

  const galleryImages =
    mediaTab === 'floorPlans' && property.images?.floorPlans?.length > 0
      ? property.images.floorPlans
      : property.images?.gallery?.length > 0
      ? property.images.gallery
      : [property.images?.hero || FALLBACK_IMG];

  const currentImg = galleryImages[activePhotoIdx] || galleryImages[0] || FALLBACK_IMG;

  const similarProperties = properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const aMatch = (a.location.city === property.location.city ? 2 : 0) + (a.propertyType === property.propertyType ? 1 : 0);
      const bMatch = (b.location.city === property.location.city ? 2 : 0) + (b.propertyType === property.propertyType ? 1 : 0);
      return bMatch - aMatch;
    })
    .slice(0, 2);

  const whatsappMessage = encodeURIComponent(
    `Hello Vyara Estates, I would like to arrange a private viewing for ${property.title} (${property.location.city}).`
  );

  return (
    <div className="relative min-h-screen bg-[#080706] text-[#F5EFE4] pb-28 text-left overflow-hidden">
      {/* Ambient Full-Bleed Property Photo Layer */}
      <div
        className="section-photo-layer"
        style={{ backgroundImage: `url('${property.images?.hero || FALLBACK_IMG}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/82 via-[#0A0807]/90 to-[#080706]/98 pointer-events-none z-[1]" />

      {/* Hero Monograph Plate */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-10">
        <button
          onClick={goBackToCatalog}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F3DEA6]/85 hover:text-white transition-colors mb-10 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Residences</span>
        </button>

        {/* Quiet Title & Guide Valuation Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#D4AF6A]/18">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF6A] font-medium block">
              {typeMeta.label} &nbsp;·&nbsp; {property.location.microMarket}, {property.location.city}
            </span>
            <h1 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-[1.04]">
              {property.title}
            </h1>
            {property.subtitle && (
              <p className="text-sm sm:text-base text-[#DCD2C2]/85 font-light leading-relaxed">
                {property.subtitle}
              </p>
            )}
          </div>

          <div className="md:text-right shrink-0 space-y-1">
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#B2A591] block">
              {property.priceType === 'rent' ? 'Indicative Lease' : 'Guide Valuation'}
            </span>
            <div className="font-cormorant text-4xl sm:text-5xl font-light text-gold-shimmer">
              {formatPrice(property.price)}
              {property.priceType === 'rent' && (
                <span className="text-base text-[#B2A591] font-light"> / mo</span>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width Minimal Gallery */}
        <div className="py-12 space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-6">
              <button
                onClick={() => { setMediaTab('photos'); setActivePhotoIdx(0); }}
                className={`text-[11px] uppercase tracking-[0.22em] pb-1.5 transition-colors cursor-pointer relative ${
                  mediaTab === 'photos' ? 'text-[#F3DEA6]' : 'text-[#B2A591] hover:text-[#F5EFE4]'
                }`}
              >
                Photographs ({property.images?.gallery?.length || 1})
                {mediaTab === 'photos' && <span className="absolute bottom-0 inset-x-0 h-[1px] bg-[#D4AF6A]" />}
              </button>

              {property.images?.floorPlans?.length > 0 && (
                <button
                  onClick={() => { setMediaTab('floorPlans'); setActivePhotoIdx(0); }}
                  className={`text-[11px] uppercase tracking-[0.22em] pb-1.5 transition-colors cursor-pointer relative ${
                    mediaTab === 'floorPlans' ? 'text-[#F3DEA6]' : 'text-[#B2A591] hover:text-[#F5EFE4]'
                  }`}
                >
                  Floor Plan
                  {mediaTab === 'floorPlans' && <span className="absolute bottom-0 inset-x-0 h-[1px] bg-[#D4AF6A]" />}
                </button>
              )}
            </div>

            <span className="text-[11px] text-[#B2A591] font-light">
              {property.specs.facing} &nbsp;·&nbsp; Built {property.specs.yearBuilt}
            </span>
          </div>

          <div className="relative aspect-[16/9] rounded-[24px] overflow-hidden bg-[#110E0B] border border-[#D4AF6A]/18">
            <img
              src={currentImg}
              alt={property.title}
              onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
              className="w-full h-full object-cover transition-opacity duration-500"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`w-24 sm:w-32 aspect-[16/10] rounded-xl overflow-hidden shrink-0 border transition-all cursor-pointer ${
                    activePhotoIdx === idx
                      ? 'border-[#F3DEA6] opacity-100'
                      : 'border-transparent opacity-50 hover:opacity-85'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Airy Specifications Line */}
        <div className="py-10 border-y border-[#D4AF6A]/18 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {property.specs.bedrooms > 0 && (
            <div>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block mb-1">Configuration</span>
              <span className="font-cormorant text-2xl text-[#F5EFE4]">{property.specs.bedrooms} BHK</span>
            </div>
          )}
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block mb-1">Area</span>
            <span className="font-cormorant text-2xl text-[#F5EFE4]">
              {property.specs.sqft?.toLocaleString('en-IN')} sq.ft.
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block mb-1">Orientation</span>
            <span className="font-cormorant text-2xl text-[#F5EFE4]">
              {property.specs.facing?.split(' ')[0] || 'Open'}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block mb-1">Possession</span>
            <span className="font-cormorant text-2xl text-[#F5EFE4]">
              {POSSESSION_STATUS[property.specs.possessionStatus] || 'Immediate'}
            </span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block mb-1">RERA Ref</span>
            <span className="font-sans text-xs text-[#F3DEA6] tracking-wide block pt-1.5">
              {property.specs.reraNumber}
            </span>
          </div>
        </div>

        {/* Highlights + Calm Private Viewing Contact Panel */}
        <div className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-12">
            {property.features?.length > 0 && (
              <div className="space-y-5">
                <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF6A] font-medium">
                  Architectural Highlights
                </h2>
                <ul className="space-y-3.5">
                  {property.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[#DCD2C2] font-light leading-relaxed">
                      <Check className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-1" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {property.location?.landmarks?.length > 0 && (
              <div className="space-y-5">
                <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF6A] font-medium">
                  Nearby Landmarks
                </h2>
                <ul className="space-y-3">
                  {property.location.landmarks.map((lm, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-[#DCD2C2] font-light">
                      <MapPin className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                      <span>{lm}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Direct Contact Only — Zero Cart / Booking Engine */}
          <div className="lg:col-span-5 obsidian-glass rounded-[24px] p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF6A] font-medium block">
                Private Viewing
              </span>
              <h3 className="font-cormorant text-3xl font-light text-[#F5EFE4] leading-snug">
                Arrange a discreet walkthrough
              </h3>
              <p className="text-xs sm:text-sm text-[#B2A591] font-light leading-relaxed">
                This residence is shown strictly by private appointment. Speak directly with our advisory desk for floor plates and visit availability.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <a
                href="tel:+919820054321"
                className="btn-editorial-gold w-full"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Advisor</span>
              </a>

              <a
                href={`https://wa.me/919820054321?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-ghost w-full"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href={`mailto:concierge@vyaraestates.in?subject=${encodeURIComponent(`Private Viewing: ${property.title}`)}`}
                className="w-full py-3 inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#DCD2C2] hover:text-[#F3DEA6] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>concierge@vyaraestates.in</span>
              </a>
            </div>
          </div>
        </div>

        {/* Comparable Residences (Calm 2-Column Row) */}
        {similarProperties.length > 0 && (
          <div className="pt-16 border-t border-[#D4AF6A]/18">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF6A] font-medium block mb-3">
              Continue Exploring
            </span>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-light text-[#F5EFE4] mb-10">
              Comparable Residences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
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
