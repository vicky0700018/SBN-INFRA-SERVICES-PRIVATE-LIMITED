import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { btn, PageHero } from '../components/UiKit';

const BASE_CLIENT_SECTORS = [
  'Government & Public Sector',
  'Infrastructure & Highways',
  'Commercial & Real Estate',
  'Institutional & Civic',
  'Industrial & Logistics',
  'Digital Procurement & Supply',
];

export function ClientsPage({ navigate }) {
  const { data, addInquiry, showToast } = useStore();
  const { clients = [], websiteSettings } = data;
  const [selectedSector, setSelectedSector] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeClient, setActiveClient] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const { categories, categoryCounts } = useMemo(() => {
    const counts = {};
    const unique = [...BASE_CLIENT_SECTORS];
    for (const sec of unique) {
      counts[sec] = 0;
    }
    for (const client of clients) {
      const sec = client.sector || 'Infrastructure & Highways';
      if (counts[sec] === undefined) {
        unique.push(sec);
        counts[sec] = 0;
      }
      counts[sec] += 1;
    }
    return { categories: unique, categoryCounts: counts };
  }, [clients]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clients.filter((c) => {
      const matchesSector = selectedSector === 'All' || c.sector === selectedSector;
      if (!matchesSector) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.sector || '').toLowerCase().includes(q) ||
        (c.engagement || '').toLowerCase().includes(q) ||
        (c.location || '').toLowerCase().includes(q) ||
        (c.summary || '').toLowerCase().includes(q) ||
        (c.deliverables || []).some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [clients, selectedSector, searchQuery]);

  const openInquiryModal = (client) => {
    setActiveClient(client);
    setSubmittedNotice('');
    setForm({
      name: '',
      email: '',
      phone: '',
      message: `Inquiring about "${client.engagement}" services for ${client.sector}.`,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      showToast('Please enter your name, email, and phone number.', 'error');
      return;
    }
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: `Client Sector Inquiry: ${activeClient.sector}`,
      service: activeClient.engagement || 'Consultancy Services',
      message: form.message.trim(),
      source: 'Our Clients Page',
    });
    setSubmittedNotice(websiteSettings.demoConfirmationNote);
    showToast('Client mandate inquiry saved in demonstration store.', 'success');
  };

  const getInitials = (client) => {
    if (client.initials && client.initials.trim()) return client.initials.trim().slice(0, 2).toUpperCase();
    return client.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();
  };

  return (
    <div>
      <PageHero
        eyebrow="Clientele & Sector Partnerships"
        title="Our Clients & Institutional Engagements"
        text="Partnering with government contractors, infrastructure consortia, commercial developers, and procurement enterprises across Maharashtra and India."
        image="/images/about-engineering.png"
      />

      {/* Sector Trust Highlights */}
      <section className="bg-white border-b border-[#1E3A5F]/10 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Public Works & PWD', sub: 'Registered Contractor Support', icon: 'shield' },
            { label: 'Civil & Highway Works', sub: 'Scheduling & Site PMO', icon: 'building' },
            { label: 'Commercial & Civic', sub: 'Turnkey Execution Advisory', icon: 'briefcase' },
            { label: 'GeM & E-Procurement', sub: 'Digital Bid Compliance', icon: 'globe' },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#1E3A5F]/10"
            >
              <div className="w-10 h-10 rounded-xl bg-[#152C4E] text-[#DEC078] flex items-center justify-center shrink-0">
                <Icon name={item.icon} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-xs sm:text-sm text-[#152C4E] truncate">
                  {item.label}
                </p>
                <p className="text-[11px] text-[#64748B] truncate">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sector Filter + Search Bar */}
      <section className="py-8 bg-[#F8FAFC] border-b border-[#1E3A5F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryFilterBar
            allLabel="ALL CLIENTS"
            categories={categories}
            counts={categoryCounts}
            totalCount={clients.length}
            activeCategory={selectedSector}
            onSelectCategory={setSelectedSector}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search clients, sectors, or deliverables..."
            filteredCount={filtered.length}
            visibleCount={3}
          />
        </div>
      </section>

      {/* Client Cards */}
      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#1E3A5F]/10 shadow-sm space-y-3">
              <p className="text-base font-semibold text-[#152C4E]">
                No client entries match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSector('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#152C4E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Show All Clients
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((client, idx) => (
                <Reveal key={client.id} delay={idx * 60}>
                  <article className="group h-full bg-white rounded-2xl border border-[#1E3A5F]/10 shadow-sm hover:shadow-xl hover:border-[#C59B3D]/40 transition-all duration-300 flex flex-col overflow-hidden">
                    <div className="h-1.5 w-full bg-gradient-to-r from-[#152C4E] via-[#C59B3D] to-[#152C4E]" />
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#152C4E] to-[#264B7A] text-[#DEC078] font-display font-extrabold text-base flex items-center justify-center shadow-md border border-[#C59B3D]/30 shrink-0">
                            {getInitials(client)}
                          </div>
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <span className="px-2.5 py-1 rounded-full bg-[#152C4E]/8 text-[#152C4E] text-[11px] font-bold">
                              {client.status || 'Active Partner'}
                            </span>
                            {websiteSettings.showDemoBadges && client.isDemo && (
                              <span className="px-2.5 py-1 rounded-full bg-[#C59B3D]/15 text-[#9A7422] text-[11px] font-bold uppercase tracking-wider">
                                Demonstration
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                            {client.sector}
                          </span>
                          <h2 className="font-display text-lg font-bold text-[#152C4E] group-hover:text-[#B58A38] transition-colors leading-snug">
                            {client.name}
                          </h2>
                          <p className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                            <Icon name="mapPin" className="w-3.5 h-3.5 text-[#C59B3D] shrink-0" />
                            <span>{client.location}</span>
                          </p>
                        </div>

                        <div className="px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#1E3A5F]/10">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                            Primary Engagement
                          </p>
                          <p className="text-xs font-bold text-[#152C4E] mt-0.5">
                            {client.engagement}
                          </p>
                        </div>

                        <p className="text-sm text-[#64748B] leading-relaxed">
                          {client.summary}
                        </p>

                        {client.deliverables && client.deliverables.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {client.deliverables.map((tag, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#1E3A5F]/10 text-[11px] font-medium text-[#1E293B]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="pt-4 border-t border-[#1E3A5F]/10 flex items-center justify-between gap-3">
                        <span className="text-[11px] font-semibold text-[#64748B]">
                          {client.since ? `Association: ${client.since}` : 'Verified Mandate'}
                        </span>
                        <button
                          type="button"
                          onClick={() => openInquiryModal(client)}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#152C4E] hover:text-[#B58A38] transition-colors cursor-pointer"
                        >
                          <span>Request Similar Support</span>
                          <Icon name="arrowRight" className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Bottom CTA */}
          <div className="rounded-3xl bg-night text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-[#C59B3D]/25 shadow-lift">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#DEC078]">
                Become a Partner
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Looking for a Dependable Infrastructure &amp; Tendering Partner?
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                Collaborate with SBN INFRA &amp; SERVICES PRIVATE LIMITED for civil execution, project management, PWD registrations, or GeM procurement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className={`${btn.primary} shrink-0`}
            >
              <span>Partner With Us</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Client Sector Inquiry Modal */}
      {activeClient && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#1E3A5F]/15 space-y-5 animate-fade-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                  Sector Partnership Inquiry
                </span>
                <h3 className="font-display text-xl font-bold text-[#152C4E]">
                  {activeClient.engagement}
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">{activeClient.sector}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveClient(null)}
                className="p-2 rounded-lg text-[#64748B] hover:bg-[#F8FAFC] cursor-pointer"
                aria-label="Close modal"
              >
                <Icon name="close" className="w-5 h-5" />
              </button>
            </div>

            {submittedNotice ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm">
                  {submittedNotice}
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveClient(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#152C4E] text-white text-sm font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E3A5F]/20 text-sm focus:border-[#C59B3D] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E3A5F]/20 text-sm focus:border-[#C59B3D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E3A5F]/20 text-sm focus:border-[#C59B3D] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Requirement Details</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E3A5F]/20 text-sm focus:border-[#C59B3D] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveClient(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#1E3A5F]/20 text-sm font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#C59B3D] hover:bg-[#152C4E] text-white text-sm font-semibold transition-colors cursor-pointer"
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
