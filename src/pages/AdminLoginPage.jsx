import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Icon, SbnLogo } from '../components/Icons';

export function AdminLoginPage({ navigate }) {
  const { isAdminAuthenticated, loginAdmin, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const DEMO_EMAIL = 'admin@sbninfra.com';
  const DEMO_PASS = 'SBN@Admin2026';

  const handleAutoFill = () => {
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASS);
    setError('');
    showToast('Demo admin credentials auto-filled.', 'info');
  };

  const handleCopyCredentials = async () => {
    const text = `Email: ${DEMO_EMAIL}\nPassword: ${DEMO_PASS}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Demo credentials copied to clipboard.', 'success');
    } catch {
      showToast('Copy unavailable in this browser; use Auto Fill button instead.', 'info');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (loginAdmin(email, password)) {
      showToast('Welcome to SBN INFRA Demo Admin Dashboard.', 'success');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid demonstration credentials. Use the demo credentials shown on this page.');
      showToast('Authentication failed.', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-night flex flex-col justify-between relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(197,155,61,0.45), transparent 45%), radial-gradient(circle at 80% 80%, rgba(222,192,120,0.3), transparent 45%)',
        }}
      />

      {/* Top Bar */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 flex items-center justify-between">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
        >
          <SbnLogo variant="light" />
        </a>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold border border-white/15 transition-colors"
        >
          <span>&larr; Back to Website</span>
        </a>
      </div>

      {/* Main Card */}
      <div className="relative z-10 max-w-4xl mx-auto w-full px-4 sm:px-6 py-8">
        <div className="bg-white rounded-3xl shadow-lift overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-[#C59B3D]/35">
          {/* Left Demo Credentials & Notice */}
          <div className="lg:col-span-5 bg-[#152C4E] text-white p-7 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C59B3D]/20 border border-[#DEC078]/40 text-[#DEC078] text-[11px] font-bold uppercase tracking-wider">
                <Icon name="lock" className="w-3.5 h-3.5" />
                <span>Demo Admin Portal</span>
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Corporate Content Management
              </h1>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                Manage services, demonstration projects, clients, gallery media, contact details, inquiries, and SEO metadata. Changes persist in your browser via{' '}
                <code className="text-[#DEC078]">localStorage</code>.
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#0F213B] border border-[#DEC078]/35 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#DEC078]">
                  Demo Credentials
                </span>
                <button
                  type="button"
                  onClick={handleCopyCredentials}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/80 hover:text-[#DEC078] transition-colors cursor-pointer"
                >
                  <Icon name="copy" className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </button>
              </div>
              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between gap-2 bg-white/5 px-3 py-2 rounded-xl">
                  <span className="text-white/60">Email:</span>
                  <span className="text-white select-all">{DEMO_EMAIL}</span>
                </div>
                <div className="flex justify-between gap-2 bg-white/5 px-3 py-2 rounded-xl">
                  <span className="text-white/60">Password:</span>
                  <span className="text-white select-all">{DEMO_PASS}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAutoFill}
                className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#C59B3D] to-[#DEC078] hover:brightness-105 text-[#0F213B] text-xs font-bold transition-all cursor-pointer"
              >
                Auto Fill Demo Credentials
              </button>
            </div>

            <p className="text-[11px] text-white/60 leading-relaxed">
              Demonstration Authentication Notice: This is a frontend-only demonstration login and does not represent production server-side authentication.
            </p>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center space-y-6">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F213B]">
                Sign In to Dashboard
              </h2>
              <p className="text-sm text-[#64748B] mt-1">
                Enter the demonstration credentials or click Auto Fill on the left.
              </p>
            </div>

            {isAdminAuthenticated && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-semibold text-emerald-900">
                  Demo session is already active.
                </span>
                <button
                  type="button"
                  onClick={() => navigate('/admin/dashboard')}
                  className="px-4 py-2 rounded-full bg-[#152C4E] text-white text-xs font-bold cursor-pointer shrink-0"
                >
                  Open Dashboard &rarr;
                </button>
              </div>
            )}

            {error && (
              <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5">
                  Admin Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@sbninfra.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#C59B3D] focus:ring-2 focus:ring-[#C59B3D]/20 focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E293B] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 focus:border-[#C59B3D] focus:ring-2 focus:ring-[#C59B3D]/20 focus:outline-none text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#64748B] hover:text-[#0F213B] cursor-pointer"
                  >
                    <Icon name={showPassword ? 'eyeOff' : 'eye'} className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-full bg-[#152C4E] hover:bg-[#0F213B] text-white font-bold text-sm shadow-soft transition-colors cursor-pointer"
                >
                  Login to Demo Admin Panel
                </button>
                <button
                  type="button"
                  onClick={handleAutoFill}
                  className="sm:hidden py-3 rounded-full border border-[#C59B3D] text-[#B58A38] font-bold text-xs cursor-pointer"
                >
                  Auto Fill Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="relative z-10 text-center py-5 text-xs text-white/60">
        SBN INFRA &amp; SERVICES PRIVATE LIMITED • Frontend Demo Administration
      </div>
    </div>
  );
}
