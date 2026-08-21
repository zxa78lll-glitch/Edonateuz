import React, { useEffect } from 'react';
import { CheckCircle2, Zap, X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div className="glass-card px-4 py-3 rounded-2xl border-2 border-amber-400 bg-slate-900 shadow-2xl flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5 fill-amber-400" />
        </div>
        <span className="text-xs font-bold text-white pr-2">{message}</span>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
