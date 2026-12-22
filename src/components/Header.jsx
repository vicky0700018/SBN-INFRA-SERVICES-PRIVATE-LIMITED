import React, { useState, useEffect } from 'react';
import { PUBLIC_NAV_ITEMS } from '../utils/router';
import { useStore } from '../context/StoreContext';
import { Icon, SbnLogo } from './Icons';

export function Header({ currentPath, navigate }) {
  const { data } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const primaryTabs = PUBLIC_NAV_ITEMS.slice(0, 5);
  const contactTab = PUBLIC_NAV_ITEMS[5];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {data.websiteSettings.showAnnouncementBar && (
        <div className="bg-[#171345] text-white/90 text-xs py-2 px-4 text-center border-b border-[#B58A38]/25">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D6B66B] mr-2 align-middle" />
          {data.websiteSettings.announcementText}
        </div>
      )}

      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#171345]/95 backdrop-blur-md shadow-xl border-[#B58A38]/25 py-3'
            : 'bg-[#211B63] border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B66B] rounded-lg"
            aria-label={data.companyProfile.name}
          >
            <SbnLogo variant="light" />
          </a>

          {/* Desktop Navigation (Max 6 main tabs) */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1 xl:gap-2">
            {primaryTabs.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    active
                      ? 'text-[#D6B66B] bg-white/10'
                      : 'text-white/90 hover:text-[#D6B66B] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-[#D6B66B]" />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={contactTab.path}
              onClick={(e) => {
                e.preventDefault();
                navigate(contactTab.path);
              }}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 shadow-md ${
                currentPath === contactTab.path
                  ? 'bg-[#D6B66B] text-[#171345]'
                  : 'bg-[#B58A38] text-white hover:bg-[#D6B66B] hover:text-[#171345] hover:-translate-y-0.5'
              }`}
            >
              <Icon name="phone" className="w-4 h-4" />
              <span>{contactTab.label}</span>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-lg text-white hover:bg-white/10 border border-white/15 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? 'close' : 'menu'} className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#171345] animate-fade-in">
            <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 space-y-1.5">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const active = currentPath === item.path;
                return (
                  <a
                    key={item.path}
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-[#B58A38] text-white'
                        : 'text-white/90 hover:bg-white/10 hover:text-[#D6B66B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <Icon name="chevronRight" className="w-4 h-4 opacity-70" />
                  </a>
                );
              })}
              <div className="pt-3 mt-3 border-t border-white/10 flex flex-wrap gap-3 text-xs text-white/75 px-2">
                <a href={`tel:${data.contactInfo.phone1.replace(/\s+/g, '')}`} className="hover:text-[#D6B66B]">
                  {data.contactInfo.phone1}
                </a>
                <span>•</span>
                <a href={`mailto:${data.contactInfo.email}`} className="hover:text-[#D6B66B]">
                  {data.contactInfo.email}
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
