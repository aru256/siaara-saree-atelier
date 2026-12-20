import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Phone, Mail, MessageCircle, MapPin, Check } from 'lucide-react';

export default function ContactUsPage() {
  const { navigatePage, properties } = useStore();
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    residence: 'General Portfolio Inquiry',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;
    setSent(true);
  };

  return (
    <div className="w-full bg-[#F7F3EC] text-[#191613] pt-24 sm:pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-10 text-left">
        <button
          type="button"
          onClick={() => navigatePage('home')}
          className="inline-flex items-center gap-2 min-h-[44px] pr-4 text-xs font-medium uppercase tracking-[0.18em] text-[#4B433B] hover:text-[#9A7840] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </button>

        <div className="max-w-2xl space-y-3 mb-10">
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#9A7840] font-semibold block">
            Private Client Desk
          </span>
          <h1 className="font-cormorant text-4xl sm:text-6xl font-normal text-[#191613] leading-tight">
            Begin a <span className="italic">Conversation</span>
          </h1>
          <p className="text-sm sm:text-base text-[#4B433B] leading-relaxed">
            Reach our senior advisors directly for private viewings or neighborhood guidance across India.
          </p>
        </div>

        {/* Direct Contact Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-10">
          <a
            href="tel:+919820054321"
            className="surface-card rounded-2xl p-6 space-y-2 block"
          >
            <Phone className="w-4 h-4 text-[#9A7840]" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6458] block">Direct Line</span>
            <p className="font-cormorant text-2xl text-[#191613]">+91 98200 54321</p>
          </a>

          <a
            href="https://wa.me/919820054321?text=Hello%20Vyara%20Estates"
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card rounded-2xl p-6 space-y-2 block"
          >
            <MessageCircle className="w-4 h-4 text-[#9A7840]" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6458] block">WhatsApp</span>
            <p className="font-cormorant text-2xl text-[#191613]">Private Desk Chat</p>
          </a>

          <a
            href="mailto:concierge@vyaraestates.in"
            className="surface-card rounded-2xl p-6 space-y-2 block"
          >
            <Mail className="w-4 h-4 text-[#9A7840]" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#6E6458] block">Email</span>
            <p className="font-cormorant text-xl sm:text-2xl text-[#191613] truncate">concierge@vyaraestates.in</p>
          </a>
        </div>

        {/* Form + Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#FFFDFA] border border-[#E2D9C9] rounded-2xl p-6 sm:p-10">
            {sent ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#EFE9DF] text-[#9A7840] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-cormorant text-3xl text-[#191613]">
                  Thank you, {formData.name}
                </h2>
                <p className="text-sm text-[#4B433B] max-w-sm mx-auto leading-relaxed">
                  Our desk has noted your message and will contact {formData.contact} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFormData({ name: '', contact: '', residence: 'General Portfolio Inquiry', message: '' });
                  }}
                  className="btn-outline-dark"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-cormorant text-3xl text-[#191613]">Send a Note</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="c-name" className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6458]">
                      Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="c-contact" className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6458]">
                      Phone or Email
                    </label>
                    <input
                      id="c-contact"
                      type="text"
                      required
                      placeholder="+91 or email"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-res" className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6458]">
                    Residence of Interest
                  </label>
                  <select
                    id="c-res"
                    value={formData.residence}
                    onChange={(e) => setFormData({ ...formData, residence: e.target.value })}
                  >
                    <option value="General Portfolio Inquiry">General Portfolio Inquiry</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.location.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-msg" className="block text-[11px] uppercase tracking-[0.18em] text-[#6E6458]">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    placeholder="Share preferred viewing dates or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-primary-dark w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-4">
            {[
              { city: 'Mumbai', addr: 'Suite 1402, Maker Maxity, BKC, Mumbai 400051' },
              { city: 'Delhi NCR', addr: 'Level 8, DLF Two Horizon Center, Gurugram 122002' },
              { city: 'Bengaluru', addr: 'Level 4, UB City Concorde Tower, Bengaluru 560001' }
            ].map((office) => (
              <div key={office.city} className="bg-[#EFE9DF] border border-[#E2D9C9] rounded-2xl p-6 space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#9A7840] font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{office.city}</span>
                </div>
                <p className="text-sm text-[#4B433B] leading-relaxed">{office.addr}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
