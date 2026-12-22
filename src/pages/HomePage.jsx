import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Quality Work – On Time',
    description:
      'Disciplined engineering checklists, verified material standards, and milestone-driven schedules ensure dependable execution without compromise.',
    icon: 'clock',
  },
  {
    title: 'Expert Team – Strong Commitment',
    description:
      'Dedicated civil engineers, project coordinators, and tendering specialists committed to transparent communication and single-point accountability.',
    icon: 'users',
  },
  {
    title: 'Innovative Solutions – Better Tomorrow',
    description:
      'Modern digital e-procurement workflows, structured construction planning, and practical engineering methods built for lasting infrastructure value.',
    icon: 'sparkles',
  },
];

const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Initial Consultation',
    desc: 'Understanding project scope, departmental eligibility, timelines, and stakeholder objectives.',
  },
  {
    step: '02',
    title: 'Requirement Analysis',
    desc: 'Technical site scrutiny, NIT/BOQ evaluation, compliance checklists, and resource estimation.',
  },
  {
    step: '03',
    title: 'Planning & Documentation',
    desc: 'Structured work schedules, tender dossier preparation, and registration or approval filings.',
  },
  {
    step: '04',
    title: 'Execution & Coordination',
    desc: 'On-site civil supervision, portal bid submission, vendor alignment, and safety compliance.',
  },
  {
    step: '05',
    title: 'Monitoring & Support',
    desc: 'Continuous progress reporting, milestone verification, renewals, and post-handover advisory.',
  },
];

export function HomePage({ navigate }) {
  const { data } = useStore();
  const { heroBanner, homepageSections, services, gallery, contactInfo, testimonials } = data;
  const coreServices = services.filter((s) => s.isCore).slice(0, 6);

  return (
    <div>
      {/* B. Full-Width Hero Banner */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden bg-[#171345]">
        <img
          src={heroBanner.image}
          alt="SBN INFRA civil infrastructure and high-rise construction banner"
          className="absolute inset-0 w-full h-full object-cover animate-ken-burns"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(23,19,69,0.94) 0%, rgba(33,27,99,0.82) 52%, rgba(23,19,69,0.58) 100%)',
          }}
        />
        {/* Subtle Gold Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 25%, rgba(214,182,107,0.45), transparent 45%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-3xl space-y-6 animate-fade-in-up">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-[#D6B66B]/40 text-[#D6B66B] text-xs font-semibold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D6B66B]" />
              <span>Jalgaon, Maharashtra • CIN: {data.companyProfile.cin}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold text-white leading-[1.12] tracking-tight">
              {heroBanner.heading}
            </h1>

            <p className="text-lg sm:text-xl font-semibold text-[#D6B66B] leading-snug">
              {heroBanner.subheading}
            </p>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              {heroBanner.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate(heroBanner.primaryButtonLink || '/services')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#B58A38] hover:bg-[#D6B66B] text-white hover:text-[#171345] font-semibold text-sm sm:text-base shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{heroBanner.primaryButtonText}</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate(heroBanner.secondaryButtonLink || '/contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white text-white hover:text-[#171345] border border-white/30 font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Icon name="phone" className="w-4 h-4" />
                <span>{heroBanner.secondaryButtonText}</span>
              </button>
            </div>

            {/* Banner Positioning Strip */}
            <div className="pt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 border-t border-white/15">
              {[
                'Quality Work – On Time',
                'Expert Team – Strong Commitment',
                'Innovative Solutions – Better Tomorrow',
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/90"
                >
                  <span className="w-5 h-5 rounded-full bg-[#B58A38]/25 border border-[#D6B66B]/60 flex items-center justify-center text-[#D6B66B] shrink-0">
                    <Icon name="check" className="w-3 h-3" />
                  </span>
                  <span>{pillar}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C. Company Introduction */}
      {homepageSections.showIntro && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[#211B63]/10">
                    <img
                      src={data.aboutContent.heroImage}
                      alt="SBN INFRA civil engineers reviewing project blueprints"
                      className="w-full h-[340px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171345]/60 via-transparent to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-xl p-4 shadow-lg border-l-4 border-[#B58A38]">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                        {data.companyProfile.name}
                      </p>
                      <p className="text-sm font-semibold text-[#171345] mt-0.5">
                        Jalgaon, Maharashtra • Engineering, Construction &amp; Consultancy
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#211B63]/5 border border-[#211B63]/15 text-[#211B63] text-xs font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B58A38]" />
                    <span>{homepageSections.introBadge}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171345] leading-tight">
                    {homepageSections.introHeading}
                  </h2>

                  <p className="text-[#74758A] text-base leading-relaxed">
                    {homepageSections.introDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {[
                      'Civil Infrastructure',
                      'Construction Solutions',
                      'Project Planning & Management',
                      'Government Tendering',
                      'Procurement Support',
                      'Professional Consultancy',
                    ].map((focus) => (
                      <div
                        key={focus}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#F7F8FC] border border-[#211B63]/10"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#211B63] text-[#D6B66B] flex items-center justify-center shrink-0">
                          <Icon name="check" className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-semibold text-[#25243A]">{focus}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/about')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#211B63] hover:bg-[#171345] text-white font-semibold text-sm transition-all shadow-md cursor-pointer"
                    >
                      <span>More About Our Company</span>
                      <Icon name="arrowRight" className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/tendering-consultancy')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#211B63]/20 hover:border-[#B58A38] text-[#211B63] hover:text-[#B58A38] font-semibold text-sm transition-all cursor-pointer"
                    >
                      <span>Tendering Desk</span>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* D. Our Core Services */}
      {homepageSections.showCoreServices && (
        <section className="py-16 lg:py-24 bg-[#F7F8FC] border-y border-[#211B63]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16 space-y-3">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                  What We Deliver
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171345]">
                  {homepageSections.servicesHeading}
                </h2>
                <p className="text-[#74758A] text-base leading-relaxed">
                  {homepageSections.servicesSubheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {coreServices.map((srv, idx) => (
                <Reveal key={srv.id} delay={idx * 60}>
                  <article className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-[#211B63]/10 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300">
                    <div className="relative h-52 overflow-hidden bg-[#171345]">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#171345]/75 via-[#171345]/20 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-[#171345]/85 backdrop-blur-sm border border-[#D6B66B]/40 text-[11px] font-semibold text-[#D6B66B]">
                          {srv.category}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 w-11 h-11 rounded-xl bg-[#B58A38] text-white flex items-center justify-center shadow-lg">
                        <Icon name={srv.icon || 'building'} className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <h3 className="font-display text-xl font-bold text-[#171345] group-hover:text-[#B58A38] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-[#74758A] leading-relaxed">
                          {srv.shortSummary}
                        </p>
                        {srv.bullets && srv.bullets.length > 0 && (
                          <ul className="space-y-1.5 pt-1">
                            {srv.bullets.map((b, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-xs sm:text-sm text-[#25243A]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#B58A38] mt-1.5 shrink-0" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#211B63]/10">
                        <button
                          type="button"
                          onClick={() => navigate('/services')}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#211B63] group-hover:text-[#B58A38] transition-colors cursor-pointer"
                        >
                          <span>Learn More</span>
                          <Icon
                            name="arrowRight"
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                          />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E. Why Choose Us */}
      {homepageSections.showWhyChooseUs && (
        <section className="py-16 lg:py-24 bg-[#171345] text-white relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 15% 20%, rgba(181,138,56,0.35), transparent 40%), radial-gradient(circle at 85% 80%, rgba(214,182,107,0.25), transparent 40%)',
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B66B]">
                    Our Value Proposition
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                    {homepageSections.whyChooseHeading}
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-white/75 max-w-md">
                  Structured coordination, transparent reporting, and steady accountability across every engineering and consultancy mandate.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="h-full p-7 rounded-2xl bg-white/5 border border-white/10 hover:border-[#D6B66B]/60 hover:bg-white/[0.08] transition-all duration-300 space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-[#B58A38]/20 border border-[#D6B66B]/40 text-[#D6B66B] flex items-center justify-center">
                      <Icon name={item.icon} className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10 text-sm text-white/85">
              <div className="flex items-center gap-3">
                <Icon name="checkCircle" className="w-5 h-5 text-[#D6B66B] shrink-0" />
                <span>Transparent Stakeholder Communication</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="checkCircle" className="w-5 h-5 text-[#D6B66B] shrink-0" />
                <span>Structured Documentation &amp; Compliance</span>
              </div>
              <div className="flex items-center gap-3">
                <Icon name="checkCircle" className="w-5 h-5 text-[#D6B66B] shrink-0" />
                <span>Coordinated Field &amp; Portal Execution</span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* F. Our Working Process */}
      {homepageSections.showProcess && (
        <section className="py-16 lg:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                  Structured Workflow
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171345]">
                  {homepageSections.processHeading}
                </h2>
                <p className="text-[#74758A] text-base">
                  A disciplined five-stage methodology guiding every construction, tendering, and consultancy assignment.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {WORKING_PROCESS.map((stage, idx) => (
                <Reveal key={stage.step} delay={idx * 70}>
                  <div className="relative h-full p-6 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 hover:border-[#B58A38]/60 hover:bg-white hover:shadow-lg transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-2xl font-extrabold text-[#B58A38]">
                        {stage.step}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#211B63] text-white text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#171345] mb-2">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#74758A] leading-relaxed">{stage.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* G. Infrastructure & Construction Showcase */}
      {homepageSections.showGallery && (
        <section className="py-16 lg:py-24 bg-[#F7F8FC] border-t border-[#211B63]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                    Visual Gallery
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#171345]">
                    {homepageSections.galleryHeading}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#211B63] hover:text-[#B58A38] transition-colors cursor-pointer"
                >
                  <span>View Projects Showcase</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.slice(0, 6).map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <figure className="group relative rounded-2xl overflow-hidden bg-[#171345] shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171345]/90 via-[#171345]/25 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                    <figcaption className="absolute bottom-0 inset-x-0 p-5 text-white">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#B58A38] text-[11px] font-semibold uppercase tracking-wider mb-2">
                        {item.category}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-white/80 mt-1 line-clamp-2">{item.caption}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Optional Sample Testimonials Section (Controlled via Admin) */}
      {homepageSections.showTestimonials && testimonials.length > 0 && (
        <section className="py-16 bg-white border-t border-[#211B63]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#B58A38]/10 text-[#B58A38] text-xs font-bold uppercase tracking-wider">
                  Sample Demonstration Feedback
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171345]">
                  Client &amp; Partner Perspectives
                </h2>
                <p className="text-xs text-[#74758A]">
                  Illustrative demonstration entries editable in the Admin Dashboard.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="p-6 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Icon name="quote" className="w-7 h-7 text-[#B58A38]/50" />
                      {t.isDemo && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#211B63]/10 text-[#211B63]">
                          Demo Sample
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#25243A] leading-relaxed italic">"{t.quote}"</p>
                  </div>
                  <div className="pt-3 border-t border-[#211B63]/10">
                    <p className="text-sm font-bold text-[#171345]">{t.name}</p>
                    <p className="text-xs text-[#74758A]">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* H. Our Commitment CTA */}
      {homepageSections.showCommitment && (
        <section className="relative py-16 lg:py-20 bg-gradient-to-r from-[#171345] via-[#211B63] to-[#171345] text-white overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 gold-shimmer-line" />
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#D6B66B]">
              Our Commitment
            </span>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight">
              {homepageSections.commitmentHeading}
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base">
              Partner with {data.companyProfile.name} for civil construction execution, project management, online tendering, PWD registration support, and government procurement consultancy.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-[#B58A38] hover:bg-[#D6B66B] text-white hover:text-[#171345] font-bold text-sm sm:text-base shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{homepageSections.commitmentButtonText}</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* I. Contact Preview */}
      {homepageSections.showContactPreview && (
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                  Reach Out
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171345]">
                  Connect With Our Jalgaon Office
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center">
                    <Icon name="mapPin" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#171345]">Registered Office</h3>
                  <p className="text-sm text-[#74758A] leading-relaxed">{contactInfo.address}</p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center">
                    <Icon name="phone" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#171345]">Phone Numbers</h3>
                  <div className="space-y-1 text-sm">
                    <a
                      href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                      className="block font-semibold text-[#25243A] hover:text-[#B58A38]"
                    >
                      {contactInfo.phone1}
                    </a>
                    <a
                      href={`tel:${contactInfo.phone2.replace(/\s+/g, '')}`}
                      className="block font-semibold text-[#25243A] hover:text-[#B58A38]"
                    >
                      {contactInfo.phone2}
                    </a>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center">
                    <Icon name="mail" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#171345]">Official Email</h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block text-sm font-semibold text-[#25243A] hover:text-[#B58A38] break-all"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B58A38] hover:text-[#211B63] pt-1 cursor-pointer"
                  >
                    <span>Open Contact Form</span>
                    <Icon name="arrowRight" className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </div>
  );
}
