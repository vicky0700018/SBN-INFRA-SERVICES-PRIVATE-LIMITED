import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon } from '../components/Icons';

export function ContactPage() {
  const { data, addInquiry, showToast } = useStore();
  const { companyProfile, contactInfo, services, websiteSettings } = data;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: services[0]?.title || 'Civil Infrastructure',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please specify an inquiry subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters describing your requirement.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please correct the highlighted fields.', 'error');
      return;
    }

    addInquiry({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      subject: form.subject.trim(),
      service: form.service,
      message: form.message.trim(),
      source: 'Contact Page',
    });

    setConfirmation(websiteSettings.demoConfirmationNote);
    showToast('Demo inquiry submitted and stored locally.', 'success');
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: '',
      service: services[0]?.title || 'Civil Infrastructure',
      message: '',
    });
    setErrors({});
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="bg-[#171345] text-white py-16 lg:py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 40%, rgba(214,182,107,0.45), transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#D6B66B]">
            Get In Touch
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl">
            Contact {companyProfile.name}
          </h1>
          <p className="text-white/80 max-w-2xl text-base sm:text-lg leading-relaxed">
            Reach our Jalgaon corporate office for construction partnerships, project management, online tendering, PWD registration, and consultancy requirements.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 lg:py-20 bg-[#F7F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Left Contact Info & Quick Actions */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-3xl p-7 sm:p-8 border border-[#211B63]/10 shadow-sm space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                    Corporate Headquarters
                  </span>
                  <h2 className="font-display text-xl font-extrabold text-[#171345] mt-1">
                    {companyProfile.name}
                  </h2>
                  <p className="text-xs text-[#74758A] font-mono mt-1">CIN: {companyProfile.cin}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center shrink-0">
                      <Icon name="mapPin" className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-bold text-[#171345] text-xs uppercase tracking-wider">
                        Registered Office
                      </p>
                      <p className="text-[#74758A] leading-relaxed mt-0.5">{contactInfo.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center shrink-0">
                      <Icon name="phone" className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-bold text-[#171345] text-xs uppercase tracking-wider">
                        Phone Numbers
                      </p>
                      <div className="mt-0.5 space-y-1">
                        <a
                          href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                          className="block font-semibold text-[#25243A] hover:text-[#B58A38]"
                        >
                          {contactInfo.phone1}
                        </a>
                        <a
                          href={`tel:${contactInfo.phone2.replace(/\s+/g, '')}`}
                          className="block font-semibold text-[#25243A] hover:text-[#B58A38]"
                        >
                          {contactInfo.phone2}
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#211B63] text-[#D6B66B] flex items-center justify-center shrink-0">
                      <Icon name="mail" className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-bold text-[#171345] text-xs uppercase tracking-wider">
                        Email Address
                      </p>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="block font-semibold text-[#25243A] hover:text-[#B58A38] mt-0.5 break-all"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-4 border-t border-[#211B63]/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <a
                    href={`tel:${contactInfo.phone1.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#211B63] hover:bg-[#171345] text-white text-xs font-bold transition-colors"
                  >
                    <Icon name="phone" className="w-4 h-4 text-[#D6B66B]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#B58A38] hover:bg-[#D6B66B] text-white hover:text-[#171345] text-xs font-bold transition-colors"
                  >
                    <Icon name="mail" className="w-4 h-4" />
                    <span>Email Now</span>
                  </a>
                  <a
                    href="https://wa.me/918788025884"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-bold transition-colors"
                  >
                    <Icon name="whatsapp" className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Supporting Office Visual */}
              <div className="rounded-3xl overflow-hidden shadow-md border border-[#211B63]/10 bg-white">
                <img
                  src="/images/contact-office-visual.png"
                  alt="SBN INFRA corporate office consultation lounge"
                  className="w-full h-56 object-cover"
                />
                <div className="p-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                      Office Hours
                    </p>
                    <p className="text-sm font-semibold text-[#171345] mt-0.5">
                      {contactInfo.officeHours}
                    </p>
                  </div>
                  <a
                    href={contactInfo.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F7F8FC] hover:bg-[#211B63] text-[#211B63] hover:text-white text-xs font-bold border border-[#211B63]/15 transition-colors shrink-0"
                  >
                    <span>Directions</span>
                    <Icon name="externalLink" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#211B63]/10 shadow-lg">
              <div className="space-y-2 mb-6">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#B58A38]">
                  Send an Inquiry
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#171345]">
                  Discuss Your Project or Service Needs
                </h2>
                <p className="text-sm text-[#74758A]">
                  Complete this form to submit a demonstration inquiry stored locally in your browser and viewable in the Admin Dashboard.
                </p>
              </div>

              {confirmation && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm leading-relaxed flex items-start gap-3">
                  <Icon name="checkCircle" className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold mb-0.5">Demo Inquiry Recorded</p>
                    <p>{confirmation}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Enter your name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                        errors.name
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-[#211B63]/20 focus:border-[#B58A38]'
                      }`}
                    />
                    {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                        errors.email
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-[#211B63]/20 focus:border-[#B58A38]'
                      }`}
                    />
                    {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                        errors.phone
                          ? 'border-red-500 bg-red-50/30'
                          : 'border-[#211B63]/20 focus:border-[#B58A38]'
                      }`}
                    />
                    {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                      Service Selection
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#211B63]/20 focus:border-[#B58A38] focus:outline-none text-sm bg-white"
                    >
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                    Subject *
                  </label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject of your inquiry"
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.subject
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-[#211B63]/20 focus:border-[#B58A38]'
                    }`}
                  />
                  {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#25243A] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Provide project details, location, or tendering/registration assistance needed..."
                    className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none ${
                      errors.message
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-[#211B63]/20 focus:border-[#B58A38]'
                    }`}
                  />
                  {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11px] text-[#74758A]">
                    Note: Frontend demo portal — messages are saved locally in browser storage without a backend email server.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white font-bold text-sm shadow-lg transition-colors cursor-pointer shrink-0"
                  >
                    <span>Submit Inquiry</span>
                    <Icon name="arrowRight" className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Office Location & Google Maps Embed/Directions */}
          <div className="bg-white rounded-3xl overflow-hidden border border-[#211B63]/10 shadow-sm">
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#211B63]/10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B58A38]">
                  Location Map
                </span>
                <h2 className="font-display text-xl font-bold text-[#171345]">
                  M.J. College Road, Jalgaon, Maharashtra – 425002
                </h2>
              </div>
              <a
                href={contactInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#211B63] hover:bg-[#B58A38] text-white text-xs font-bold transition-colors shrink-0"
              >
                <Icon name="mapPin" className="w-4 h-4 text-[#D6B66B]" />
                <span>Open in Google Maps</span>
                <Icon name="externalLink" className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="w-full h-72 sm:h-80 bg-[#171345]/5">
              <iframe
                title="SBN INFRA Jalgaon Office Location"
                src="https://www.google.com/maps?q=M.J.+College+Jalgaon+Maharashtra+425002&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
