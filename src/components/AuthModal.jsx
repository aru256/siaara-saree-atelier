import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, User, Lock, Mail, LogOut, ClipboardList } from 'lucide-react';

export default function AuthModal() {
  const { authOpen, setAuthOpen, authMode, setAuthMode, user, login, logout, navigatePage } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  if (!authOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    login(email, name);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setAuthOpen(false)} />

      <div className="relative w-full max-w-md obsidian-glass rounded-3xl overflow-hidden z-10 text-left text-[#F6F1E7]">
        <div className="p-5 border-b border-[#D4AF6A]/25 flex items-center justify-between bg-black/30">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#D4AF6A]" />
            <h3 className="font-cinzel text-base font-bold text-[#F2DB9F] tracking-wider uppercase">
              {user ? 'Investor Profile' : authMode === 'login' ? 'Private Client Sign In' : 'Create Investor Account'}
            </h3>
          </div>
          <button onClick={() => setAuthOpen(false)} className="p-1.5 rounded-full hover:bg-white/10 text-[#F2DB9F] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {user ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-black/35 border border-[#D4AF6A]/25">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#F0D69A] to-[#A67C33] text-[#090807] flex items-center justify-center font-cinzel text-lg font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-cormorant text-xl font-bold text-[#F6F1E7]">{user.name}</h4>
                  <p className="text-xs text-[#B9AE9C]">{user.email}</p>
                  <span className="text-[10px] text-[#F2DB9F] font-semibold">Vyara Private Desk Member</span>
                </div>
              </div>

              <button
                onClick={() => { setAuthOpen(false); navigatePage('inquiries'); }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.06] border border-[#D4AF6A]/35 hover:border-[#F2DB9F] text-[#F6F1E7] text-xs font-semibold flex items-center justify-between cursor-pointer"
              >
                <span className="flex items-center gap-2"><ClipboardList className="w-4 h-4 text-[#D4AF6A]" /><span>My Site Visits & Inquiries</span></span>
                <span className="text-[10px] font-bold text-[#F2DB9F]">Open →</span>
              </button>

              <button onClick={logout} className="w-full py-2.5 px-4 rounded-xl border border-rose-400/50 text-rose-200 hover:bg-rose-950/60 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer">
                <LogOut className="w-4 h-4" /><span>Sign Out</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#B9AE9C] leading-relaxed">
                Access RERA floor plate archives, saved residences, and live inspection itineraries.
              </p>

              {authMode === 'register' && (
                <div>
                  <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-wider mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D4AF6A] pointer-events-none z-10" />
                    <input type="text" required placeholder="e.g. Vikramaditya Kapoor" value={name} onChange={(e) => setName(e.target.value)} style={{ paddingLeft: '3.25rem' }} className="w-full !pl-14 pr-3 py-2 rounded-xl text-xs input-with-icon" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-wider mb-1">Email Address *</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D4AF6A] pointer-events-none z-10" />
                  <input type="email" required placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ paddingLeft: '3.25rem' }} className="w-full !pl-14 pr-3 py-2 rounded-xl text-xs input-with-icon" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#F2DB9F] uppercase tracking-wider mb-1">Password *</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#D4AF6A] pointer-events-none z-10" />
                  <input type="password" required placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} style={{ paddingLeft: '3.25rem' }} className="w-full !pl-14 pr-3 py-2 rounded-xl text-xs input-with-icon" />
                </div>
              </div>

              <button type="submit" className="btn-luxury-primary w-full !py-2.5 !text-xs mt-2">
                {authMode === 'login' ? 'Sign In to Investor Portal' : 'Create Private Account'}
              </button>

              <div className="pt-2 text-center text-xs text-[#B9AE9C]">
                {authMode === 'login' ? (
                  <p>New to Vyara Estates? <button type="button" onClick={() => setAuthMode('register')} className="font-bold text-[#F2DB9F] underline cursor-pointer">Register Here</button></p>
                ) : (
                  <p>Already registered? <button type="button" onClick={() => setAuthMode('login')} className="font-bold text-[#F2DB9F] underline cursor-pointer">Sign In</button></p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
