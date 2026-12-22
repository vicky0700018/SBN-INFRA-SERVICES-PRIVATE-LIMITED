import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { Icon, SbnLogo } from '../../components/Icons';
import {
  DirectorsModule,
  ServicesCrudModule,
  ProjectsCrudModule,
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

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'company', label: 'Company Profile', icon: 'building' },
  { id: 'about', label: 'About Us Management', icon: 'document' },
  { id: 'directors', label: 'Directors Management', icon: 'users' },
  { id: 'services', label: 'Services Management', icon: 'layers' },
  { id: 'projects', label: 'Projects Management', icon: 'briefcase' },
  { id: 'tendering', label: 'Tendering & Consultancy', icon: 'clipboard' },
  { id: 'homepage', label: 'Homepage Sections', icon: 'sparkles' },
  { id: 'hero', label: 'Hero Banner Management', icon: 'image' },
  { id: 'gallery', label: 'Gallery Management', icon: 'image' },
  { id: 'testimonials', label: 'Testimonials', icon: 'quote' },
  { id: 'inquiries', label: 'Contact Inquiries', icon: 'mail' },
  { id: 'contact', label: 'Contact Information', icon: 'phone' },
  { id: 'social', label: 'Social Media Links', icon: 'globe' },
  { id: 'seo', label: 'SEO Management', icon: 'search' },
  { id: 'settings', label: 'Website Settings', icon: 'settings' },
];

function DashboardOverview({ onSelectTab }) {
  const { data } = useStore();

  const stats = [
    { label: 'Active Services', value: data.services.length, tab: 'services', accent: 'bg-[#211B63]' },
    { label: 'Demo Projects', value: data.projects.length, tab: 'projects', accent: 'bg-[#B58A38]' },
    { label: 'Gallery Visuals', value: data.gallery.length, tab: 'gallery', accent: 'bg-[#171345]' },
    { label: 'Inquiries Logged', value: data.inquiries.length, tab: 'inquiries', accent: 'bg-emerald-700' },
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
    <div className="space-y-8">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => onSelectTab(s.tab)}
            className="text-left bg-white rounded-2xl p-6 border border-[#211B63]/10 shadow-sm hover:shadow-md hover:border-[#B58A38]/50 transition-all cursor-pointer group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#74758A]">
                {s.label}
              </span>
              <span className={`w-3 h-3 rounded-full ${s.accent}`} />
            </div>
            <p className="font-display text-3xl font-extrabold text-[#171345] mt-3 group-hover:text-[#B58A38] transition-colors">
              {s.value}
            </p>
            <p className="text-xs text-[#74758A] mt-1">Click to manage &rarr;</p>
          </button>
        ))}
      </div>

      {/* CSS Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* CSS Bar Chart: Services Distribution */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#211B63]/10 shadow-sm space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-base text-[#171345]">
                Service Portfolio Breakdown
              </h3>
              <p className="text-xs text-[#74758A]">Distribution across configured service categories</p>
            </div>
            <span className="px-2.5 py-1 rounded-md bg-[#F7F8FC] text-[11px] font-bold text-[#211B63]">
              CSS Chart
            </span>
          </div>

          <div className="space-y-3.5">
            {Object.entries(categoryCounts).map(([cat, count]) => {
              const pct = Math.round((count / maxCatCount) * 100);
              return (
                <div key={cat} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#25243A]">{cat}</span>
                    <span className="text-[#B58A38]">{count}</span>
                  </div>
                  <div className="w-full h-3 rounded-full bg-[#F7F8FC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#211B63] to-[#B58A38] transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CSS Status Distribution & Quick Info */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#211B63]/10 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h3 className="font-display font-bold text-base text-[#171345]">
                Inquiry Pipeline Status
              </h3>
              <p className="text-xs text-[#74758A]">Local browser demonstration inquiry metrics</p>
            </div>

            <div className="h-4 w-full rounded-full overflow-hidden flex bg-[#F7F8FC]">
              <div
                className="bg-blue-600 h-full transition-all duration-500"
                style={{ width: `${(inquiryCounts.New / totalInq) * 100}%` }}
                title={`New: ${inquiryCounts.New}`}
              />
              <div
                className="bg-[#B58A38] h-full transition-all duration-500"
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
              <div className="p-3 rounded-xl bg-blue-50">
                <p className="font-display text-xl font-extrabold text-blue-800">{inquiryCounts.New}</p>
                <p className="text-[11px] font-semibold text-blue-700">New</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-50">
                <p className="font-display text-xl font-extrabold text-amber-800">{inquiryCounts.Reviewed}</p>
                <p className="text-[11px] font-semibold text-amber-700">Reviewed</p>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50">
                <p className="font-display text-xl font-extrabold text-emerald-800">{inquiryCounts.Resolved}</p>
                <p className="text-[11px] font-semibold text-emerald-700">Resolved</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#171345] text-white text-xs space-y-1">
            <p className="font-bold text-[#D6B66B]">Demo Persistence Active</p>
            <p className="text-white/75">
              All edits made in this panel persist in browser <code className="text-[#D6B66B]">localStorage</code> and reflect live on public routes.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Inquiries Preview */}
      <div className="bg-white rounded-2xl p-6 border border-[#211B63]/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base text-[#171345]">Latest Inquiries</h3>
          <button
            type="button"
            onClick={() => onSelectTab('inquiries')}
            className="text-xs font-bold text-[#B58A38] hover:text-[#211B63] cursor-pointer"
          >
            Manage All Inquiries &rarr;
          </button>
        </div>
        <div className="divide-y divide-[#211B63]/10">
          {data.inquiries.slice(0, 4).map((inq) => (
            <div key={inq.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div>
                <p className="font-bold text-[#171345]">{inq.name}</p>
                <p className="text-xs text-[#74758A]">{inq.subject} • {inq.service}</p>
              </div>
              <span className="self-start sm:self-center px-2.5 py-1 rounded-full bg-[#F7F8FC] text-[#211B63] text-xs font-bold">
                {inq.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboard({ navigate }) {
  const { logoutAdmin, showToast } = useStore();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const activeLabel = SIDEBAR_ITEMS.find((i) => i.id === activeTab)?.label || 'Dashboard';

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-[#171345] text-white">
      <div className="p-5 border-b border-white/10">
        <SbnLogo variant="light" />
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#D6B66B] font-bold mt-3">
          Demo Admin Console
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {SIDEBAR_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer text-left ${
                active
                  ? 'bg-[#B58A38] text-white font-bold shadow-md'
                  : 'text-white/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon name={item.icon} className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}

        <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-red-300 hover:bg-red-500/20 hover:text-white transition-colors cursor-pointer text-left"
          >
            <Icon name="logout" className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-[#D6B66B] hover:bg-white/10 transition-colors"
          >
            <Icon name="externalLink" className="w-4 h-4 shrink-0" />
            <span>View Website</span>
          </a>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8FC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full z-10 shadow-2xl">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Navbar */}
        <header className="sticky top-0 z-30 bg-white border-b border-[#211B63]/10 px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#211B63]/15 text-[#171345]"
              aria-label="Open admin navigation"
            >
              <Icon name="menu" className="w-5 h-5" />
            </button>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#B58A38]">
                SBN INFRA Admin
              </p>
              <h1 className="font-display text-lg sm:text-xl font-extrabold text-[#171345]">
                {activeLabel}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F7F8FC] hover:bg-[#211B63] text-[#211B63] hover:text-white border border-[#211B63]/15 text-xs font-bold transition-colors"
            >
              <Icon name="externalLink" className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">View Website</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white text-xs font-bold transition-colors cursor-pointer"
            >
              <Icon name="logout" className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderContent()}</main>
      </div>
    </div>
  );
}
