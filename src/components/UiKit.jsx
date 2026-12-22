import React from 'react';

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B3D] hover:bg-[#DEC078] px-6 py-3 text-sm font-bold text-[#0F213B] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift cursor-pointer',
  navy:
    'inline-flex items-center justify-center gap-2 rounded-full bg-[#152C4E] hover:bg-[#1E3A5F] px-6 py-3 text-sm font-bold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift cursor-pointer',
  outline:
    'inline-flex items-center justify-center gap-2 rounded-full border border-[#1E3A5F]/20 bg-white px-6 py-3 text-sm font-bold text-[#152C4E] transition-all duration-200 hover:border-[#C59B3D] hover:text-[#B58A38] cursor-pointer',
  glass:
    'inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#152C4E] cursor-pointer',
};

export function SectionHead({ eyebrow, title, text, center = false, light = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p
        className={`text-xs font-extrabold uppercase tracking-[0.22em] ${
          light ? 'text-[#DEC078]' : 'text-[#C59B3D]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-2.5 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight ${
          light ? 'text-white' : 'text-[#152C4E]'
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-3.5 text-sm sm:text-base leading-relaxed ${
            light ? 'text-white/75' : 'text-[#64748B]'
          }`}
        >
          {text}
        </p>
      ) : null}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, image, children }) {
  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
      {image && (
        <img
          src={image}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center brightness-105 contrast-[1.03]"
        />
      )}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 26% 50%, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.22) 48%, transparent 78%)',
        }}
      />
      <div className="wrap py-16 sm:py-22 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-3xl animate-fade-in-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/35 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#F4D58D] backdrop-blur-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F4D58D]" />
            <span>{eyebrow}</span>
          </p>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] text-white [text-shadow:0_3px_18px_rgba(0,0,0,0.85),0_1px_4px_rgba(0,0,0,0.9)]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg font-medium leading-relaxed text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.85),0_1px_3px_rgba(0,0,0,0.9)]">
            {text}
          </p>
        </div>
        {children ? <div className="shrink-0 animate-fade-in-up">{children}</div> : null}
      </div>
    </section>
  );
}
