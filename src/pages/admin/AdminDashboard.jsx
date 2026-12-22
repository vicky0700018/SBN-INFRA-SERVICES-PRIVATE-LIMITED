import React, { useState, useMemo } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon, SbnLogo } from '../../components/Icons';
import {
  DirectorsModule,
  ServicesCrudModule,
  ProjectsCrudModule,
  ClientsCrudModule,
  TenderingCrudModule,
  GalleryCrudModule,
  TestimonialsCrudModule,
  InquiriesModule,
} from './AdminCrudModules';
import {
  CompanyProfileModule,
  AboutUsModule,
  HomepageSectionsModule,
  HeroBannerModule,
  ContactInfoModule,
  SocialMediaModule,
  SeoManagementModule,
  WebsiteSettingsModule,
} from './AdminConfigModules';

const SIDEBAR_GROUPS = [
  {
    heading: 'Overview',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: 'dashboard' }],
  },
  {
    heading: 'Portfolio & Content',
    items: [
      { id: 'services', label: 'Services Management', icon: 'layers', countKey: 'services' },
      { id: 'projects', label: 'Projects Management', icon: 'briefcase', countKey: 'projects' },
      { id: 'clients', label: 'Our Clients Management', icon: 'award', countKey: 'clients' },
      { id: 'tendering', label: 'Tendering & Consultancy', icon: 'clipboard' },
      { id: 'gallery', label: 'Gallery Management', icon: 'image', countKey: 'gallery' },
      { id: 'testimonials', label: 'Testimonials', icon: 'quote', countKey: 'testimonials' },
    ],
  },
  {
    heading: 'Corporate & Pages',
    items: [
      { id: 'company', label: 'Company Profile', icon: 'building' },
      { id: 'about', label: 'About Us Management', icon: 'document' },
      { id: 'directors', label: 'Directors Management', icon: 'users', countKey: 'directors' },
      { id: 'homepage', label: 'Homepage Sections', icon: 'sparkles' },
      { id: 'hero', label: 'Hero Banner Management', icon: 'image' },
    ],
  },
  {
    heading: 'Leads & Settings',
    items: [
      { id: 'inquiries', label: 'Contact Inquiries', icon: 'mail', badgeKey: 'newInquiries' },
      { id: 'contact', label: 'Contact Information', icon: 'phone' },
      { id: 'social', label: 'Social Media Links', icon: 'globe' },
      { id: 'seo', label: 'SEO Management', icon: 'search' },
      { id: 'settings', label: 'Website Settings', icon: 'settings' },
    ],
  },
];

const ALL_SIDEBAR_ITEMS = SIDEBAR_GROUPS.flatMap((g) =>
  g.items.map((item) => ({ ...item, group: g.heading }))
);

function DashboardOverview({ onSelectTab }) {
  const { data } = useStore();
  const clients = data.clients || [];

  const stats = [
    { label: 'Active Services', value: data.services.length, tab: 'services', icon: 'layers', accent: 'bg-[#152C4E] text-[#DEC078]' },
    { label: 'Demo Projects', value: data.projects.length, tab: 'projects', icon: 'briefcase', accent: 'bg-[#C59B3D] text-[#0F213B]' },
    { label: 'Our Clients', value: clients.length, tab: 'clients', icon: 'award', accent: 'bg-[#1E3A5F] text-white' },
    { label: 'Gallery Visuals', value: data.gallery.length, tab: 'gallery', icon: 'image', accent: 'bg-[#0F213B] text-[#DEC078]' },
    { label: 'Inquiries Logged', value: data.inquiries.length, tab: 'inquiries', icon: 'mail', accent: 'bg-emerald-600 text-white' },
  ];

  const categoryCounts = data.services.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + 1;
    return acc;
  }, {});
  const maxCatCount = Math.max(1, ...Object.values(categoryCounts));

  const inquiryCounts = {
    New: data.inquiries.filter((i) => i.status === 'New').length,
    Reviewed: data.inquiries.filter((i) => i.status === 'Reviewed').length,
    Resolved: data.inquiries.filter((i) => i.status === 'Resolved').length,
  };
  const totalInq = Math.max(1, data.inquiries.length);

  return (
    <div className="space-y-7">
      {/* Executive Welcome Card */}
      <div className="rounded-3xl bg-night text-white p-6 sm:p-8 shadow-lift border border-[#C59B3D]/25 relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1 gold-shimmer-line" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#DEC078]/35 text-[11px] font-bold uppercase tracking-wider text-[#DEC078]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Portal Live Sync • LocalStorage Active</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
              SBN INFRA Management Console
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              Manage services, projects, client partnerships, inquiries, and website settings from one unified control desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('clients')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#C59B3D] to-[#DEC078] text-[#0F213B] text-xs font-bold shadow-soft hover:brightness-105 transition-all cursor-pointer"
            >
              <Icon name="award" className="w-4 h-4" />
              <span>Manage Clients</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('inquiries')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer"
            >
              <Icon name="mail" className="w-4 h-4 text-[#DEC078]" />
              <span>Review Inquiries ({inquiryCounts.New} New)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onSelectTab(s.tab)}
            className="text-left bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft hover:shadow-lift hover:-translate-y-0.5 hover:border-[#C59B3D]/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.accent} shadow-xs`}>
                <Icon name={s.icon} className="w-5 h-5" />
              </span>
              <Icon
                name="arrowRight"
                className="w-4 h-4 text-slate-300 group-hover:text-[#C59B3D] group-hover:translate-x-0.5 transition-all"
              />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#0F213B] mt-4 group-hover:text-[#B58A38] transition-colors">
              {s.value}
            </p>
            <p className="text-xs font-bold uppercase tracking-wider text-[#64748B] mt-1">
              {s.label}
            </p>
          </button>
        ))}
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Service Portfolio Breakdown */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-[#0F213B]">
                Service Portfolio Breakdown
              </h3>
              <p className="text-xs text-[#64748B]">Distribution across configured service categories</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('services')}
              className="px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-[#152C4E] text-[#152C4E] hover:text-white text-[11px] font-bold border border-slate-200 transition-colors cursor-pointer"
            >
              Manage &rarr;
            </button>
          </div>

          <div className="space-y-3.5">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const pct = Math.round((count / maxCatCount) * 100);
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#1E293B]">{cat}</span>
                    <span className="text-[#B58A38] font-bold">{count}</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#F1F5F9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#152C4E] via-[#264B7A] to-[#C59B3D] transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Inquiry Pipeline Status */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-base text-[#0F213B]">
                  Inquiry Pipeline Status
                </h3>
                <p className="text-xs text-[#64748B]">Lead statuses across public inquiry forms</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab('inquiries')}
                className="px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-[#152C4E] text-[#152C4E] hover:text-white text-[11px] font-bold border border-slate-200 transition-colors cursor-pointer"
              >
                Open Inbox &rarr;
              </button>
            </div>

            <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#F1F5F9]">
              <div
                className="bg-blue-600 h-full transition-all duration-500"
                style={{ width: `${(inquiryCounts.New / totalInq) * 100}%` }}
                title={`New: ${inquiryCounts.New}`}
              />
              <div
                className="bg-[#C59B3D] h-full transition-all duration-500"
                style={{ width: `${(inquiryCounts.Reviewed / totalInq) * 100}%` }}
                title={`Reviewed: ${inquiryCounts.Reviewed}`}
              />
              <div
                className="bg-emerald-600 h-full transition-all duration-500"
                style={{ width: `${(inquiryCounts.Resolved / totalInq) * 100}%` }}
                title={`Resolved: ${inquiryCounts.Resolved}`}
              />
            </div>

            <div className="grid grid-cols-3 gap-3 text-center pt-1">
              <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-100">
                <p className="font-display text-2xl font-extrabold text-blue-800">{inquiryCounts.New}</p>
                <p className="text-[11px] font-bold text-blue-700 mt-0.5">New</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-100">
                <p className="font-display text-2xl font-extrabold text-amber-800">{inquiryCounts.Reviewed}</p>
                <p className="text-[11px] font-bold text-amber-700 mt-0.5">Reviewed</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-100">
                <p className="font-display text-2xl font-extrabold text-emerald-800">{inquiryCounts.Resolved}</p>
                <p className="text-[11px] font-bold text-emerald-700 mt-0.5">Resolved</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs space-y-1">
            <p className="font-bold text-[#0F213B] flex items-center gap-1.5">
              <Icon name="checkCircle" className="w-4 h-4 text-emerald-600" />
              <span>Instant Public Preview</span>
            </p>
            <p className="text-[#64748B]">
              Edits save directly to browser <code className="text-[#B58A38] font-semibold">localStorage</code> and update public pages immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Two-Column Preview: Latest Inquiries & Recent Clients */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#0F213B]">Latest Inquiries</h3>
            <button
              type="button"
              onClick={() => onSelectTab('inquiries')}
              className="text-xs font-bold text-[#B58A38] hover:text-[#0F213B] cursor-pointer"
            >
              Manage All &rarr;
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {data.inquiries.slice(0, 4).map((inq) => (
              <div key={inq.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                <div className="min-w-0">
                  <p className="font-bold text-[#0F213B] truncate">{inq.name}</p>
                  <p className="text-xs text-[#64748B] truncate">
                    {inq.subject} • {inq.service}
                  </p>
                </div>
                <span
                  className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold ${
                    inq.status === 'New'
                      ? 'bg-blue-50 text-blue-700'
                      : inq.status === 'Resolved'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {inq.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-[#0F213B]">Our Clients Directory</h3>
            <button
              type="button"
              onClick={() => onSelectTab('clients')}
              className="text-xs font-bold text-[#B58A38] hover:text-[#0F213B] cursor-pointer"
            >
              Manage Clients &rarr;
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {clients.slice(0, 4).map((c) => (
              <div key={c.id} className="py-3 flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#152C4E] text-[#DEC078] font-display font-bold text-xs flex items-center justify-center shrink-0">
                    {c.initials || c.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-[#0F213B] truncate">{c.name}</p>
                    <p className="text-xs text-[#64748B] truncate">{c.sector}</p>
                  </div>
                </div>
                <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                  {c.status || 'Active'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminSidebar({
  activeTab,
  onSelectTab,
  sidebarSearch,
  onSearchChange,
  countsMap,
  onNavigateHome,
  onLogout,
}) {
  const q = sidebarSearch.trim().toLowerCase();

  return (
    <div className="flex flex-col h-full bg-[#0F213B] text-white border-r border-white/10">
      <div className="p-4 border-b border-white/10 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <SbnLogo variant="light" />
        </div>
        <div className="relative">
          <Icon
            name="search"
            className="w-3.5 h-3.5 text-white/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="text"
            value={sidebarSearch}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Quick jump..."
            aria-label="Filter admin menu"
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#DEC078]/60"
          />
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-3.5">
        {SIDEBAR_GROUPS.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !q || item.label.toLowerCase().includes(q)
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.heading} className="space-y-0.5">
              <p className="px-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#DEC078]/80 mb-1">
                {group.heading}
              </p>
              {visibleItems.map((item) => {
                const active = activeTab === item.id;
                const count = item.countKey ? countsMap[item.countKey] : null;
                const badge = item.badgeKey ? countsMap[item.badgeKey] : 0;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectTab(item.id)}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs sm:text-[13px] transition-colors cursor-pointer text-left ${
                      active
                        ? 'bg-gradient-to-r from-[#C59B3D] to-[#DEC078] text-[#0F213B] font-bold shadow-md'
                        : 'text-white/80 hover:bg-white/[0.07] hover:text-white font-medium'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon name={item.icon} className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </span>
                    {badge > 0 ? (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                          active
                            ? 'bg-[#0F213B] text-[#DEC078]'
                            : 'bg-blue-500 text-white'
                        }`}
                      >
                        {badge}
                      </span>
                    ) : count !== null ? (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                          active
                            ? 'bg-[#0F213B]/15 text-[#0F213B]'
                            : 'bg-white/10 text-white/75'
                        }`}
                      >
                        {count}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          );
        })}

        <div className="pt-2.5 mt-2.5 border-t border-white/10 space-y-0.5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold text-[#DEC078] hover:bg-white/[0.07] transition-colors"
          >
            <Icon name="externalLink" className="w-4 h-4 shrink-0" />
            <span>View Public Website</span>
          </a>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-[13px] font-semibold text-red-300 hover:bg-red-500/20 hover:text-white transition-colors cursor-pointer text-left"
          >
            <Icon name="logout" className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export function AdminDashboard({ navigate }) {
  const { data, logoutAdmin, showToast } = useStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');

  const newInquiriesCount = data.inquiries.filter((i) => i.status === 'New').length;

  const countsMap = useMemo(
    () => ({
      services: data.services.length,
      projects: data.projects.length,
      clients: (data.clients || []).length,
      gallery: data.gallery.length,
      testimonials: data.testimonials.length,
      directors: data.directors.length,
      newInquiries: newInquiriesCount,
    }),
    [data, newInquiriesCount]
  );

  const handleLogout = () => {
    logoutAdmin();
    showToast('Signed out of Demo Admin Panel.', 'info');
    navigate('/admin/login');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardOverview onSelectTab={setActiveTab} />;
      case 'company':
        return <CompanyProfileModule />;
      case 'about':
        return <AboutUsModule />;
      case 'directors':
        return <DirectorsModule />;
      case 'services':
        return <ServicesCrudModule />;
      case 'projects':
        return <ProjectsCrudModule />;
      case 'clients':
        return <ClientsCrudModule />;
      case 'tendering':
        return <TenderingCrudModule />;
      case 'homepage':
        return <HomepageSectionsModule />;
      case 'hero':
        return <HeroBannerModule />;
      case 'gallery':
        return <GalleryCrudModule />;
      case 'testimonials':
        return <TestimonialsCrudModule />;
      case 'inquiries':
        return <InquiriesModule />;
      case 'contact':
        return <ContactInfoModule />;
      case 'social':
        return <SocialMediaModule />;
      case 'seo':
        return <SeoManagementModule />;
      case 'settings':
        return <WebsiteSettingsModule />;
      default:
        return <DashboardOverview onSelectTab={setActiveTab} />;
    }
  };

  const activeMeta =
    ALL_SIDEBAR_ITEMS.find((i) => i.id === activeTab) || ALL_SIDEBAR_ITEMS[0];

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        <AdminSidebar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          sidebarSearch={sidebarSearch}
          onSearchChange={setSidebarSearch}
          countsMap={countsMap}
          onNavigateHome={() => navigate('/')}
          onLogout={handleLogout}
        />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F213B]/65 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            <AdminSidebar
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              sidebarSearch={sidebarSearch}
              onSearchChange={setSidebarSearch}
              countsMap={countsMap}
              onNavigateHome={() => navigate('/')}
              onLogout={handleLogout}
            />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Navbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden h-10 w-10 rounded-full border border-slate-200 text-[#0F213B] flex items-center justify-center shrink-0"
              aria-label="Open admin navigation"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                <span>SBN INFRA Admin</span>
                <span className="text-slate-300">/</span>
                <span className="text-[#64748B] truncate">{activeMeta.group}</span>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#0F213B] truncate">
                {activeMeta.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {newInquiriesCount > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('inquiries')}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                <span>{newInquiriesCount} New Inquiry</span>
              </button>
            )}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#152C4E] text-[#152C4E] hover:text-white border border-slate-200 text-xs font-bold transition-colors"
            >
              <Icon name="externalLink" className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Website</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 text-xs font-bold transition-colors cursor-pointer"
            >
              <Icon name="logout" className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
