import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { btn, PageHero } from '../components/UiKit';

export function TenderingPage({ navigate }) {
  const { data } = useStore();
  const { tenderingConsultancy } = data;

  return (
    <div>
      <PageHero
        eyebrow="Public Procurement & Advisory Desk"
        title="Tendering, Contractor Registration & Consultancy Services"
        text="Structured end-to-end assistance for online e-tendering, PWD registrations & renewals, GeM portal onboarding, procurement strategy, and technical-administrative governance."
        image="/images/service-tendering.png"
      >
        <button
          type="button"
          onClick={() => navigate('/contact')}
          className={btn.primary}
        >
          <span>{tenderingConsultancy.ctaButtonText}</span>
          <Icon name="arrowRight" className="w-4 h-4" />
        </button>
      </PageHero>

      {/* Specialized Tendering & Consultancy Modules */}
      <section className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenderingConsultancy.modules.map((mod, idx) => (
              <Reveal key={mod.id} delay={idx * 45}>
                <article className="h-full bg-white rounded-2xl p-7 border border-[#1E3A5F]/10 shadow-sm hover:shadow-xl hover:border-[#C59B3D]/50 transition-all duration-300 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#1E3A5F]/5 text-[#1E3A5F] text-[11px] font-bold uppercase tracking-wider">
                        {mod.tag}
                      </span>
                      <span className="font-mono text-xs text-[#C59B3D] font-bold">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#152C4E]">{mod.title}</h2>
                    <p className="text-sm text-[#64748B] leading-relaxed">{mod.summary}</p>
                    <ul className="space-y-2 pt-2 border-t border-[#1E3A5F]/10">
                      {(mod.highlights || []).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#1E293B]">
                          <Icon name="check" className="w-4 h-4 text-[#C59B3D] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A5F] hover:text-[#C59B3D] transition-colors pt-2 cursor-pointer"
                  >
                    <span>Inquire for {mod.title}</span>
                    <Icon name="arrowRight" className="w-4 h-4" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Dedicated CTA Banner */}
          <div className="rounded-3xl bg-night text-white p-8 sm:p-12 shadow-lift border border-[#C59B3D]/35 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#DEC078]">
                Dedicated Tendering Support
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {tenderingConsultancy.ctaHeading}
              </h2>
              <p className="text-white/85 text-sm sm:text-base">{tenderingConsultancy.ctaSubtext}</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className={`${btn.primary} shrink-0`}
            >
              <span>{tenderingConsultancy.ctaButtonText}</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
