import React from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';

const CATEGORY_TABS = [
  { value: 'all', label: 'All' },
  { value: 'penthouse', label: 'Penthouses' },
  { value: 'villa', label: 'Villas' },
  { value: 'apartment', label: 'Apartments' },
  { value: 'farmhouse', label: 'Estates' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'land', label: 'Land' }
];

const CITY_OPTIONS = [
  { value: 'all', label: 'All Cities' },
  { value: 'Mumbai', label: 'Mumbai & Alibaug' },
  { value: 'Delhi', label: 'Delhi NCR' },
  { value: 'Bengaluru', label: 'Bengaluru' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pune', label: 'Pune' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Kolkata', label: 'Kolkata' },
  { value: 'Goa', label: 'Goa' }
];

export default function PropertyCatalog() {
  const {
    filteredProperties,
    selectedPropertyType,
    setSelectedPropertyType,
    selectedCity,
    setSelectedCity
  } = useStore();

  const hasFilters = selectedPropertyType !== 'all' || selectedCity !== 'all';

  return (
    <section
      id="properties"
      className="relative overflow-hidden py-24 sm:py-32 border-t border-[#D4AF6A]/15 bg-[#080706]"
    >
      {/* Full-Bleed Architectural Skyline Photo Backdrop */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/96 via-[#0A0807]/90 to-[#080706]/97 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        {/* Serene Gallery Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 text-left">
          <div>
            <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block mb-3">
              Private Portfolio
            </span>
            <h2 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-tight">
              Selected <span className="font-italiana italic text-gold-shimmer font-normal">Residences</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#B2A591] font-light max-w-sm leading-relaxed">
            View-only architectural monographs curated across India’s crown neighborhoods. Contact our desk for private dossiers.
          </p>
        </div>

        {/* Calm Underline Tabs + Minimal City Selector */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 mb-14 border-b border-[#D4AF6A]/18">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar pb-1">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedPropertyType === tab.value;
              return (
                <button
                  key={tab.value}
                  onClick={() => setSelectedPropertyType(tab.value)}
                  className={`relative py-2 text-[11px] uppercase tracking-[0.22em] whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-[#F3DEA6] font-medium' : 'text-[#B2A591] hover:text-[#F5EFE4]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D4AF6A]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:w-52 shrink-0">
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="!py-2.5 !px-4 !rounded-full !text-xs !bg-[#120F0C]/75 !border-[#D4AF6A]/25"
              aria-label="Filter by City"
            >
              {CITY_OPTIONS.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Spacious 2-Column Editorial Gallery */}
        {filteredProperties.length === 0 ? (
          <div className="py-24 text-center obsidian-surface-subtle rounded-3xl px-6">
            <h3 className="font-cormorant text-3xl font-light text-[#F5EFE4] mb-3">
              No residences in this selection
            </h3>
            <p className="text-xs sm:text-sm text-[#B2A591] font-light mb-6">
              Select another category or city corridor to continue browsing the portfolio.
            </p>
            {hasFilters && (
              <button
                onClick={() => {
                  setSelectedPropertyType('all');
                  setSelectedCity('all');
                }}
                className="btn-editorial-ghost"
              >
                Show All Residences
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
