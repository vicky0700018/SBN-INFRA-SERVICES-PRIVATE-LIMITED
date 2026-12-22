import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { btn, PageHero } from '../components/UiKit';

export function ServicesPage({ navigate }) {
  const { data, addInquiry, showToast } = useStore();
  const { services, websiteSettings } = data;
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [inquiryService, setInquiryService] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const { categories, categoryCounts } = useMemo(() => {
    const unique = [];
    const counts = {};
    for (const s of services) {
      if (!counts[s.category]) {
        unique.push(s.category);
        counts[s.category] = 0;
      }
      counts[s.category] += 1;
    }
    return { categories: unique, categoryCounts: counts };
  }, [services]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((s) => {
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.shortSummary || '').toLowerCase().includes(q) ||
        (s.description || '').toLowerCase().includes(q)
      );
    });
  }, [services, activeCategory, searchQuery]);

  const handleOpenInquiry = (srv) => {
    setInquiryService(srv);
    setSubmittedNotice('');
    setForm({ name: '', email: '', phone: '', message: `Inquiry regarding ${srv.title}` });
  };

  const handleSubmitInquiry = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      showToast('Please fill in your name, email, and phone number.', 'error');
      return;
    }
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: `Service Inquiry: ${inquiryService.title}`,
      service: inquiryService.title,
      message: form.message.trim() || `Requesting details on ${inquiryService.title}.`,
      source: 'Services Page',
    });
    setSubmittedNotice(websiteSettings.demoConfirmationNote);
    showToast('Service inquiry recorded in demonstration portal.', 'success');
  };

  return (
    <div>
      <PageHero
        eyebrow="Comprehensive Capabilities"
        title="Our Infrastructure, Construction & Consultancy Services"
        text="From physical civil construction and site project management to PWD contractor registrations, online tendering, GeM portal support, and corporate advisory."
        image="/images/service-construction-1.png"
      />

      {/* Category Filter + Search Bar */}
      <section className="py-8 bg-[#F8FAFC] border-b border-[#1E3A5F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryFilterBar
            allLabel="ALL SERVICES"
            categories={categories}
            counts={categoryCounts}
            totalCount={services.length}
            activeCategory={activeCategory}
            onSelectCategory={setActiveCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search services..."
            filteredCount={filteredServices.length}
            visibleCount={3}
          />
        </div>
      </section>

      {/* Alternating Detailed Service Layouts */}
      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filteredServices.length === 0 ? (
            <div className="rounded-3xl bg-white p-12 text-center border border-[#1E3A5F]/10 shadow-sm space-y-3">
              <p className="text-base font-semibold text-[#152C4E]">
                No services match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#152C4E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Show All Services
              </button>
            </div>
          ) : (
            filteredServices.map((srv, idx) => {
            const isEven = idx % 2 === 0;
            const isNavyHighlight = idx % 4 === 2;

            if (isNavyHighlight) {
              return (
                <Reveal key={srv.id}>
                  <article className="rounded-3xl overflow-hidden bg-[#152C4E] text-white shadow-xl border border-[#C59B3D]/30">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="lg:col-span-5 relative min-h-[280px]">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#152C4E]/40 hidden lg:block" />
                      </div>
                      <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 space-y-6">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="px-3 py-1 rounded-full bg-[#C59B3D] text-white text-xs font-bold uppercase tracking-wider">
                            {srv.category}
                          </span>
                          <span className="text-xs text-[#DEC078] font-semibold">
                            Service #{String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                          {srv.title}
                        </h2>
                        <p className="text-white/80 leading-relaxed text-sm sm:text-base">
                          {srv.description}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#DEC078] mb-3">
                              Key Features
                            </h3>
                            <ul className="space-y-2 text-sm text-white/85">
                              {(srv.features || []).map((f, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Icon name="check" className="w-4 h-4 text-[#DEC078] shrink-0 mt-0.5" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#DEC078] mb-3">
                              Client Benefits
                            </h3>
                            <ul className="space-y-2 text-sm text-white/85">
                              {(srv.benefits || []).map((b, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Icon name="checkCircle" className="w-4 h-4 text-[#DEC078] shrink-0 mt-0.5" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <div className="pt-2 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() => handleOpenInquiry(srv)}
                            className={btn.primary}
                          >
                            <span>Inquire About This Service</span>
                            <Icon name="arrowRight" className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={srv.id}>
                <article className="rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow border border-[#1E3A5F]/10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div
                      className={`lg:col-span-5 relative min-h-[280px] ${
                        isEven ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <img
                        src={srv.image}
                        alt={srv.title}
                        className="w-full h-full object-cover"
                      />
                      {srv.secondaryImage && (
                        <div className="hidden sm:block absolute bottom-4 right-4 w-32 h-24 rounded-xl overflow-hidden border-2 border-white shadow-xl">
                          <img
                            src={srv.secondaryImage}
                            alt={`${srv.title} detail`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div
                      className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-6 ${
                        isEven ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E3A5F]/5 border border-[#1E3A5F]/15 text-[#1E3A5F] text-xs font-bold uppercase tracking-wider">
                          <Icon name={srv.icon || 'building'} className="w-3.5 h-3.5 text-[#C59B3D]" />
                          <span>{srv.category}</span>
                        </span>
                        <span className="font-mono text-xs text-[#64748B]">
                          #{String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#152C4E]">
                        {srv.title}
                      </h2>

                      <p className="text-[#64748B] leading-relaxed text-sm sm:text-base">
                        {srv.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F] mb-3">
                            Key Features
                          </h3>
                          <ul className="space-y-2 text-xs sm:text-sm text-[#1E293B]">
                            {(srv.features || []).map((f, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C59B3D] mt-1.5 shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#C59B3D] mb-3">
                            Key Benefits
                          </h3>
                          <ul className="space-y-2 text-xs sm:text-sm text-[#1E293B]">
                            {(srv.benefits || []).map((b, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <Icon name="check" className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleOpenInquiry(srv)}
                          className={btn.navy}
                        >
                          <span>Request Consultation</span>
                          <Icon name="arrowRight" className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate('/tendering-consultancy')}
                          className="text-sm font-semibold text-[#64748B] hover:text-[#152C4E] transition-colors cursor-pointer"
                        >
                          Explore Tendering Desk &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })
          )}
        </div>
      </section>

      {/* Service Inquiry Modal */}
      {inquiryService && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Inquire about ${inquiryService.title}`}
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#211B63]/15 space-y-5 animate-fade-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                  Service Inquiry
                </span>
                <h3 className="font-display text-xl font-bold text-[#171345]">
                  {inquiryService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInquiryService(null)}
                className="p-2 rounded-lg text-[#74758A] hover:bg-[#F7F8FC] hover:text-[#171345]"
                aria-label="Close dialog"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            {submittedNotice ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm leading-relaxed">
                  {submittedNotice}
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setInquiryService(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1">
                    Requirements / Details
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setInquiryService(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#211B63]/20 text-sm font-semibold text-[#25243A] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#B58A38] hover:bg-[#171345] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Submit Demo Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
