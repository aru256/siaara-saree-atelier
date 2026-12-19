import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  ArrowLeft, MessageCircle, Phone, Mail, MapPin, Sparkles,
  CheckCircle2, Calendar, ShieldCheck, Building2
} from 'lucide-react';

export default function ContactUsPage() {
  const { navigatePage, properties, createInquiry, showToast } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    preferredTime: '04:30 PM (Golden Hour Inspection)',
    propertyId: properties[0]?.id || '',
    notes: ''
  });

  const [submittedRef, setSubmittedRef] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetProp = properties.find((p) => p.id === formData.propertyId) || properties[0];
    const inq = createInquiry({
      property: targetProp,
      type: 'siteVisit',
      customer: {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || 'client@vyaraestates.in'
      },
      preferredDate: formData.preferredDate || 'Requested Soon',
      preferredTime: formData.preferredTime,
      notes: formData.notes
    });
    setSubmittedRef(inq.inquiryId);
    showToast('Your private property briefing has been confirmed.', 'gold');
  };

  return (
    <div className="min-h-screen bg-[#F8F5EE] text-[#58111A] pt-4 pb-24 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 py-3 border-b border-[#C59B51]/20 mb-8 text-xs text-[#7C2335]">
          <button
            onClick={() => navigatePage('home')}
            className="flex items-center gap-1 text-[#58111A] font-bold hover:text-[#C59B51] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </button>
          <span className="text-[#C59B51] font-bold">/</span>
          <span className="font-semibold text-[#58111A]">Contact Us</span>
          <span className="text-[#C59B51] font-bold">/</span>
          <span className="text-[#7C2335]">Private Viewing & Regional Offices</span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#58111A] text-[#E4C58B] border border-[#C59B51]/30 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B51]" />
            <span>Private Client Desk</span>
          </div>
          <h1 className="font-cormorant text-4xl sm:text-6xl text-[#58111A] mb-3">
            Connect with Vyara Estates
          </h1>
          <p className="text-xs sm:text-sm text-[#7C2335] font-light leading-relaxed">
            Schedule confidential chauffeur inspections, inspect RERA legal dossiers, or connect with our NRI wealth desk across Mumbai, Delhi NCR, and Bengaluru.
          </p>
        </div>

        {/* Top Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            href="https://wa.me/919820054321?text=Hello%20Vyara%20Estates,%20I%20would%20like%20to%20arrange%20a%20private%20property%20briefing."
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7C2335] uppercase tracking-wider block mb-0.5">
                Instant Advisory Line
              </span>
              <h3 className="font-cinzel text-sm font-bold text-[#58111A] mb-1">WhatsApp Private Desk</h3>
              <p className="text-xs text-[#7C2335] leading-relaxed mb-2">
                Receive verified stack availability, pricing sheets, and 4K virtual tours.
              </p>
              <span className="text-xs font-bold text-emerald-700 group-hover:underline">Start Chat →</span>
            </div>
          </a>

          <a
            href="tel:+919820054321"
            className="p-6 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#58111A] text-[#E4C58B] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7C2335] uppercase tracking-wider block mb-0.5">
                Direct Advisory Board
              </span>
              <h3 className="font-cinzel text-sm font-bold text-[#58111A] mb-1">+91 98200 54321</h3>
              <p className="text-xs text-[#7C2335] leading-relaxed mb-2">
                Monday – Sunday · 9:30 AM – 8:30 PM IST
              </p>
              <span className="text-xs font-bold text-[#58111A] group-hover:underline">Call Direct →</span>
            </div>
          </a>

          <a
            href="mailto:concierge@vyaraestates.in"
            className="p-6 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm hover:shadow-xl transition-all flex items-start gap-4 group"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/40 text-[#58111A] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6 text-[#C59B51]" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#7C2335] uppercase tracking-wider block mb-0.5">
                Mandates & Family Offices
              </span>
              <h3 className="font-cinzel text-sm font-bold text-[#58111A] mb-1">concierge@vyaraestates.in</h3>
              <p className="text-xs text-[#7C2335] leading-relaxed mb-2">
                NRI structuring, institutional mandates & legal queries within 4 hours.
              </p>
              <span className="text-xs font-bold text-[#58111A] group-hover:underline">Email Advisory →</span>
            </div>
          </a>
        </div>

        {/* Form + Regional Headquarters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Booking Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#58111A] text-[#E4C58B] flex items-center justify-center shadow-md">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-cormorant text-2xl sm:text-3xl font-bold text-[#58111A]">
                  Book a Private Viewing or Portfolio Briefing
                </h2>
                <p className="text-xs text-[#7C2335]">
                  Arranged with senior advisors and RERA technical documentation.
                </p>
              </div>
            </div>

            {submittedRef ? (
              <div className="p-8 rounded-2xl bg-[#FAF7F2] border border-[#C59B51]/40 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#58111A] text-[#E4C58B] mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-8 h-8 text-[#E4C58B]" />
                </div>
                <h3 className="font-cinzel text-lg font-bold text-[#58111A]">
                  Viewing Mandate #{submittedRef} Scheduled
                </h3>
                <p className="text-xs text-[#7C2335] max-w-md mx-auto">
                  Our Senior Advisor will coordinate chauffeur itinerary with <strong>{formData.phone}</strong>.
                </p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => navigatePage('inquiries')}
                    className="btn-luxury-primary !py-2.5 !px-6 !text-xs cursor-pointer"
                  >
                    View My Inquiries
                  </button>
                  <button
                    onClick={() => setSubmittedRef(null)}
                    className="px-4 py-2 rounded-full border border-[#C59B51]/40 text-xs font-semibold cursor-pointer"
                  >
                    New Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Kapoor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98200 54321"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Property of Interest</label>
                  <select
                    value={formData.propertyId}
                    onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })}
                    className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                  >
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title} ({p.location.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Preferred Date</label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Inspection Window</label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                    >
                      <option>10:30 AM (Morning Light)</option>
                      <option>04:30 PM (Golden Hour Inspection)</option>
                      <option>06:30 PM (Live NRI Zoom / Video Tour)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Advisory Requirements</label>
                  <textarea
                    rows={3}
                    placeholder="Preferred stack elevation, Vastu requirements, or lease/purchase criteria..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full !px-3.5 !py-2.5 rounded-xl border border-[#C59B51]/40 text-xs bg-[#FAF7F2]"
                  />
                </div>

                <button type="submit" className="btn-luxury-primary w-full !py-3 !text-xs cursor-pointer shadow-lg">
                  Confirm Private Briefing Request
                </button>
              </form>
            )}
          </div>

          {/* Regional Private Lounges */}
          <div className="lg:col-span-5 space-y-5">
            {[
              {
                city: 'Mumbai Headquarters',
                addr: 'Suite 1402, Maker Maxity, Bandra-Kurla Complex (BKC), Mumbai 400051',
                desc: 'South Mumbai & Alibaug Coastal Estates Desk.'
              },
              {
                city: 'Delhi NCR Salon',
                addr: 'Level 8, DLF Two Horizon Center, Golf Course Road, Gurugram 122002',
                desc: 'Lutyens Bungalows, Golf Course Road & Farmhouse Desk.'
              },
              {
                city: 'Bengaluru & South Desk',
                addr: 'Level 4, UB City Concorde Tower, Vittal Mallya Road, Bengaluru 560001',
                desc: 'Sky Villas, Hyderabad Jubilee Hills & Goa Boutique Desk.'
              }
            ].map((hq) => (
              <div key={hq.city} className="p-6 rounded-3xl bg-white border border-[#C59B51]/25 shadow-sm">
                <div className="flex items-center gap-2 text-[#C59B51] text-xs font-bold uppercase tracking-wider mb-1">
                  <MapPin className="w-4 h-4" />
                  <span>{hq.city}</span>
                </div>
                <p className="text-xs font-semibold text-[#58111A] mb-1">{hq.addr}</p>
                <p className="text-[11px] text-[#7C2335]">{hq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
