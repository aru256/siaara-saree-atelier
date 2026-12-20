import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ArrowLeft, Phone, Mail, MessageCircle, MapPin, Check } from 'lucide-react';

export default function ContactUsPage() {
  const { navigatePage, properties } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    residence: properties[0]?.title || '',
    message: ''
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.contact) return;
    setSent(true);
  };

  return (
    <div className="relative min-h-screen bg-[#080706] text-[#F5EFE4] pt-10 pb-28 text-left overflow-hidden">
      <div
        className="section-photo-layer"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=85')"
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#080706]/88 via-[#0A0807]/90 to-[#080706]/98 pointer-events-none z-[1]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <button
          onClick={() => navigatePage('home')}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#F3DEA6]/85 hover:text-white transition-colors mb-12 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>

        {/* Quiet Heading */}
        <div className="max-w-2xl space-y-5 mb-14">
          <span className="text-[10px] uppercase tracking-[0.32em] text-[#D4AF6A] font-medium block">
            Private Client Desk
          </span>
          <h1 className="font-cormorant text-4xl sm:text-6xl font-light text-[#F5EFE4] leading-[1.06]">
            Begin a <span className="font-italiana italic text-gold-shimmer font-normal">Conversation</span>
          </h1>
          <p className="text-sm sm:text-base text-[#DCD2C2] font-light leading-relaxed">
            Reach our senior advisors directly for private viewings, architectural dossiers, or neighborhood guidance across India.
          </p>
        </div>

        {/* Direct Contact Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <a
            href="tel:+919820054321"
            className="obsidian-surface-subtle p-8 rounded-[22px] space-y-3 hover:border-[#D4AF6A]/45 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#D4AF6A]" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block">Direct Line</span>
            <p className="font-cormorant text-2xl text-[#F5EFE4]">+91 98200 54321</p>
          </a>

          <a
            href="https://wa.me/919820054321?text=Hello%20Vyara%20Estates"
            target="_blank"
            rel="noopener noreferrer"
            className="obsidian-surface-subtle p-8 rounded-[22px] space-y-3 hover:border-[#D4AF6A]/45 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#D4AF6A]" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block">WhatsApp</span>
            <p className="font-cormorant text-2xl text-[#F5EFE4]">Private Desk Chat</p>
          </a>

          <a
            href="mailto:concierge@vyaraestates.in"
            className="obsidian-surface-subtle p-8 rounded-[22px] space-y-3 hover:border-[#D4AF6A]/45 transition-colors"
          >
            <Mail className="w-4 h-4 text-[#D4AF6A]" />
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#B2A591] block">Email</span>
            <p className="font-cormorant text-xl sm:text-2xl text-[#F5EFE4] truncate">concierge@vyaraestates.in</p>
          </a>
        </div>

        {/* Simple Message Form + Salons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 obsidian-glass p-8 sm:p-11 rounded-[26px]">
            {sent ? (
              <div className="py-12 text-center space-y-5">
                <div className="w-12 h-12 rounded-full border border-[#D4AF6A]/55 text-[#F3DEA6] flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-cormorant text-3xl font-light text-[#F5EFE4]">
                  Thank you, {formData.name}
                </h2>
                <p className="text-sm text-[#DCD2C2] font-light max-w-sm mx-auto leading-relaxed">
                  Our advisory desk has received your note and will reach out to {formData.contact} shortly.
                </p>
                <button
                  onClick={() => {
                    setSent(false);
                    setFormData({ name: '', contact: '', residence: properties[0]?.title || '', message: '' });
                  }}
                  className="btn-editorial-ghost"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="font-cormorant text-3xl font-light text-[#F5EFE4]">
                  Send a Note
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#B2A591]">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#B2A591]">
                      Phone or Email
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+91 or email address"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#B2A591]">
                    Residence of Interest
                  </label>
                  <select
                    value={formData.residence}
                    onChange={(e) => setFormData({ ...formData, residence: e.target.value })}
                  >
                    <option value="General Inquiry">General Portfolio Inquiry</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.location.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-[0.24em] text-[#B2A591]">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Share preferred viewing dates or questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-editorial-gold">
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {[
              {
                city: 'Mumbai',
                addr: 'Suite 1402, Maker Maxity, Bandra-Kurla Complex, Mumbai 400051'
              },
              {
                city: 'Delhi NCR',
                addr: 'Level 8, DLF Two Horizon Center, Golf Course Road, Gurugram 122002'
              },
              {
                city: 'Bengaluru',
                addr: 'Level 4, UB City Concorde Tower, Vittal Mallya Road, Bengaluru 560001'
              }
            ].map((office) => (
              <div key={office.city} className="obsidian-surface-subtle p-7 rounded-[22px] space-y-2">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#D4AF6A] font-medium">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{office.city}</span>
                </div>
                <p className="text-sm text-[#DCD2C2] font-light leading-relaxed">
                  {office.addr}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
