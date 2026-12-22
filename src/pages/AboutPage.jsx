import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function AboutPage({ navigate }) {
  const { data } = useStore();
  const { companyProfile, aboutContent, directors } = data;

  return (
    <div>
      {/* Page Hero Header */}
      <section className="bg-gradient-to-br from-[#152C4E] via-[#1E3A5F] to-[#264B7A] text-white py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 30%, rgba(222,192,120,0.4), transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#DEC078]">
            <span>Corporate Profile</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            About {companyProfile.name}
          </h1>
          <p className="text-white/85 max-w-2xl text-base sm:text-lg leading-relaxed">
            Dedicated civil infrastructure execution, construction coordination, government tendering, and project management advisory.
          </p>
        </div>
      </section>

      {/* Company Introduction & Background */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                  Company Introduction
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152C4E]">
                  Building Trust Through Structured Engineering &amp; Governance
                </h2>
                <p className="text-[#1E293B] leading-relaxed text-base">
                  {aboutContent.introduction}
                </p>
                <p className="text-[#64748B] leading-relaxed text-base">
                  {aboutContent.background}
                </p>
                <div className="p-5 rounded-2xl bg-[#F8FAFC] border-l-4 border-[#C59B3D] space-y-2">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#1E3A5F]">
                    Business Overview
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">
                    {aboutContent.businessOverview}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#1E3A5F]/10">
                  <img
                    src={aboutContent.heroImage}
                    alt="SBN INFRA engineering leadership on site"
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#1E3A5F]/10">
                  <img
                    src={aboutContent.secondaryImage}
                    alt="SBN INFRA technical planning and engineering boardroom"
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Directors / Leadership Section */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-y border-[#1E3A5F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                Corporate Leadership
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E]">
                Board of Directors
              </h2>
              <p className="text-sm sm:text-base text-[#64748B]">
                Stewardship committed to ethical governance, project discipline, and reliable delivery.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {directors.map((director, idx) => (
              <Reveal key={director.id} delay={idx * 90}>
                <div className="h-full bg-white rounded-2xl p-8 border border-[#1E3A5F]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1E3A5F] to-[#152C4E] text-[#DEC078] font-display font-extrabold text-xl flex items-center justify-center shadow-md border border-[#C59B3D]/40 shrink-0">
                        {director.name
                          .split(' ')
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C59B3D]/15 text-[#C59B3D] text-[11px] font-bold uppercase tracking-wider mb-1">
                          {director.designation}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#152C4E]">
                          {director.name}
                        </h3>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#1E3A5F]/10 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                        {director.focusArea}
                      </p>
                      <p className="text-sm text-[#64748B] leading-relaxed">{director.overview}</p>
                    </div>
                  </div>

                  <div className="text-xs text-[#64748B] font-medium flex items-center gap-2 pt-2">
                    <span className="w-2 h-2 rounded-full bg-[#C59B3D]" />
                    <span>{companyProfile.name}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Philosophy */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Reveal>
              <div className="h-full p-8 rounded-2xl bg-[#1E3A5F] text-white space-y-4 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#C59B3D] text-white flex items-center justify-center">
                  <Icon name="sparkles" className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold">Our Mission</h2>
                <p className="text-white/85 leading-relaxed text-sm sm:text-base">
                  {aboutContent.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full p-8 rounded-2xl bg-[#F8FAFC] border-2 border-[#C59B3D]/40 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center">
                  <Icon name="globe" className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#152C4E]">Our Vision</h2>
                <p className="text-[#1E293B] leading-relaxed text-sm sm:text-base">
                  {aboutContent.vision}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Philosophy, Quality & Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Reveal>
              <div className="h-full p-7 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#152C4E]">
                  Working Philosophy
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{aboutContent.philosophy}</p>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="h-full p-7 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#152C4E]">
                  Quality &amp; Commitment
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {aboutContent.qualityCommitment}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="h-full p-7 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#152C4E]">
                  Infrastructure Management Approach
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">{aboutContent.approach}</p>
              </div>
            </Reveal>
          </div>

          {/* Bottom CTA */}
          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#C59B3D] hover:bg-[#152C4E] text-white font-semibold transition-all shadow-lg cursor-pointer"
            >
              <span>Connect With Our Leadership &amp; Team</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
