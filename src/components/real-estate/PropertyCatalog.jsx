import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import {
  Filter, X, Grid, MapPin, SlidersHorizontal, Building, Home,
  Crown, Briefcase, TreePine, Search, ShieldCheck, ArrowRight, Sparkles
} from 'lucide-react';

const typeOptions = [
  { value: 'all', label: 'All Types', icon: Grid },
  { value: 'penthouse', label: 'Penthouses', icon: Crown },
  { value: 'villa', label: 'Villas', icon: Home },
  { value: 'apartment', label: 'Apartments', icon: Building },
  { value: 'farmhouse', label: 'Farmhouses', icon: TreePine },
  { value: 'rowHouse', label: 'Row Houses', icon: Home },
  { value: 'commercial', label: 'Commercial', icon: Briefcase },
  { value: 'land', label: 'Land/Plots', icon: MapPin }
];

const cityOptions = [
  { value: 'all', label: 'All India' },
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Delhi', label: 'Delhi NCR' },
  { value: 'Bengaluru', label: 'Bengaluru' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pune', label: 'Pune' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Kolkata', label: 'Kolkata' },
  { value: 'Goa', label: 'Goa' },
  { value: 'Alibaug', label: 'Alibaug' }
];

const sortOptions = [
  { value: 'popular', label: 'Curated & Featured' },
  { value: 'priceAsc', label: 'Price: Low to High' },
  { value: 'priceDesc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Mandates' }
];

const priceTypeOptions = [
  { value: 'all', label: 'Buy & Lease' },
  { value: 'sale', label: 'For Purchase' },
  { value: 'rent', label: 'Executive Lease' }
];

export default function PropertyCatalog() {
  const {
    filteredProperties,
    properties,
    selectedPropertyType,
    setSelectedPropertyType,
    selectedCity,
    setSelectedCity,
    searchQuery,
    setSearchQuery,
    propertyFilters,
    setPropertyFilters,
    inquiryBasket,
    setShortlistOpen,
    openPropertyPage,
    formatPrice
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list' | 'map'
  const [mapActiveCity, setMapActiveCity] = useState('Mumbai');

  const hasActiveFilters =
    selectedPropertyType !== 'all' ||
    selectedCity !== 'all' ||
    searchQuery.trim() !== '' ||
    propertyFilters.minPrice ||
    propertyFilters.maxPrice ||
    propertyFilters.minBeds ||
    propertyFilters.maxBeds ||
    propertyFilters.status !== 'all' ||
    propertyFilters.priceType !== 'all';

  const stats = useMemo(() => {
    const saleList = filteredProperties.filter((p) => p.priceType === 'sale');
    const avgSale =
      saleList.length > 0
        ? Math.round(saleList.reduce((sum, p) => sum + p.price, 0) / saleList.length)
        : 0;
    return {
      total: filteredProperties.length,
      forSale: saleList.length,
      forRent: filteredProperties.filter((p) => p.priceType === 'rent').length,
      avgPrice: avgSale
    };
  }, [filteredProperties]);

  const handleClearFilters = () => {
    setSelectedPropertyType('all');
    setSelectedCity('all');
    setSearchQuery('');
    setPropertyFilters({
      minPrice: null,
      maxPrice: null,
      minBeds: null,
      maxBeds: null,
      priceType: 'all',
      status: 'all',
      sortBy: 'popular'
    });
  };

  // Grouped portfolio cities for interactive Corridor Map View
  const cityCorridors = useMemo(() => {
    const groups = {};
    properties.forEach((p) => {
      const c = p.location.city;
      if (!groups[c]) {
        groups[c] = {
          city: c,
          state: p.location.state,
          count: 0,
          minPrice: p.price,
          items: []
        };
      }
      groups[c].count += 1;
      if (p.priceType === 'sale' && p.price < groups[c].minPrice) {
        groups[c].minPrice = p.price;
      }
      groups[c].items.push(p);
    });
    return Object.values(groups);
  }, [properties]);

  const activeMapGroup =
    cityCorridors.find((c) => c.city === mapActiveCity) || cityCorridors[0];

  return (
    <section id="properties" className="py-16 sm:py-24 bg-[#FAF7F2] border-t border-[#C59B51]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">

        {/* Top Title + Search + Controls */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-6 text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/30 text-[10px] font-semibold uppercase tracking-widest mb-2.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C59B51]" />
                <span>RERA Verified Luxury Portfolio</span>
              </div>
              <h2 className="font-cormorant text-4xl sm:text-5xl font-normal text-[#58111A] leading-tight">
                Curated <span className="font-italiana italic text-gold-gradient">Residences & Estates</span>
              </h2>
              <p className="text-[#7C2335] mt-1.5 text-xs sm:text-sm max-w-2xl font-light">
                Search private penthouses, freestanding villas, and institutional land across India's flagship corridors.
              </p>
            </div>

            {/* Instant Search Bar + View Switchers + Filters Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Instant Search Input with generous 52px left padding */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#7C2335]/70 pointer-events-none z-10" />
                <input
                  type="text"
                  placeholder="Search city, project, RERA..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '3.25rem' }}
                  className="w-full !pl-14 pr-9 py-2.5 rounded-full border border-[#C59B51]/40 bg-white text-xs text-[#58111A] placeholder-[#7C2335]/60 focus:outline-none focus:border-[#58111A] transition-all input-with-icon"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C2335]/60 hover:text-[#58111A] p-0.5 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                {/* View Mode Toggle: Grid | List | Map */}
                <div className="flex items-center gap-1 bg-white border border-[#C59B51]/30 rounded-xl p-1 shadow-2xs">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all cursor-pointer ${
                      viewMode === 'grid' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'
                    }`}
                    title="Grid View"
                    aria-label="Grid View"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all cursor-pointer ${
                      viewMode === 'list' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'
                    }`}
                    title="Executive List View"
                    aria-label="List View"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      viewMode === 'map' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'
                    }`}
                    title="City Corridor Map Explorer"
                    aria-label="Map View"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="text-[11px] font-semibold hidden md:inline">Corridors</span>
                  </button>
                </div>

                {/* Filters Button */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer shadow-sm ${
                    showFilters || hasActiveFilters
                      ? 'bg-[#58111A] text-white'
                      : 'bg-white text-[#58111A] border border-[#C59B51]/35 hover:border-[#C59B51]'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* 4 Portfolio KPI Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 text-left">
            <div className="bg-white border border-[#C59B51]/25 rounded-2xl p-4 shadow-2xs">
              <span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold block">Matching Mandates</span>
              <p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-0.5">{stats.total}</p>
            </div>
            <div className="bg-white border border-[#C59B51]/25 rounded-2xl p-4 shadow-2xs">
              <span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold block">For Acquisition</span>
              <p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-0.5">{stats.forSale}</p>
            </div>
            <div className="bg-white border border-[#C59B51]/25 rounded-2xl p-4 shadow-2xs">
              <span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold block">Diplomatic Leases</span>
              <p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-0.5">{stats.forRent}</p>
            </div>
            <div className="bg-white border border-[#C59B51]/25 rounded-2xl p-4 shadow-2xs">
              <span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold block">Avg Sale Valuation</span>
              <p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#C59B51] mt-0.5">
                {stats.avgPrice > 0 ? formatPrice(stats.avgPrice) : '—'}
              </p>
            </div>
          </div>

          {/* Quick Category Pills Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {typeOptions.map((type) => {
                const isSelected = selectedPropertyType === type.value;
                return (
                  <button
                    key={type.value}
                    onClick={() => setSelectedPropertyType(type.value)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#58111A] text-[#E4C58B] shadow-sm'
                        : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:bg-[#EFE8DA]'
                    }`}
                  >
                    <type.icon className="w-3 h-3" />
                    <span>{type.label}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-xs font-bold text-[#7C2335] hover:text-[#58111A] underline cursor-pointer shrink-0"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Site-Visit Shortlist Callout */}
        {inquiryBasket.length > 0 && (
          <div className="mb-6 p-4 rounded-2xl bg-[#2B070D] text-[#FAF7F2] border border-[#C59B51]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-full bg-[#58111A] border border-[#C59B51]/40 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#E4C58B]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#E4C58B] block">
                  {inquiryBasket.length} Propert{inquiryBasket.length === 1 ? 'y' : 'ies'} in Your Private Viewing Itinerary
                </span>
                <span className="text-[#FAF7F2]/75">
                  Bundle site visits into a single chauffeur tour with our Senior Advisor.
                </span>
              </div>
            </div>
            <button
              onClick={() => setShortlistOpen(true)}
              className="px-4 py-2 rounded-full bg-[#E4C58B] hover:bg-white text-[#2B070D] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <span>Book Chauffeur Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filter Panel (Desktop Inline Card / Mobile Slide-Over) */}
        {showFilters && (
          <div className="mb-8">
            {/* Mobile Drawer */}
            <div className="lg:hidden fixed inset-0 z-[110] flex justify-end">
              <div className="fixed inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setShowFilters(false)} />
              <div className="relative w-[90%] max-w-md bg-white z-10 shadow-2xl overflow-y-auto p-6 h-full text-left">
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#C59B51]/20">
                  <h3 className="font-cinzel text-base font-bold text-[#58111A] uppercase tracking-wider">
                    Refine Portfolio
                  </h3>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="p-2 rounded-full hover:bg-[#EFE8DA] text-[#58111A] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} />
              </div>
            </div>

            {/* Desktop Expanded Filter Panel */}
            <div className="hidden lg:block bg-white rounded-3xl border border-[#C59B51]/30 p-6 shadow-sm text-left">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#C59B51]/15">
                <span className="font-cinzel text-xs font-bold text-[#58111A] uppercase tracking-wider">
                  Advanced Portfolio Filters
                </span>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-xs text-[#7C2335] hover:text-[#58111A] flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Hide Panel
                </button>
              </div>
              <FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} />
            </div>
          </div>
        )}

        {/* VIEW MODE: CORRIDOR MAP EXPLORER vs GRID / LIST */}
        {viewMode === 'map' ? (
          <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#C59B51]/20">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C59B51] block">
                  India Ultra-Luxury Realty Corridors
                </span>
                <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A]">
                  Interactive City & Micro-Market Explorer
                </h3>
              </div>
              <span className="text-xs text-[#7C2335]">Select a city hub to inspect verified inventory</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left: Corridor City Nodes */}
              <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 self-start">
                {cityCorridors.map((grp) => {
                  const isActive = activeMapGroup?.city === grp.city;
                  return (
                    <button
                      key={grp.city}
                      onClick={() => setMapActiveCity(grp.city)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#2B070D] text-[#FAF7F2] border-[#C59B51] shadow-lg scale-[1.02]'
                          : 'bg-[#FAF7F2] text-[#58111A] border-[#C59B51]/25 hover:border-[#C59B51]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <MapPin className={`w-4 h-4 ${isActive ? 'text-[#E4C58B]' : 'text-[#C59B51]'}`} />
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-[#E4C58B] text-[#2B070D]' : 'bg-[#58111A]/10 text-[#58111A]'
                        }`}>
                          {grp.count} Mandate{grp.count > 1 ? 's' : ''}
                        </span>
                      </div>
                      <h4 className="font-cinzel text-sm font-bold">{grp.city}</h4>
                      <span className={`text-[10px] block mt-0.5 ${isActive ? 'text-[#E4C58B]/80' : 'text-[#7C2335]'}`}>
                        From {formatPrice(grp.minPrice)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right: Selected City Residences */}
              <div className="lg:col-span-7 space-y-4">
                {activeMapGroup && (
                  <>
                    <div className="flex items-center justify-between">
                      <h4 className="font-cormorant text-2xl font-bold text-[#58111A]">
                        {activeMapGroup.city} Corridor Highlights ({activeMapGroup.count})
                      </h4>
                      <button
                        onClick={() => {
                          setSelectedCity(activeMapGroup.city);
                          setViewMode('grid');
                        }}
                        className="text-xs font-bold text-[#C59B51] hover:underline cursor-pointer"
                      >
                        Filter Entire Catalog →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {activeMapGroup.items.map((prop) => (
                        <div
                          key={prop.id}
                          onClick={() => openPropertyPage(prop.id)}
                          className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/25 hover:border-[#58111A] flex flex-col sm:flex-row gap-4 cursor-pointer transition-all group"
                        >
                          <img
                            src={prop.images.hero}
                            alt={prop.title}
                            className="w-full sm:w-36 h-28 object-cover rounded-xl shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] font-bold text-[#C59B51] uppercase tracking-wider">
                                {prop.location.microMarket} · {prop.specs.reraNumber}
                              </span>
                              <h5 className="font-cormorant text-xl font-bold text-[#58111A] group-hover:text-[#C59B51] transition-colors">
                                {prop.title}
                              </h5>
                              <p className="text-xs text-[#7C2335] line-clamp-1">{prop.subtitle}</p>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                              <span className="font-cormorant text-lg font-bold text-[#58111A]">
                                {formatPrice(prop.price)} {prop.priceType === 'rent' ? '/ mo' : ''}
                              </span>
                              <span className="text-xs font-semibold text-[#58111A] group-hover:underline">
                                Inspect Dossier →
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div
            className={
              viewMode === 'list'
                ? 'space-y-5'
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
            }
          >
            {filteredProperties.length === 0 ? (
              <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-[#C59B51]/25 p-8">
                <div className="w-16 h-16 rounded-full bg-[#EFE8DA] text-[#7C2335] flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8" />
                </div>
                <h3 className="font-cinzel text-xl font-bold text-[#58111A]">
                  No Matching Mandates Found
                </h3>
                <p className="text-xs sm:text-sm text-[#7C2335] mt-2 max-w-md mx-auto">
                  Try widening your budget, city corridor, or search keywords to explore our full private portfolio.
                </p>
                {hasActiveFilters && (
                  <button
                    onClick={handleClearFilters}
                    className="mt-5 px-6 py-2.5 rounded-full bg-[#58111A] hover:bg-[#3B0910] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              filteredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  variant={viewMode === 'list' ? 'list' : 'default'}
                />
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function FilterPanel({ onClear, hasActiveFilters }) {
  const {
    selectedPropertyType,
    setSelectedPropertyType,
    selectedCity,
    setSelectedCity,
    propertyFilters,
    setPropertyFilters
  } = useStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* City */}
      <div>
        <label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-2.5">
          City Corridor
        </label>
        <div className="flex flex-wrap gap-1.5">
          {cityOptions.map((city) => (
            <button
              key={city.value}
              onClick={() => setSelectedCity(city.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCity === city.value
                  ? 'bg-[#58111A] text-white'
                  : 'bg-[#FAF7F2] border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51]'
              }`}
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bedrooms & Listing Type */}
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-2.5">
            Configuration (BHK)
          </label>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setPropertyFilters({ ...propertyFilters, minBeds: null, maxBeds: null })}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                !propertyFilters.minBeds && !propertyFilters.maxBeds
                  ? 'bg-[#58111A] text-white'
                  : 'bg-[#FAF7F2] border border-[#C59B51]/30 text-[#58111A]'
              }`}
            >
              Any
            </button>
            {[3, 4, 5].map((beds) => (
              <button
                key={beds}
                onClick={() => setPropertyFilters({ ...propertyFilters, minBeds: beds, maxBeds: beds })}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  propertyFilters.minBeds === beds && propertyFilters.maxBeds === beds
                    ? 'bg-[#58111A] text-white'
                    : 'bg-[#FAF7F2] border border-[#C59B51]/30 text-[#58111A]'
                }`}
              >
                {beds} BHK
              </button>
            ))}
            <button
              onClick={() => setPropertyFilters({ ...propertyFilters, minBeds: 5, maxBeds: null })}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                propertyFilters.minBeds === 5 && !propertyFilters.maxBeds
                  ? 'bg-[#58111A] text-white'
                  : 'bg-[#FAF7F2] border border-[#C59B51]/30 text-[#58111A]'
              }`}
            >
              5+ BHK
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-2">
            Transaction Type
          </label>
          <div className="flex flex-wrap gap-1.5">
            {priceTypeOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPropertyFilters({ ...propertyFilters, priceType: opt.value })}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  propertyFilters.priceType === opt.value
                    ? 'bg-[#58111A] text-white'
                    : 'bg-[#FAF7F2] border border-[#C59B51]/30 text-[#58111A]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Price Range & Sort */}
      <div className="space-y-4">
        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-2">
            Budget Bracket
          </label>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={propertyFilters.minPrice || ''}
              onChange={(e) =>
                setPropertyFilters({
                  ...propertyFilters,
                  minPrice: e.target.value ? parseInt(e.target.value, 10) : null
                })
              }
              className="w-full !py-2 !px-3 rounded-xl border border-[#C59B51]/30 text-xs text-[#58111A] bg-white"
            >
              <option value="">Min Price</option>
              <option value="50000000">₹5 Cr+</option>
              <option value="100000000">₹10 Cr+</option>
              <option value="200000000">₹20 Cr+</option>
              <option value="300000000">₹30 Cr+</option>
            </select>
            <select
              value={propertyFilters.maxPrice || ''}
              onChange={(e) =>
                setPropertyFilters({
                  ...propertyFilters,
                  maxPrice: e.target.value ? parseInt(e.target.value, 10) : null
                })
              }
              className="w-full !py-2 !px-3 rounded-xl border border-[#C59B51]/30 text-xs text-[#58111A] bg-white"
            >
              <option value="">Max Price</option>
              <option value="150000000">Up to ₹15 Cr</option>
              <option value="250000000">Up to ₹25 Cr</option>
              <option value="400000000">Up to ₹40 Cr</option>
              <option value="700000000">Up to ₹70 Cr</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-2">
            Sort Portfolio
          </label>
          <select
            value={propertyFilters.sortBy}
            onChange={(e) => setPropertyFilters({ ...propertyFilters, sortBy: e.target.value })}
            className="w-full !py-2 !px-3 rounded-xl border border-[#C59B51]/30 text-xs text-[#58111A] bg-white"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="w-full py-2.5 rounded-xl bg-[#FAF7F2] border border-[#C59B51] text-[#58111A] text-xs font-bold hover:bg-[#EFE8DA] transition-colors cursor-pointer"
          >
            Reset All Criteria
          </button>
        )}
      </div>
    </div>
  );
}
