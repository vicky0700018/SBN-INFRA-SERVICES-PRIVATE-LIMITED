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
      <section className="bg-[#171345] text-white py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 30%, rgba(214,182,107,0.4), transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D6B66B]">
            <span>Corporate Profile</span>
            <span>•</span>
            <span>CIN: {companyProfile.cin}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl leading-tight">
            About {companyProfile.name}
          </h1>
          <p className="text-white/80 max-w-2xl text-base sm:text-lg leading-relaxed">
            Dedicated civil infrastructure execution, construction coordination, government tendering, and project management advisory from Jalgaon, Maharashtra.
          </p>
        </div>
      </section>

      {/* Company Introduction & Background */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                  Company Introduction
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171345]">
                  Building Trust Through Structured Engineering &amp; Governance
                </h2>
                <p className="text-[#25243A] leading-relaxed text-base">
                  {aboutContent.introduction}
                </p>
                <p className="text-[#74758A] leading-relaxed text-base">
                  {aboutContent.background}
                </p>
                <div className="p-5 rounded-2xl bg-[#F7F8FC] border-l-4 border-[#B58A38] space-y-2">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#211B63]">
                    Business Overview
                  </h3>
                  <p className="text-sm text-[#74758A] leading-relaxed">
                    {aboutContent.businessOverview}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#211B63]/10">
                  <img
                    src={aboutContent.heroImage}
                    alt="SBN INFRA engineering leadership on site"
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-xl border border-[#211B63]/10">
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
      <section className="py-16 lg:py-24 bg-[#F7F8FC] border-y border-[#211B63]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                Corporate Leadership
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171345]">
                Board of Directors
              </h2>
              <p className="text-sm sm:text-base text-[#74758A]">
                Stewardship committed to ethical governance, project discipline, and reliable delivery.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {directors.map((director, idx) => (
              <Reveal key={director.id} delay={idx * 90}>
                <div className="h-full bg-white rounded-2xl p-8 border border-[#211B63]/10 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#211B63] to-[#171345] text-[#D6B66B] font-display font-extrabold text-xl flex items-center justify-center shadow-md border border-[#B58A38]/40 shrink-0">
                        {director.name
                          .split(' ')
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#B58A38]/15 text-[#B58A38] text-[11px] font-bold uppercase tracking-wider mb-1">
                          {director.designation}
                        </span>
                        <h3 className="font-display text-xl font-bold text-[#171345]">
                          {director.name}
                        </h3>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#211B63]/10 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#211B63]">
                        {director.focusArea}
                      </p>
                      <p className="text-sm text-[#74758A] leading-relaxed">{director.overview}</p>
                    </div>
                  </div>

                  <div className="text-xs text-[#74758A] font-medium flex items-center gap-2 pt-2">
                    <span className="w-2 h-2 rounded-full bg-[#B58A38]" />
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
              <div className="h-full p-8 rounded-2xl bg-[#171345] text-white space-y-4 shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-[#B58A38] text-white flex items-center justify-center">
                  <Icon name="sparkles" className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold">Our Mission</h2>
                <p className="text-white/85 leading-relaxed text-sm sm:text-base">
                  {aboutContent.mission}
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full p-8 rounded-2xl bg-[#F7F8FC] border-2 border-[#B58A38]/40 space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center">
                  <Icon name="globe" className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#171345]">Our Vision</h2>
                <p className="text-[#25243A] leading-relaxed text-sm sm:text-base">
                  {aboutContent.vision}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Philosophy, Quality & Approach */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Reveal>
              <div className="h-full p-7 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171345]">
                  Working Philosophy
                </h3>
                <p className="text-sm text-[#74758A] leading-relaxed">{aboutContent.philosophy}</p>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="h-full p-7 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171345]">
                  Quality &amp; Commitment
                </h3>
                <p className="text-sm text-[#74758A] leading-relaxed">
                  {aboutContent.qualityCommitment}
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="h-full p-7 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                <h3 className="font-display text-lg font-bold text-[#171345]">
                  Infrastructure Management Approach
                </h3>
                <p className="text-sm text-[#74758A] leading-relaxed">{aboutContent.approach}</p>
              </div>
            </Reveal>
          </div>

          {/* Bottom CTA */}
          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#B58A38] hover:bg-[#171345] text-white font-semibold transition-all shadow-lg cursor-pointer"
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
