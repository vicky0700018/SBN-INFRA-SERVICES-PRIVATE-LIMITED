import React, { useState, useEffect } from 'react';
import { PUBLIC_NAV_ITEMS } from '../utils/router';
import { useStore } from '../context/StoreContext';
import { Icon, SbnLogo } from './Icons';

export function Header({ currentPath, navigate }) {
  const { data } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentPath]);

  const primaryTabs = PUBLIC_NAV_ITEMS.filter((item) => item.path !== '/contact');
  const contactTab =
    PUBLIC_NAV_ITEMS.find((item) => item.path === '/contact') ||
    PUBLIC_NAV_ITEMS[PUBLIC_NAV_ITEMS.length - 1];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full h-[72px] flex items-center transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-slate-200/90 shadow-[0_12px_36px_-14px_rgba(15,33,59,0.22)]'
          : 'bg-white/92 backdrop-blur-md border-slate-200/75 shadow-sm'
      }`}
    >
      <div className="wrap flex items-center justify-between gap-3 xl:gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B3D] rounded-xl transition-transform duration-200 hover:scale-[1.01]"
          aria-label={data.companyProfile.name}
        >
          <SbnLogo variant="dark" />
        </a>

        {/* Desktop Navigation Pills */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1 p-1 rounded-full bg-[#F1F5F9]/90 border border-[#1E3A5F]/10"
        >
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
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap px-3 xl:px-3.5 py-2 rounded-full text-[12.5px] xl:text-[13.5px] transition-all duration-200 ${
                  active
                    ? 'bg-[#0F213B] text-[#F4D58D] font-bold shadow-sm'
                    : 'text-[#0F213B] hover:bg-white hover:text-[#B58A38] font-semibold'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a
            href={`tel:${data.contactInfo.phone1.replace(/\s+/g, '')}`}
            aria-label={`Call ${data.contactInfo.phone1}`}
            title={`Call ${data.contactInfo.phone1}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1E3A5F]/15 bg-[#F8FAFC] text-[#152C4E] hover:border-[#C59B3D] hover:bg-[#FEF9E7] hover:text-[#B58A38] transition-colors"
          >
            <Icon name="phone" className="w-4 h-4" />
          </a>
          <a
            href={contactTab.path}
            onClick={(e) => {
              e.preventDefault();
              navigate(contactTab.path);
            }}
            aria-current={currentPath === contactTab.path ? 'page' : undefined}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] xl:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
              currentPath === contactTab.path
                ? 'bg-[#152C4E] text-[#DEC078] shadow-lift ring-2 ring-[#C59B3D]/50'
                : 'bg-gradient-to-r from-[#C59B3D] via-[#DEC078] to-[#C59B3D] text-[#0F213B] shadow-soft hover:shadow-lift hover:-translate-y-0.5'
            }`}
          >
            <span>{contactTab.label}</span>
            <Icon name="arrowRight" className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full text-[#152C4E] bg-[#F1F5F9] hover:bg-[#E2E8F0] border border-[#1E3A5F]/10 transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          <Icon name={mobileOpen ? 'close' : 'menu'} className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 border-t border-slate-200 bg-white/98 backdrop-blur-xl animate-fade-in shadow-xl max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="wrap py-4 space-y-1.5">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              const isContact = item.path === '/contact';
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    active
                      ? 'bg-[#152C4E] text-[#DEC078] shadow-sm'
                      : isContact
                      ? 'bg-gradient-to-r from-[#C59B3D] to-[#DEC078] text-[#0F213B]'
                      : 'text-[#152C4E] hover:bg-[#F1F5F9]'
                  }`}
                >
                  <span>{item.label}</span>
                  <Icon name="chevronRight" className="w-4 h-4 opacity-70" />
                </a>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-200 flex flex-wrap items-center gap-3 text-xs text-[#64748B] px-1">
              <a
                href={`tel:${data.contactInfo.phone1.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#152C4E] hover:text-[#C59B3D]"
              >
                <Icon name="phone" className="w-3.5 h-3.5 text-[#C59B3D]" />
                <span>{data.contactInfo.phone1}</span>
              </a>
              <span>•</span>
              <a
                href={`mailto:${data.contactInfo.email}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#152C4E] hover:text-[#C59B3D]"
              >
                <Icon name="mail" className="w-3.5 h-3.5 text-[#C59B3D]" />
                <span>{data.contactInfo.email}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
