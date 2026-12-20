import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import PropertyCard from './PropertyCard';
import { ALL_AMENITIES, PROPERTY_TYPES, PROPERTY_STATUS, POSSESSION_STATUS } from '../../data/properties';
import {
  ArrowLeft, Heart, Share2, ShieldCheck, MapPin, CheckCircle2, Calendar,
  MessageCircle, Sparkles, Calculator, Tag, Check, Car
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
  const [mediaTab, setMediaTab] = useState('photos');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  const [downPaymentPct, setDownPaymentPct] = useState(25);
  const [interestRate, setInterestRate] = useState(8.55);
  const [tenureYears, setTenureYears] = useState(15);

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

  const emiDetails = useMemo(() => {
    const principal = property.price * (1 - downPaymentPct / 100);
    const monthlyRate = interestRate / 12 / 100;
    const months = tenureYears * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const monthlyEmi = monthlyRate > 0 ? (principal * monthlyRate * factor) / (factor - 1) : principal / months;
    const totalPayable = monthlyEmi * months;
    return {
      principal: Math.round(principal),
      monthlyEmi: Math.round(monthlyEmi),
      totalInterest: Math.round(totalPayable - principal)
    };
  }, [property.price, downPaymentPct, interestRate, tenureYears]);

  const resolvedAmenities = (property.amenities || []).map((key) => {
    const found = ALL_AMENITIES.find((a) => a.key === key);
    return found ? found.label : key;
  });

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
      customer: { name: leadForm.name, phone: leadForm.phone, email: leadForm.email || 'client@vyaraestates.in' },
      preferredDate: leadForm.preferredDate || 'Tomorrow',
      preferredTime: leadForm.preferredTime,
      notes: leadForm.notes
    });
    setSubmittedInquiry(inq);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Property dossier link copied to clipboard', 'gold');
  };

  return (
    <div className="relative min-h-screen bg-[#090807] text-[#F6F1E7] pt-4 pb-24 text-left overflow-hidden">
      {/* FULL-BLEED PROPERTY HERO AMBIENT BACKGROUND */}
      <div
        className="section-photo-layer"
        style={{ backgroundImage: `url('${property.images?.hero || FALLBACK_IMG}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/88 via-[#0C0907]/90 to-[#090807]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#D4AF6A]/25 mb-6 text-xs">
          <div className="flex items-center gap-2 text-[#B9AE9C]">
            <button
              onClick={goBackToCatalog}
              className="flex items-center gap-1.5 text-[#F2DB9F] font-bold hover:text-white transition-colors cursor-pointer bg-[#14100D]/80 px-3.5 py-1.5 rounded-full border border-[#D4AF6A]/40"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Residences</span>
            </button>
            <span className="text-[#D4AF6A] font-bold">/</span>
            <span className="hidden sm:inline">{property.location.city}</span>
            <span className="hidden sm:inline text-[#D4AF6A] font-bold">/</span>
            <span className="font-semibold text-[#F6F1E7] truncate max-w-[180px] sm:max-w-xs">{property.title}</span>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={handleShare} className="px-3.5 py-1.5 rounded-full bg-[#14100D]/80 border border-[#D4AF6A]/35 text-[#F6F1E7] hover:border-[#F2DB9F] text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer">
              <Share2 className="w-3.5 h-3.5 text-[#D4AF6A]" />
              <span className="hidden sm:inline">Share Dossier</span>
            </button>
            <button
              onClick={() => toggleWishlist(property.id)}
              className={`px-3.5 py-1.5 rounded-full border text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                isWishlisted ? 'bg-[#D4AF6A] text-[#090807] border-[#F2DB9F]' : 'bg-[#14100D]/80 text-[#F6F1E7] border-[#D4AF6A]/35 hover:border-[#F2DB9F]'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
              <span>{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            <div className="obsidian-glass rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {property.isExclusive && (
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#F0D69A] to-[#C89E4F] text-[#090807] text-[10px] font-bold uppercase tracking-wider">
                    Private Off-Market Exclusive
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-white/10 text-[#F2DB9F] border border-[#D4AF6A]/35 text-[10px] font-semibold uppercase tracking-wider">
                  {typeMeta.label} · {property.priceType === 'rent' ? 'Executive Lease' : 'For Acquisition'}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-200 border border-emerald-400/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> RERA: {property.specs.reraNumber}
                </span>
              </div>

              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="font-cormorant text-4xl sm:text-5xl font-bold text-[#F6F1E7] leading-tight">
                    {property.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-[#D8CEC0] mt-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#D4AF6A] shrink-0" />
                    <span>{property.location.address}, {property.location.city} – {property.location.pincode}</span>
                  </p>
                </div>

                <div className="md:text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#B9AE9C] block">
                    {property.priceType === 'rent' ? 'Monthly Lease' : 'Guide Valuation'}
                  </span>
                  <div className="font-cormorant text-3xl sm:text-4xl font-bold text-gold-shimmer">
                    {formatPrice(property.price)}
                    {property.priceType === 'rent' && <span className="text-sm font-normal text-[#B9AE9C]"> /mo</span>}
                  </div>
                  {property.pricePerSqft && property.priceType !== 'rent' && (
                    <span className="text-xs text-[#F2DB9F] font-semibold">
                      {formatPrice(property.pricePerSqft, { compact: false })}/sq.ft. · {statusMeta.label}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Media Gallery */}
            <div className="obsidian-glass rounded-3xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => { setMediaTab('photos'); setActivePhotoIdx(0); }}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      mediaTab === 'photos' ? 'bg-[#D4AF6A] text-[#090807]' : 'bg-white/[0.06] text-[#EDE5D6] border border-[#D4AF6A]/30'
                    }`}
                  >
                    Photographs ({property.images?.gallery?.length || 1})
                  </button>
                  {property.images?.floorPlans?.length > 0 && (
                    <button
                      onClick={() => { setMediaTab('floorPlans'); setActivePhotoIdx(0); }}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        mediaTab === 'floorPlans' ? 'bg-[#D4AF6A] text-[#090807]' : 'bg-white/[0.06] text-[#EDE5D6] border border-[#D4AF6A]/30'
                      }`}
                    >
                      Floor Plan ({property.images.floorPlans.length})
                    </button>
                  )}
                </div>
                <span className="text-[11px] text-[#B9AE9C]">
                  View: <strong className="text-[#F2DB9F]">{property.specs.view}</strong>
                </span>
              </div>

              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#0E0B09] border border-[#D4AF6A]/25">
                <img
                  src={currentImg}
                  alt={property.title}
                  onError={(e) => { e.currentTarget.src = FALLBACK_IMG; }}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute bottom-3 left-3 bg-[#090807]/85 backdrop-blur-md text-[#F2DB9F] px-3.5 py-1.5 rounded-full text-[11px] font-medium border border-[#D4AF6A]/45">
                  {property.specs.facing} · Built {property.specs.yearBuilt}
                </div>
              </div>

              {galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-1">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`w-20 sm:w-24 aspect-[16/10] rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        activePhotoIdx === idx ? 'border-[#F2DB9F] scale-[1.03] shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specs */}
            <div className="obsidian-glass rounded-3xl p-6 sm:p-8">
              <h2 className="font-cinzel text-sm font-bold text-[#F2DB9F] uppercase tracking-widest mb-5 pb-3 border-b border-[#D4AF6A]/20">
                Architectural & Legal Specifications
              </h2>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {property.specs.bedrooms > 0 && (
                  <div className="p-3.5 rounded-2xl bg-black/35 border border-[#D4AF6A]/20">
                    <span className="text-[10px] text-[#B9AE9C] uppercase font-semibold block">Configuration</span>
                    <span className="font-cormorant text-xl font-bold text-[#F6F1E7]">{property.specs.bedrooms} BHK / {property.specs.bathrooms} Bath</span>
                  </div>
                )}
                <div className="p-3.5 rounded-2xl bg-black/35 border border-[#D4AF6A]/20">
                  <span className="text-[10px] text-[#B9AE9C] uppercase font-semibold block">Super Area</span>
                  <span className="font-cormorant text-xl font-bold text-[#F6F1E7]">{property.specs.sqft?.toLocaleString('en-IN')} Sq.Ft.</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/35 border border-[#D4AF6A]/20">
                  <span className="text-[10px] text-[#B9AE9C] uppercase font-semibold block">Elevation</span>
                  <span className="font-cormorant text-xl font-bold text-[#F6F1E7]">
                    {property.specs.unitFloor > 0 ? `Fl ${property.specs.unitFloor} / ${property.specs.totalFloors}` : 'Freehold Parcel'}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/35 border border-[#D4AF6A]/20">
                  <span className="text-[10px] text-[#B9AE9C] uppercase font-semibold block">Parking</span>
                  <span className="font-cormorant text-xl font-bold text-[#F6F1E7] flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-[#D4AF6A]" /> {property.specs.parking} Bays
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-xs pt-2 border-t border-[#D4AF6A]/15">
                <div className="flex justify-between py-1"><span className="text-[#B9AE9C]">RERA Carpet Area:</span><strong className="text-[#F6F1E7]">{property.specs.carpetArea?.toLocaleString('en-IN')} sq.ft.</strong></div>
                <div className="flex justify-between py-1"><span className="text-[#B9AE9C]">Solar Orientation:</span><strong className="text-[#F6F1E7]">{property.specs.facing}</strong></div>
                <div className="flex justify-between py-1"><span className="text-[#B9AE9C]">Possession Timeline:</span><strong className="text-emerald-300">{POSSESSION_STATUS[property.specs.possessionStatus] || 'Immediate'}</strong></div>
                <div className="flex justify-between py-1"><span className="text-[#B9AE9C]">Monthly Society CAM:</span><strong className="text-[#F6F1E7]">{property.maintenanceCharges ? `${formatPrice(property.maintenanceCharges, { compact: false })}/mo` : 'Exempt'}</strong></div>
              </div>
            </div>

            {/* Highlights */}
            {property.features?.length > 0 && (
              <div className="obsidian-glass rounded-3xl p-6 sm:p-8">
                <h2 className="font-cinzel text-sm font-bold text-[#F2DB9F] uppercase tracking-widest mb-5 pb-3 border-b border-[#D4AF6A]/20">
                  Signature Architectural Finishes & Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {property.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-black/30 border border-[#D4AF6A]/18">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#EDE5D6]">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Amenities */}
            {resolvedAmenities.length > 0 && (
              <div className="obsidian-glass rounded-3xl p-6 sm:p-8">
                <h2 className="font-cinzel text-sm font-bold text-[#F2DB9F] uppercase tracking-widest mb-5 pb-3 border-b border-[#D4AF6A]/20">
                  Estate Club & White-Glove Amenities
                </h2>
                <div className="flex flex-wrap gap-2">
                  {resolvedAmenities.map((label, idx) => (
                    <span key={idx} className="px-3.5 py-2 rounded-full bg-white/[0.05] border border-[#D4AF6A]/25 text-xs font-semibold text-[#F6F1E7] flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-[#D4AF6A]" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Mortgage EMI Estimator */}
            {property.priceType === 'sale' && (
              <div className="obsidian-glass rounded-3xl p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#D4AF6A]/20">
                  <Calculator className="w-5 h-5 text-[#D4AF6A]" />
                  <div>
                    <h2 className="font-cinzel text-sm font-bold text-[#F2DB9F] uppercase tracking-widest">
                      Private Banking & Mortgage EMI Estimator
                    </h2>
                    <span className="text-[11px] text-[#B9AE9C]">Tailored structuring via HDFC Private, Kotak Wealth & SBI Home Loans</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                  <div className="md:col-span-7 space-y-5 text-xs text-[#DFD6C7]">
                    <div>
                      <div className="flex justify-between font-semibold mb-2">
                        <span>Down Payment Reserve ({downPaymentPct}%)</span>
                        <span className="text-[#F2DB9F]">{formatPrice(Math.round((property.price * downPaymentPct) / 100))}</span>
                      </div>
                      <input type="range" min="15" max="75" step="5" value={downPaymentPct} onChange={(e) => setDownPaymentPct(Number(e.target.value))} />
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold mb-2">
                        <span>Indicative Interest Rate</span>
                        <span className="text-[#F2DB9F]">{interestRate.toFixed(2)}% p.a.</span>
                      </div>
                      <input type="range" min="7.5" max="11.0" step="0.05" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold mb-2">
                        <span>Repayment Tenure</span>
                        <span className="text-[#F2DB9F]">{tenureYears} Years</span>
                      </div>
                      <input type="range" min="5" max="25" step="1" value={tenureYears} onChange={(e) => setTenureYears(Number(e.target.value))} />
                    </div>
                  </div>

                  <div className="md:col-span-5 bg-gradient-to-br from-[#231B14] to-[#0D0A08] p-6 rounded-2xl border border-[#D4AF6A]/45 space-y-3 shadow-2xl">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#F2DB9F] block">Estimated Monthly EMI</span>
                      <span className="font-cormorant text-4xl font-bold text-gold-shimmer">{formatPrice(emiDetails.monthlyEmi)}</span>
                      <span className="text-[11px] text-[#B9AE9C]"> / month</span>
                    </div>
                    <div className="pt-3 border-t border-[#D4AF6A]/20 space-y-1 text-[11px] text-[#D8CEC0]">
                      <div className="flex justify-between"><span>Loan Facility:</span><strong className="text-[#F6F1E7]">{formatPrice(emiDetails.principal)}</strong></div>
                      <div className="flex justify-between"><span>Total Interest:</span><strong className="text-[#F2DB9F]">{formatPrice(emiDetails.totalInterest)}</strong></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Landmarks & Developer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {property.location?.landmarks?.length > 0 && (
                <div className="obsidian-glass rounded-3xl p-6">
                  <h3 className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest mb-3">Immediate Proximity</h3>
                  <ul className="space-y-2 text-xs text-[#DFD6C7]">
                    {property.location.landmarks.map((lm, i) => (
                      <li key={i} className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#D4AF6A]" /><span>{lm}</span></li>
                    ))}
                  </ul>
                </div>
              )}

              {property.developer && (
                <div className="obsidian-glass rounded-3xl p-6">
                  <h3 className="font-cinzel text-xs font-bold text-[#F2DB9F] uppercase tracking-widest mb-3">Developer Track Record</h3>
                  <div className="space-y-1.5 text-xs text-[#DFD6C7]">
                    <div className="font-bold text-[#F6F1E7] text-sm">{property.developer.name}</div>
                    <div>Delivered Milestones: <strong className="text-[#F2DB9F]">{property.developer.projectsDelivered}+ Flagships</strong></div>
                    <div>Heritage Since: <strong>{property.developer.established}</strong> · Rating: <strong className="text-[#F2DB9F]">{property.developer.rating}/5.0 ★</strong></div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT STICKY DESK */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="obsidian-glass rounded-3xl p-6 border-[#D4AF6A]/40">
              <div className="flex items-center gap-3 mb-5 pb-3 border-b border-[#D4AF6A]/20">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F0D69A] to-[#A67C33] text-[#090807] flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-cormorant text-2xl font-bold text-[#F6F1E7] leading-tight">Private Viewing Desk</h3>
                  <span className="text-[11px] text-[#B9AE9C]">Chauffeur Inspection · Dossier · Pricing</span>
                </div>
              </div>

              {submittedInquiry ? (
                <div className="py-4 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-950/90 border border-emerald-400/50 text-emerald-300 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF6A] block">Mandate Registered</span>
                    <h4 className="font-cormorant text-2xl font-bold text-[#F6F1E7]">Ref #{submittedInquiry.inquiryId}</h4>
                    <p className="text-xs text-[#DFD6C7] mt-1 leading-relaxed">
                      Our Senior Principal Advisor will reach out to <strong>{submittedInquiry.customer.phone}</strong> with floor plates and inspection timing.
                    </p>
                  </div>
                  <button onClick={() => navigatePage('inquiries')} className="btn-luxury-primary w-full !py-2.5 !text-xs">
                    Track My Inquiry Status →
                  </button>
                  <button onClick={() => setSubmittedInquiry(null)} className="text-xs text-[#B9AE9C] underline cursor-pointer">
                    Book Another Viewing
                  </button>
                </div>
              ) : (
                <form onSubmit={handleBookVisit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-widest mb-1.5">Service Request</label>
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
                              ? 'bg-[#D4AF6A] text-[#090807]'
                              : 'bg-white/[0.06] text-[#EDE5D6] border border-[#D4AF6A]/25 hover:border-[#F2DB9F]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-widest mb-1">Full Name *</label>
                    <input type="text" required placeholder="e.g. Vikramaditya Kapoor" value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-widest mb-1">Direct Mobile / WhatsApp *</label>
                    <input type="tel" required placeholder="+91 98200 54321" value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-widest mb-1">Preferred Date</label>
                      <input type="date" value={leadForm.preferredDate} onChange={(e) => setLeadForm({ ...leadForm, preferredDate: e.target.value })} className="w-full !px-3 !py-2 rounded-xl text-xs" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-widest mb-1">Time Slot</label>
                      <select value={leadForm.preferredTime} onChange={(e) => setLeadForm({ ...leadForm, preferredTime: e.target.value })} className="w-full !px-2.5 !py-2 rounded-xl text-xs">
                        <option>10:30 AM (Morning)</option>
                        <option>04:30 PM (Golden Hr)</option>
                        <option>06:30 PM (Skyline)</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn-luxury-primary w-full !py-3 !text-xs shadow-lg">
                    Confirm Private Request
                  </button>
                </form>
              )}

              <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-[#D4AF6A]/20">
                <button
                  onClick={() => addToInquiryBasket(property)}
                  className={`py-2 px-3 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
                    isInBasket ? 'bg-[#D4AF6A] text-[#090807]' : 'bg-white/[0.06] text-[#F6F1E7] border border-[#D4AF6A]/30 hover:border-[#F2DB9F]'
                  }`}
                >
                  {isInBasket ? <Check className="w-3.5 h-3.5" /> : <Tag className="w-3.5 h-3.5 text-[#D4AF6A]" />}
                  <span>{isInBasket ? 'Shortlisted' : 'Shortlist'}</span>
                </button>

                <a
                  href={`https://wa.me/919820054321?text=${encodeURIComponent(`Hello Vyara Estates Desk, I am interested in ${property.title} (${property.location.city}).`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Mandates */}
        {similarProperties.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#D4AF6A]/25">
            <h2 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#F6F1E7] mb-6">
              Comparable Portfolio Residences
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProperties.map((sp) => <PropertyCard key={sp.id} property={sp} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
