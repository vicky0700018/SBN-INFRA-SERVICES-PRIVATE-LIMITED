import React, { useState } from 'react';
import { useStore } from '../../context/StoreContext';
import { DEFAULT_IMAGES } from '../../data/initialData';
import { Icon } from '../../components/Icons';
import { ActionButtons, AdminModal, ConfirmDialog } from './AdminPrimitives';

const IMAGE_PRESETS = Object.entries(DEFAULT_IMAGES).map(([key, url]) => ({
  label: `${key} (${url})`,
  url,
}));

export function DirectorsModule() {
  const { data, updateSection, showToast } = useStore();
  const [modalMode, setModalMode] = useState(null); // 'create' | 'edit' | 'view'
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', designation: 'Director', focusArea: '', overview: '' });

  const openCreate = () => {
    setForm({ name: '', designation: 'Director', focusArea: '', overview: '' });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setSelected(item);
    setModalMode('edit');
  };

  const openView = (item) => {
    setSelected(item);
    setModalMode('view');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showToast('Director name is required.', 'error');
      return;
    }
    if (modalMode === 'create') {
      updateSection('directors', (prev) => [
        ...prev,
        { ...form, id: `dir-${Date.now()}` },
      ]);
      showToast('Director added to demonstration profile.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('directors', (prev) =>
        prev.map((d) => (d.id === selected.id ? { ...d, ...form } : d))
      );
      showToast('Director details updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('directors', (prev) => prev.filter((d) => d.id !== deleteTarget.id));
    showToast('Director entry removed.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Directors Management</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            Manage board leadership records displayed on the About Us page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Director</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
              <th className="py-3.5 px-5">Name</th>
              <th className="py-3.5 px-5">Designation</th>
              <th className="py-3.5 px-5">Focus Area</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#211B63]/10 text-sm">
            {data.directors.map((dir) => (
              <tr key={dir.id} className="hover:bg-[#F7F8FC]/60">
                <td className="py-4 px-5 font-bold text-[#171345]">{dir.name}</td>
                <td className="py-4 px-5">
                  <span className="px-2.5 py-1 rounded-full bg-[#B58A38]/15 text-[#B58A38] text-xs font-bold">
                    {dir.designation}
                  </span>
                </td>
                <td className="py-4 px-5 text-[#74758A]">{dir.focusArea}</td>
                <td className="py-4 px-5 text-right">
                  <ActionButtons
                    onView={() => openView(dir)}
                    onEdit={() => openEdit(dir)}
                    onDelete={() => setDeleteTarget(dir)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={
          modalMode === 'view'
            ? 'Director Details'
            : modalMode === 'edit'
            ? 'Edit Director'
            : 'Add New Director'
        }
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-3 text-sm">
            <p><strong className="text-[#171345]">Name:</strong> {selected.name}</p>
            <p><strong className="text-[#171345]">Designation:</strong> {selected.designation}</p>
            <p><strong className="text-[#171345]">Focus Area:</strong> {selected.focusArea}</p>
            <p className="text-[#74758A] leading-relaxed">{selected.overview}</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Designation</label>
                <input
                  type="text"
                  value={form.designation}
                  onChange={(e) => setForm({ ...form, designation: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Corporate Focus Area</label>
              <input
                type="text"
                value={form.focusArea}
                onChange={(e) => setForm({ ...form, focusArea: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Leadership Overview</label>
              <textarea
                rows={3}
                value={form.overview}
                onChange={(e) => setForm({ ...form, overview: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer"
              >
                Save Director
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Director Entry?"
        message={`Remove "${deleteTarget?.name}" from the leadership directory?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function ServicesCrudModule() {
  const { data, updateSection, showToast } = useStore();
  const [modalMode, setModalMode] = useState(null);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: '',
    image: DEFAULT_IMAGES.serviceTendering,
    shortSummary: '',
    description: '',
    featuresText: '',
    benefitsText: '',
    isCore: false,
  });

  const openCreate = () => {
    setForm({
      title: '',
      category: 'Civil & Building Works',
      image: DEFAULT_IMAGES.serviceConstruction1,
      shortSummary: '',
      description: '',
      featuresText: '',
      benefitsText: '',
      isCore: false,
    });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (srv) => {
    setForm({
      ...srv,
      featuresText: (srv.features || []).join('\n'),
      benefitsText: (srv.benefits || []).join('\n'),
    });
    setSelected(srv);
    setModalMode('edit');
  };

  const openView = (srv) => {
    setSelected(srv);
    setModalMode('view');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Service title is required.', 'error');
      return;
    }
    const payload = {
      title: form.title.trim(),
      category: form.category.trim() || 'Consultancy',
      image: form.image.trim() || DEFAULT_IMAGES.serviceTendering,
      shortSummary: form.shortSummary.trim() || form.description.trim(),
      description: form.description.trim(),
      features: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: form.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      bullets: form.featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 3),
      isCore: Boolean(form.isCore),
      icon: 'building',
    };

    if (modalMode === 'create') {
      updateSection('services', (prev) => [
        ...prev,
        { ...payload, id: `srv-${Date.now()}` },
      ]);
      showToast('New service created.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('services', (prev) =>
        prev.map((s) => (s.id === selected.id ? { ...s, ...payload } : s))
      );
      showToast('Service updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('services', (prev) => prev.filter((s) => s.id !== deleteTarget.id));
    showToast('Service removed.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Services Management</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            Create, inspect, edit, or delete services displayed across Home and Our Services pages.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
              <th className="py-3.5 px-5">Service</th>
              <th className="py-3.5 px-5">Category</th>
              <th className="py-3.5 px-5">Homepage Core</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#211B63]/10 text-sm">
            {data.services.map((srv) => (
              <tr key={srv.id} className="hover:bg-[#F7F8FC]/60">
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="w-12 h-9 rounded-lg object-cover border border-[#211B63]/10 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-[#171345]">{srv.title}</p>
                      <p className="text-xs text-[#74758A] line-clamp-1 max-w-xs">{srv.shortSummary}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-5 text-xs font-semibold text-[#211B63]">{srv.category}</td>
                <td className="py-3.5 px-5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      srv.isCore ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {srv.isCore ? 'Featured Core' : 'Standard'}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <ActionButtons
                    onView={() => openView(srv)}
                    onEdit={() => openEdit(srv)}
                    onDelete={() => setDeleteTarget(srv)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={
          modalMode === 'view'
            ? 'View Service Details'
            : modalMode === 'edit'
            ? 'Edit Service'
            : 'Create Service'
        }
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-4 text-sm">
            <img
              src={selected.image}
              alt={selected.title}
              className="w-full h-48 object-cover rounded-xl"
            />
            <div>
              <span className="text-xs font-bold uppercase text-[#B58A38]">{selected.category}</span>
              <h4 className="font-display text-lg font-bold text-[#171345]">{selected.title}</h4>
            </div>
            <p className="text-[#74758A] leading-relaxed">{selected.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3 rounded-xl bg-[#F7F8FC]">
                <p className="text-xs font-bold text-[#171345] mb-1">Features</p>
                <ul className="list-disc pl-4 text-xs text-[#74758A] space-y-1">
                  {(selected.features || []).map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8FC]">
                <p className="text-xs font-bold text-[#171345] mb-1">Benefits</p>
                <ul className="list-disc pl-4 text-xs text-[#74758A] space-y-1">
                  {(selected.benefits || []).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category *</label>
                <input
                  type="text"
                  required
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Image Path / Asset Preset</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
                <select
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white"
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
              <label className="block text-xs font-semibold mb-1">Short Summary</label>
              <input
                type="text"
                value={form.shortSummary}
                onChange={(e) => setForm({ ...form, shortSummary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Detailed Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Key Features (one per line)</label>
                <textarea
                  rows={3}
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Benefits (one per line)</label>
                <textarea
                  rows={3}
                  value={form.benefitsText}
                  onChange={(e) => setForm({ ...form, benefitsText: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-xs"
                />
              </div>
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#171345] cursor-pointer">
              <input
                type="checkbox"
                checked={form.isCore}
                onChange={(e) => setForm({ ...form, isCore: e.target.checked })}
                className="rounded"
              />
              <span>Show in Home Page Core Services</span>
            </label>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setModalMode(null)}
                className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer"
              >
                Save Service
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Service?"
        message={`Delete "${deleteTarget?.title}" from services?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function ProjectsCrudModule() {
  const { data, updateSection, showToast } = useStore();
  const [modalMode, setModalMode] = useState(null);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({
    title: '',
    category: 'Infrastructure Projects',
    location: 'Maharashtra (Demonstration Showcase)',
    image: DEFAULT_IMAGES.project1,
    summary: '',
    scopeText: '',
  });

  const openCreate = () => {
    setForm({
      title: '',
      category: 'Infrastructure Projects',
      location: 'Maharashtra (Demonstration Showcase)',
      image: DEFAULT_IMAGES.project1,
      summary: '',
      scopeText: 'Planning\nExecution\nMonitoring',
    });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (proj) => {
    setForm({ ...proj, scopeText: (proj.scope || []).join('\n') });
    setSelected(proj);
    setModalMode('edit');
  };

  const openView = (proj) => {
    setSelected(proj);
    setModalMode('view');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('Project title is required.', 'error');
      return;
    }
    const payload = {
      title: form.title.trim(),
      category: form.category,
      location: form.location.trim(),
      status: 'Demonstration Concept',
      isDemo: true,
      image: form.image.trim() || DEFAULT_IMAGES.project1,
      summary: form.summary.trim(),
      scope: form.scopeText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    if (modalMode === 'create') {
      updateSection('projects', (prev) => [{ ...payload, id: `proj-${Date.now()}` }, ...prev]);
      showToast('Demonstration project created.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('projects', (prev) =>
        prev.map((p) => (p.id === selected.id ? { ...p, ...payload } : p))
      );
      showToast('Demonstration project updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('projects', (prev) => prev.filter((p) => p.id !== deleteTarget.id));
    showToast('Project deleted.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Projects Management</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            Manage demonstration project showcase cards on the Projects page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Demo Project</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
              <th className="py-3.5 px-5">Project Showcase</th>
              <th className="py-3.5 px-5">Category</th>
              <th className="py-3.5 px-5">Label</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#211B63]/10 text-sm">
            {data.projects.map((p) => (
              <tr key={p.id} className="hover:bg-[#F7F8FC]/60">
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-12 h-9 rounded-lg object-cover border border-[#211B63]/10 shrink-0"
                    />
                    <div>
                      <p className="font-bold text-[#171345]">{p.title}</p>
                      <p className="text-xs text-[#74758A]">{p.location}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-5 text-xs font-semibold text-[#211B63]">{p.category}</td>
                <td className="py-3.5 px-5">
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                    Demonstration
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <ActionButtons
                    onView={() => openView(p)}
                    onEdit={() => openEdit(p)}
                    onDelete={() => setDeleteTarget(p)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={
          modalMode === 'view'
            ? 'Project Showcase Details'
            : modalMode === 'edit'
            ? 'Edit Demo Project'
            : 'Add Demo Project'
        }
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-4 text-sm">
            <img src={selected.image} alt={selected.title} className="w-full h-48 object-cover rounded-xl" />
            <h4 className="font-display text-lg font-bold text-[#171345]">{selected.title}</h4>
            <p className="text-xs font-bold text-[#B58A38]">{selected.category} • {selected.location}</p>
            <p className="text-[#74758A] leading-relaxed">{selected.summary}</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Project Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white"
                >
                  {[
                    'Infrastructure Projects',
                    'Civil Construction',
                    'Commercial Construction',
                    'Building Development',
                    'Project Management',
                    'Engineering & Planning',
                  ].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Location / Label</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Image Path / Preset</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
                <select
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white"
                >
                  {IMAGE_PRESETS.map((p) => (
                    <option key={p.url + p.label} value={p.url}>{p.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Description</label>
              <textarea
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Scope Tags (one per line)</label>
              <textarea
                rows={2}
                value={form.scopeText}
                onChange={(e) => setForm({ ...form, scopeText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-xs"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer">
                Save Project
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Demo Project?"
        message={`Remove "${deleteTarget?.title}" from the Projects Showcase?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function TenderingCrudModule() {
  const { data, updateSection, showToast } = useStore();
  const tc = data.tenderingConsultancy;
  const [modalMode, setModalMode] = useState(null);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [ctaForm, setCtaForm] = useState({
    ctaHeading: tc.ctaHeading,
    ctaSubtext: tc.ctaSubtext,
    ctaButtonText: tc.ctaButtonText,
  });
  const [form, setForm] = useState({ title: '', tag: '', summary: '', highlightsText: '' });

  const saveCta = (e) => {
    e.preventDefault();
    updateSection('tenderingConsultancy', (prev) => ({ ...prev, ...ctaForm }));
    showToast('Tendering CTA settings saved.', 'success');
  };

  const openCreate = () => {
    setForm({ title: '', tag: 'Consultancy', summary: '', highlightsText: '' });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (m) => {
    setForm({ ...m, highlightsText: (m.highlights || []).join('\n') });
    setSelected(m);
    setModalMode('edit');
  };

  const openView = (m) => {
    setSelected(m);
    setModalMode('view');
  };

  const handleSaveModule = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const payload = {
      title: form.title.trim(),
      tag: form.tag.trim() || 'Consultancy',
      summary: form.summary.trim(),
      highlights: form.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
    };
    if (modalMode === 'create') {
      updateSection('tenderingConsultancy', (prev) => ({
        ...prev,
        modules: [...prev.modules, { ...payload, id: `tc-${Date.now()}` }],
      }));
      showToast('Consultancy module added.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('tenderingConsultancy', (prev) => ({
        ...prev,
        modules: prev.modules.map((m) => (m.id === selected.id ? { ...m, ...payload } : m)),
      }));
      showToast('Consultancy module updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('tenderingConsultancy', (prev) => ({
      ...prev,
      modules: prev.modules.filter((m) => m.id !== deleteTarget.id),
    }));
    showToast('Module deleted.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Tendering &amp; Consultancy Management</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            Manage tendering desk modules and CTA banner content.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Consultancy Module</span>
        </button>
      </div>

      <form onSubmit={saveCta} className="bg-white rounded-2xl p-6 border border-[#211B63]/10 shadow-sm space-y-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wider text-[#B58A38]">
          Page Call-To-Action Banner
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1">CTA Heading</label>
            <input
              type="text"
              value={ctaForm.ctaHeading}
              onChange={(e) => setCtaForm({ ...ctaForm, ctaHeading: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Button Text</label>
            <input
              type="text"
              value={ctaForm.ctaButtonText}
              onChange={(e) => setCtaForm({ ...ctaForm, ctaButtonText: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">CTA Subtext</label>
          <input
            type="text"
            value={ctaForm.ctaSubtext}
            onChange={(e) => setCtaForm({ ...ctaForm, ctaSubtext: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
          />
        </div>
        <button type="submit" className="px-5 py-2 rounded-xl bg-[#B58A38] text-white text-xs font-bold cursor-pointer">
          Save CTA Banner
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
              <th className="py-3.5 px-5">Module Title</th>
              <th className="py-3.5 px-5">Tag</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#211B63]/10 text-sm">
            {tc.modules.map((m) => (
              <tr key={m.id} className="hover:bg-[#F7F8FC]/60">
                <td className="py-3.5 px-5 font-bold text-[#171345]">{m.title}</td>
                <td className="py-3.5 px-5 text-xs font-semibold text-[#B58A38]">{m.tag}</td>
                <td className="py-3.5 px-5 text-right">
                  <ActionButtons
                    onView={() => openView(m)}
                    onEdit={() => openEdit(m)}
                    onDelete={() => setDeleteTarget(m)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={modalMode === 'view' ? 'Module Details' : modalMode === 'edit' ? 'Edit Module' : 'Add Module'}
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-3 text-sm">
            <span className="px-2.5 py-1 rounded-full bg-[#211B63]/10 text-[#211B63] text-xs font-bold">{selected.tag}</span>
            <h4 className="font-display text-lg font-bold text-[#171345]">{selected.title}</h4>
            <p className="text-[#74758A]">{selected.summary}</p>
            <ul className="list-disc pl-5 text-xs text-[#25243A] space-y-1">
              {(selected.highlights || []).map((h, i) => <li key={i}>{h}</li>)}
            </ul>
          </div>
        ) : (
          <form onSubmit={handleSaveModule} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Module Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Tag</label>
                <input
                  type="text"
                  value={form.tag}
                  onChange={(e) => setForm({ ...form, tag: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Summary</label>
              <textarea
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Highlights (one per line)</label>
              <textarea
                rows={3}
                value={form.highlightsText}
                onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-xs"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer">
                Cancel
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer">
                Save Module
              </button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Consultancy Module?"
        message={`Remove "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function GalleryCrudModule() {
  const { data, updateSection, showToast } = useStore();
  const [modalMode, setModalMode] = useState(null);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ title: '', category: 'Civil Infrastructure', image: DEFAULT_IMAGES.gallery1, caption: '' });

  const openCreate = () => {
    setForm({ title: '', category: 'Civil Infrastructure', image: DEFAULT_IMAGES.gallery1, caption: '' });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setSelected(item);
    setModalMode('edit');
  };

  const openView = (item) => {
    setSelected(item);
    setModalMode('view');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    if (modalMode === 'create') {
      updateSection('gallery', (prev) => [{ ...form, id: `gal-${Date.now()}` }, ...prev]);
      showToast('Gallery item added.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('gallery', (prev) => prev.map((g) => (g.id === selected.id ? { ...g, ...form } : g)));
      showToast('Gallery item updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('gallery', (prev) => prev.filter((g) => g.id !== deleteTarget.id));
    showToast('Gallery item removed.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Gallery Management</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">Manage images and captions shown in the Homepage Showcase.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Gallery Image</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.gallery.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden border border-[#211B63]/10 shadow-sm flex flex-col">
            <img src={item.image} alt={item.title} className="w-full h-44 object-cover" />
            <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
              <div>
                <span className="text-[11px] font-bold uppercase text-[#B58A38]">{item.category}</span>
                <h3 className="font-display font-bold text-sm text-[#171345] mt-0.5">{item.title}</h3>
                <p className="text-xs text-[#74758A] mt-1 line-clamp-2">{item.caption}</p>
              </div>
              <div className="pt-2 border-t border-[#211B63]/10 flex justify-end">
                <ActionButtons
                  onView={() => openView(item)}
                  onEdit={() => openEdit(item)}
                  onDelete={() => setDeleteTarget(item)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={modalMode === 'view' ? 'Gallery Preview' : modalMode === 'edit' ? 'Edit Gallery Item' : 'Add Gallery Item'}
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-3">
            <img src={selected.image} alt={selected.title} className="w-full h-60 object-cover rounded-xl" />
            <p className="text-xs font-bold uppercase text-[#B58A38]">{selected.category}</p>
            <h4 className="font-display text-lg font-bold text-[#171345]">{selected.title}</h4>
            <p className="text-sm text-[#74758A]">{selected.caption}</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1">Title *</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Category</label>
                <input type="text" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Image Path / Preset</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input type="text" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
                <select value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm bg-white">
                  {IMAGE_PRESETS.map((p) => <option key={p.url + p.label} value={p.url}>{p.label}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Caption</label>
              <textarea rows={2} value={form.caption} onChange={(e) => setForm({ ...form, caption: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer">Save</button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Gallery Item?"
        message={`Remove "${deleteTarget?.title}" from gallery?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function TestimonialsCrudModule() {
  const { data, updateSection, showToast } = useStore();
  const [modalMode, setModalMode] = useState(null);
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState({ name: '', role: '', quote: '', rating: 5 });

  const openCreate = () => {
    setForm({ name: '', role: 'Project Partner (Demonstration Entry)', quote: '', rating: 5 });
    setSelected(null);
    setModalMode('create');
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setSelected(item);
    setModalMode('edit');
  };

  const openView = (item) => {
    setSelected(item);
    setModalMode('view');
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.quote.trim()) return;
    if (modalMode === 'create') {
      updateSection('testimonials', (prev) => [
        ...prev,
        { ...form, id: `test-${Date.now()}`, isDemo: true },
      ]);
      showToast('Demonstration testimonial added.', 'success');
    } else if (modalMode === 'edit' && selected) {
      updateSection('testimonials', (prev) =>
        prev.map((t) => (t.id === selected.id ? { ...t, ...form, isDemo: true } : t))
      );
      showToast('Demonstration testimonial updated.', 'success');
    }
    setModalMode(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('testimonials', (prev) => prev.filter((t) => t.id !== deleteTarget.id));
    showToast('Testimonial removed.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Testimonials (Demonstration Content)</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            Manage illustrative demonstration feedback cards. Always marked as demonstration content on the public website.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs sm:text-sm font-bold cursor-pointer self-start"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>Add Sample Testimonial</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
              <th className="py-3.5 px-5">Name / Label</th>
              <th className="py-3.5 px-5">Excerpt</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#211B63]/10 text-sm">
            {data.testimonials.map((t) => (
              <tr key={t.id} className="hover:bg-[#F7F8FC]/60">
                <td className="py-3.5 px-5">
                  <p className="font-bold text-[#171345]">{t.name}</p>
                  <p className="text-xs text-[#74758A]">{t.role}</p>
                </td>
                <td className="py-3.5 px-5 text-xs text-[#74758A] max-w-md truncate">{t.quote}</td>
                <td className="py-3.5 px-5 text-right">
                  <ActionButtons
                    onView={() => openView(t)}
                    onEdit={() => openEdit(t)}
                    onDelete={() => setDeleteTarget(t)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={Boolean(modalMode)}
        title={modalMode === 'view' ? 'View Testimonial' : modalMode === 'edit' ? 'Edit Testimonial' : 'Add Sample Testimonial'}
        onClose={() => setModalMode(null)}
      >
        {modalMode === 'view' && selected ? (
          <div className="space-y-3 text-sm">
            <span className="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-bold">Demonstration Entry</span>
            <p className="italic text-[#25243A]">"{selected.quote}"</p>
            <p className="font-bold text-[#171345]">{selected.name}</p>
            <p className="text-xs text-[#74758A]">{selected.role}</p>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Stakeholder Name / Label *</label>
              <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Role (include Demonstration label)</label>
              <input type="text" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Quote *</label>
              <textarea rows={3} required value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#211B63]/20 text-sm" />
            </div>
            <div className="flex justify-end gap-3">
              <button type="button" onClick={() => setModalMode(null)} className="px-4 py-2 rounded-xl border border-[#211B63]/20 text-sm font-semibold cursor-pointer">Cancel</button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#211B63] text-white text-sm font-semibold cursor-pointer">Save</button>
            </div>
          </form>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial?"
        message={`Remove feedback entry by "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export function InquiriesModule() {
  const { data, updateSection, showToast } = useStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewItem, setViewItem] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const filtered = data.inquiries.filter((inq) => {
    const matchesStatus = statusFilter === 'All' || inq.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      inq.name.toLowerCase().includes(q) ||
      inq.email.toLowerCase().includes(q) ||
      (inq.subject || '').toLowerCase().includes(q) ||
      (inq.service || '').toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const updateStatus = (id, status) => {
    updateSection('inquiries', (prev) =>
      prev.map((i) => (i.id === id ? { ...i, status } : i))
    );
    showToast(`Inquiry marked as ${status}.`, 'success');
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    updateSection('inquiries', (prev) => prev.filter((i) => i.id !== deleteTarget.id));
    showToast('Inquiry deleted.', 'success');
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#171345]">Contact Inquiries</h2>
          <p className="text-xs sm:text-sm text-[#74758A]">
            View, search, filter, update status, and delete inquiries submitted via public forms.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Icon name="search" className="w-4 h-4 text-[#74758A] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, subject..."
              className="pl-9 pr-3.5 py-2 rounded-xl border border-[#211B63]/20 text-xs sm:text-sm bg-white"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-[#211B63]/20 text-xs sm:text-sm bg-white"
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="Reviewed">Reviewed</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#211B63]/10 overflow-x-auto shadow-sm">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#74758A]">No matching inquiries found.</div>
        ) : (
          <table className="w-full text-left border-collapse min-w-[720px]">
            <thead>
              <tr className="bg-[#F7F8FC] border-b border-[#211B63]/10 text-xs font-bold uppercase tracking-wider text-[#74758A]">
                <th className="py-3.5 px-5">Sender</th>
                <th className="py-3.5 px-5">Service &amp; Subject</th>
                <th className="py-3.5 px-5">Source</th>
                <th className="py-3.5 px-5">Status</th>
                <th className="py-3.5 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#211B63]/10 text-sm">
              {filtered.map((inq) => (
                <tr key={inq.id} className="hover:bg-[#F7F8FC]/60">
                  <td className="py-3.5 px-5">
                    <p className="font-bold text-[#171345]">{inq.name}</p>
                    <p className="text-xs text-[#74758A]">{inq.phone} • {inq.email}</p>
                  </td>
                  <td className="py-3.5 px-5">
                    <p className="font-semibold text-[#25243A] text-xs">{inq.subject}</p>
                    <p className="text-[11px] text-[#B58A38]">{inq.service}</p>
                  </td>
                  <td className="py-3.5 px-5 text-xs text-[#74758A]">{inq.source || 'Website'}</td>
                  <td className="py-3.5 px-5">
                    <select
                      value={inq.status}
                      onChange={(e) => updateStatus(inq.id, e.target.value)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                        inq.status === 'New'
                          ? 'bg-blue-50 text-blue-800 border-blue-200'
                          : inq.status === 'Resolved'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border-amber-200'
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Reviewed">Reviewed</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-5 text-right">
                    <ActionButtons
                      onView={() => setViewItem(inq)}
                      onDelete={() => setDeleteTarget(inq)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <AdminModal
        open={Boolean(viewItem)}
        title="Inquiry Details"
        onClose={() => setViewItem(null)}
      >
        {viewItem && (
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F7F8FC]">
              <div><span className="text-xs text-[#74758A]">Name:</span> <p className="font-bold">{viewItem.name}</p></div>
              <div><span className="text-xs text-[#74758A]">Phone:</span> <p className="font-bold">{viewItem.phone}</p></div>
              <div><span className="text-xs text-[#74758A]">Email:</span> <p className="font-bold break-all">{viewItem.email}</p></div>
              <div><span className="text-xs text-[#74758A]">Service:</span> <p className="font-bold text-[#B58A38]">{viewItem.service}</p></div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-[#74758A] mb-1">Subject</p>
              <p className="font-bold text-[#171345]">{viewItem.subject}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-[#74758A] mb-1">Message</p>
              <p className="p-4 rounded-xl bg-[#F7F8FC] text-[#25243A] leading-relaxed">{viewItem.message}</p>
            </div>
          </div>
        )}
      </AdminModal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry?"
        message={`Permanently delete inquiry from "${deleteTarget?.name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
