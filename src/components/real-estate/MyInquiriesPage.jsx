import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Search, ArrowLeft, Building, CheckCircle2, FileText, MessageSquare,
  ChevronRight, X, Printer, ShieldCheck, AlertCircle, Ban, Copy, Calendar, KeyRound
} from 'lucide-react';

export default function MyInquiriesPage() {
  const { inquiries, updateInquiry, navigatePage, formatPrice, openPropertyPage, showToast } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedInquiryId, setSelectedInquiryId] = useState(null);
  const [dossierModalInq, setDossierModalInq] = useState(null);
  const [cancelModalInq, setCancelModalInq] = useState(null);
  const [cancelReason, setCancelReason] = useState('Timing / schedule changed');
  const [rescheduleModalInq, setRescheduleModalInq] = useState(null);
  const [newDate, setNewDate] = useState('');
  const [newTime, setNewTime] = useState('04:30 PM (Golden Hour Inspection)');
  const [copiedId, setCopiedId] = useState(null);

  const activeDetailInquiry = inquiries?.find((i) => i.inquiryId === selectedInquiryId);

  const filteredInquiries = (inquiries || []).filter((inq) => {
    if (activeFilter === 'scheduled' && inq.statusType !== 'siteVisitScheduled') return false;
    if (activeFilter === 'negotiation' && inq.statusType !== 'negotiation') return false;
    if (activeFilter === 'closed' && inq.statusType !== 'closed') return false;
    if (activeFilter === 'cancelled' && inq.statusType !== 'cancelled') return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      inq.inquiryId?.toLowerCase().includes(q) ||
      inq.property?.title?.toLowerCase().includes(q) ||
      inq.property?.location?.city?.toLowerCase().includes(q) ||
      inq.customer?.name?.toLowerCase().includes(q) ||
      inq.customer?.phone?.includes(q)
    );
  });

  const handleCopyId = (id) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    showToast(`Inquiry ID ${id} copied to clipboard`, 'gold');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConfirmCancel = () => {
    if (!cancelModalInq) return;
    updateInquiry(cancelModalInq.inquiryId, { status: 'Cancelled', statusType: 'cancelled', cancellationReason: cancelReason });
    setCancelModalInq(null);
    showToast(`Mandate #${cancelModalInq.inquiryId} cancelled.`, 'gold');
  };

  const handleConfirmReschedule = (e) => {
    e.preventDefault();
    if (!rescheduleModalInq) return;
    const dateLabel = newDate || 'Rescheduled Slot';
    updateInquiry(rescheduleModalInq.inquiryId, {
      preferredDate: dateLabel,
      preferredTime: newTime,
      status: 'Site Visit Rescheduled',
      statusType: 'siteVisitScheduled'
    });
    setRescheduleModalInq(null);
    showToast(`Site visit rescheduled to ${dateLabel}`, 'gold');
  };

  const getStageIndex = (inq) => {
    if (!inq) return 1;
    if (inq.statusType === 'cancelled') return 0;
    if (inq.statusType === 'closed') return 4;
    if (inq.statusType === 'negotiation' || inq.statusType === 'bookingDeposit') return 3;
    if (inq.statusType === 'siteVisitScheduled' || inq.statusType === 'siteVisitDone') return 2;
    return 1;
  };

  const bgBackdrop = (
    <>
      <div
        className="section-photo-layer"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1920&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/94 via-[#0E0B09]/88 to-[#090807]/96 pointer-events-none z-[1]" />
    </>
  );

  // DETAIL FULL-LINE VIEW
  if (activeDetailInquiry) {
    const inq = activeDetailInquiry;
    const prop = inq.property || {};
    const stageIdx = getStageIndex(inq);
    const isCancelled = inq.statusType === 'cancelled';
    const isClosed = inq.statusType === 'closed';

    const journeyNodes = [
      { id: 1, title: 'Inquiry Logged', date: inq.date, desc: 'RERA dossier & advisor assigned', done: stageIdx >= 1 },
      { id: 2, title: 'Site Visit', date: inq.preferredDate || 'Scheduled', desc: inq.preferredTime || 'Chauffeur confirmed', done: stageIdx >= 2 },
      { id: 3, title: 'Negotiation', date: stageIdx >= 3 ? 'Active Term Sheet' : 'Post-Visit', desc: 'Offer structuring & legal audit', done: stageIdx >= 3 },
      { id: 4, title: 'Deed Closed', date: isClosed ? 'Registered' : 'Closing Stage', desc: 'Escrow transfer & key handover', done: stageIdx >= 4 }
    ];

    const progressPercent = isCancelled ? 15 : stageIdx >= 4 ? 100 : stageIdx >= 3 ? 67 : stageIdx >= 2 ? 34 : 0;

    return (
      <div className="relative min-h-screen bg-[#090807] text-[#F6F1E7] pt-4 pb-24 text-left overflow-hidden">
        {bgBackdrop}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-8">

          <div className="flex items-center justify-between py-3 border-b border-[#D4AF6A]/25 mb-6 text-xs">
            <div className="flex items-center gap-2 text-[#B9AE9C]">
              <button onClick={() => setSelectedInquiryId(null)} className="flex items-center gap-1.5 text-[#F2DB9F] font-bold hover:text-white cursor-pointer bg-[#14100D]/80 px-3.5 py-1.5 rounded-full border border-[#D4AF6A]/40">
                <ArrowLeft className="w-3.5 h-3.5" /><span>Back to My Inquiries</span>
              </button>
              <span className="text-[#D4AF6A] font-bold">/</span>
              <span className="font-semibold text-[#F6F1E7]">Ref #{inq.inquiryId}</span>
            </div>
            <button onClick={() => handleCopyId(inq.inquiryId)} className="text-[11px] text-[#F2DB9F] font-semibold hover:underline flex items-center gap-1 cursor-pointer">
              <Copy className="w-3 h-3" /><span>{copiedId === inq.inquiryId ? 'Copied!' : 'Copy Reference'}</span>
            </button>
          </div>

          <div className="obsidian-glass rounded-3xl p-6 sm:p-8 mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D4AF6A]/20">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="font-cinzel text-xl sm:text-2xl font-bold text-[#F6F1E7]">Mandate #{inq.inquiryId}</h1>
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold border ${
                    isCancelled ? 'bg-rose-950/80 text-rose-200 border-rose-500/40' : isClosed ? 'bg-emerald-950/80 text-emerald-200 border-emerald-400/40' : 'bg-[#D4AF6A]/20 text-[#F2DB9F] border-[#D4AF6A]/45'
                  }`}>
                    {inq.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#B9AE9C]">
                  <span>Logged: <strong className="text-[#F6F1E7]">{inq.date}</strong></span>
                  <span>|</span>
                  <span>Advisor: <strong className="text-[#F2DB9F]">{inq.advisorName}</strong></span>
                </div>
              </div>
              <button onClick={() => setDossierModalInq(inq)} className="btn-luxury-outline !py-2 !px-4 !text-[11px] self-start md:self-auto">
                <FileText className="w-3.5 h-3.5" /><span>Printable Dossier</span>
              </button>
            </div>

            {/* Full Horizontal Progress Line */}
            <div className="pt-8 pb-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#D4AF6A] block">Transaction & Inspection Journey</span>
              <h3 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#F6F1E7] mt-0.5">
                {isCancelled ? 'Mandate Cancelled' : `${prop.title} — ${prop.location?.city}`}
              </h3>

              <div className="relative my-10 px-2 sm:px-6">
                <div className="absolute top-4 left-6 right-6 h-1 bg-white/15 z-0 rounded-full" />
                <div
                  className={`absolute top-4 left-6 h-1 transition-all duration-700 z-0 rounded-full ${
                    isCancelled ? 'bg-rose-500' : 'bg-gradient-to-r from-[#9A7432] via-[#F2DB9F] to-[#D4AF6A] shadow-[0_0_12px_#D4AF6A]'
                  }`}
                  style={{ width: `calc(${progressPercent}% * 0.88)` }}
                />

                <div className="relative z-10 flex items-start justify-between">
                  {journeyNodes.map((node) => (
                    <div key={node.id} className="flex flex-col items-center text-center max-w-[140px] sm:max-w-[180px]">
                      <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${
                        isCancelled && node.id > 1
                          ? 'bg-stone-800 text-stone-500 border border-stone-600'
                          : node.done
                          ? 'bg-gradient-to-br from-[#F0D69A] to-[#C89E4F] text-[#090807] border-2 border-[#FFF2CB] shadow-[0_0_18px_rgba(212,175,106,0.55)]'
                          : 'bg-[#171310] text-stone-500 border border-stone-600'
                      }`}>
                        {node.done ? <CheckCircle2 className="w-5 h-5" /> : node.id}
                      </div>
                      <span className={`text-xs sm:text-sm font-bold mt-3 ${node.done ? 'text-[#F6F1E7]' : 'text-stone-500'}`}>{node.title}</span>
                      <span className={`text-[11px] font-semibold mt-0.5 ${node.done ? 'text-[#F2DB9F]' : 'text-stone-600'}`}>{node.date}</span>
                      <p className="text-[10px] text-[#B9AE9C] mt-1 hidden sm:block leading-tight">{node.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {isCancelled && (
                <div className="mt-4 p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 flex items-start gap-3 text-xs text-rose-100">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  <div><strong className="block">Inquiry Closed</strong><span>Reason: {inq.cancellationReason || 'Cancelled by client'}.</span></div>
                </div>
              )}
            </div>

            <div className="pt-6 border-t border-[#D4AF6A]/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {!isCancelled && !isClosed && (
                  <>
                    <button onClick={() => setRescheduleModalInq(inq)} className="btn-luxury-outline !py-2.5 !px-5 !text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-[#D4AF6A]" /><span>Reschedule Visit</span>
                    </button>
                    <button onClick={() => setCancelModalInq(inq)} className="px-5 py-2.5 rounded-full border border-rose-400/60 text-rose-200 bg-rose-950/40 hover:bg-rose-900/60 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer">
                      <Ban className="w-3.5 h-3.5" /><span>Cancel Request</span>
                    </button>
                  </>
                )}
                {prop.id && (
                  <button onClick={() => openPropertyPage(prop.id)} className="btn-luxury-primary !py-2.5 !px-5 !text-[11px]">
                    <KeyRound className="w-3.5 h-3.5" /><span>Inspect Residence Dossier</span>
                  </button>
                )}
              </div>
              <button onClick={() => navigatePage('contact')} className="text-xs text-[#F2DB9F] hover:underline font-semibold flex items-center gap-1.5 cursor-pointer">
                <MessageSquare className="w-4 h-4 text-[#D4AF6A]" /><span>Connect with Advisor →</span>
              </button>
            </div>
          </div>

          {prop.title && (
            <div className="obsidian-glass rounded-3xl p-6 flex flex-col sm:flex-row gap-5 items-start">
              <img src={prop.images?.hero} alt={prop.title} className="w-full sm:w-44 h-36 object-cover rounded-2xl shrink-0 border border-[#D4AF6A]/25" />
              <div className="flex-1 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#D4AF6A]">{prop.location?.microMarket}, {prop.location?.city} · {prop.specs?.reraNumber}</span>
                <h3 className="font-cormorant text-2xl font-bold text-[#F6F1E7]">{prop.title}</h3>
                <p className="text-xs text-[#B9AE9C]">{prop.subtitle}</p>
                <div className="pt-2 flex flex-wrap gap-6 text-xs text-[#DFD6C7]">
                  <div>Valuation: <strong className="font-cormorant text-xl text-gold-gradient">{formatPrice(prop.price)}</strong></div>
                  <div>Area: <strong>{prop.specs?.sqft?.toLocaleString('en-IN')} sq.ft.</strong></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Cancel Modal */}
        {cancelModalInq && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setCancelModalInq(null)} />
            <div className="relative w-full max-w-md obsidian-glass rounded-3xl p-6 z-10 text-left">
              <div className="flex items-center justify-between border-b border-[#D4AF6A]/20 pb-3 mb-4">
                <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F]">Cancel Inquiry #{cancelModalInq.inquiryId}</h3>
                <button onClick={() => setCancelModalInq(null)} className="p-1 text-[#B9AE9C] cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-2.5 mb-6 text-xs text-[#EDE5D6]">
                {['Timing / schedule changed', 'Selected another residence', 'Prefer virtual walkthrough later', 'Budget criteria revised'].map((reason) => (
                  <label key={reason} className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="cancelReason" checked={cancelReason === reason} onChange={() => setCancelReason(reason)} className="accent-[#D4AF6A]" />
                    <span>{reason}</span>
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setCancelModalInq(null)} className="px-4 py-2 rounded-full border border-[#D4AF6A]/35 text-xs font-semibold cursor-pointer">Keep Active</button>
                <button onClick={handleConfirmCancel} className="px-4 py-2 rounded-full bg-rose-700 text-white text-xs font-bold cursor-pointer">Confirm Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Modal */}
        {rescheduleModalInq && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setRescheduleModalInq(null)} />
            <form onSubmit={handleConfirmReschedule} className="relative w-full max-w-md obsidian-glass rounded-3xl p-6 z-10 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-[#D4AF6A]/20 pb-3">
                <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F]">Reschedule Site Inspection</h3>
                <button type="button" onClick={() => setRescheduleModalInq(null)} className="p-1 text-[#B9AE9C] cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">New Preferred Date *</label>
                <input type="date" required value={newDate} onChange={(e) => setNewDate(e.target.value)} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Inspection Window</label>
                <select value={newTime} onChange={(e) => setNewTime(e.target.value)} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs">
                  <option>10:30 AM (Morning Light)</option>
                  <option>04:30 PM (Golden Hour)</option>
                  <option>06:30 PM (Evening Skyline)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setRescheduleModalInq(null)} className="px-4 py-2 rounded-full border border-[#D4AF6A]/35 text-xs font-semibold cursor-pointer">Close</button>
                <button type="submit" className="btn-luxury-primary !py-2 !px-5 !text-xs">Update Visit</button>
              </div>
            </form>
          </div>
        )}

        {dossierModalInq && <DossierModal inq={dossierModalInq} formatPrice={formatPrice} onClose={() => setDossierModalInq(null)} />}
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="relative min-h-screen bg-[#090807] text-[#F6F1E7] pt-4 pb-24 text-left overflow-hidden">
      {bgBackdrop}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">

        <div className="flex items-center gap-2 py-3 border-b border-[#D4AF6A]/20 mb-6 text-xs text-[#B9AE9C]">
          <button onClick={() => navigatePage('home')} className="flex items-center gap-1 text-[#F2DB9F] font-bold hover:text-white cursor-pointer">
            <ArrowLeft className="w-4 h-4" /><span>Home</span>
          </button>
          <span className="text-[#D4AF6A] font-bold">/</span>
          <span className="font-semibold text-[#F6F1E7]">My Inquiries & Site Visits</span>
        </div>

        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#18130F]/85 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF6A]" /><span>Private Client Transaction Desk</span>
          </div>
          <h1 className="font-cormorant text-4xl sm:text-5xl font-bold text-[#F6F1E7]">
            My Inquiries & <span className="font-italiana italic text-gold-shimmer font-normal">Site-Visit Tracker</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#D8CEC0] mt-1.5 max-w-2xl font-light">
            Tap any mandate to open the full deal progress line, reschedule chauffeur inspections, or print property dossiers.
          </p>
        </div>

        {/* Search & Filter Pills */}
        <div className="obsidian-glass rounded-2xl p-4 sm:p-5 mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF6A] pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Search by Reference ID (e.g. INQ-90421), city, or residence..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '3.25rem' }}
                className="w-full !pl-14 pr-10 py-3 rounded-xl text-xs sm:text-sm input-with-icon"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#B9AE9C] hover:text-white p-1 cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="text-xs text-[#B9AE9C] shrink-0 hidden lg:block">
              Showing <strong className="text-[#F2DB9F]">{filteredInquiries.length}</strong> inquiries
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#D4AF6A]/15">
            {[
              { id: 'all', label: 'All Mandates', count: inquiries.length },
              { id: 'scheduled', label: 'Site Visits', count: inquiries.filter((i) => i.statusType === 'siteVisitScheduled').length },
              { id: 'negotiation', label: 'Under Negotiation', count: inquiries.filter((i) => i.statusType === 'negotiation').length },
              { id: 'closed', label: 'Deed Closed', count: inquiries.filter((i) => i.statusType === 'closed').length },
              { id: 'cancelled', label: 'Cancelled', count: inquiries.filter((i) => i.statusType === 'cancelled').length }
            ].map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    active ? 'bg-[#D4AF6A] text-[#090807]' : 'bg-white/[0.06] text-[#EDE5D6] border border-[#D4AF6A]/25 hover:border-[#F2DB9F]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 rounded-full font-bold ${active ? 'bg-[#090807]/20' : 'bg-[#D4AF6A]/20 text-[#F2DB9F]'}`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards */}
        {filteredInquiries.length === 0 ? (
          <div className="obsidian-glass rounded-3xl p-12 text-center max-w-xl mx-auto">
            <Building className="w-12 h-12 text-[#D4AF6A] mx-auto mb-3" />
            <h3 className="font-cormorant text-2xl font-bold text-[#F6F1E7]">No Matching Inquiries</h3>
            <p className="text-xs text-[#B9AE9C] mt-1 mb-5">Explore curated residences to schedule a chauffeur inspection.</p>
            <button onClick={() => navigatePage('home')} className="btn-luxury-primary !py-2.5 !px-6 !text-xs">Explore Residences</button>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredInquiries.map((inq) => {
              const prop = inq.property || {};
              const isCancelled = inq.statusType === 'cancelled';
              return (
                <div
                  key={inq.inquiryId}
                  onClick={() => setSelectedInquiryId(inq.inquiryId)}
                  className="obsidian-card rounded-3xl overflow-hidden cursor-pointer group"
                >
                  <div className="bg-black/35 px-6 py-3.5 border-b border-[#D4AF6A]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D8CEC0]">
                    <div className="flex flex-wrap items-center gap-4">
                      <span>Mandate: <strong className="font-cinzel text-[#F2DB9F]">{inq.inquiryId}</strong></span>
                      <span className="text-[#D4AF6A] hidden sm:inline">|</span>
                      <span>Logged: <strong className="text-[#F6F1E7]">{inq.date}</strong></span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold ${
                      isCancelled ? 'bg-rose-950/80 text-rose-200 border border-rose-500/35' : 'bg-[#D4AF6A] text-[#090807]'
                    }`}>
                      {inq.status}
                    </span>
                  </div>

                  <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-7 flex gap-4 sm:gap-5 items-start">
                      <img src={prop.images?.hero} alt={prop.title} className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-[#D4AF6A]/25" />
                      <div className="space-y-1 flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-[#D4AF6A] uppercase tracking-wider block">
                          {prop.location?.microMarket}, {prop.location?.city}
                        </span>
                        <h3 className="font-cormorant text-2xl font-bold text-[#F6F1E7] group-hover:text-[#F2DB9F] transition-colors truncate">
                          {prop.title}
                        </h3>
                        <div className="text-xs text-[#B9AE9C]">
                          Valuation: <strong className="font-cormorant text-lg text-gold-gradient">{formatPrice(prop.price)}</strong> · {inq.advisorName}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-black/35 p-4 rounded-2xl border border-[#D4AF6A]/20 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B9AE9C] block">Next Inspection Milestone</span>
                        <span className="text-sm font-bold text-[#F6F1E7] block mt-0.5">{inq.preferredDate} · {inq.preferredTime}</span>
                      </div>
                      <div className="pt-2 border-t border-[#D4AF6A]/20 flex items-center justify-between text-xs font-bold text-[#F2DB9F]">
                        <span>Tap to open progress line & actions</span>
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      {dossierModalInq && <DossierModal inq={dossierModalInq} formatPrice={formatPrice} onClose={() => setDossierModalInq(null)} />}
    </div>
  );
}

function DossierModal({ inq, formatPrice, onClose }) {
  const prop = inq.property || {};
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl obsidian-glass rounded-3xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto text-left">
        <div className="flex items-center justify-between border-b border-[#D4AF6A]/25 pb-4 mb-5">
          <div>
            <h3 className="font-cinzel text-base font-bold text-[#F2DB9F] uppercase tracking-wider">Vyara Estates · Official Mandate Dossier</h3>
            <span className="text-[10px] text-[#B9AE9C]">Ref #{inq.inquiryId} · RERA {prop.specs?.reraNumber}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="p-2 rounded-full hover:bg-white/10 text-[#F2DB9F] cursor-pointer"><Printer className="w-4 h-4" /></button>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 text-[#F2DB9F] cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs p-4 rounded-2xl bg-black/40 border border-[#D4AF6A]/20 mb-5 text-[#DFD6C7]">
          <div><span className="font-bold text-[#F2DB9F] block mb-0.5">Client Particulars</span><span>{inq.customer?.name}</span><br /><span>{inq.customer?.phone}</span><br /><span>{inq.customer?.email}</span></div>
          <div className="text-right"><span className="font-bold text-[#F2DB9F] block mb-0.5">Inspection Schedule</span><span>{inq.preferredDate}</span><br /><span>{inq.preferredTime}</span><br /><span>Advisor: {inq.advisorName}</span></div>
        </div>

        <div className="p-4 rounded-2xl border border-[#D4AF6A]/25 text-xs space-y-2 mb-5">
          <div className="font-cormorant text-2xl font-bold text-[#F6F1E7]">{prop.title}</div>
          <div className="text-[#B9AE9C]">{prop.location?.address}, {prop.location?.city}</div>
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#D4AF6A]/20 text-[#DFD6C7]">
            <div>Area: <strong className="text-[#F6F1E7]">{prop.specs?.sqft?.toLocaleString('en-IN')} sq.ft.</strong></div>
            <div>Facing: <strong className="text-[#F6F1E7]">{prop.specs?.facing}</strong></div>
            <div>Valuation: <strong className="font-cormorant text-lg text-gold-gradient">{formatPrice(prop.price)}</strong></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#B9AE9C] pt-3 border-t border-[#D4AF6A]/20">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#D4AF6A]" /> 36-Point RERA & Legal Title Audited</span>
          <button onClick={onClose} className="btn-luxury-primary !py-2 !px-5 !text-xs">Close</button>
        </div>
      </div>
    </div>
  );
}
