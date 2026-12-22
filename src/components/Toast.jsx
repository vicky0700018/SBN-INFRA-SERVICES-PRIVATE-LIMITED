import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';

export function Toast() {
  const { toast, dismissToast } = useStore();
  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-20 right-4 sm:right-6 z-[100] max-w-md animate-fade-in"
    >
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-xl shadow-2xl border backdrop-blur-md ${
          isError
            ? 'bg-red-950/95 border-red-500/40 text-white'
            : isInfo
            ? 'bg-[#171345]/95 border-[#B58A38]/50 text-white'
            : 'bg-[#171345]/95 border-[#D6B66B]/60 text-white'
        }`}
      >
        <span
          className={`mt-0.5 shrink-0 ${
            isError ? 'text-red-400' : 'text-[#D6B66B]'
          }`}
        >
          <Icon name={isError ? 'close' : 'checkCircle'} className="w-5 h-5" />
        </span>
        <p className="text-sm font-medium leading-snug pr-2">{toast.message}</p>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="text-white/60 hover:text-white transition-colors shrink-0"
        >
          <Icon name="close" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
