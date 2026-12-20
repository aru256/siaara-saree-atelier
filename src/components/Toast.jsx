import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Info } from 'lucide-react';

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[200] max-w-sm bg-[#14100D]/95 backdrop-blur-xl text-[#F6F1E7] border border-[#D4AF6A]/65 px-4 py-3 rounded-2xl shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_24px_rgba(212,175,106,0.2)] flex items-center gap-3">
      <div className="w-7 h-7 rounded-full bg-[#D4AF6A] text-[#090807] flex items-center justify-center shrink-0">
        {toast.type === 'info' ? <Info className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
      </div>
      <p className="text-xs font-semibold leading-snug text-left">{toast.message}</p>
    </div>
  );
}
