import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from './Icons';

export function FloatingActions() {
  const { data, showToast } = useStore();
  const instagramUrl = (data.socialLinks.instagram || '').trim();
  const whatsappHref = 'https://wa.me/918788025884';
  const callHref = 'tel:+918788025884';

  const handleInstagramClick = (e) => {
    if (!instagramUrl) {
      e.preventDefault();
      showToast(
        'Official Instagram link can be configured in the Admin Panel under Social Media Links.',
        'info'
      );
    }
  };

  return (
    <div
      className="fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2 sm:gap-2.5"
      aria-label="Quick contact actions"
    >
      {/* Instagram */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3 py-1.5 rounded-lg bg-[#152C4E] text-white text-xs font-semibold shadow-lg whitespace-nowrap border border-white/10">
          {instagramUrl ? 'Visit Instagram' : 'Instagram (Configure in Admin)'}
        </span>
        <a
          href={instagramUrl || '#instagram'}
          target={instagramUrl ? '_blank' : undefined}
          rel={instagramUrl ? 'noopener noreferrer' : undefined}
          onClick={handleInstagramClick}
          aria-label="Instagram"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center ring-2 ring-white/80"
        >
          <Icon name="instagram" className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      </div>

      {/* WhatsApp */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3 py-1.5 rounded-lg bg-[#152C4E] text-white text-xs font-semibold shadow-lg whitespace-nowrap border border-white/10">
          WhatsApp +91 87880 25884
        </span>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Inquiry"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center ring-2 ring-white/80"
        >
          <Icon name="whatsapp" className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      </div>

      {/* Call */}
      <div className="group relative flex items-center">
        <span className="pointer-events-none mr-3 hidden sm:inline-block opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 px-3 py-1.5 rounded-lg bg-[#152C4E] text-white text-xs font-semibold shadow-lg whitespace-nowrap border border-white/10">
          Call +91 87880 25884
        </span>
        <a
          href={callHref}
          aria-label="Call SBN Infra"
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E3A5F] hover:bg-[#C59B3D] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-200 flex items-center justify-center ring-2 ring-[#DEC078]"
        >
          <Icon name="phone" className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      </div>
    </div>
  );
}
