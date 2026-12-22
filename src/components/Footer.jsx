import React from 'react';
import { useStore } from '../context/StoreContext';
import { PUBLIC_NAV_ITEMS } from '../utils/router';
import { Icon, SbnLogo } from './Icons';

export function Footer({ navigate }) {
  const { data, showToast } = useStore();
  const { companyProfile, contactInfo, socialLinks, services } = data;

  const coreServices = services.slice(0, 6);
  const socialDefs = [
    { key: 'instagram', label: 'Instagram', url: socialLinks.instagram },
    { key: 'linkedin', label: 'LinkedIn', url: socialLinks.linkedin },
    { key: 'facebook', label: 'Facebook', url: socialLinks.facebook },
    { key: 'youtube', label: 'YouTube', url: socialLinks.youtube },
  ];

  const colHeading = 'font-display text-xs font-extrabold uppercase tracking-[0.18em] text-[#DEC078]';
  const navLink = 'text-sm text-white/75 hover:text-[#DEC078] transition-colors inline-flex items-center gap-1.5';

  return (
    <footer className="bg-night text-white border-t border-[#C59B3D]/25">
      <div className="wrap py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1.1fr_1.3fr]">
        {/* Brand Column */}
        <div className="space-y-5">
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs text-[#DEC078] font-semibold">
            <span>CIN:</span>
            <span className="text-white/90 font-mono">{companyProfile.cin}</span>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {socialDefs.map((item) => {
              const hasUrl = item.url && item.url.trim() !== '';
              const cls =
                'px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-[#DEC078] hover:bg-[#C59B3D] text-xs font-semibold text-white/85 hover:text-[#0F213B] transition-all cursor-pointer';
              return hasUrl ? (
                <a
                  key={item.key}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cls}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    showToast(
                      `${item.label} link is not configured yet. Set it in Admin > Social Media Links.`,
                      'info'
                    )
                  }
                  className={cls}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className={colHeading}>Quick Links</h3>
          <ul className="mt-5 space-y-2.5">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <a
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.path);
                  }}
                  className={navLink}
                >
                  <Icon name="chevronRight" className="w-3.5 h-3.5 text-[#C59B3D]" />
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
            <li className="pt-2 border-t border-white/10">
              <a
                href="/admin/login"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/admin/login');
                }}
                className="text-sm text-[#DEC078] hover:text-white transition-colors inline-flex items-center gap-1.5 font-semibold"
              >
                <Icon name="lock" className="w-3.5 h-3.5" />
                <span>Admin Login</span>
              </a>
            </li>
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h3 className={colHeading}>Our Services</h3>
          <ul className="mt-5 space-y-2.5">
            {coreServices.map((srv) => (
              <li key={srv.id}>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className={navLink}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C59B3D] shrink-0" />
                  <span className="line-clamp-1">{srv.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className={colHeading}>Registered Office</h3>
          <address className="mt-5 space-y-3.5 text-sm not-italic text-white/75">
            <div className="flex items-start gap-2.5">
              <Icon name="mapPin" className="w-4 h-4 text-[#DEC078] shrink-0 mt-1" />
              <p className="leading-relaxed text-xs sm:text-sm">{contactInfo.address}</p>
            </div>
            <div className="flex items-start gap-2.5">
              <Icon name="phone" className="w-4 h-4 text-[#DEC078] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <a
                  href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                  className="block hover:text-[#DEC078] transition-colors"
                >
                  {contactInfo.phone1}
                </a>
                <a
                  href={`tel:${contactInfo.phone2.replace(/\s+/g, '')}`}
                  className="block hover:text-[#DEC078] transition-colors"
                >
                  {contactInfo.phone2}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <Icon name="mail" className="w-4 h-4 text-[#DEC078] shrink-0" />
              <a
                href={`mailto:${contactInfo.email}`}
                className="hover:text-[#DEC078] transition-colors break-all"
              >
                {contactInfo.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Icon name="globe" className="w-4 h-4 text-[#DEC078] shrink-0" />
              <span>{companyProfile.website}</span>
            </div>
          </address>
        </div>
      </div>

      {/* Bottom Legal & Credit Bar */}
      <div className="border-t border-white/10">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60 text-center sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {companyProfile.name}. CIN {companyProfile.cin}.
          </p>
          <p className="text-white/85 font-semibold">
            Designed and development by SOSynch Ai Tech
          </p>
        </div>
      </div>
    </footer>
  );
}
