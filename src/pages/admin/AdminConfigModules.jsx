import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { DEFAULT_IMAGES } from '../../data/initialData';
import { Icon } from '../../components/Icons';

const IMAGE_PRESETS = Object.entries(DEFAULT_IMAGES).map(([key, url]) => ({
  label: `${key} (${url})`,
  url,
}));

const inputCls =
  'w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-[#0F213B] focus:border-[#C59B3D] focus:ring-2 focus:ring-[#C59B3D]/20 focus:outline-none transition-all';

const labelCls = 'block text-xs font-bold uppercase tracking-wider text-[#475569] mb-1.5';

const saveBtnCls =
  'inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#152C4E] hover:bg-[#C59B3D] text-white hover:text-[#0F213B] text-sm font-bold shadow-soft transition-all cursor-pointer';

function ToggleCard({ checked, onChange, label, hint }) {
  return (
    <label
      className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
        checked
          ? 'bg-[#152C4E]/[0.04] border-[#C59B3D]/50'
          : 'bg-[#F8FAFC] border-slate-200/80 hover:border-slate-300'
      }`}
    >
      <div className="min-w-0">
        <span className="block text-xs sm:text-sm font-bold text-[#0F213B]">{label}</span>
        {hint && <span className="block text-[11px] text-[#64748B] mt-0.5">{hint}</span>}
      </div>
      <div className="relative shrink-0">
        <input
          type="checkbox"
          checked={Boolean(checked)}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-11 h-6 rounded-full bg-slate-300 peer-checked:bg-[#152C4E] transition-colors" />
        <div className="absolute left-0.5 top-0.5 w-5 h-5 rounded-full bg-white shadow-sm peer-checked:translate-x-5 peer-checked:bg-[#DEC078] transition-all" />
      </div>
    </label>
  );
}

export function CompanyProfileModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.companyProfile);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('companyProfile', form);
    showToast('Company profile updated across the portal.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Company Profile</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Update company identity, CIN, description, and registered office address.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Company Legal Name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>CIN Number</label>
          <input
            type="text"
            value={form.cin}
            onChange={(e) => setForm({ ...form, cin: e.target.value })}
            className={`${inputCls} font-mono`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Website URL</label>
          <input
            type="text"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Corporate Tagline</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Company Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Registered Office Address</label>
        <textarea
          rows={2}
          value={form.officeAddress}
          onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save Company Profile</span>
        </button>
      </div>
    </form>
  );
}

export function AboutUsModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.aboutContent);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('aboutContent', form);
    showToast('About Us page content updated.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">About Us Management</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Edit introduction, mission, vision, philosophy, and corporate visuals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { key: 'introduction', label: 'Company Introduction' },
          { key: 'background', label: 'Company Background' },
          { key: 'businessOverview', label: 'Business Overview' },
          { key: 'mission', label: 'Our Mission' },
          { key: 'vision', label: 'Our Vision' },
          { key: 'philosophy', label: 'Working Philosophy' },
          { key: 'qualityCommitment', label: 'Quality & Commitment' },
          { key: 'approach', label: 'Infrastructure Management Approach' },
        ].map((field) => (
          <div key={field.key}>
            <label className={labelCls}>{field.label}</label>
            <textarea
              rows={3}
              value={form[field.key]}
              onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
              className={inputCls}
            />
          </div>
        ))}
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save About Us Content</span>
        </button>
      </div>
    </form>
  );
}

export function HomepageSectionsModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.homepageSections);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('homepageSections', form);
    showToast('Homepage section headings and visibility saved.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-5xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Homepage Sections</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Toggle homepage section visibility and customize section headings and CTA text.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {[
          { key: 'showIntro', label: 'Company Introduction' },
          { key: 'showCoreServices', label: 'Our Core Services' },
          { key: 'showWhyChooseUs', label: 'Why Choose Us' },
          { key: 'showProcess', label: 'Working Process' },
          { key: 'showGallery', label: 'Showcase Gallery' },
          { key: 'showTestimonials', label: 'Sample Testimonials' },
          { key: 'showCommitment', label: 'Commitment CTA' },
          { key: 'showContactPreview', label: 'Contact Preview' },
        ].map((toggle) => (
          <ToggleCard
            key={toggle.key}
            checked={form[toggle.key]}
            onChange={(val) => setForm({ ...form, [toggle.key]: val })}
            label={toggle.label}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div>
          <label className={labelCls}>Intro Heading</label>
          <input
            type="text"
            value={form.introHeading}
            onChange={(e) => setForm({ ...form, introHeading: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Core Services Heading</label>
          <input
            type="text"
            value={form.servicesHeading}
            onChange={(e) => setForm({ ...form, servicesHeading: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Why Choose Us Heading</label>
          <input
            type="text"
            value={form.whyChooseHeading}
            onChange={(e) => setForm({ ...form, whyChooseHeading: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Gallery Heading</label>
          <input
            type="text"
            value={form.galleryHeading}
            onChange={(e) => setForm({ ...form, galleryHeading: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Commitment CTA Heading</label>
          <input
            type="text"
            value={form.commitmentHeading}
            onChange={(e) => setForm({ ...form, commitmentHeading: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Commitment Button Text</label>
          <input
            type="text"
            value={form.commitmentButtonText}
            onChange={(e) => setForm({ ...form, commitmentButtonText: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Intro Description</label>
        <textarea
          rows={2}
          value={form.introDescription}
          onChange={(e) => setForm({ ...form, introDescription: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save Homepage Sections</span>
        </button>
      </div>
    </form>
  );
}

export function HeroBannerModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.heroBanner);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('heroBanner', form);
    showToast('Hero banner updated.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Hero Banner Management</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Customize hero image, main headline, supporting text, and CTA buttons.
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-200 h-52 bg-neutral-950 relative">
        <img src={form.image} alt="Hero banner preview" className="w-full h-full object-cover" />
        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-[11px] font-bold text-[#DEC078]">
          Live Banner Preview
        </span>
      </div>

      <div>
        <label className={labelCls}>Hero Background Image Path / Preset</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className={inputCls}
          />
          <select
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className={inputCls}
          >
            {IMAGE_PRESETS.map((p) => (
              <option key={p.url + p.label} value={p.url}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Hero Heading</label>
        <input
          type="text"
          value={form.heading}
          onChange={(e) => setForm({ ...form, heading: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Supporting Heading</label>
        <input
          type="text"
          value={form.subheading}
          onChange={(e) => setForm({ ...form, subheading: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Primary Button Text</label>
          <input
            type="text"
            value={form.primaryButtonText}
            onChange={(e) => setForm({ ...form, primaryButtonText: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Secondary Button Text</label>
          <input
            type="text"
            value={form.secondaryButtonText}
            onChange={(e) => setForm({ ...form, secondaryButtonText: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save Hero Banner</span>
        </button>
      </div>
    </form>
  );
}

export function ContactInfoModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.contactInfo);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('contactInfo', form);
    showToast('Contact information updated across Header, Footer & Contact page.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Contact Information</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Update official phone numbers, email, office hours, and address.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Primary Phone</label>
          <input
            type="text"
            value={form.phone1}
            onChange={(e) => setForm({ ...form, phone1: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Secondary Phone</label>
          <input
            type="text"
            value={form.phone2}
            onChange={(e) => setForm({ ...form, phone2: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Official Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Office Hours</label>
          <input
            type="text"
            value={form.officeHours}
            onChange={(e) => setForm({ ...form, officeHours: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className={labelCls}>Registered Office Address</label>
        <textarea
          rows={2}
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save Contact Info</span>
        </button>
      </div>
    </form>
  );
}

export function SocialMediaModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.socialLinks);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('socialLinks', form);
    showToast('Social media links updated.', 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Social Media Links</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Configure verified company social profile URLs. Leave blank to keep unlinked without inventing accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { key: 'instagram', label: 'Instagram Profile URL', placeholder: 'https://instagram.com/...' },
          { key: 'linkedin', label: 'LinkedIn Company URL', placeholder: 'https://linkedin.com/company/...' },
          { key: 'facebook', label: 'Facebook Page URL', placeholder: 'https://facebook.com/...' },
          { key: 'youtube', label: 'YouTube Channel URL', placeholder: 'https://youtube.com/...' },
        ].map((f) => (
          <div key={f.key}>
            <label className={labelCls}>{f.label}</label>
            <input
              type="url"
              value={form[f.key]}
              placeholder={f.placeholder}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              className={inputCls}
            />
          </div>
        ))}
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save Social Links</span>
        </button>
      </div>
    </form>
  );
}

export function SeoManagementModule() {
  const { data, updateSection, showToast } = useStore();
  const routes = Object.keys(data.seo);
  const [selectedRoute, setSelectedRoute] = useState(routes[0] || '/');
  const [form, setForm] = useState(data.seo[selectedRoute]);

  const handleRouteChange = (route) => {
    setSelectedRoute(route);
    setForm(data.seo[route]);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('seo', (prev) => ({
      ...prev,
      [selectedRoute]: form,
    }));
    showToast(`SEO metadata updated for route "${selectedRoute}".`, 'success');
  };

  return (
    <form
      onSubmit={handleSave}
      className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6 max-w-4xl"
    >
      <div className="border-b border-slate-100 pb-4">
        <h2 className="font-display text-xl font-extrabold text-[#0F213B]">SEO Management</h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-1">
          Edit per-page document titles, meta descriptions, and keywords.
        </p>
      </div>

      <div>
        <label className={labelCls}>Select Page Route</label>
        <select
          value={selectedRoute}
          onChange={(e) => handleRouteChange(e.target.value)}
          className={`${inputCls} font-mono`}
        >
          {routes.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelCls}>Page Title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Meta Description</label>
        <textarea
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputCls}
        />
      </div>

      <div>
        <label className={labelCls}>Meta Keywords</label>
        <input
          type="text"
          value={form.keywords}
          onChange={(e) => setForm({ ...form, keywords: e.target.value })}
          className={inputCls}
        />
      </div>

      <div className="pt-2">
        <button type="submit" className={saveBtnCls}>
          <Icon name="check" className="w-4 h-4" />
          <span>Save SEO Metadata</span>
        </button>
      </div>
    </form>
  );
}

export function WebsiteSettingsModule() {
  const { data, updateSection, resetDemoData, showToast } = useStore();
  const [form, setForm] = useState(data.websiteSettings);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('websiteSettings', form);
    showToast('Website settings saved.', 'success');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6"
      >
        <div className="border-b border-slate-100 pb-4">
          <h2 className="font-display text-xl font-extrabold text-[#0F213B]">Website Settings</h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1">
            Manage portal feature toggles, scroll animations, and inquiry confirmation notices.
          </p>
        </div>

        <div className="space-y-3">
          <ToggleCard
            checked={form.showAnnouncementBar}
            onChange={(val) => setForm({ ...form, showAnnouncementBar: val })}
            label="Show Top Announcement Bar"
            hint="Displays an optional notice strip at the top of public pages."
          />
          <ToggleCard
            checked={form.enableScrollReveal}
            onChange={(val) => setForm({ ...form, enableScrollReveal: val })}
            label="Enable Scroll Reveal Animations"
            hint="Smoothly animates sections into view as visitors scroll."
          />
          <ToggleCard
            checked={form.showDemoBadges}
            onChange={(val) => setForm({ ...form, showDemoBadges: val })}
            label="Show Demonstration Badges on Sample Items"
            hint="Labels sample projects and client entries as Demonstration."
          />
        </div>

        <div>
          <label className={labelCls}>Announcement Bar Text</label>
          <input
            type="text"
            value={form.announcementText}
            onChange={(e) => setForm({ ...form, announcementText: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Contact Form Demo Confirmation Message</label>
          <textarea
            rows={3}
            value={form.demoConfirmationNote}
            onChange={(e) => setForm({ ...form, demoConfirmationNote: e.target.value })}
            className={inputCls}
          />
        </div>

        <div className="pt-2">
          <button type="submit" className={saveBtnCls}>
            <Icon name="check" className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-red-200/80 shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shrink-0">
            <Icon name="trash" className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-base text-[#0F213B]">Reset Demo Data</h3>
            <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
              Restore all localStorage edits back to the original factory seed data.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="px-5 py-2.5 rounded-full bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
