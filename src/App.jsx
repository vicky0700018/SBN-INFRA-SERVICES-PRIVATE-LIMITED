import React, { useEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { useRouter } from './utils/router';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { Toast } from './components/Toast';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ClientsPage } from './pages/ClientsPage';
import { TenderingPage } from './pages/TenderingPage';
import { ContactPage } from './pages/ContactPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboard } from './pages/admin/AdminDashboard';

function AppRoutes() {
  const { currentPath, navigate } = useRouter();
  const { data, isAdminAuthenticated } = useStore();

  useEffect(() => {
    const seo = data.seo[currentPath];
    if (seo) {
      document.title = seo.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', seo.description);
      const metaKw = document.querySelector('meta[name="keywords"]');
      if (metaKw) metaKw.setAttribute('content', seo.keywords);
    } else if (currentPath.startsWith('/admin')) {
      document.title = 'Admin Portal | SBN INFRA & SERVICES PRIVATE LIMITED';
    }
  }, [currentPath, data.seo]);

  // Redirect guard for /admin/dashboard if not logged in
  useEffect(() => {
    if (currentPath === '/admin/dashboard' && !isAdminAuthenticated) {
      navigate('/admin/login', { replace: true });
    }
  }, [currentPath, isAdminAuthenticated, navigate]);

  const isAdminRoute = currentPath.startsWith('/admin');

  if (currentPath === '/admin/login') {
    return (
      <>
        <Toast />
        <AdminLoginPage navigate={navigate} />
        <FloatingActions />
      </>
    );
  }

  if (currentPath === '/admin/dashboard') {
    if (!isAdminAuthenticated) {
      return null;
    }
    return (
      <>
        <Toast />
        <AdminDashboard navigate={navigate} />
      </>
    );
  }

  const renderPublicPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage navigate={navigate} />;
      case '/about':
        return <AboutPage navigate={navigate} />;
      case '/services':
        return <ServicesPage navigate={navigate} />;
      case '/projects':
        return <ProjectsPage navigate={navigate} />;
      case '/clients':
        return <ClientsPage navigate={navigate} />;
      case '/tendering-consultancy':
        return <TenderingPage navigate={navigate} />;
      case '/contact':
        return <ContactPage navigate={navigate} />;
      default:
        // Friendly 404 fallback that preserves URL & offers clean navigation
        return (
          <section className="py-24 px-4 text-center max-w-2xl mx-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#C59B3D]/15 text-[#B58A38] text-xs font-bold uppercase tracking-wider">
              Page Not Found
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152C4E]">
              The requested route could not be found
            </h1>
            <p className="text-[#64748B] text-sm sm:text-base">
              Return to the SBN INFRA &amp; SERVICES PRIVATE LIMITED homepage or explore our services.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-3 rounded-full bg-[#152C4E] text-white text-sm font-bold cursor-pointer hover:bg-[#1E3A5F] transition-colors"
              >
                Go to Homepage
              </button>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="px-6 py-3 rounded-full border border-[#1E3A5F]/20 text-[#152C4E] text-sm font-bold cursor-pointer hover:border-[#C59B3D]"
              >
                Explore Services
              </button>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Toast />
      {!isAdminRoute && <Header currentPath={currentPath} navigate={navigate} />}
      {!isAdminRoute && <div className="h-[72px] shrink-0" aria-hidden="true" />}
      <main className="flex-1">{renderPublicPage()}</main>
      {!isAdminRoute && <Footer navigate={navigate} />}
      <FloatingActions />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRoutes />
    </StoreProvider>
  );
}
