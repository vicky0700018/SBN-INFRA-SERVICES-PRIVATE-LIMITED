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
    desc: 'Scope, eligibility, and timeline alignment.',
  },
  {
    step: '02',
    title: 'Requirement Analysis',
    desc: 'Site scrutiny, NIT/BOQ review, and estimates.',
  },
  {
    step: '03',
    title: 'Planning & Documentation',
    desc: 'Work schedules, tender dossiers, and filings.',
  },
  {
    step: '04',
    title: 'Execution & Coordination',
    desc: 'Site supervision, bid submission, and safety.',
  },
  {
    step: '05',
    title: 'Monitoring & Support',
    desc: 'Progress tracking, renewals, and handover.',
  },
];

export function HomePage({ navigate }) {
  const { data } = useStore();
  const { heroBanner, homepageSections, services, gallery, contactInfo, testimonials } = data;
  const coreServices = services.filter((s) => s.isCore).slice(0, 6);

  return (
    <div>
      {/* B. Full-Width Hero Banner */}
      <section className="relative min-h-[480px] sm:min-h-[560px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#152C4E]">
        <img
          src={heroBanner.image}
          alt="SBN INFRA civil infrastructure and high-rise construction banner"
          className="absolute inset-0 w-full h-full object-cover brightness-105 contrast-105 animate-ken-burns"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.36) 55%, rgba(15,23,42,0.14) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/45 via-transparent to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:py-20 lg:py-28 w-full">
          <div className="max-w-2xl space-y-5 animate-fade-in-up">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-tight drop-shadow-sm">
              {heroBanner.heading}
            </h1>

            <p className="text-base sm:text-xl font-medium text-white/95 leading-relaxed max-w-xl drop-shadow-sm">
              {heroBanner.subheading}
            </p>

            {heroBanner.description && (
              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                {heroBanner.description}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => navigate(heroBanner.primaryButtonLink || '/services')}
                className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#C59B3D] hover:bg-[#DEC078] text-white hover:text-[#152C4E] font-semibold text-sm sm:text-base shadow-xl shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{heroBanner.primaryButtonText}</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => navigate(heroBanner.secondaryButtonLink || '/contact')}
                className="inline-flex items-center gap-2.5 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-[#152C4E] border border-white/40 font-semibold text-sm sm:text-base backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <Icon name="phone" className="w-4 h-4" />
                <span>{heroBanner.secondaryButtonText}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* C. Company Introduction */}
      {homepageSections.showIntro && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-6 relative">
                  <div className="relative rounded-2xl overflow-hidden shadow-xl border border-[#1E3A5F]/10">
                    <img
                      src={data.aboutContent.heroImage}
                      alt="SBN INFRA civil engineers reviewing project blueprints"
                      className="w-full h-[300px] sm:h-[380px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E3A5F]/5 border border-[#1E3A5F]/15 text-[#1E3A5F] text-xs font-bold uppercase tracking-wider">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C59B3D]" />
                    <span>{homepageSections.introBadge}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E] leading-tight">
                    {homepageSections.introHeading}
                  </h2>

                  <p className="text-[#64748B] text-base leading-relaxed">
                    {homepageSections.introDescription}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {[
                      'Civil Infrastructure',
                      'Construction & PMO',
                      'Online Tendering',
                      'Govt. Registrations & GeM',
                    ].map((focus) => (
                      <div
                        key={focus}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-[#1E3A5F]/10"
                      >
                        <span className="w-7 h-7 rounded-lg bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center shrink-0">
                          <Icon name="check" className="w-4 h-4" />
                        </span>
                        <span className="text-sm font-semibold text-[#1E293B]">{focus}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate('/about')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1E3A5F] hover:bg-[#152C4E] text-white font-semibold text-sm transition-all shadow-md cursor-pointer"
                    >
                      <span>More About Us</span>
                      <Icon name="arrowRight" className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/tendering-consultancy')}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-[#1E3A5F]/20 hover:border-[#C59B3D] text-[#1E3A5F] hover:text-[#C59B3D] font-semibold text-sm transition-all cursor-pointer"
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
        <section className="py-14 lg:py-20 bg-[#F8FAFC] border-y border-[#1E3A5F]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-14 space-y-2.5">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                  What We Deliver
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E]">
                  {homepageSections.servicesHeading}
                </h2>
                <p className="text-[#64748B] text-base leading-relaxed">
                  {homepageSections.servicesSubheading}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreServices.map((srv, idx) => (
                <Reveal key={srv.id} delay={idx * 60}>
                  <article className="group h-full flex flex-col bg-white rounded-2xl overflow-hidden border border-[#1E3A5F]/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="relative h-48 overflow-hidden bg-[#152C4E]">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#152C4E]/60 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5">
                        <span className="px-3 py-1 rounded-full bg-[#152C4E]/80 backdrop-blur-sm border border-[#DEC078]/40 text-[11px] font-semibold text-[#DEC078]">
                          {srv.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3.5 left-3.5 w-10 h-10 rounded-xl bg-[#C59B3D] text-white flex items-center justify-center shadow-lg">
                        <Icon name={srv.icon || 'building'} className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <h3 className="font-display text-lg font-bold text-[#152C4E] group-hover:text-[#C59B3D] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="text-sm text-[#64748B] leading-relaxed line-clamp-2">
                          {srv.shortSummary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-[#1E3A5F]/10">
                        <button
                          type="button"
                          onClick={() => navigate('/services')}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A5F] group-hover:text-[#C59B3D] transition-colors cursor-pointer"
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
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12 space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                  Our Value Proposition
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E]">
                  {homepageSections.whyChooseHeading}
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 80}>
                  <div className="h-full p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 hover:border-[#C59B3D]/60 hover:bg-white hover:shadow-lg transition-all duration-300 space-y-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center">
                      <Icon name={item.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#152C4E]">{item.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* F. Our Working Process */}
      {homepageSections.showProcess && (
        <section className="py-14 lg:py-20 bg-[#F8FAFC] border-y border-[#1E3A5F]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12 space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                  Structured Workflow
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E]">
                  {homepageSections.processHeading}
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {WORKING_PROCESS.map((stage, idx) => (
                <Reveal key={stage.step} delay={idx * 70}>
                  <div className="relative h-full p-5 rounded-2xl bg-white border border-[#1E3A5F]/10 hover:border-[#C59B3D]/60 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-2xl font-extrabold text-[#C59B3D]">
                        {stage.step}
                      </span>
                      <span className="w-7 h-7 rounded-full bg-[#1E3A5F] text-white text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#152C4E] mb-1.5">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">{stage.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* G. Infrastructure & Construction Showcase */}
      {homepageSections.showGallery && (
        <section className="py-14 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                    Visual Gallery
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#152C4E]">
                    {homepageSections.galleryHeading}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A5F] hover:text-[#C59B3D] transition-colors cursor-pointer"
                >
                  <span>View Projects Showcase</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.slice(0, 6).map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <figure className="group relative rounded-2xl overflow-hidden bg-[#152C4E] shadow-md hover:shadow-xl transition-all duration-300 aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/75 via-[#0F172A]/15 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                    <figcaption className="absolute bottom-0 inset-x-0 p-4 text-white">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#C59B3D] text-[11px] font-semibold uppercase tracking-wider mb-1.5">
                        {item.category}
                      </span>
                      <h3 className="font-display text-base font-bold leading-snug">
                        {item.title}
                      </h3>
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
        <section className="py-14 bg-[#F8FAFC] border-t border-[#1E3A5F]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-[#C59B3D]/10 text-[#C59B3D] text-xs font-bold uppercase tracking-wider">
                  Sample Demonstration Feedback
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152C4E]">
                  Client &amp; Partner Perspectives
                </h2>
                <p className="text-xs text-[#64748B]">
                  Illustrative demonstration entries editable in the Admin Dashboard.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t) => (
                <div
                  key={t.id}
                  className="p-6 rounded-2xl bg-white border border-[#1E3A5F]/10 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Icon name="quote" className="w-7 h-7 text-[#C59B3D]/50" />
                      {t.isDemo && (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#1E3A5F]/10 text-[#1E3A5F]">
                          Demo Sample
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#1E293B] leading-relaxed italic">"{t.quote}"</p>
                  </div>
                  <div className="pt-3 border-t border-[#1E3A5F]/10">
                    <p className="text-sm font-bold text-[#152C4E]">{t.name}</p>
                    <p className="text-xs text-[#64748B]">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* H. Our Commitment CTA */}
      {homepageSections.showCommitment && (
        <section className="relative py-14 lg:py-18 bg-gradient-to-r from-[#1E3A5F] via-[#264B7A] to-[#1E3A5F] text-white overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 gold-shimmer-line" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-[#DEC078]">
              Our Commitment
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
              {homepageSections.commitmentHeading}
            </h2>
            <p className="text-white/85 max-w-xl mx-auto text-sm sm:text-base">
              Partner with {data.companyProfile.name} for civil construction, project management, online tendering, and government procurement consultancy.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#C59B3D] hover:bg-[#DEC078] text-white hover:text-[#152C4E] font-bold text-sm sm:text-base shadow-xl transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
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
        <section className="py-14 lg:py-18 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C59B3D]">
                  Reach Out
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152C4E]">
                  Get In Touch
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center">
                    <Icon name="mapPin" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">Registered Office</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{contactInfo.address}</p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center">
                    <Icon name="phone" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">Phone Numbers</h3>
                  <div className="space-y-1 text-sm">
                    <a
                      href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                      className="block font-semibold text-[#1E293B] hover:text-[#C59B3D]"
                    >
                      {contactInfo.phone1}
                    </a>
                    <a
                      href={`tel:${contactInfo.phone2.replace(/\s+/g, '')}`}
                      className="block font-semibold text-[#1E293B] hover:text-[#C59B3D]"
                    >
                      {contactInfo.phone2}
                    </a>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#1E3A5F] text-[#DEC078] flex items-center justify-center">
                    <Icon name="mail" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">Official Email</h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block text-sm font-semibold text-[#1E293B] hover:text-[#C59B3D] break-all"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C59B3D] hover:text-[#1E3A5F] pt-1 cursor-pointer"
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
