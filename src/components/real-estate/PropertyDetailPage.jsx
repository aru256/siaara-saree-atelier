import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import {
  ALL_AMENITIES,
  PROPERTY_TYPES,
  PROPERTY_STATUS,
  POSSESSION_STATUS,
  INQUIRY_TYPES
} from '../../data/properties';
import {
  ArrowLeft, Heart, Share2, ShieldCheck, MapPin, Compass,
  Home, Building, Layers, CheckCircle2, Calendar, Phone, Mail,
  MessageCircle, Sparkles, Calculator, FileText, Tag, Check, Car
} from 'lucide-react';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=90';

export default function PropertyDetailPage() {
  const {
    properties,
    activePropertyId,
    goBackToCatalog,
    navigatePage,
    formatPrice,
    isInWishlist,
    toggleWishlist,
    addToInquiryBasket,
    inquiryBasket,
    createInquiry,
    showToast,
    user
  } = useStore();

  const property = properties.find((p) => p.id === activePropertyId) || properties[0];

  const [mediaTab, setMediaTab] = useState('photos'); // 'photos' | 'floorPlans'
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  // EMI Simulator State
  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [interestRate, setInterestRate] = useState(8.55);
  const [tenureYears, setTenureYears] = useState(15);

  // Lead / Site Visit Booking State
  const [inquiryType, setInquiryType] = useState('siteVisit');
  const [leadForm, setLeadForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    preferredDate: '',
    preferredTime: '04:30 PM (Golden Hour Inspection)',
    notes: ''
  });
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  if (!property) return null;

  const isWishlisted = isInWishlist(property.id);
  const isInBasket = inquiryBasket.some((i) => i.propertyId === property.id);
  const statusMeta = PROPERTY_STATUS[property.status] || PROPERTY_STATUS.readyToMove;
  const typeMeta = PROPERTY_TYPES[property.propertyType] || { label: 'Luxury Residence' };

  const galleryImages =
    mediaTab === 'floorPlans' && property.images?.floorPlans?.length > 0
      ? property.images.floorPlans
      : property.images?.gallery?.length > 0
      ? property.images.gallery
      : [property.images?.hero || FALLBACK_IMG];

  const currentImg = galleryImages[activePhotoIdx] || galleryImages[0] || FALLBACK_IMG;

  // Compute Monthly EMI for Sale Properties
  const emiDetails = useMemo(() => {
    const principal = property.price * (1 - downPaymentPct / 100);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyEmi = monthlyRate > 0 ? (principal * monthlyRate * factor) / (factor - 1) : principal / months;
    const totalPayable = monthlyEmi * months;
    const totalInterest = totalPayable - principal;
    return {
      principal: Math.round(principal),
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalInterest)
    };
  }, [property.price, downPaymentPct, interestRate, tenureYears]);

  // Resolved Amenity labels
  const resolvedAmenities = (property.amenities || []).map((key) => {
    const found = ALL_AMENITIES.find((a) => a.key === key);
    return found ? found.label : key;
  });

  // Similar properties
  const similarProperties = properties
    .filter((p) => p.id !== property.id)
    .sort((a, b) => {
      const aMatch = (a.location.city === property.location.city ? 2 : 0) + (a.propertyType === property.propertyType ? 1 : 0);
      const bMatch = (b.location.city === property.location.city ? 2 : 0) + (b.propertyType === property.propertyType ? 1 : 0);
      return bMatch - aMatch;
    })
    .slice(0, 3);

  const handleBookVisit = (e) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) return;
    const inq = createInquiry({
      property,
      type: inquiryType,
      customer: {
        name: leadForm.name,
        phone: leadForm.phone,
        email: leadForm.email || 'client@vyaraestates.in'
      },
      preferredDate: leadForm.preferredDate || 'Tomorrow',
      preferredTime: leadForm.preferredTime,
      notes: leadForm.notes
    });
    setSubmittedInquiry(inq);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    showToast('Property dossier link copied to clipboard', 'gold');
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] pt-4 pb-24 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb & Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#C59B51]/25 mb-6 text-xs">
          <div className="flex items-center gap-2 text-[#7C2335]">
            <button
              onClick={goBackToCatalog}
              className="flex items-center gap-1.5 text-[#58111A] font-bold hover:text-[#C59B51] transition-colors cursor-pointer bg-white px-3 py-1.5 rounded-full border border-[#C59B51]/30 shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Residences</span>
            </button>
            <span className="text-[#C59B51] font-bold">/</span>
            <span className="hidden sm:inline">{property.location.city}</span>
            <span className="hidden sm:inline text-[#C59B51] font-bold">/</span>
            <span className="font-semibold text-[#58111A] truncate max-w-[180px] sm:max-w-xs">{property.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="px-3 py-1.5 rounded-full bg-white border border-[#C59B51]/35 text-[#58111A] hover:bg-[#EFE8DA] text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#C59B51]" />
              <span className="hidden sm:inline">Share Dossier</span>
            </button>
            <button
              onClick={() => toggleWishlist(property.id)}
              className={`px-3 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                isWishlisted
                  ? 'bg-[#58111A] text-[#E4C58B] border-[#58111A]'
                  : 'bg-white text-[#58111A] border-[#C59B51]/35 hover:bg-[#EFE8DA]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Main 12-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* LEFT COLUMN (Cols 1-8): Gallery, Key Specs, EMI Simulator, Amenities */}
          <div className="lg:col-span-8 space-y-8">

            {/* Header Block */}
            <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {property.isExclusive && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#C59B51] to-[#E4C58B] text-[#2B070D] text-[10px] font-bold uppercase tracking-wider">
                    Private Off-Market Exclusive
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-[#58111A] text-[#E4C58B] text-[10px] font-semibold uppercase tracking-wider">
                  {typeMeta.label} · {property.priceType === 'rent' ? 'Executive Lease' : 'For Acquisition'}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> RERA: {property.specs.reraNumber}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="font-cormorant text-3xl sm:text-5xl font-bold text-[#58111A] leading-tight">
                    {property.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#7C2335] mt-1 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#C59B51] shrink-0" />
                    <span>{property.location.address}, {property.location.city} – {property.location.pincode}</span>
                  </p>
                </div>

                <div className="md:text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C2335] block">
                    {property.priceType === 'rent' ? 'Monthly Lease' : 'Guide Valuation'}
                  </span>
                  <div className="font-cormorant text-3xl sm:text-4xl font-bold text-[#58111A]">
                    {formatPrice(property.price)}
                    {property.priceType === 'rent' && <span className="text-sm font-normal text-[#7C2335]"> /mo</span>}
                  </div>
                  {property.pricePerSqft && property.priceType !== 'rent' && (
                    <span className="text-xs text-[#C59B51] font-semibold">
                      {formatPrice(property.pricePerSqft, { compact: false })} per sq.ft. · {statusMeta.label}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Media Stage */}
            <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-4 sm:p-5 shadow-sm space-y-4">
              {/* Switcher Tabs */}
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setMediaTab('photos');
                      setActivePhotoIdx(0);
                    }}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      mediaTab === 'photos'
                        ? 'bg-[#58111A] text-white'
                        : 'bg-[#FAF7F2] text-[#58111A] border border-[#C59B51]/30'
                    }`}
                  >
                    Residence Photographs ({property.images?.gallery?.length || 1})
                  </button>
                  {property.images?.floorPlans?.length > 0 && (
                    <button
                      onClick={() => {
                        setMediaTab('floorPlans');
                        setActivePhotoIdx(0);
                      }}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        mediaTab === 'floorPlans'
                          ? 'bg-[#58111A] text-white'
                          : 'bg-[#FAF7F2] text-[#58111A] border border-[#C59B51]/30'
                      }`}
                    >
                      Floor Plan ({property.images.floorPlans.length})
                    </button>
                  )}
                </div>

                <span className="text-[11px] text-[#7C2335] font-medium">
                  View: <strong className="text-[#58111A]">{property.specs.view}</strong>
                </span>
              </div>

              {/* Hero Image Container */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#EFE8DA] shadow-inner">
                <img
                  src={currentImg}
                  alt={property.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#2B070D]/85 backdrop-blur-md text-[#FAF7F2] px-3.5 py-1.5 rounded-full text-[11px] font-medium border border-[#C59B51]/40">
                  {property.specs.facing} · Built {property.specs.yearBuilt}
                </div>
              </div>

              {/* Thumbnails Strip */}
              {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`w-20 sm:w-24 aspect-[16/10] rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        activePhotoIdx === idx
                          ? 'border-[#58111A] scale-[1.03] shadow-md'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Key Architectural Specifications Grid */}
            <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm">
              <h2 className="font-cinzel text-sm font-bold text-[#58111A] uppercase tracking-wider mb-5 pb-3 border-b border-[#C59B51]/20">
                Architectural & Legal Specifications
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {property.specs.bedrooms > 0 && (
                  <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/20">
                    <span className="text-[10px] text-[#7C2335] uppercase font-semibold block">Configuration</span>
                    <span className="font-cormorant text-xl font-bold text-[#58111A]">
                      {property.specs.bedrooms} BHK / {property.specs.bathrooms} Bath
                    </span>
                  </div>
                )}
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/20">
                  <span className="text-[10px] text-[#7C2335] uppercase font-semibold block">Super Area</span>
                  <span className="font-cormorant text-xl font-bold text-[#58111A]">
                    {property.specs.sqft?.toLocaleString('en-IN')} Sq.Ft.
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/20">
                  <span className="text-[10px] text-[#7C2335] uppercase font-semibold block">Elevation</span>
                  <span className="font-cormorant text-xl font-bold text-[#58111A]">
                    {property.specs.unitFloor > 0
                      ? `Floor ${property.specs.unitFloor} of ${property.specs.totalFloors}`
                      : 'Freehold Parcel'}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/20">
                  <span className="text-[10px] text-[#7C2335] uppercase font-semibold block">Covered Parking</span>
                  <span className="font-cormorant text-xl font-bold text-[#58111A] flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-[#C59B51]" /> {property.specs.parking} Bays
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs pt-2 border-t border-[#C59B51]/15">
                <div className="flex justify-between py-1">
                  <span className="text-[#7C2335]">RERA Carpet Area:</span>
                  <strong className="text-[#58111A]">{property.specs.carpetArea?.toLocaleString('en-IN')} sq.ft.</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#7C2335]">Solar Orientation:</span>
                  <strong className="text-[#58111A]">{property.specs.facing}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#7C2335]">Possession Timeline:</span>
                  <strong className="text-emerald-800">{POSSESSION_STATUS[property.specs.possessionStatus] || 'Immediate'}</strong>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#7C2335]">Monthly Society CAM:</span>
                  <strong className="text-[#58111A]">
                    {property.maintenanceCharges ? `${formatPrice(property.maintenanceCharges, { compact: false })}/mo` : 'Exempt'}
                  </strong>
                </div>
              </div>
            </div>

            {/* Residence Bespoke Features */}
            {property.features?.length > 0 && (
              <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm">
                <h2 className="font-cinzel text-sm font-bold text-[#58111A] uppercase tracking-wider mb-5 pb-3 border-b border-[#C59B51]/20">
                  Signature Architectural Finishes & Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {property.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FAF7F2] border border-[#C59B51]/15">
                      <CheckCircle2 className="w-4 h-4 text-[#C59B51] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#58111A]">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Club & Estate Amenities */}
            {resolvedAmenities.length > 0 && (
              <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm">
                <h2 className="font-cinzel text-sm font-bold text-[#58111A] uppercase tracking-wider mb-5 pb-3 border-b border-[#C59B51]/20">
                  Estate Club & White-Glove Amenities
                </h2>
                <div className="flex flex-wrap gap-2">
                  {resolvedAmenities.map((label, idx) => (
                    <span
                      key={idx}
                      className="px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[#C59B51]/30 text-xs font-semibold text-[#58111A] flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3 h-3 text-[#C59B51]" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Interactive Home Loan / Mortgage Calculator (For Purchase Properties) */}
            {property.priceType === 'sale' && (
              <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#C59B51]/20">
                  <Calculator className="w-5 h-5 text-[#C59B51]" />
                  <div>
                    <h2 className="font-cinzel text-sm font-bold text-[#58111A] uppercase tracking-wider">
                      Private Banking & Mortgage EMI Estimator
                    </h2>
                    <span className="text-[11px] text-[#7C2335]">Tailored structuring via HDFC Private, Kotak Wealth & SBI Home Loans</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  {/* Sliders */}
                  <div className="md:col-span-7 space-y-4 text-xs">
                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Down Payment Reserve ({downPaymentPct}%)</span>
                        <span className="text-[#58111A]">{formatPrice(Math.round((property.price * downPaymentPct) / 100))}</span>
                      </div>
                      <input
                        type="range"
                        min="15"
                        max="75"
                        step="5"
                        value={downPaymentPct}
                        onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                        className="w-full accent-[#58111A] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Indicative Interest Rate</span>
                        <span className="text-[#58111A]">{interestRate.toFixed(2)}% p.a.</span>
                      </div>
                      <input
                        type="range"
                        min="7.5"
                        max="11.0"
                        step="0.05"
                        value={interestRate}
                        onChange={(e) => setInterestRate(Number(e.target.value))}
                        className="w-full accent-[#58111A] cursor-pointer"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between font-semibold mb-1">
                        <span>Repayment Tenure</span>
                        <span className="text-[#58111A]">{tenureYears} Years</span>
                      </div>
                      <input
                        type="range"
                        min="5"
                        max="25"
                        step="1"
                        value={tenureYears}
                        onChange={(e) => setTenureYears(Number(e.target.value))}
                        className="w-full accent-[#58111A] cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Output Summary Card */}
                  <div className="md:col-span-5 bg-[#2B070D] text-[#FAF7F2] p-5 rounded-2xl border border-[#C59B51]/40 space-y-3">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#E4C58B] block">Estimated Monthly EMI</span>
                      <span className="font-cormorant text-3xl font-bold text-white">
                        {formatPrice(emiDetails.monthlyEmi)}
                      </span>
                      <span className="text-[11px] text-[#E4C58B]/80"> / month</span>
                    </div>
                    <div className="pt-3 border-t border-white/15 space-y-1 text-[11px] text-[#FAF7F2]/80">
                      <div className="flex justify-between">
                        <span>Loan Facility:</span>
                        <strong className="text-white">{formatPrice(emiDetails.principal)}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Interest:</span>
                        <strong className="text-[#E4C58B]">{formatPrice(emiDetails.totalInterest)}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Neighbourhood Landmarks & Developer Pedigree */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {property.location?.landmarks?.length > 0 && (
                <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 shadow-sm">
                  <h3 className="font-cinzel text-xs font-bold text-[#58111A] uppercase tracking-wider mb-3">
                    Immediate Proximity
                  </h3>
                  <ul className="space-y-2 text-xs text-[#7C2335]">
                    {property.location.landmarks.map((lm, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#C59B51]" />
                        <span>{lm}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {property.developer && (
                <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 shadow-sm">
                  <h3 className="font-cinzel text-xs font-bold text-[#58111A] uppercase tracking-wider mb-3">
                    Developer Track Record
                  </h3>
                  <div className="space-y-1.5 text-xs text-[#7C2335]">
                    <div className="font-bold text-[#58111A] text-sm">{property.developer.name}</div>
                    <div>Delivered Milestones: <strong>{property.developer.projectsDelivered}+ Flagships</strong></div>
                    <div>Heritage Since: <strong>{property.developer.established}</strong> · Rating: <strong>{property.developer.rating}/5.0 ★</strong></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (Cols 9-12): Sticky Private Viewing & Dossier Booking Desk */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="bg-white rounded-3xl border border-[#C59B51]/35 p-6 shadow-xl">
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-[#C59B51]/20">
                <div className="w-10 h-10 rounded-xl bg-[#2B070D] text-[#E4C58B] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl font-bold text-[#58111A] leading-tight">
                    Private Viewing Desk
                  </h3>
                  <span className="text-[11px] text-[#7C2335]">Chauffeur Inspection · Dossier · Pricing</span>
                </div>
              </div>

              {submittedInquiry ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#C59B51] block">
                      Mandate Registered
                    </span>
                    <h4 className="font-cormorant text-2xl font-bold text-[#58111A]">
                      Ref #{submittedInquiry.inquiryId}
                    </h4>
                    <p className="text-xs text-[#7C2335] mt-1 leading-relaxed">
                      Our Senior Principal Advisor will reach out to <strong>{submittedInquiry.customer.phone}</strong> with exact unit floor plates and inspection timing.
                    </p>
                  </div>

                  <button
                    onClick={() => navigatePage('inquiries')}
                    className="btn-luxury-primary w-full !py-2.5 !text-xs cursor-pointer"
                  >
                    <span>Track My Inquiry Status →</span>
                  </button>
                  <button
                    onClick={() => setSubmittedInquiry(null)}
                    className="text-xs text-[#7C2335] underline cursor-pointer"
                  >
                    Book Another Viewing
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookVisit} className="space-y-4">
                  {/* Consultation Type Selector */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1.5">
                      Service Request
                    </label>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[
                        { id: 'siteVisit', label: 'Site Visit' },
                        { id: 'virtualTour', label: 'Virtual Tour' },
                        { id: 'brochure', label: 'Price Sheet' },
                        { id: 'priceNegotiation', label: 'Private Offer' }
                      ].map((t) => (
                        <button
                          type="button"
                          key={t.id}
                          onClick={() => setInquiryType(t.id)}
                          className={`py-2 px-2.5 rounded-xl text-[11px] font-semibold transition-all cursor-pointer ${
                            inquiryType === t.id
                              ? 'bg-[#58111A] text-white shadow-xs'
                              : 'bg-[#FAF7F2] text-[#58111A] border border-[#C59B51]/30 hover:border-[#58111A]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Kapoor"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                      Direct Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 54321"
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={leadForm.preferredDate}
                        onChange={(e) => setLeadForm({ ...leadForm, preferredDate: e.target.value })}
                        className="w-full !px-3 !py-2 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                        Time Slot
                      </label>
                      <select
                        value={leadForm.preferredTime}
                        onChange={(e) => setLeadForm({ ...leadForm, preferredTime: e.target.value })}
                        className="w-full !px-2.5 !py-2 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                      >
                        <option>10:30 AM (Morning Light)</option>
                        <option>04:30 PM (Golden Hour)</option>
                        <option>06:30 PM (Skyline Evening)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-luxury-primary w-full !py-3 !text-xs cursor-pointer shadow-lg"
                  >
                    <span>Confirm Private Request</span>
                  </button>
                </form>
              )}

              {/* Shortlist & Direct WhatsApp Row */}
              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-[#C59B51]/20">
                <button
                  onClick={() => addToInquiryBasket(property)}
                  className={`py-2 px-3 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    isInBasket
                      ? 'bg-[#C59B51] text-[#2B070D]'
                      : 'bg-[#FAF7F2] text-[#58111A] border border-[#C59B51]/35 hover:bg-[#EFE8DA]'
                  }`}
                >
                  {isInBasket ? <Check className="w-3.5 h-3.5" /> : <Tag className="w-3.5 h-3.5 text-[#C59B51]" />}
                  <span>{isInBasket ? 'Shortlisted' : 'Shortlist Tour'}</span>
                </button>

                <a
                  href={`https://wa.me/919820054321?text=${encodeURIComponent(
                    `Hello Vyara Estates Desk, I am interested in inspecting ${property.title} (${property.location.city}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Curated Residences */}
        {similarProperties.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#C59B51]/25">
            <h2 className="font-cormorant text-3xl font-bold text-[#58111A] mb-6">
              Comparable Portfolio Residences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
