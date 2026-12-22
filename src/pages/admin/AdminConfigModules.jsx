import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { DEFAULT_IMAGES } from '../../data/initialData';

const IMAGE_PRESETS = Object.entries(DEFAULT_IMAGES).map(([key, url]) => ({
  label: `${key} (${url})`,
  url,
}));

export function CompanyProfileModule() {
  const { data, updateSection, showToast } = useStore();
  const [form, setForm] = useState(data.companyProfile);

  const handleSave = (e) => {
    e.preventDefault();
    updateSection('companyProfile', form);
    showToast('Company profile updated across the portal.', 'success');
  };

  return (
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-4xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">Company Profile</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Update company identity, CIN, description, and registered office address.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Company Legal Name</label>
          <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">CIN Number</label>
          <input type="text" value={form.cin} onChange={(e) => setForm({ ...form, cin: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm font-mono" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Website URL</label>
          <input type="text" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Corporate Tagline</label>
          <input type="text" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Company Description</label>
        <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Registered Office Address</label>
        <textarea rows={2} value={form.officeAddress} onChange={(e) => setForm({ ...form, officeAddress: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save Company Profile
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-4xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">About Us Management</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Edit introduction, mission, vision, philosophy, and corporate visuals.</p>
      </div>

      {[
        { key: 'introduction', label: 'Company Introduction' },
        { key: 'background', label: 'Company Background' },
        { key: 'businessOverview', label: 'Business Overview' },
        { key: 'mission', label: 'Our Mission' },
        { key: 'vision', label: 'Our Vision' },
        { key: 'philosophy', label: 'Working Philosophy' },
        { key: 'qualityCommitment', label: 'Quality & Commitment' },
        { key: 'approach', label: 'Approach to Infrastructure & Construction Management' },
      ].map((field) => (
        <div key={field.key}>
          <label className="block text-xs font-semibold mb-1">{field.label}</label>
          <textarea
            rows={2}
            value={form[field.key]}
            onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
          />
        </div>
      ))}

      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save About Us Content
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-6 max-w-4xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">Homepage Sections</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Toggle homepage section visibility and customize section headings and CTA text.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F7F8FC]">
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
          <label key={toggle.key} className="inline-flex items-center gap-2 text-xs font-semibold text-[#171345] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(form[toggle.key])}
              onChange={(e) => setForm({ ...form, [toggle.key]: e.target.checked })}
            />
            <span>{toggle.label}</span>
          </label>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Intro Heading</label>
          <input type="text" value={form.introHeading} onChange={(e) => setForm({ ...form, introHeading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Core Services Heading</label>
          <input type="text" value={form.servicesHeading} onChange={(e) => setForm({ ...form, servicesHeading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Why Choose Us Heading</label>
          <input type="text" value={form.whyChooseHeading} onChange={(e) => setForm({ ...form, whyChooseHeading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Gallery Heading</label>
          <input type="text" value={form.galleryHeading} onChange={(e) => setForm({ ...form, galleryHeading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Commitment CTA Heading</label>
          <input type="text" value={form.commitmentHeading} onChange={(e) => setForm({ ...form, commitmentHeading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Commitment Button Text</label>
          <input type="text" value={form.commitmentButtonText} onChange={(e) => setForm({ ...form, commitmentButtonText: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Intro Description</label>
        <textarea rows={2} value={form.introDescription} onChange={(e) => setForm({ ...form, introDescription: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save Homepage Sections
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-4xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">Hero Banner Management</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Customize hero image, main headline, supporting text, and CTA buttons.</p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-[#211B63]/10 h-48 bg-[#171345]">
        <img src={form.image} alt="Hero banner preview" className="w-full h-full object-cover" />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Hero Background Image Path / Preset</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
          <select value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white">
            {IMAGE_PRESETS.map((p) => <option key={p.url + p.label} value={p.url}>{p.label}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Hero Heading</label>
        <input type="text" value={form.heading} onChange={(e) => setForm({ ...form, heading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Supporting Heading</label>
        <input type="text" value={form.subheading} onChange={(e) => setForm({ ...form, subheading: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1">Description</label>
        <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Primary Button Text</label>
          <input type="text" value={form.primaryButtonText} onChange={(e) => setForm({ ...form, primaryButtonText: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Secondary Button Text</label>
          <input type="text" value={form.secondaryButtonText} onChange={(e) => setForm({ ...form, secondaryButtonText: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
      </div>

      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save Hero Banner
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">Contact Information</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Update official phone numbers, email, office hours, and address.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold mb-1">Primary Phone</label>
          <input type="text" value={form.phone1} onChange={(e) => setForm({ ...form, phone1: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Secondary Phone</label>
          <input type="text" value={form.phone2} onChange={(e) => setForm({ ...form, phone2: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Official Email</label>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Office Hours</label>
          <input type="text" value={form.officeHours} onChange={(e) => setForm({ ...form, officeHours: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Registered Office Address</label>
        <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>
      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save Contact Info
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">Social Media Links</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">
          Configure verified company social profile URLs. Leave blank to keep unlinked without inventing accounts.
        </p>
      </div>
      {[
        { key: 'instagram', label: 'Instagram Profile URL', placeholder: 'https://instagram.com/...' },
        { key: 'linkedin', label: 'LinkedIn Company URL', placeholder: 'https://linkedin.com/company/...' },
        { key: 'facebook', label: 'Facebook Page URL', placeholder: 'https://facebook.com/...' },
        { key: 'youtube', label: 'YouTube Channel URL', placeholder: 'https://youtube.com/...' },
      ].map((f) => (
        <div key={f.key}>
          <label className="block text-xs font-semibold mb-1">{f.label}</label>
          <input
            type="url"
            value={form[f.key]}
            placeholder={f.placeholder}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
          />
        </div>
      ))}
      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save Social Links
      </button>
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
    <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display text-xl font-bold text-[#171345]">SEO Management</h2>
        <p className="text-xs sm:text-sm text-[#74758A]">Edit per-page document titles, meta descriptions, and keywords.</p>
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Select Page Route</label>
        <select
          value={selectedRoute}
          onChange={(e) => handleRouteChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white font-mono"
        >
          {routes.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Page Title</label>
        <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Meta Description</label>
        <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>
      <div>
        <label className="block text-xs font-semibold mb-1">Meta Keywords</label>
        <input type="text" value={form.keywords} onChange={(e) => setForm({ ...form, keywords: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
      </div>
      <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
        Save SEO Metadata
      </button>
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
    <div className="space-y-6 max-w-3xl">
      <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-5">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Website Settings</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">Manage demo portal announcement bar, animations, and confirmation notices.</p>
        </div>

        <div className="space-y-3 p-4 rounded-2xl bg-[#F7F8FC]">
          <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#171345] cursor-pointer">
            <input type="checkbox" checked={form.showAnnouncementBar} onChange={(e) => setForm({ ...form, showAnnouncementBar: e.target.checked })} />
            <span>Show Top Announcement Bar</span>
          </label>
          <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#171345] cursor-pointer">
            <input type="checkbox" checked={form.enableScrollReveal} onChange={(e) => setForm({ ...form, enableScrollReveal: e.target.checked })} />
            <span>Enable Scroll Reveal Animations</span>
          </label>
          <label className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#171345] cursor-pointer">
            <input type="checkbox" checked={form.showDemoBadges} onChange={(e) => setForm({ ...form, showDemoBadges: e.target.checked })} />
            <span>Show Demonstration Badges on Sample Projects</span>
          </label>
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Announcement Bar Text</label>
          <input type="text" value={form.announcementText} onChange={(e) => setForm({ ...form, announcementText: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold mb-1">Contact Form Demo Confirmation Message</label>
          <textarea rows={2} value={form.demoConfirmationNote} onChange={(e) => setForm({ ...form, demoConfirmationNote: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
        </div>

        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-sm font-bold transition-colors cursor-pointer">
          Save Settings
        </button>
      </form>

      <div className="bg-white rounded-2xl p-6 border border-red-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-base text-[#171345]">Reset Demo Data</h3>
          <p className="text-xs text-[#74758A]">Restore all localStorage edits back to the original factory seed data.</p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="px-5 py-2.5 rounded-xl bg-red-50 hover:bg-red-600 text-red-700 hover:text-white border border-red-200 text-xs font-bold transition-colors cursor-pointer shrink-0"
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}
