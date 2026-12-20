import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  ArrowLeft, MessageCircle, Phone, Mail, MapPin, Sparkles, CheckCircle2, Calendar
} from 'lucide-react';

export default function ContactUsPage() {
  const { navigatePage, properties, createInquiry, showToast } = useStore();

  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', preferredDate: '',
    preferredTime: '04:30 PM (Golden Hour Inspection)',
    propertyId: properties[0]?.id || '', notes: ''
  });
  const [submittedRef, setSubmittedRef] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetProp = properties.find((p) => p.id === formData.propertyId) || properties[0];
    const inq = createInquiry({
      property: targetProp, type: 'siteVisit',
      customer: { name: formData.name, phone: formData.phone, email: formData.email || 'client@vyaraestates.in' },
      preferredDate: formData.preferredDate || 'Requested Soon',
      preferredTime: formData.preferredTime,
      notes: formData.notes
    });
    setSubmittedRef(inq.inquiryId);
    showToast('Your private property briefing has been confirmed.', 'gold');
  };

  return (
    <div className="relative min-h-screen bg-[#090807] text-[#F6F1E7] pt-4 pb-24 text-left overflow-hidden">
      <div
        className="section-photo-layer"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/90 via-[#0E0B09]/88 to-[#090807]/96 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-2 py-3 border-b border-[#D4AF6A]/20 mb-8 text-xs text-[#B9AE9C]">
          <button onClick={() => navigatePage('home')} className="flex items-center gap-1 text-[#F2DB9F] font-bold hover:text-white cursor-pointer">
            <ArrowLeft className="w-4 h-4" /><span>Home</span>
          </button>
          <span className="text-[#D4AF6A] font-bold">/</span>
          <span className="font-semibold text-[#F6F1E7]">Contact Private Desk</span>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18130F]/85 text-[#F2DB9F] border border-[#D4AF6A]/45 text-[11px] font-bold uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A]" /><span>Private Client Desk</span>
          </div>
          <h1 className="font-cormorant text-4xl sm:text-6xl text-[#F6F1E7] mb-3">
            Connect with <span className="font-italiana italic text-gold-shimmer">Vyara Estates</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#D8CEC0] font-light leading-relaxed">
            Arrange confidential chauffeur inspections, request RERA legal dossiers, or speak with our NRI wealth desk across Mumbai, Delhi NCR, and Bengaluru.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <a href="https://wa.me/919820054321?text=Hello%20Vyara%20Estates" target="_blank" rel="noopener noreferrer" className="obsidian-card p-6 rounded-3xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-950/90 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#B9AE9C] uppercase tracking-wider block mb-0.5">Instant Line</span>
              <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F] mb-1">WhatsApp Desk</h3>
              <p className="text-xs text-[#DFD6C7] leading-relaxed mb-2">Live pricing sheets, floor plates, and 4K virtual tours.</p>
              <span className="text-xs font-bold text-emerald-300">Start Chat →</span>
            </div>
          </a>

          <a href="tel:+919820054321" className="obsidian-card p-6 rounded-3xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F0D69A] to-[#A67C33] text-[#090807] flex items-center justify-center shrink-0">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#B9AE9C] uppercase tracking-wider block mb-0.5">Direct Board</span>
              <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F] mb-1">+91 98200 54321</h3>
              <p className="text-xs text-[#DFD6C7] leading-relaxed mb-2">Monday – Sunday · 9:30 AM – 8:30 PM IST</p>
              <span className="text-xs font-bold text-[#F2DB9F]">Call Direct →</span>
            </div>
          </a>

          <a href="mailto:concierge@vyaraestates.in" className="obsidian-card p-6 rounded-3xl flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/[0.06] border border-[#D4AF6A]/40 text-[#F2DB9F] flex items-center justify-center shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#B9AE9C] uppercase tracking-wider block mb-0.5">Family Offices</span>
              <h3 className="font-cinzel text-sm font-bold text-[#F2DB9F] mb-1">concierge@vyaraestates.in</h3>
              <p className="text-xs text-[#DFD6C7] leading-relaxed mb-2">NRI structuring & legal queries within 4 hours.</p>
              <span className="text-xs font-bold text-[#F2DB9F]">Email Advisory →</span>
            </div>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 obsidian-glass p-8 sm:p-10 rounded-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F0D69A] to-[#A67C33] text-[#090807] flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-cormorant text-3xl font-bold text-[#F6F1E7]">Book a Private Viewing</h2>
                <p className="text-xs text-[#B9AE9C]">Arranged with senior advisors and RERA technical documentation.</p>
              </div>
            </div>

            {submittedRef ? (
              <div className="p-8 rounded-2xl bg-black/40 border border-[#D4AF6A]/40 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-950 border border-emerald-400/50 text-emerald-300 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-cinzel text-lg font-bold text-[#F2DB9F]">Viewing Mandate #{submittedRef} Scheduled</h3>
                <p className="text-xs text-[#DFD6C7] max-w-md mx-auto">Our Senior Advisor will coordinate chauffeur itinerary with <strong>{formData.phone}</strong>.</p>
                <div className="flex justify-center gap-3">
                  <button onClick={() => navigatePage('inquiries')} className="btn-luxury-primary !py-2.5 !px-6 !text-xs">View My Inquiries</button>
                  <button onClick={() => setSubmittedRef(null)} className="btn-luxury-outline !py-2 !px-5 !text-xs">New Request</button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Full Name *</label>
                    <input type="text" required placeholder="e.g. Vikramaditya Kapoor" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Phone / WhatsApp *</label>
                    <input type="tel" required placeholder="+91 98200 54321" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Property of Interest</label>
                  <select value={formData.propertyId} onChange={(e) => setFormData({ ...formData, propertyId: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs">
                    {properties.map((p) => <option key={p.id} value={p.id}>{p.title} ({p.location.city})</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Preferred Date</label>
                    <input type="date" value={formData.preferredDate} onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Inspection Window</label>
                    <select value={formData.preferredTime} onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs">
                      <option>10:30 AM (Morning Light)</option>
                      <option>04:30 PM (Golden Hour Inspection)</option>
                      <option>06:30 PM (Live NRI Video Tour)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-[#F2DB9F] mb-1">Advisory Requirements</label>
                  <textarea rows={3} placeholder="Preferred floor stack, Vastu requirements, or lease criteria..." value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} className="w-full !px-3.5 !py-2.5 rounded-xl text-xs" />
                </div>
                <button type="submit" className="btn-luxury-primary w-full !py-3 !text-xs shadow-lg">Confirm Private Briefing Request</button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            {[
              { city: 'Mumbai Headquarters', addr: 'Suite 1402, Maker Maxity, Bandra-Kurla Complex (BKC), Mumbai 400051', desc: 'South Mumbai & Alibaug Coastal Estates Desk.' },
              { city: 'Delhi NCR Salon', addr: 'Level 8, DLF Two Horizon Center, Golf Course Road, Gurugram 122002', desc: 'Lutyens Bungalows, Golf Course Road & Farmhouse Desk.' },
              { city: 'Bengaluru & South Desk', addr: 'Level 4, UB City Concorde Tower, Vittal Mallya Road, Bengaluru 560001', desc: 'Sky Villas, Hyderabad Jubilee Hills & Goa Boutique Desk.' }
            ].map((hq) => (
              <div key={hq.city} className="obsidian-card p-6 rounded-3xl">
                <div className="flex items-center gap-2 text-[#F2DB9F] text-xs font-bold uppercase tracking-widest mb-1.5">
                  <MapPin className="w-4 h-4 text-[#D4AF6A]" /><span>{hq.city}</span>
                </div>
                <p className="text-xs font-semibold text-[#F6F1E7] mb-1">{hq.addr}</p>
                <p className="text-[11px] text-[#B9AE9C]">{hq.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
