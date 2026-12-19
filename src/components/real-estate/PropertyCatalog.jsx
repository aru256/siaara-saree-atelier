import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import { Filter, X, Grid, MapPin, SlidersHorizontal, Building, Home, Crown, Briefcase, TreePine } from 'lucide-react';
import { PROPERTY_TYPES } from '../../data/properties';

const typeOptions = [
  { value: 'all', label: 'All Types', icon: Grid },
  { value: 'apartment', label: 'Apartments', icon: Building },
  { value: 'villa', label: 'Villas', icon: Home },
  { value: 'penthouse', label: 'Penthouses', icon: Crown },
  { value: 'land', label: 'Land/Plots', icon: MapPin },
  { value: 'commercial', label: 'Commercial', icon: Briefcase },
  { value: 'farmhouse', label: 'Farmhouses', icon: TreePine }
];

const cityOptions = [
  { value: 'all', label: 'All Cities' },
  { value: 'Mumbai', label: 'Mumbai' },
  { value: 'Delhi', label: 'Delhi NCR' },
  { value: 'Bengaluru', label: 'Bengaluru' },
  { value: 'Hyderabad', label: 'Hyderabad' },
  { value: 'Pune', label: 'Pune' },
  { value: 'Chennai', label: 'Chennai' },
  { value: 'Kolkata', label: 'Kolkata' },
  { value: 'Gurgaon', label: 'Gurgaon' },
  { value: 'Noida', label: 'Noida' },
  { value: 'Goa', label: 'Goa' },
  { value: 'Alibaug', label: 'Alibaug' }
];

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'priceAsc', label: 'Price: Low to High' },
  { value: 'priceDesc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest Listings' }
];

const priceTypeOptions = [
  { value: 'all', label: 'Buy & Rent' },
  { value: 'sale', label: 'For Sale' },
  { value: 'rent', label: 'For Rent' }
];
  const { 
    filteredProperties, 
    selectedPropertyType, 
    setSelectedPropertyType,
    selectedCity,
    setSelectedCity,
    propertyFilters,
    setPropertyFilters,
    navigatePage,
    formatPrice
  } = useStore();

  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');

  const hasActiveFilters = selectedPropertyType !== 'all' || selectedCity !== 'all' || 
    propertyFilters.minPrice || propertyFilters.maxPrice || 
    propertyFilters.minBeds || propertyFilters.maxBeds ||
    propertyFilters.priceType !== 'all';

  const stats = useMemo(() => ({
    total: filteredProperties.length,
    forSale: filteredProperties.filter(p => p.priceType === 'sale').length,
    forRent: filteredProperties.filter(p => p.priceType === 'rent').length,
    avgPrice: filteredProperties.length > 0 
      ? Math.round(filteredProperties.reduce((sum, p) => sum + p.price, 0) / filteredProperties.length)
      : 0
  }), [filteredProperties]);

  const handleClearFilters = () => {
    setSelectedPropertyType('all');
  return (
    <section id="properties" className="py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#C59B51] font-bold">Property Catalog</span>
              <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#58111A] mt-1 tracking-tight">
                Discover Your Dream Property
              </h2>
              <p className="text-[#7C2335] mt-2 text-sm sm:text-base max-w-2xl">
                Curated luxury residences across India's most prestigious addresses.
              </p>
            </div>
            
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="hidden sm:flex items-center gap-1 bg-white border border-[#C59B51]/30 rounded-xl p-1">
                <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'}`} aria-label="Grid View"><Grid className="w-5 h-5" /></button>
                <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'}`} aria-label="List View"><SlidersHorizontal className="w-5 h-5" /></button>
                <button onClick={() => setViewMode('map')} className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-[#58111A] text-white' : 'text-[#7C2335] hover:bg-[#EFE8DA]'}`} aria-label="Map View"><MapPin className="w-5 h-5" /></button>
              </div>
              
              <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all ${hasActiveFilters ? 'bg-[#58111A] text-white' : 'bg-white text-[#58111A] border border-[#C59B51]/30 hover:border-[#C59B51]'} shadow-sm`}>
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filters</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <div className="bg-white border border-[#C59B51]/20 rounded-xl p-4 sm:p-5"><span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold">Total Properties</span><p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-1">{stats.total}</p></div>
            <div className="bg-white border border-[#C59B51]/20 rounded-xl p-4 sm:p-5"><span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold">For Sale</span><p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-1">{stats.forSale}</p></div>
            <div className="bg-white border border-[#C59B51]/20 rounded-xl p-4 sm:p-5"><span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold">For Rent</span><p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-1">{stats.forRent}</p></div>
        {showFilters && (
          <div className="fixed inset-0 z-50 lg:relative lg:static lg:z-auto bg-white lg:shadow-none lg:rounded-2xl lg:border border-[#C59B51]/20">
            <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setShowFilters(false)} />
            <div className="lg:hidden fixed top-0 right-0 bottom-0 w-[90%] max-w-md bg-white z-50 shadow-2xl overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-6"><h3 className="font-cinzel text-lg font-bold text-[#58111A]">Filters</h3><button onClick={() => setShowFilters(false)} className="p-2 rounded-full hover:bg-[#EFE8DA] text-[#58111A] transition-colors"><X className="w-5 h-5" /></button></div>
              <FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} />
              {hasActiveFilters && <button onClick={handleClearFilters} className="w-full mt-6 py-3 rounded-xl bg-white border border-[#C59B51] text-[#C59B51] font-semibold hover:bg-[#EFE8DA] transition-colors">Clear All Filters</button>}
            </div>
            <div className="hidden lg:block"><FilterPanel onClear={handleClearFilters} hasActiveFilters={hasActiveFilters} /></div>
          </div>
        )}

        <div className={`${viewMode === 'list' ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6'}`}>
          {filteredProperties.length === 0 ? (
            <div className="col-span-full py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-[#EFE8DA] text-[#7C2335] flex items-center justify-center mx-auto mb-4"><Building className="w-8 h-8" /></div>
              <h3 className="font-cinzel text-xl font-bold text-[#58111A]">No Properties Found</h3>
              <p className="text-[#7C2335] mt-2">Try adjusting your filters or search criteria.</p>
              {hasActiveFilters && <button onClick={handleClearFilters} className="mt-4 px-6 py-2.5 rounded-full bg-[#58111A] hover:bg-[#3B0910] text-white text-sm font-semibold transition-colors">Clear All Filters</button>}
            </div>
          ) : (
            filteredProperties.map((property) => <PropertyCard key={property.id} property={property} variant={viewMode === 'list' ? 'list' : 'default'} />)
          )}
        </div>

        {filteredProperties.length > 12 && <div className="mt-12 text-center"><button className="btn-luxury-outline !py-3 !px-8 !text-xs">Load More Properties</button></div>}
      </div>
    </section>
  );
}

function FilterPanel({ onClear, hasActiveFilters }) {
  const { selectedPropertyType, setSelectedPropertyType, selectedCity, setSelectedCity, propertyFilters, setPropertyFilters } = useStore();

  return (
    <div className="space-y-6">
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">Property Type</label><div className="flex flex-wrap gap-2">{typeOptions.map((type) => <button key={type.value} onClick={() => setSelectedPropertyType(type.value)} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${selectedPropertyType === type.value ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51] hover:bg-[#FAF7F2]'}`}>{type.value !== 'all' && <type.icon className="w-3 h-3 inline mr-1" />}{type.label}</button>)}</div></div>
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">City</label><div className="flex flex-wrap gap-2">{cityOptions.slice(0,8).map((city) => <button key={city.value} onClick={() => setSelectedCity(city.value)} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${selectedCity === city.value ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51] hover:bg-[#FAF7F2]'}`}>{city.label}</button>)}</div></div>
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">Price Range</label><div className="grid grid-cols-2 gap-3"><div><label className="block text-[10px] text-[#7C2335] mb-1">Min Price</label><select value={propertyFilters.minPrice || ''} onChange={(e) => setPropertyFilters({...propertyFilters, minPrice: e.target.value ? parseInt(e.target.value) : null})} className="w-full px-3 py-2 rounded-xl border border-[#C59B51]/30 text-sm text-[#58111A] bg-white focus:outline-none focus:border-[#58111A]"><option value="">Any</option><option value="5000000">₹50 L+</option><option value="10000000">₹1 Cr+</option><option value="20000000">₹2 Cr+</option><option value="50000000">₹5 Cr+</option><option value="100000000">₹10 Cr+</option></select></div><div><label className="block text-[10px] text-[#7C2335] mb-1">Max Price</label><select value={propertyFilters.maxPrice || ''} onChange={(e) => setPropertyFilters({...propertyFilters, maxPrice: e.target.value ? parseInt(e.target.value) : null})} className="w-full px-3 py-2 rounded-xl border border-[#C59B51]/30 text-sm text-[#58111A] bg-white focus:outline-none focus:border-[#58111A]"><option value="">Any</option><option value="10000000">₹1 Cr</option><option value="20000000">₹2 Cr</option><option value="50000000">₹5 Cr</option><option value="100000000">₹10 Cr</option><option value="500000000">₹50 Cr</option></select></div></div></div>
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">Bedrooms</label><div className="flex flex-wrap gap-2"><button onClick={() => setPropertyFilters({...propertyFilters, minBeds: null, maxBeds: null})} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${!propertyFilters.minBeds && !propertyFilters.maxBeds ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51]'}`}>Any</button>{[1,2,3,4,5].map((beds) => <button key={beds} onClick={() => setPropertyFilters({...propertyFilters, minBeds: beds, maxBeds: beds})} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${propertyFilters.minBeds === beds && propertyFilters.maxBeds === beds ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51]'}`}>{beds} BHK</button>)}<button onClick={() => setPropertyFilters({...propertyFilters, minBeds: 5, maxBeds: null})} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${propertyFilters.minBeds === 5 && !propertyFilters.maxBeds ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51]'}`}>5+ BHK</button>}</div></div>
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">Listing Type</label><div className="flex flex-wrap gap-2">{priceTypeOptions.map((opt) => <button key={opt.value} onClick={() => setPropertyFilters({...propertyFilters, priceType: opt.value})} className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${propertyFilters.priceType === opt.value ? 'bg-[#58111A] text-white' : 'bg-white border border-[#C59B51]/30 text-[#58111A] hover:border-[#C59B51]'}`}>{opt.label}</button>)}</div></div>
      <div><label className="block text-[10px] uppercase tracking-wider font-bold text-[#58111A] mb-3">Sort By</label><select value={propertyFilters.sortBy} onChange={(e) => setPropertyFilters({...propertyFilters, sortBy: e.target.value})} className="w-full px-3 py-2 rounded-xl border border-[#C59B51]/30 text-sm text-[#58111A] bg-white focus:outline-none focus:border-[#58111A]">{sortOptions.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}</select></div>
      {hasActiveFilters && <button onClick={onClear} className="w-full py-3 rounded-xl bg-white border border-[#C59B51] text-[#C59B51] font-semibold hover:bg-[#EFE8DA] transition-colors">Clear All Filters</button>}
    </div>
  );
}
            <div className="bg-white border border-[#C59B51]/20 rounded-xl p-4 sm:p-5"><span className="text-[10px] uppercase tracking-wider text-[#7C2335] font-semibold">Avg Price</span><p className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A] mt-1">{formatPrice(stats.avgPrice)}</p></div>
          </div>
        </div>
    setSelectedCity('all');
    setPropertyFilters({
      minPrice: null,
      maxPrice: null,
      minBeds: null,
      maxBeds: null,
      priceType: 'all',
      sortBy: 'popular'
    });
  };

export default function PropertyCatalog() {