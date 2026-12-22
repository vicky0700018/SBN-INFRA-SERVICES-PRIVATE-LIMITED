import React from 'react';
import { useStore } from '../context/StoreContext';
import { PUBLIC_NAV_ITEMS } from '../utils/router';
import { Icon, SbnLogo } from './Icons';

export function Footer({ navigate }) {
  const { data } = useStore();
  const { companyProfile, contactInfo, socialLinks, services } = data;

  const coreServices = services.slice(0, 6);
  const configuredSocials = [
    { key: 'instagram', label: 'Instagram', url: socialLinks.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: socialLinks.linkedin },
    { key: 'facebook', label: 'Facebook', url: socialLinks.facebook },
    { key: 'youtube', label: 'YouTube', url: socialLinks.youtube },
  ].filter((s) => s.url && s.url.trim() !== '');

  return (
    <footer className="bg-[#171345] text-white border-t border-[#B58A38]/30">
      <div className="h-1 gold-shimmer-line" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block"
            >
              <SbnLogo variant="light" />
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {companyProfile.description}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-[#D6B66B] font-medium">
              <span>CIN:</span>
              <span className="text-white/90 font-mono">{companyProfile.cin}</span>
            </div>

            {configuredSocials.length > 0 && (
              <div className="pt-2">
                <p className="text-xs uppercase tracking-wider text-white/50 mb-2.5 font-semibold">
                  Follow Us
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {configuredSocials.map((item) => (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#B58A38] text-xs font-medium text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D6B66B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.path);
                    }}
                    className="text-white/75 hover:text-[#D6B66B] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Icon name="chevronRight" className="w-3.5 h-3.5 text-[#B58A38]" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              <li className="pt-1 border-t border-white/10">
                <a
                  href="/admin/login"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/admin/login');
                  }}
                  className="text-[#D6B66B] hover:text-white transition-colors inline-flex items-center gap-1.5 font-medium"
                >
                  <Icon name="lock" className="w-3.5 h-3.5" />
                  <span>Admin Login</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D6B66B] mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {coreServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="/services"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/services');
                    }}
                    className="text-white/75 hover:text-[#D6B66B] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B58A38] shrink-0" />
                    <span className="line-clamp-1">{srv.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3.5 text-sm">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#D6B66B] mb-4">
              Contact Information
            </h3>
            <div className="flex items-start gap-3 text-white/80">
              <Icon name="mapPin" className="w-4 h-4 text-[#D6B66B] shrink-0 mt-1" />
              <p className="leading-relaxed text-xs sm:text-sm">{contactInfo.address}</p>
            </div>
            <div className="flex items-start gap-3 text-white/80">
              <Icon name="phone" className="w-4 h-4 text-[#D6B66B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <a
                  href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                  className="block hover:text-[#D6B66B] transition-colors"
                >
                  {contactInfo.phone1}
                </a>
                <a
                  href={`tel:${contactInfo.phone2.replace(/\s+/g, '')}`}
                  className="block hover:text-[#D6B66B] transition-colors"
                >
                  {contactInfo.phone2}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Icon name="mail" className="w-4 h-4 text-[#D6B66B] shrink-0" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:text-[#D6B66B] transition-colors break-all"
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Icon name="globe" className="w-4 h-4 text-[#D6B66B] shrink-0" />
              <span>{companyProfile.website}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Credit Bar */}
      <div className="bg-[#110D35] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {companyProfile.name}. All rights reserved.
          </p>
          <p className="text-white/80 font-medium">
            Designed and development by SOSynch Ai Tech
          </p>
        </div>
      </div>
    </footer>
  );
}
