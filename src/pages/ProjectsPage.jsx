import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { btn, PageHero } from '../components/UiKit';

const BASE_PROJECT_CATEGORIES = [
  'Infrastructure Projects',
  'Civil Construction',
  'Commercial Construction',
  'Building Development',
  'Project Management',
  'Engineering & Planning',
];

export function ProjectsPage({ navigate }) {
  const { data, addInquiry, showToast } = useStore();
  const { projects, websiteSettings } = data;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const { categories, categoryCounts } = useMemo(() => {
    const counts = {};
    const unique = [...BASE_PROJECT_CATEGORIES];
    for (const cat of unique) {
      counts[cat] = 0;
    }
    for (const p of projects) {
      if (counts[p.category] === undefined) {
        unique.push(p.category);
        counts[p.category] = 0;
      }
      counts[p.category] += 1;
    }
    return { categories: unique, categoryCounts: counts };
  }, [projects]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.summary || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q) ||
        (p.scope || []).some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedCategory, searchQuery]);

  const openInquiryModal = (project) => {
    setActiveProject(project);
    setSubmittedNotice('');
    setForm({
      name: '',
      email: '',
      phone: '',
      message: `Inquiring about capabilities similar to "${project.title}" (${project.category}).`,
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
      subject: `Similar Project Inquiry: ${activeProject.title}`,
      service: activeProject.category,
      message: form.message.trim(),
      source: 'Projects Page',
    });
    setSubmittedNotice(websiteSettings.demoConfirmationNote);
    showToast('Project capability inquiry saved in demonstration store.', 'success');
  };

  return (
    <div>
      <PageHero
        eyebrow="Capability Showcase"
        title="Infrastructure & Construction Project Models"
        text="Explore our scope across civil infrastructure, commercial buildings, project management, and engineering planning."
        image="/images/project-1.png"
      />

      {/* Category Filter + Search Bar */}
      <section className="py-8 bg-[#F8FAFC] border-b border-[#1E3A5F]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CategoryFilterBar
            allLabel="ALL PROJECTS"
            categories={categories}
            counts={categoryCounts}
            totalCount={projects.length}
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            searchPlaceholder="Search projects..."
            filteredCount={filtered.length}
            visibleCount={3}
          />
        </div>
      </section>

      {/* Project Cards */}
      <section className="py-12 lg:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {filtered.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-[#1E3A5F]/10 shadow-sm space-y-3">
              <p className="text-base font-semibold text-[#152C4E]">
                No demonstration projects match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#152C4E] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Show All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project, idx) => (
                <Reveal key={project.id} delay={idx * 60}>
                  <article className="group h-full bg-white rounded-2xl overflow-hidden border border-[#1E3A5F]/10 shadow-soft hover:shadow-lift hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="relative h-56 overflow-hidden bg-[#0F213B]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F213B]/85 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#0F213B]/90 text-[#DEC078] text-[11px] font-bold">
                          {project.category}
                        </span>
                        {websiteSettings.showDemoBadges && (
                          <span className="px-3 py-1 rounded-full bg-[#C59B3D] text-[#0F213B] text-[11px] font-bold uppercase tracking-wider">
                            Demonstration
                          </span>
                        )}
                      </div>
                      <p className="absolute bottom-3.5 left-4 right-4 text-xs text-white/90 font-medium">
                        {project.location}
                      </p>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <h2 className="font-display text-lg font-bold text-[#152C4E] group-hover:text-[#B58A38] transition-colors">
                          {project.title}
                        </h2>
                        <p className="text-sm text-[#64748B] leading-relaxed">{project.summary}</p>
                        {project.scope && project.scope.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.scope.map((tag, i) => (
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
                        <button
                          type="button"
                          onClick={() => openInquiryModal(project)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-[#152C4E] hover:text-[#B58A38] transition-colors cursor-pointer"
                        >
                          <span>Inquire Similar Scope</span>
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
                Start a Conversation
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Planning an Infrastructure or Commercial Construction Mandate?
              </h2>
              <p className="text-sm sm:text-base text-white/75">
                Discuss engineering planning, site management, or tender execution with our Jalgaon team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className={`${btn.primary} shrink-0`}
            >
              <span>Discuss Your Project</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Similar Project Inquiry Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#211B63]/15 space-y-5 animate-fade-in">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                  Similar Project Inquiry
                </span>
                <h3 className="font-display text-xl font-bold text-[#171345]">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="p-2 rounded-lg text-[#74758A] hover:bg-[#F7F8FC]"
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
                    onClick={() => setActiveProject(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer"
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
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm focus:border-[#B58A38] focus:outline-none"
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
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm focus:border-[#B58A38] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm focus:border-[#B58A38] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Project Scope / Message</label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm focus:border-[#B58A38] focus:outline-none"
                  />
                </div>
                <div className="flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="px-4 py-2.5 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#B58A38] hover:bg-[#171345] text-white text-sm font-semibold cursor-pointer"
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
