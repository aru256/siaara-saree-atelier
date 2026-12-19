import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import {
  Search, ArrowLeft, Building, CheckCircle2, Clock,
  Sparkles, FileText, MessageSquare, MapPin, ChevronRight,
  X, Printer, ShieldCheck, AlertCircle, Ban, RotateCcw,
  Copy, Calendar, KeyRound
} from 'lucide-react';

export default function MyInquiriesPage() {
  const {
    inquiries,
    updateInquiry,
    navigatePage,
    formatPrice,
    openPropertyPage,
    showToast
  } = useStore();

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

  // Filter inquiries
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
    updateInquiry(cancelModalInq.inquiryId, {
      status: 'Cancelled',
      statusType: 'cancelled',
      cancellationReason: cancelReason
    });
    setCancelModalInq(null);
    showToast(`Mandate #${cancelModalInq.inquiryId} cancelled cleanly.`, 'gold');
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
    showToast(`Site visit rescheduled to ${dateLabel} · ${newTime}`, 'gold');
  };

  const getStageIndex = (inq) => {
    if (!inq) return 1;
    if (inq.statusType === 'cancelled') return 0;
    if (inq.statusType === 'closed') return 4;
    if (inq.statusType === 'negotiation' || inq.statusType === 'bookingDeposit') return 3;
    if (inq.statusType === 'siteVisitScheduled' || inq.statusType === 'siteVisitDone') return 2;
    return 1;
  };

  // =========================================================================
  // VIEW A: FULL-LINE ACQUISITION STEPPER DETAIL PAGE
  // =========================================================================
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
      <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] pt-4 pb-24 text-left animate-in fade-in duration-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">

          {/* Back Bar */}
          <div className="flex items-center justify-between py-3 border-b border-[#C59B51]/20 mb-6 text-xs">
            <div className="flex items-center gap-2 text-[#7C2335]">
              <button
                onClick={() => setSelectedInquiryId(null)}
                className="flex items-center gap-1.5 text-[#58111A] font-bold hover:text-[#C59B51] transition-colors cursor-pointer bg-white px-3.5 py-1.5 rounded-full border border-[#C59B51]/30 shadow-2xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to My Inquiries</span>
              </button>
              <span className="text-[#C59B51] font-bold">/</span>
              <span className="font-semibold text-[#58111A]">Ref #{inq.inquiryId}</span>
            </div>

            <button
              onClick={() => handleCopyId(inq.inquiryId)}
              className="text-[11px] text-[#C59B51] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Copy className="w-3 h-3" />
              <span>{copiedId === inq.inquiryId ? 'Copied!' : 'Copy Reference'}</span>
            </button>
          </div>

          {/* Summary & 4-Stage Full-Line Stepper */}
          <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 sm:p-8 shadow-sm mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#C59B51]/20">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="font-cinzel text-xl sm:text-2xl font-bold text-[#58111A]">
                    Mandate #{inq.inquiryId}
                  </h1>
                  <span className={`px-3 py-0.5 rounded-full text-xs font-bold border ${
                    isCancelled
                      ? 'bg-rose-100 text-rose-800 border-rose-300'
                      : isClosed
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : 'bg-[#FAF7F2] text-[#58111A] border-[#C59B51]'
                  }`}>
                    {inq.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#7C2335]">
                  <span>Logged: <strong className="text-[#58111A]">{inq.date}</strong></span>
                  <span>|</span>
                  <span>Advisor: <strong className="text-[#58111A]">{inq.advisorName}</strong></span>
                </div>
              </div>

              <button
                onClick={() => setDossierModalInq(inq)}
                className="px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#58111A] hover:text-white border border-[#C59B51]/35 text-xs font-semibold text-[#58111A] flex items-center gap-1.5 transition-all cursor-pointer self-start md:self-auto"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Printable Property Dossier</span>
              </button>
            </div>

            {/* Full Line Stepper */}
            <div className="pt-8 pb-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#7C2335] block">
                Transaction & Inspection Progress
              </span>
              <h3 className="font-cormorant text-2xl font-bold text-[#58111A] mt-0.5">
                {isCancelled ? 'Mandate Cancelled' : `${prop.title} — ${prop.location?.city}`}
              </h3>

              <div className="relative my-10 px-2 sm:px-6">
                <div className="absolute top-4 left-6 right-6 h-1 bg-[#FAF7F2] border-t border-b border-[#C59B51]/25 z-0" />
                <div
                  className={`absolute top-4 left-6 h-1 transition-all duration-700 z-0 ${
                    isCancelled ? 'bg-rose-500' : 'bg-[#58111A]'
                  }`}
                  style={{ width: `calc(${progressPercent}% * 0.88)` }}
                />

                <div className="relative z-10 flex items-start justify-between">
                  {journeyNodes.map((node) => {
                    const passed = node.done;
                    return (
                      <div key={node.id} className="flex flex-col items-center text-center max-w-[140px] sm:max-w-[180px]">
                        <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs ${
                          isCancelled && node.id > 1
                            ? 'bg-stone-200 text-stone-400 border border-stone-300'
                            : passed
                            ? 'bg-[#58111A] text-[#E4C58B] border-2 border-[#E4C58B] shadow-md'
                            : 'bg-white text-stone-400 border-2 border-stone-200'
                        }`}>
                          {passed ? <CheckCircle2 className="w-5 h-5 text-[#E4C58B]" /> : node.id}
                        </div>
                        <span className={`text-xs sm:text-sm font-bold mt-3 ${passed ? 'text-[#58111A]' : 'text-stone-400'}`}>
                          {node.title}
                        </span>
                        <span className={`text-[11px] font-semibold mt-0.5 ${passed ? 'text-[#C59B51]' : 'text-stone-400'}`}>
                          {node.date}
                        </span>
                        <p className="text-[10px] text-[#7C2335]/75 mt-1 hidden sm:block leading-tight">
                          {node.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {isCancelled && (
                <div className="mt-4 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-900">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <div>
                    <strong className="block">Inquiry Closed</strong>
                    <span>Reason: {inq.cancellationReason || 'Cancelled by client'}. Contact your advisor any time to re-open inspection slots.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Action Controls */}
            <div className="pt-6 border-t border-[#C59B51]/20 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                {!isCancelled && !isClosed && (
                  <>
                    <button
                      onClick={() => setRescheduleModalInq(inq)}
                      className="px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#EFE8DA] border border-[#C59B51] text-[#58111A] text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#C59B51]" />
                      <span>Reschedule Visit</span>
                    </button>

                    <button
                      onClick={() => setCancelModalInq(inq)}
                      className="px-5 py-2.5 rounded-xl border border-rose-400 text-rose-800 bg-rose-50/50 hover:bg-rose-100 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                    >
                      <Ban className="w-3.5 h-3.5" />
                      <span>Cancel Request</span>
                    </button>
                  </>
                )}

                {prop.id && (
                  <button
                    onClick={() => openPropertyPage(prop.id)}
                    className="px-5 py-2.5 rounded-xl bg-[#58111A] hover:bg-[#3B0910] text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-[#E4C58B]" />
                    <span>Inspect Full Residence Dossier</span>
                  </button>
                )}
              </div>

              <button
                onClick={() => navigatePage('contact')}
                className="text-xs text-[#7C2335] hover:text-[#58111A] font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-[#C59B51]" />
                <span>Connect with Advisor →</span>
              </button>
            </div>
          </div>

          {/* Property Card Inside Detail View */}
          {prop.title && (
            <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-6 shadow-sm flex flex-col sm:flex-row gap-5 items-start">
              <img
                src={prop.images?.hero}
                alt={prop.title}
                className="w-full sm:w-44 h-36 object-cover rounded-2xl shrink-0"
              />
              <div className="flex-1 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C59B51]">
                  {prop.location?.microMarket}, {prop.location?.city} · {prop.specs?.reraNumber}
                </span>
                <h3 className="font-cormorant text-2xl font-bold text-[#58111A]">{prop.title}</h3>
                <p className="text-xs text-[#7C2335]">{prop.subtitle}</p>
                <div className="pt-2 flex flex-wrap gap-6 text-xs">
                  <div>Valuation: <strong className="font-cormorant text-lg text-[#58111A]">{formatPrice(prop.price)}</strong></div>
                  <div>Area: <strong>{prop.specs?.sqft?.toLocaleString('en-IN')} sq.ft.</strong></div>
                  <div>Client Notes: <strong>{inq.notes || 'Standard executive inspection'}</strong></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Cancel Inquiry Modal */}
        {cancelModalInq && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/65 backdrop-blur-sm" onClick={() => setCancelModalInq(null)} />
            <div className="relative w-full max-w-md bg-white rounded-3xl border border-[#C59B51]/40 shadow-2xl p-6 z-10 text-left">
              <div className="flex items-center justify-between border-b border-[#C59B51]/20 pb-3 mb-4">
                <h3 className="font-cinzel text-sm font-bold text-[#58111A]">Cancel Inquiry #{cancelModalInq.inquiryId}</h3>
                <button onClick={() => setCancelModalInq(null)} className="p-1 text-stone-500 cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <div className="space-y-2.5 mb-6 text-xs">
                {[
                  'Timing / schedule changed',
                  'Selected another residence in portfolio',
                  'Prefer virtual walkthrough later',
                  'Budget criteria revised'
                ].map((reason) => (
                  <label key={reason} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="cancelReason"
                      checked={cancelReason === reason}
                      onChange={() => setCancelReason(reason)}
                      className="accent-[#58111A]"
                    />
                    <span>{reason}</span>
                  </label>
                ))}
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => setCancelModalInq(null)} className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold cursor-pointer">Keep Active</button>
                <button onClick={handleConfirmCancel} className="px-4 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold cursor-pointer">Confirm Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Reschedule Modal */}
        {rescheduleModalInq && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/65 backdrop-blur-sm" onClick={() => setRescheduleModalInq(null)} />
            <form onSubmit={handleConfirmReschedule} className="relative w-full max-w-md bg-white rounded-3xl border border-[#C59B51]/40 shadow-2xl p-6 z-10 text-left space-y-4">
              <div className="flex items-center justify-between border-b border-[#C59B51]/20 pb-3">
                <h3 className="font-cinzel text-sm font-bold text-[#58111A]">Reschedule Site Inspection</h3>
                <button type="button" onClick={() => setRescheduleModalInq(null)} className="p-1 text-stone-500 cursor-pointer"><X className="w-4 h-4" /></button>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">New Preferred Date *</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase mb-1">Inspection Window</label>
                <select
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                >
                  <option>10:30 AM (Morning Light Inspection)</option>
                  <option>04:30 PM (Golden Hour Inspection)</option>
                  <option>06:30 PM (Evening Skyline Lighting)</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setRescheduleModalInq(null)} className="px-4 py-2 rounded-xl border border-stone-300 text-xs font-semibold cursor-pointer">Close</button>
                <button type="submit" className="btn-luxury-primary !py-2 !px-5 !text-xs cursor-pointer">Update Visit</button>
              </div>
            </form>
          </div>
        )}

        {/* Printable Dossier Modal */}
        {dossierModalInq && (
          <DossierModal inq={dossierModalInq} formatPrice={formatPrice} onClose={() => setDossierModalInq(null)} />
        )}
      </div>
    );
  }

  // =========================================================================
  // VIEW B: INQUIRIES & SITE VISITS PORTFOLIO LIST
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] pt-4 pb-24 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        <div className="flex items-center gap-2 py-3 border-b border-[#C59B51]/20 mb-6 text-xs text-[#7C2335]">
          <button
            onClick={() => navigatePage('home')}
            className="flex items-center gap-1 text-[#58111A] font-bold hover:text-[#C59B51] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          <span className="text-[#C59B51] font-bold">/</span>
          <span className="font-semibold text-[#58111A]">My Inquiries & Site Visits</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/30 text-[11px] font-semibold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C59B51]" />
              <span>Private Client Transaction Desk</span>
            </div>
            <h1 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#58111A]">
              My Inquiries & Site-Visit Tracker
            </h1>
            <p className="text-xs sm:text-sm text-[#7C2335] mt-1 max-w-2xl font-light">
              Tap any mandate to track your acquisition journey line, reschedule chauffeur site visits, or download property dossiers.
            </p>
          </div>
        </div>

        {/* Search & Filter Bar (Zero Icon Collision!) */}
        <div className="bg-white rounded-2xl border border-[#C59B51]/30 p-4 sm:p-5 shadow-sm mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#7C2335]/70 pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Search by Reference ID (e.g. INQ-90421), city, or residence name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ paddingLeft: '3.25rem' }}
                className="w-full !pl-14 pr-10 py-3 rounded-xl border border-[#C59B51]/35 bg-[#FAF7F2] text-xs sm:text-sm text-[#58111A] placeholder-[#7C2335]/60 focus:outline-none focus:border-[#58111A] input-with-icon"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#7C2335]/60 hover:text-[#58111A] p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="text-xs text-[#7C2335] shrink-0 font-medium hidden lg:block">
              Showing <strong>{filteredInquiries.length}</strong> inquiries
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#C59B51]/15">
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
                    active
                      ? 'bg-[#58111A] text-white'
                      : 'bg-[#FAF7F2] text-[#58111A] hover:bg-[#EFE8DA] border border-[#C59B51]/20'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 rounded-full font-bold ${
                    active ? 'bg-white/20 text-white' : 'bg-[#58111A]/10 text-[#58111A]'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inquiries Cards */}
        {filteredInquiries.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#C59B51]/30 p-12 text-center max-w-xl mx-auto">
            <Building className="w-12 h-12 text-[#C59B51] mx-auto mb-3" />
            <h3 className="font-cormorant text-2xl font-bold text-[#58111A]">No Matching Inquiries</h3>
            <p className="text-xs text-[#7C2335] mt-1 mb-5">
              Explore our curated residences to schedule a chauffeur inspection or download RERA dossiers.
            </p>
            <button onClick={() => navigatePage('home')} className="btn-luxury-primary !py-2.5 !px-6 !text-xs cursor-pointer">
              Explore Residences
            </button>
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
                  className="bg-white rounded-3xl border border-[#C59B51]/30 shadow-sm hover:shadow-xl hover:border-[#C59B51] transition-all overflow-hidden cursor-pointer group"
                >
                  <div className="bg-[#FAF7F2] px-6 py-3.5 border-b border-[#C59B51]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      <span>Mandate: <strong className="font-cinzel text-[#58111A]">{inq.inquiryId}</strong></span>
                      <span className="text-[#C59B51] hidden sm:inline">|</span>
                      <span>Logged: <strong>{inq.date}</strong></span>
                    </div>
                    <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold ${
                      isCancelled ? 'bg-rose-100 text-rose-800' : 'bg-[#58111A] text-[#E4C58B]'
                    }`}>
                      {inq.status}
                    </span>
                  </div>

                  <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-7 flex gap-4 sm:gap-5 items-start">
                      <img
                        src={prop.images?.hero}
                        alt={prop.title}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 border border-[#C59B51]/25"
                      />
                      <div className="space-y-1 flex-1 min-w-0">
                        <span className="text-[10px] font-bold text-[#C59B51] uppercase tracking-wider block">
                          {prop.location?.microMarket}, {prop.location?.city}
                        </span>
                        <h3 className="font-cormorant text-xl sm:text-2xl font-bold text-[#58111A] group-hover:text-[#C59B51] transition-colors truncate">
                          {prop.title}
                        </h3>
                        <div className="text-xs text-[#7C2335]">
                          Valuation: <strong className="font-cormorant text-base text-[#58111A]">{formatPrice(prop.price)}</strong> · Lead Advisor: <strong>{inq.advisorName}</strong>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-[#FAF7F2] p-4 rounded-2xl border border-[#C59B51]/20 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C2335] block">Next Inspection Milestone</span>
                        <span className="text-sm font-bold text-[#58111A] block mt-0.5">
                          {inq.preferredDate} · {inq.preferredTime}
                        </span>
                      </div>
                      <div className="pt-2 border-t border-[#C59B51]/20 flex items-center justify-between text-xs font-bold text-[#C59B51] group-hover:text-[#58111A]">
                        <span>Tap to view full deal progress line & actions</span>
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

      {dossierModalInq && (
        <DossierModal inq={dossierModalInq} formatPrice={formatPrice} onClose={() => setDossierModalInq(null)} />
      )}
    </div>
  );
}

function DossierModal({ inq, formatPrice, onClose }) {
  const prop = inq.property || {};
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/65 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#C59B51]/40 shadow-2xl p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto text-left">
        <div className="flex items-center justify-between border-b border-[#C59B51]/20 pb-4 mb-5">
          <div>
            <h3 className="font-cinzel text-base font-bold text-[#58111A] uppercase tracking-wider">
              Vyara Estates · Official Mandate Dossier
            </h3>
            <span className="text-[10px] text-[#7C2335]">Ref #{inq.inquiryId} · RERA {prop.specs?.reraNumber}</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => window.print()} className="p-2 rounded-full hover:bg-[#FAF7F2] text-[#58111A] cursor-pointer"><Printer className="w-4 h-4" /></button>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-[#FAF7F2] text-[#58111A] cursor-pointer"><X className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs p-4 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/20 mb-5">
          <div>
            <span className="font-bold text-[#58111A] block">Client Particulars</span>
            <span>{inq.customer?.name}</span><br />
            <span>{inq.customer?.phone}</span><br />
            <span>{inq.customer?.email}</span>
          </div>
          <div className="text-right">
            <span className="font-bold text-[#58111A] block">Inspection Schedule</span>
            <span>{inq.preferredDate}</span><br />
            <span>{inq.preferredTime}</span><br />
            <span>Advisor: {inq.advisorName}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-[#C59B51]/25 text-xs space-y-2 mb-5">
          <div className="font-cormorant text-2xl font-bold text-[#58111A]">{prop.title}</div>
          <div className="text-[#7C2335]">{prop.location?.address}, {prop.location?.city}</div>
          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#C59B51]/15">
            <div>Area: <strong>{prop.specs?.sqft?.toLocaleString('en-IN')} sq.ft.</strong></div>
            <div>Facing: <strong>{prop.specs?.facing}</strong></div>
            <div>Valuation: <strong className="font-cormorant text-base">{formatPrice(prop.price)}</strong></div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-[#7C2335] pt-3 border-t border-[#C59B51]/20">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#C59B51]" /> 36-Point RERA & Legal Title Audited</span>
          <button onClick={onClose} className="btn-luxury-primary !py-2 !px-5 !text-xs cursor-pointer">Close</button>
        </div>
      </div>
    </div>
  );
}
