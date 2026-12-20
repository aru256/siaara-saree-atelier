import React, { useState } from 'react';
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

  const [showAll, setShowAll] = useState(false);

  const visibleProperties = showAll ? filteredProperties : filteredProperties.slice(0, 6);
  const hasMore = filteredProperties.length > 6;
  const hasFilters = selectedPropertyType !== 'all' || selectedCity !== 'all';

  return (
    <section
      id="properties"
      className="w-full py-16 sm:py-24 bg-[#F7F3EC] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        {/* Clean Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 text-left">
          <div>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block mb-2">
              Private Portfolio
            </span>
            <h2 className="font-cormorant text-3xl sm:text-5xl font-normal text-[#191613] leading-tight">
              Selected <span className="italic">Residences</span>
            </h2>
          </div>

          <p className="text-sm text-[#6E6458] max-w-sm leading-relaxed">
            View-only residences curated across India. Tap any home to inspect photographs and floor details.
          </p>
        </div>

        {/* Mobile-Friendly Tabs + City Select */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-10 border-b border-[#E2D9C9]">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 pb-1">
            {CATEGORY_TABS.map((tab) => {
              const active = selectedPropertyType === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => {
                    setSelectedPropertyType(tab.value);
                    setShowAll(false);
                  }}
                  className={`min-h-[42px] px-4 rounded-full text-xs font-medium whitespace-nowrap transition-colors active:scale-95 cursor-pointer ${
                    active
                      ? 'bg-[#191613] text-[#FFFDFA]'
                      : 'bg-[#FFFDFA] text-[#4B433B] border border-[#E2D9C9] hover:border-[#9A7840]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="w-full sm:w-48 shrink-0">
            <select
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                setShowAll(false);
              }}
              aria-label="Filter by city"
              className="!rounded-full !text-xs !py-2.5"
            >
              {CITY_OPTIONS.map((city) => (
                <option key={city.value} value={city.value}>
                  {city.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Spacious Responsive Grid */}
        {visibleProperties.length === 0 ? (
          <div className="py-20 text-center bg-[#FFFDFA] border border-[#E2D9C9] rounded-2xl px-6">
            <h3 className="font-cormorant text-3xl text-[#191613] mb-2">
              No residences match this filter
            </h3>
            <p className="text-sm text-[#6E6458] mb-6">
              Try selecting another category or city corridor.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedPropertyType('all');
                  setSelectedCity('all');
                }}
                className="btn-outline-dark"
              >
                Show All Residences
              </button>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {visibleProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-12 text-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="btn-outline-dark"
                >
                  {showAll
                    ? 'Show Fewer'
                    : `View All ${filteredProperties.length} Residences`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
