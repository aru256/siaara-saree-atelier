import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { X, User, Lock, Mail, LogOut, ClipboardList } from 'lucide-react';

export default function AuthModal() {
  const {
    authOpen,
    setAuthOpen,
    authMode,
    setAuthMode,
    user,
    login,
    logout,
    navigatePage
  } = useStore();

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
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm transition-opacity"
        onClick={() => setAuthOpen(false)}
      />

      <div className="relative w-full max-w-md bg-[#FAF7F2] rounded-3xl border border-[#C59B51]/35 shadow-2xl overflow-hidden z-10 text-left animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-5 border-b border-[#C59B51]/25 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#58111A]" />
            <h3 className="font-cinzel text-base font-bold text-[#58111A] tracking-wider uppercase">
              {user ? 'Investor Profile' : authMode === 'login' ? 'Private Client Sign In' : 'Create Investor Account'}
            </h3>
          </div>
          <button
            onClick={() => setAuthOpen(false)}
            className="p-1.5 rounded-full hover:bg-[#EFE8DA] text-[#58111A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {user ? (
            <div className="space-y-5">
              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-[#C59B51]/20">
                <div className="w-12 h-12 rounded-full bg-[#58111A] text-[#E4C58B] flex items-center justify-center font-cinzel text-lg font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-cormorant text-lg font-bold text-[#58111A]">{user.name}</h4>
                  <p className="text-xs text-[#7C2335]">{user.email}</p>
                  <span className="text-[10px] text-[#C59B51] font-semibold">Vyara Private Desk Member</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setAuthOpen(false);
                  navigatePage('inquiries');
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white border border-[#C59B51]/30 hover:border-[#58111A] text-[#58111A] text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-[#C59B51]" />
                  <span>My Site Visits & Inquiries</span>
                </span>
                <span className="text-[10px] font-bold text-[#C59B51]">Open →</span>
              </button>

              <button
                onClick={logout}
                className="w-full py-2.5 px-4 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#7C2335] leading-relaxed">
                Access RERA floor plate archives, saved residences, and live inspection itineraries.
              </p>

              {authMode === 'register' && (
                <div>
                  <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C2335]/60 pointer-events-none z-10" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vikramaditya Kapoor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      style={{ paddingLeft: '3.25rem' }}
                      className="w-full !pl-14 pr-3 py-2 rounded-xl border border-[#C59B51]/40 text-xs text-[#58111A] bg-white focus:outline-none focus:border-[#58111A] input-with-icon"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C2335]/60 pointer-events-none z-10" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ paddingLeft: '3.25rem' }}
                    className="w-full !pl-14 pr-3 py-2 rounded-xl border border-[#C59B51]/40 text-xs text-[#58111A] bg-white focus:outline-none focus:border-[#58111A] input-with-icon"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#58111A] uppercase tracking-wider mb-1">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#7C2335]/60 pointer-events-none z-10" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '3.25rem' }}
                    className="w-full !pl-14 pr-3 py-2 rounded-xl border border-[#C59B51]/40 text-xs text-[#58111A] bg-white focus:outline-none focus:border-[#58111A] input-with-icon"
                  />
                </div>
              </div>

              <button type="submit" className="btn-luxury-primary w-full !py-2.5 !text-xs mt-2 cursor-pointer">
                {authMode === 'login' ? 'Sign In to Investor Portal' : 'Create Private Account'}
              </button>

              <div className="pt-2 text-center text-xs text-[#7C2335]">
                {authMode === 'login' ? (
                  <p>
                    New to Vyara Estates?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('register')}
                      className="font-bold text-[#58111A] underline cursor-pointer"
                    >
                      Register Here
                    </button>
                  </p>
                ) : (
                  <p>
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className="font-bold text-[#58111A] underline cursor-pointer"
                    >
                      Sign In
                    </button>
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
