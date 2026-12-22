import { useState, useEffect, useCallback } from 'react';

export const PUBLIC_NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Our Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Our Clients', path: '/clients' },
  { label: 'Tendering & Consultancy', path: '/tendering-consultancy' },
  { label: 'Contact Us', path: '/contact' },
];

export function normalizePath(pathname) {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function useRouter() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to, options = {}) => {
    const target = normalizePath(to);
    if (target !== normalizePath(window.location.pathname)) {
      if (options.replace) {
        window.history.replaceState({}, '', target);
      } else {
        window.history.pushState({}, '', target);
      }
      setCurrentPath(target);
    }
    if (!options.preserveScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { currentPath, navigate };
}
