import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_STATE, STORAGE_KEY, AUTH_STORAGE_KEY } from '../data/initialData';

const StoreContext = createContext(null);

function loadPersistedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STATE;
    const parsed = JSON.parse(raw);
    return {
      ...INITIAL_STATE,
      ...parsed,
      companyProfile: { ...INITIAL_STATE.companyProfile, ...(parsed.companyProfile || {}) },
      contactInfo: { ...INITIAL_STATE.contactInfo, ...(parsed.contactInfo || {}) },
      socialLinks: { ...INITIAL_STATE.socialLinks, ...(parsed.socialLinks || {}) },
      heroBanner: { ...INITIAL_STATE.heroBanner, ...(parsed.heroBanner || {}) },
      homepageSections: { ...INITIAL_STATE.homepageSections, ...(parsed.homepageSections || {}) },
      aboutContent: { ...INITIAL_STATE.aboutContent, ...(parsed.aboutContent || {}) },
      tenderingConsultancy: {
        ...INITIAL_STATE.tenderingConsultancy,
        ...(parsed.tenderingConsultancy || {}),
      },
      clients: Array.isArray(parsed.clients) ? parsed.clients : INITIAL_STATE.clients,
      seo: { ...INITIAL_STATE.seo, ...(parsed.seo || {}) },
      websiteSettings: { ...INITIAL_STATE.websiteSettings, ...(parsed.websiteSettings || {}) },
    };
  } catch {
    return INITIAL_STATE;
  }
}

export function StoreProvider({ children }) {
  const [data, setData] = useState(loadPersistedState);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return window.localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [data]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3800);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const updateSection = useCallback((key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: typeof value === 'function' ? value(prev[key]) : value,
    }));
  }, []);

  const addInquiry = useCallback(
    (inquiry) => {
      const entry = {
        id: `inq-${Date.now()}`,
        status: 'New',
        createdAt: new Date().toISOString(),
        ...inquiry,
      };
      setData((prev) => ({
        ...prev,
        inquiries: [entry, ...prev.inquiries],
      }));
      return entry;
    },
    []
  );

  const loginAdmin = useCallback((email, password) => {
    if (email.trim().toLowerCase() === 'admin@sbninfra.com' && password === 'SBN@Admin2026') {
      setIsAdminAuthenticated(true);
      try {
        window.localStorage.setItem(AUTH_STORAGE_KEY, 'true');
      } catch {
        // Ignore storage write errors
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetDemoData = useCallback(() => {
    setData(INITIAL_STATE);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    } catch {
      // Ignore
    }
    showToast('All demonstration content restored to default settings.', 'success');
  }, [showToast]);

  return (
    <StoreContext.Provider
      value={{
        data,
        updateSection,
        addInquiry,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        resetDemoData,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
