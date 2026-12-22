import React, { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

export function TenderingPage() {
  const { data, addInquiry, showToast } = useStore();
  const { tenderingConsultancy, websiteSettings } = data;
  const formRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Online Tendering Services',
    subject: '',
    message: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const scrollToForm = (preselectModule) => {
    if (preselectModule) {
      setForm((prev) => ({
        ...prev,
        service: preselectModule,
        subject: `Consultation Request: ${preselectModule}`,
      }));
    }
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.message.trim()) {
      showToast('Please complete all required fields.', 'error');
      return;
    }
    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      service: form.service,
      subject: form.subject.trim() || `Tendering Inquiry: ${form.service}`,
      message: form.message.trim(),
      source: 'Tendering & Consultancy Page',
    });
    setSubmittedNotice(websiteSettings.demoConfirmationNote);
    showToast('Tendering inquiry recorded in demo portal.', 'success');
    setForm({
      name: '',
      email: '',
      phone: '',
      service: 'Online Tendering Services',
      subject: '',
      message: '',
    });
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#171345] text-white py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 30%, rgba(181,138,56,0.5), transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#D6B66B]">
              Public Procurement &amp; Advisory Desk
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
              Tendering, Contractor Registration &amp; Consultancy Services
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed">
              Structured end-to-end assistance for online e-tendering, PWD registrations &amp; renewals, GeM portal onboarding, procurement strategy, and technical-administrative governance.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#B58A38] hover:bg-[#D6B66B] text-white hover:text-[#171345] font-bold text-sm transition-all shadow-xl cursor-pointer"
            >
              <span>{tenderingConsultancy.ctaButtonText}</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Specialized Tendering & Consultancy Modules */}
      <section className="py-16 lg:py-20 bg-[#F7F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tenderingConsultancy.modules.map((mod, idx) => (
              <Reveal key={mod.id} delay={idx * 45}>
                <article className="h-full bg-white rounded-2xl p-7 border border-[#211B63]/10 shadow-sm hover:shadow-xl hover:border-[#B58A38]/50 transition-all duration-300 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#211B63]/5 text-[#211B63] text-[11px] font-bold uppercase tracking-wider">
                        {mod.tag}
                      </span>
                      <span className="font-mono text-xs text-[#B58A38] font-bold">
                        0{idx + 1}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#171345]">{mod.title}</h2>
                    <p className="text-sm text-[#74758A] leading-relaxed">{mod.summary}</p>
                    <ul className="space-y-2 pt-2 border-t border-[#211B63]/10">
                      {(mod.highlights || []).map((hl, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#25243A]">
                          <Icon name="check" className="w-4 h-4 text-[#B58A38] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToForm(mod.title)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#211B63] hover:text-[#B58A38] transition-colors pt-2 cursor-pointer"
                  >
                    <span>Inquire for {mod.title}</span>
                    <Icon name="arrowRight" className="w-4 h-4" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Dedicated CTA Banner */}
          <div className="rounded-3xl bg-gradient-to-r from-[#171345] via-[#211B63] to-[#171345] text-white p-8 sm:p-12 shadow-xl border border-[#B58A38]/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D6B66B]">
                Dedicated Tendering Support
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                {tenderingConsultancy.ctaHeading}
              </h2>
              <p className="text-white/80 text-sm sm:text-base">{tenderingConsultancy.ctaSubtext}</p>
            </div>
            <button
              type="button"
              onClick={() => scrollToForm()}
              className="px-7 py-4 rounded-xl bg-[#B58A38] hover:bg-[#D6B66B] text-white hover:text-[#171345] font-bold text-sm transition-all shrink-0 cursor-pointer shadow-lg"
            >
              {tenderingConsultancy.ctaButtonText}
            </button>
          </div>

          {/* Tendering & Consultancy Inquiry Form */}
          <div
            ref={formRef}
            className="bg-white rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#211B63]/10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-10"
          >
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                Consultancy Inquiry Desk
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171345]">
                Request Tender or Registration Assistance
              </h2>
              <p className="text-sm text-[#74758A] leading-relaxed">
                Share your tender department, contractor registration status, GeM onboarding goals, or consultancy scope. Our team reviews requests in a structured sequence.
              </p>

              <div className="rounded-2xl overflow-hidden border border-[#211B63]/10">
                <img
                  src="/images/service-tendering.png"
                  alt="Online tendering documentation desk"
                  className="w-full h-52 object-cover"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#F7F8FC] border border-[#211B63]/10 text-xs text-[#74758A] space-y-1">
                <p className="font-bold text-[#171345]">Direct Helpline</p>
                <p>
                  Phone: {data.contactInfo.phone1} / {data.contactInfo.phone2}
                </p>
                <p>Email: {data.contactInfo.email}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submittedNotice && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm leading-relaxed">
                  {submittedNotice}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Full Name / Firm Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name or enterprise"
                      className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Consultancy Area
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm bg-white"
                    >
                      {tenderingConsultancy.modules.map((m) => (
                        <option key={m.id} value={m.title}>
                          {m.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                    Subject / Department Name
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g., PWD Renewal, GeM Seller Onboarding, E-Tender Submission"
                    className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                    Requirement Summary *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Describe your tender deadline, registration class, or advisory needs..."
                    className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[11px] text-[#74758A]">
                    Frontend demo submission — recorded in local browser storage and visible in Admin Inquiries.
                  </p>
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white font-bold text-sm transition-colors shadow-md cursor-pointer shrink-0"
                  >
                    Submit Tendering Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
