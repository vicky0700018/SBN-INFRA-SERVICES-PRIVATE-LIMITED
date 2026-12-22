import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';

export function Reveal({ children, className = '', delay = 0 }) {
  const { data } = useStore();
  const ref = useRef(null);
  const [visible, setVisible] = useState(!data.websiteSettings.enableScrollReveal);

  useEffect(() => {
    if (!data.websiteSettings.enableScrollReveal) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [data.websiteSettings.enableScrollReveal]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
