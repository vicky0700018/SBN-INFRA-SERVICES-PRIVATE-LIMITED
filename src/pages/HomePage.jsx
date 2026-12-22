import React from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { btn, SectionHead } from '../components/UiKit';

const HERO_HIGHLIGHTS = [
  {
    title: 'Civil Infrastructure',
    text: 'Highways, institutional buildings, and commercial civil execution with strict quality logs.',
    icon: 'building',
    path: '/projects',
  },
  {
    title: 'Project Management',
    text: 'Structured WBS planning, milestone monitoring, RA bill scrutiny, and site controls.',
    icon: 'clipboard',
    path: '/services',
  },
  {
    title: 'Online Tendering',
    text: 'End-to-end NIT scrutiny, BOQ alignment, and compliant digital bid submissions.',
    icon: 'document',
    path: '/tendering-consultancy',
  },
  {
    title: 'PWD & GeM Desk',
    text: 'Contractor registrations, renewals, GeM onboarding, and procurement advisory.',
    icon: 'shield',
    path: '/tendering-consultancy',
  },
];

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
  {
    title: 'PWD & Compliance Readiness',
    description:
      'Meticulously structured registration dossiers, solvency records, and statutory enclosures aligned with departmental norms.',
    icon: 'shield',
  },
  {
    title: 'Transparent BOQ & Costing',
    description:
      'Clear quantity estimation, schedule-of-rates checks, and comparative vendor evaluation for predictable project budgets.',
    icon: 'layers',
  },
  {
    title: 'Integrated Execution & Advisory',
    description:
      'Single coordination partner bridging pre-bid tendering, on-site engineering supervision, and administrative governance.',
    icon: 'briefcase',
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
  const {
    heroBanner,
    homepageSections,
    services,
    gallery,
    contactInfo,
    testimonials,
    clients = [],
    companyProfile,
  } = data;

  const coreServices = services.filter((s) => s.isCore).slice(0, 6);
  const featuredClients = clients.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-neutral-950">
        <img
          src={heroBanner.image}
          alt="SBN INFRA civil infrastructure and high-rise construction banner"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center] brightness-105 contrast-[1.04] animate-ken-burns"
        />
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 24% 48%, rgba(0,0,0,0.46) 0%, rgba(0,0,0,0.16) 46%, transparent 74%)',
          }}
        />

        <div className="wrap flex min-h-[33rem] flex-col justify-center pt-14 pb-22 sm:min-h-[38rem] lg:pt-18 lg:pb-26">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-black/35 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#F4D58D] backdrop-blur-xs">
              <Icon name="building" className="h-3.5 w-3.5 text-[#F4D58D]" />
              <span>Infrastructure &amp; Consultancy · Jalgaon, India</span>
            </p>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] text-white [text-shadow:0_3px_18px_rgba(0,0,0,0.85),0_1px_4px_rgba(0,0,0,0.9)] sm:text-5xl lg:text-6xl">
              {heroBanner.heading}
            </h1>

            <p className="mt-5 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]">
              {heroBanner.subheading}
            </p>

            {heroBanner.description && (
              <p className="mt-3 max-w-xl text-sm sm:text-base leading-relaxed text-white/95 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
                {heroBanner.description}
              </p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate(heroBanner.primaryButtonLink || '/services')}
                className={btn.primary}
              >
                <span>{heroBanner.primaryButtonText}</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate(heroBanner.secondaryButtonLink || '/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-black/30 px-6 py-3 text-sm font-bold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white hover:text-[#152C4E] cursor-pointer"
              >
                <Icon name="phone" className="w-4 h-4" />
                <span>{heroBanner.secondaryButtonText}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 4-Card Highlights Strip + Core Services */}
      <section className="relative z-10 bg-[#F8FAFC] pb-18">
        <div className="wrap grid -translate-y-10 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((h) => (
            <button
              key={h.title}
              type="button"
              onClick={() => navigate(h.path)}
              className="text-left rounded-2xl border border-[#1E3A5F]/10 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift hover:border-[#C59B3D]/50 cursor-pointer group"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand text-white shadow-sm group-hover:scale-105 transition-transform">
                <Icon name={h.icon} className="h-6 w-6" />
              </span>
              <h2 className="mt-5 font-display text-lg font-bold text-[#152C4E] group-hover:text-[#B58A38] transition-colors">
                {h.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{h.text}</p>
            </button>
          ))}
        </div>

        {/* Core Services */}
        {homepageSections.showCoreServices && (
          <div className="wrap pt-6">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHead
                  eyebrow="What We Deliver"
                  title={homepageSections.servicesHeading}
                  text={homepageSections.servicesSubheading}
                />
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className={btn.outline}
                >
                  <span>View All Services</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {coreServices.map((srv, idx) => (
                <Reveal key={srv.id} delay={idx * 55}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#1E3A5F]/10 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#152C4E]">
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F213B]/70 via-transparent to-transparent" />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-[#0F213B]/80 backdrop-blur-sm border border-[#DEC078]/35 px-3 py-1 text-[11px] font-bold text-[#DEC078]">
                        {srv.category}
                      </span>
                      <div className="absolute bottom-3.5 left-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-gold-brand text-[#0F213B] shadow-md">
                        <Icon name={srv.icon || 'building'} className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#152C4E] group-hover:text-[#B58A38] transition-colors">
                          {srv.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#64748B]">
                          {srv.shortSummary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#1E3A5F]/10 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => navigate('/services')}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#152C4E] group-hover:text-[#B58A38] transition-colors cursor-pointer"
                        >
                          <span>Explore Scope</span>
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
        )}
      </section>

      {/* Dark Night Band: Why Partner With SBN INFRA */}
      {homepageSections.showWhyChooseUs && (
        <section className="bg-night py-20 text-white">
          <div className="wrap">
            <Reveal>
              <SectionHead
                light
                center
                eyebrow="Why Partner With Us"
                title={homepageSections.whyChooseHeading}
                text="Combining field-level engineering rigor with compliant public-sector tendering and procurement discipline."
              />
            </Reveal>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 55}>
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition duration-300 hover:border-[#DEC078]/60 hover:bg-white/[0.09]">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C59B3D]/15 border border-[#DEC078]/30 text-[#DEC078]">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{item.description}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* About / Corporate Overview (Dual Overlapping Image + 2x2 Registration Grid) */}
      {homepageSections.showIntro && (
        <section className="py-20 bg-white">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div>
                <SectionHead
                  eyebrow={homepageSections.introBadge}
                  title={homepageSections.introHeading}
                  text={homepageSections.introDescription}
                />

                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    ['Corporate Identity (CIN)', companyProfile.cin],
                    ['Headquarters', 'Jalgaon, Maharashtra'],
                    ['Core Practice', 'Civil Infra, PMO & Tendering'],
                    ['Public Portals', 'PWD, MahaTender & GeM'],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="rounded-xl border border-[#1E3A5F]/10 bg-[#F8FAFC] p-4"
                    >
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                        {k}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-[#152C4E] break-words">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/about')}
                    className={btn.navy}
                  >
                    <span>Know More About Us</span>
                    <Icon name="arrowRight" className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/tendering-consultancy')}
                    className={btn.outline}
                  >
                    <span>Tendering Desk</span>
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="relative pb-4 sm:pb-8">
                <img
                  src={data.aboutContent.heroImage}
                  alt="SBN INFRA civil engineers reviewing project blueprints"
                  className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift border border-[#1E3A5F]/10"
                />
                <img
                  src={data.aboutContent.secondaryImage}
                  alt="SBN INFRA technical engineering and planning room"
                  className="absolute -bottom-4 -left-4 hidden aspect-[4/3] w-1/2 rounded-2xl border-4 border-white object-cover shadow-lift sm:block"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* Our Working Process */}
      {homepageSections.showProcess && (
        <section className="py-20 bg-[#F8FAFC] border-y border-[#1E3A5F]/10">
          <div className="wrap">
            <Reveal>
              <SectionHead
                center
                eyebrow="Structured Workflow"
                title={homepageSections.processHeading}
                text="From pre-bid compliance and engineering estimation to coordinated site delivery."
              />
            </Reveal>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {WORKING_PROCESS.map((stage, idx) => (
                <Reveal key={stage.step} delay={idx * 65}>
                  <div className="relative h-full rounded-2xl border border-[#1E3A5F]/10 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-[#C59B3D]/60 hover:shadow-lift">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-display text-2xl font-extrabold text-[#C59B3D]">
                        {stage.step}
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#152C4E] text-xs font-bold text-[#DEC078]">
                        {idx + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#152C4E] mb-1.5">
                      {stage.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Our Clients & Sector Partnerships Preview */}
      {featuredClients.length > 0 && (
        <section className="py-20 bg-white">
          <div className="wrap">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHead
                  eyebrow="Our Clients"
                  title="Trusted Across Public &amp; Private Infrastructure Sectors"
                  text="Supporting contractors, developers, and institutional teams with engineering execution and tender governance."
                />
                <button
                  type="button"
                  onClick={() => navigate('/clients')}
                  className={btn.outline}
                >
                  <span>View All Clients</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredClients.map((client, idx) => (
                <Reveal key={client.id} delay={idx * 65}>
                  <article className="h-full rounded-2xl border border-[#1E3A5F]/10 bg-[#F8FAFC] p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-white hover:border-[#C59B3D]/50 hover:shadow-lift flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand font-display text-sm font-extrabold text-white shadow-sm">
                          {client.initials || client.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="rounded-full bg-[#152C4E]/8 px-3 py-1 text-[11px] font-bold text-[#152C4E]">
                          {client.status || 'Active Partner'}
                        </span>
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                          {client.sector}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#152C4E]">
                          {client.name}
                        </h3>
                        <p className="mt-2 text-sm text-[#64748B] line-clamp-2 leading-relaxed">
                          {client.summary}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#1E3A5F]/10 flex items-center justify-between text-xs font-semibold text-[#152C4E]">
                      <span className="truncate">{client.engagement}</span>
                      <button
                        type="button"
                        onClick={() => navigate('/clients')}
                        className="text-[#B58A38] hover:text-[#152C4E] font-bold shrink-0 ml-2 cursor-pointer"
                      >
                        Details &rarr;
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Visual Gallery Showcase */}
      {homepageSections.showGallery && (
        <section className="py-20 bg-[#F8FAFC] border-t border-[#1E3A5F]/10">
          <div className="wrap">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHead
                  eyebrow="Visual Gallery"
                  title={homepageSections.galleryHeading}
                  text="A visual overview of civil works, site engineering, and commercial execution standards."
                />
                <button
                  type="button"
                  onClick={() => navigate('/projects')}
                  className={btn.outline}
                >
                  <span>View Projects Showcase</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gallery.slice(0, 6).map((item, idx) => (
                <Reveal key={item.id} delay={idx * 50}>
                  <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#152C4E] shadow-soft hover:shadow-lift transition-all duration-300">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F213B]/90 via-[#0F213B]/20 to-transparent" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <span className="inline-block rounded-full bg-[#C59B3D] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F213B] mb-2">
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
        <section className="py-20 bg-white border-t border-[#1E3A5F]/10">
          <div className="wrap">
            <Reveal>
              <SectionHead
                center
                eyebrow="Testimonials"
                title="Client &amp; Partner Perspectives"
                text="Illustrative demonstration feedback entries managed from the Admin Dashboard."
              />
            </Reveal>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t) => (
                <figure
                  key={t.id}
                  className="relative rounded-2xl border border-[#1E3A5F]/10 bg-[#F8FAFC] p-7 shadow-soft"
                >
                  {t.isDemo && (
                    <span className="absolute right-5 top-5 rounded-full bg-[#152C4E]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#152C4E]">
                      Demo
                    </span>
                  )}
                  <Icon name="quote" className="h-8 w-8 text-[#C59B3D]" />
                  <blockquote className="mt-4 text-sm leading-relaxed text-[#1E293B]">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-6 border-t border-[#1E3A5F]/10 pt-4">
                    <p className="text-sm font-bold text-[#152C4E]">{t.name}</p>
                    <p className="text-xs text-[#64748B]">{t.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Rounded-3xl Gradient Commitment CTA Banner (Reference Site Pattern) */}
      {homepageSections.showCommitment && (
        <section className="py-16 bg-white">
          <div className="wrap">
            <div className="relative overflow-hidden rounded-3xl bg-night px-6 py-12 shadow-lift sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 border border-[#C59B3D]/30">
              <div className="absolute inset-x-0 top-0 h-1 gold-shimmer-line" />
              <div className="max-w-xl space-y-3">
                <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#DEC078]">
                  Our Commitment
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {homepageSections.commitmentHeading}
                </h2>
                <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                  Partner with {companyProfile.name} for civil construction, project management, online tendering, and government procurement consultancy.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className={btn.primary}
                >
                  <span>{homepageSections.commitmentButtonText}</span>
                  <Icon name="arrowRight" className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Preview */}
      {homepageSections.showContactPreview && (
        <section className="pb-20 pt-4 bg-white">
          <div className="wrap">
            <Reveal>
              <SectionHead
                center
                eyebrow="Reach Out"
                title="Get In Touch"
                text="Connect with our Jalgaon headquarters for direct project, tendering, or consultancy discussions."
              />

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 shadow-soft space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center">
                    <Icon name="mapPin" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">
                    Registered Office
                  </h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{contactInfo.address}</p>
                </div>

                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 shadow-soft space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center">
                    <Icon name="phone" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">
                    Phone Numbers
                  </h3>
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

                <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10 shadow-soft space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-brand text-white flex items-center justify-center">
                    <Icon name="mail" className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-base text-[#152C4E]">
                    Official Email
                  </h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="block text-sm font-semibold text-[#1E293B] hover:text-[#C59B3D] break-all"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B58A38] hover:text-[#152C4E] pt-1 cursor-pointer"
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
