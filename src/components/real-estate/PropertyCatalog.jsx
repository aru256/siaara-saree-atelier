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
  const [viewMode, setViewMode] = useState('grid');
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

  const cityCorridors = useMemo(() => {
    const groups = {};
    properties.forEach((p) => {
      const c = p.location.city;
      if (!groups[c]) groups[c] = { city: c, state: p.location.state, count: 0, minPrice: p.price, items: [] };
      groups[c].count += 1;
      if (p.priceType === 'sale' && p.price < groups[c].minPrice) groups[c].minPrice = p.price;
      groups[c].items.push(p);
    });
    return Object.values(groups);
  }, [properties]);

  const activeMapGroup = cityCorridors.find((c) => c.city === mapActiveCity) || cityCorridors[0];

  return (
    <section id="properties" className="relative overflow-hidden py-20 sm:py-28 border-t border-[#D4AF6A]/25 bg-[#090807]">
      {/* FULL-BLEED GLASS TOWER / SKYLINE ARCHITECTURAL PHOTO BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/95 via-[#0F0C0A]/86 to-[#090807]/96 pointer-events-none z-[1]" />
      <div className="absolute inset-0 arch-grid-overlay opacity-30 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">

        {/* Top Title + Search + Controls */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-6 text-left">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#18130F]/85 backdrop-blur-md text-[#F2DB9F] border border-[#D4AF6A]/45 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>RERA Audited Luxury Portfolio</span>
              </div>
              <h2 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-normal text-[#F6F1E7] leading-tight drop-shadow">
                Curated <span className="font-italiana italic text-gold-shimmer">Residences & Estates</span>
              </h2>
              <p className="text-[#D8CEC0] mt-2 text-xs sm:text-sm max-w-2xl font-light">
                Search private penthouses, courtyard villas, coastal farmhouses, and institutional land across India’s crown corridors.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Bar with Guaranteed 52px Icon Clearance */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF6A] pointer-events-none z-10" />
                <input
                  type="text"
                  placeholder="Search city, project, RERA..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ paddingLeft: '3.25rem' }}
                  className="w-full !pl-14 pr-9 py-2.5 rounded-full bg-[#14100D]/85 backdrop-blur-md border border-[#D4AF6A]/40 text-xs text-[#F6F1E7] focus:outline-none focus:border-[#F2DB9F] input-with-icon"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B9AE9C] hover:text-white p-0.5 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2">
                <div className="flex items-center gap-1 bg-[#14100D]/85 backdrop-blur-md border border-[#D4AF6A]/35 rounded-xl p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-all cursor-pointer ${
                      viewMode === 'grid' ? 'bg-[#D4AF6A] text-[#090807]' : 'text-[#D8CEC0] hover:bg-white/10'
                    }`}
                    title="Grid View"
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all cursor-pointer ${
                      viewMode === 'list' ? 'bg-[#D4AF6A] text-[#090807]' : 'text-[#D8CEC0] hover:bg-white/10'
                    }`}
                    title="Executive List View"
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                      viewMode === 'map' ? 'bg-[#D4AF6A] text-[#090807]' : 'text-[#D8CEC0] hover:bg-white/10'
                    }`}
                    title="City Corridor Explorer"
                  >
                    <MapPin className="w-4 h-4" />
                    <span className="text-[11px] font-bold hidden md:inline">Corridors</span>
                  </button>
                </div>

                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    showFilters || hasActiveFilters
                      ? 'bg-[#D4AF6A] text-[#090807]'
                      : 'bg-[#14100D]/85 backdrop-blur-md text-[#F2DB9F] border border-[#D4AF6A]/40 hover:bg-[#1F1813]'
                  }`}
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Filters</span>
                </button>
              </div>
            </div>
          </div>

          {/* Glass KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 text-left">
            <div className="obsidian-glass-soft rounded-2xl p-4 sm:p-5">
              <span className="text-[10px] uppercase tracking-widest text-[#B9AE9C] font-semibold block">Matching Mandates</span>
              <p className="font-cormorant text-3xl font-bold text-[#F6F1E7] mt-0.5">{stats.total}</p>
            </div>
            <div className="obsidian-glass-soft rounded-2xl p-4 sm:p-5">
              <span className="text-[10px] uppercase tracking-widest text-[#B9AE9C] font-semibold block">For Acquisition</span>
              <p className="font-cormorant text-3xl font-bold text-[#F6F1E7] mt-0.5">{stats.forSale}</p>
            </div>
            <div className="obsidian-glass-soft rounded-2xl p-4 sm:p-5">
              <span className="text-[10px] uppercase tracking-widest text-[#B9AE9C] font-semibold block">Diplomatic Leases</span>
              <p className="font-cormorant text-3xl font-bold text-[#F6F1E7] mt-0.5">{stats.forRent}</p>
            </div>
            <div className="obsidian-glass-soft rounded-2xl p-4 sm:p-5 border-[#D4AF6A]/40">
              <span className="text-[10px] uppercase tracking-widest text-[#F2DB9F] font-semibold block">Avg Sale Valuation</span>
              <p className="font-cormorant text-3xl font-bold text-gold-gradient mt-0.5">
                {stats.avgPrice > 0 ? formatPrice(stats.avgPrice) : '—'}
              </p>
            </div>
          </div>

          {/* Quick Asset Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {typeOptions.map((type) => {
                const isSelected = selectedPropertyType === type.value;
                return (
                  <button
                    key={type.value}
                    onClick={() => setSelectedPropertyType(type.value)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 backdrop-blur-md ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#F0D69A] to-[#C89E4F] text-[#090807] shadow-[0_0_16px_rgba(212,175,106,0.4)]'
                        : 'bg-[#171310]/75 border border-[#D4AF6A]/30 text-[#EDE5D6] hover:border-[#F2DB9F]'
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
                className="text-xs font-bold text-[#F2DB9F] hover:text-white underline cursor-pointer shrink-0"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Active Site-Visit Shortlist Callout */}
        {inquiryBasket.length > 0 && (
          <div className="mb-7 p-4 sm:p-5 rounded-2xl obsidian-glass border-[#D4AF6A]/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-full bg-[#D4AF6A]/20 border border-[#D4AF6A]/50 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-[#F2DB9F]" />
              </div>
              <div className="text-xs">
                <span className="font-bold text-[#F2DB9F] block text-sm">
                  {inquiryBasket.length} Propert{inquiryBasket.length === 1 ? 'y' : 'ies'} in Your Private Viewing Itinerary
                </span>
                <span className="text-[#D8CEC0]">
                  Bundle inspections into one complimentary chauffeur tour with our Senior Principal.
                </span>
              </div>
            </div>
            <button
              onClick={() => setShortlistOpen(true)}
              className="btn-luxury-primary !py-2 !px-5 !text-[11px] shrink-0"
            >
              <span>Book Chauffeur Tour</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Filters Panel */}
        {showFilters && (
          <div className="mb-8">
            {/* Mobile Sheet */}
            <div className="lg:hidden fixed inset-0 z-[110] flex justify-end">
              <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setShowFilters(false)} />
              <div className="relative w-[90%] max-w-md bg-[#120E0B] border-l border-[#D4AF6A]/35 z-10 shadow-2xl overflow-y-auto p-6 h-full text-left">
                <div className="flex items-center justify-between mb-6 pb-3 border-b border-[#D4AF6A]/25">
                  <h3 className="font-cinzel text-base font-bold text-[#F2DB9F] uppercase tracking-wider">
                    Refine Portfolio
                  </h3>
                  <button onClick={() => setShowFilters(false)} className="p-2 rounded-full hover:bg-white/10 text-[#F2DB9F] cursor-pointer">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} />
              </div>
            </div>

            {/* Desktop Obsidian Glass Filter Deck */}
            <div className="hidden lg:block obsidian-glass rounded-3xl p-6 text-left">
              <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#D4AF6A]/20">
                <span className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest">
                  Advanced Portfolio Filters
                </span>
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-xs text-[#D8CEC0] hover:text-[#F2DB9F] flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Hide Panel
                </button>
              </div>
              <FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} />
            </div>
          </div>
        )}

        {/* Map Corridor Explorer vs Grid / List */}
        {viewMode === 'map' ? (
          <div className="obsidian-glass rounded-3xl p-6 sm:p-8 text-left">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#D4AF6A]/20">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#D4AF6A] block">
                  India Ultra-Luxury Realty Corridors
                </span>
                <h3 className="font-cormorant text-3xl font-bold text-[#F6F1E7]">
                  Interactive City & Micro-Market Explorer
                </h3>
              </div>
              <span className="text-xs text-[#B9AE9C]">Select a corridor to inspect audited inventory</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 grid grid-cols-2 gap-3 self-start">
                {cityCorridors.map((grp) => {
                  const isActive = activeMapGroup?.city === grp.city;
                  return (
                    <button
                      key={grp.city}
                      onClick={() => setMapActiveCity(grp.city)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-br from-[#F0D69A] to-[#C89E4F] text-[#090807] border-[#FFF2CB] shadow-[0_0_24px_rgba(212,175,106,0.35)] scale-[1.02]'
                          : 'bg-[#171310]/80 text-[#F6F1E7] border-[#D4AF6A]/25 hover:border-[#F2DB9F]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <MapPin className={`w-4 h-4 ${isActive ? 'text-[#090807]' : 'text-[#D4AF6A]'}`} />
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isActive ? 'bg-[#090807]/15 text-[#090807]' : 'bg-[#D4AF6A]/20 text-[#F2DB9F]'
                        }`}>
                          {grp.count} Mandate{grp.count > 1 ? 's' : ''}
                        </span>
                      </div>
                      <h4 className="font-cinzel text-sm font-bold">{grp.city}</h4>
                      <span className={`text-[10px] block mt-0.5 ${isActive ? 'text-[#090807]/80 font-semibold' : 'text-[#B9AE9C]'}`}>
                        From {formatPrice(grp.minPrice)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 space-y-4">
                {activeMapGroup && (
                  <>
                    <div className="flex items-center justify-between">
                      <h4 className="font-cormorant text-2xl font-bold text-[#F6F1E7]">
                        {activeMapGroup.city} Corridor ({activeMapGroup.count})
                      </h4>
                      <button
                        onClick={() => {
                          setSelectedCity(activeMapGroup.city);
                          setViewMode('grid');
                        }}
                        className="text-xs font-bold text-[#F2DB9F] hover:underline cursor-pointer"
                      >
                        Filter Catalog →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {activeMapGroup.items.map((prop) => (
                        <div
                          key={prop.id}
                          onClick={() => openPropertyPage(prop.id)}
                          className="p-4 rounded-2xl bg-[#14100D]/90 border border-[#D4AF6A]/25 hover:border-[#F2DB9F] flex flex-col sm:flex-row gap-4 cursor-pointer transition-all group"
                        >
                          <img src={prop.images.hero} alt={prop.title} className="w-full sm:w-36 h-28 object-cover rounded-xl shrink-0" />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <span className="text-[10px] font-bold text-[#D4AF6A] uppercase tracking-wider">
                                {prop.location.microMarket} · {prop.specs.reraNumber}
                              </span>
                              <h5 className="font-cormorant text-xl font-bold text-[#F6F1E7] group-hover:text-[#F2DB9F] transition-colors">
                                {prop.title}
                              </h5>
                              <p className="text-xs text-[#B9AE9C] line-clamp-1">{prop.subtitle}</p>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                              <span className="font-cormorant text-xl font-bold text-gold-gradient">
                                {formatPrice(prop.price)} {prop.priceType === 'rent' ? '/ mo' : ''}
                              </span>
                              <span className="text-xs font-semibold text-[#F2DB9F] group-hover:underline">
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
              <div className="col-span-full py-20 text-center obsidian-glass rounded-3xl p-8">
                <div className="w-16 h-16 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/40 text-[#F2DB9F] flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8" />
                </div>
                <h3 className="font-cinzel text-xl font-bold text-[#F6F1E7]">No Matching Mandates</h3>
                <p className="text-xs sm:text-sm text-[#B9AE9C] mt-2 max-w-md mx-auto">
                  Adjust your city corridor, budget bracket, or search keyword to view our full private portfolio.
                </p>
                {hasActiveFilters && (
                  <button onClick={handleClearFilters} className="btn-luxury-primary mt-5 !py-2.5 !px-6 !text-xs">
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
    selectedCity,
    setSelectedCity,
    propertyFilters,
    setPropertyFilters
  } = useStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div>
        <label className="block text-[10px] uppercase tracking-widest font-bold text-[#F2DB9F] mb-2.5">City Corridor</label>
        <div className="flex flex-wrap gap-1.5">
          {cityOptions.map((city) => (
            <button
              key={city.value}
              onClick={() => setSelectedCity(city.value)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCity === city.value
                  ? 'bg-[#D4AF6A] text-[#090807]'
                  : 'bg-white/[0.06] border border-[#D4AF6A]/25 text-[#EDE5D6] hover:border-[#F2DB9F]'
              }`}
            >
              {city.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#F2DB9F] mb-2.5">Configuration (BHK)</label>
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => setPropertyFilters({ ...propertyFilters, minBeds: null, maxBeds: null })}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                !propertyFilters.minBeds && !propertyFilters.maxBeds
                  ? 'bg-[#D4AF6A] text-[#090807]'
                  : 'bg-white/[0.06] border border-[#D4AF6A]/25 text-[#EDE5D6]'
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
                    ? 'bg-[#D4AF6A] text-[#090807]'
                    : 'bg-white/[0.06] border border-[#D4AF6A]/25 text-[#EDE5D6]'
                }`}
              >
                {beds} BHK
              </button>
            ))}
            <button
              onClick={() => setPropertyFilters({ ...propertyFilters, minBeds: 5, maxBeds: null })}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                propertyFilters.minBeds === 5 && !propertyFilters.maxBeds
                  ? 'bg-[#D4AF6A] text-[#090807]'
                  : 'bg-white/[0.06] border border-[#D4AF6A]/25 text-[#EDE5D6]'
              }`}
            >
              5+ BHK
            </button>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#F2DB9F] mb-2">Transaction Type</label>
          <div className="flex flex-wrap gap-1.5">
            {priceTypeOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPropertyFilters({ ...propertyFilters, priceType: opt.value })}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  propertyFilters.priceType === opt.value
                    ? 'bg-[#D4AF6A] text-[#090807]'
                    : 'bg-white/[0.06] border border-[#D4AF6A]/25 text-[#EDE5D6]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#F2DB9F] mb-2">Budget Bracket</label>
          <div className="grid grid-cols-2 gap-2.5">
            <select
              value={propertyFilters.minPrice || ''}
              onChange={(e) => setPropertyFilters({ ...propertyFilters, minPrice: e.target.value ? parseInt(e.target.value, 10) : null })}
              className="w-full !py-2 !px-3 rounded-xl text-xs"
            >
              <option value="">Min Price</option>
              <option value="50000000">₹5 Cr+</option>
              <option value="100000000">₹10 Cr+</option>
              <option value="200000000">₹20 Cr+</option>
              <option value="300000000">₹30 Cr+</option>
            </select>
            <select
              value={propertyFilters.maxPrice || ''}
              onChange={(e) => setPropertyFilters({ ...propertyFilters, maxPrice: e.target.value ? parseInt(e.target.value, 10) : null })}
              className="w-full !py-2 !px-3 rounded-xl text-xs"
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
          <label className="block text-[10px] uppercase tracking-widest font-bold text-[#F2DB9F] mb-2">Sort Portfolio</label>
          <select
            value={propertyFilters.sortBy}
            onChange={(e) => setPropertyFilters({ ...propertyFilters, sortBy: e.target.value })}
            className="w-full !py-2 !px-3 rounded-xl text-xs"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="w-full py-2.5 rounded-xl bg-white/10 border border-[#D4AF6A]/45 text-[#F2DB9F] text-xs font-bold hover:bg-[#D4AF6A] hover:text-[#090807] transition-all cursor-pointer"
          >
            Reset All Criteria
          </button>
        )}
      </div>
    </div>
  );
}
