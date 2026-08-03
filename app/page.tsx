'use client';

import { useEffect, useRef, useState } from 'react';

/* ─────────────────────────────────────────
   SVG Icon Components (inline Heroicons)
───────────────────────────────────────── */
function IconGithub({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function IconLinkedin({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
    </svg>
  );
}

function IconShieldCheck({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
    </svg>
  );
}

function IconCpuChip({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 0 0 2.25-2.25V6.75a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 6.75v10.5a2.25 2.25 0 0 0 2.25 2.25Zm.75-12h9v9h-9v-9Z" />
    </svg>
  );
}

function IconBoltSlash({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
    </svg>
  );
}

function IconLockClosed({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   Navbar Component
───────────────────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-gray-950/80 backdrop-blur-md border-b border-gray-800/50 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          id="nav-logo"
          aria-label="Omnas Labs home"
          className="flex items-center gap-0.5 group"
        >
          {/* Small diamond accent */}
          <span className="mr-2 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
              <rect x="4" y="0" width="5.657" height="5.657" transform="rotate(45 4 0)" fill="url(#logoGrad)" />
              <defs>
                <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#34d399" />
                </linearGradient>
              </defs>
            </svg>
          </span>
          <span className="text-sm font-bold tracking-widest text-white uppercase">OMNAS</span>
          <span className="text-sm font-bold tracking-widest text-blue-400 uppercase ml-1">LABS</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#about"
            id="nav-about"
            className="nav-link text-sm text-gray-400 tracking-wide"
          >
            About
          </a>
          <a
            href="#contact"
            id="nav-contact"
            className="nav-link text-sm text-gray-400 tracking-wide"
          >
            Contact
          </a>
          <a
            href="mailto:hello@omnaslabs.com"
            id="nav-cta"
            className="btn-outline-glow relative text-sm border border-gray-700 text-gray-300 px-4 py-1.5 rounded transition-all duration-300 hover:text-white hover:border-blue-500/60 tracking-wide"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors p-1"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="nav-mobile-toggle"
        >
          {mobileOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18 18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-gray-950/95 backdrop-blur-md border-b border-gray-800/50 px-6 pb-4 flex flex-col gap-4">
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="text-sm text-gray-400 hover:text-white transition-colors py-1"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="text-sm text-gray-400 hover:text-white transition-colors py-1"
          >
            Contact
          </a>
          <a
            href="mailto:hello@omnaslabs.com"
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors py-1"
          >
            Get in Touch →
          </a>
        </div>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────
   Animated Counter (for stats)
───────────────────────────────────────── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1500;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────
   Feature Card Component
───────────────────────────────────────── */
function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: string;
}) {
  return (
    <div
      className={`card-glow animate-fade-in-up ${delay} group relative p-6 rounded-xl bg-gray-900/60 border border-gray-800/60 backdrop-blur-sm overflow-hidden`}
    >
      {/* Subtle gradient corner accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-bl-full pointer-events-none" />
      <div className="relative z-10">
        <div className="mb-4 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gray-800/80 border border-gray-700/50 text-blue-400 group-hover:text-emerald-400 transition-colors duration-300">
          {icon}
        </div>
        <h3 className="mb-2 text-base font-semibold text-white tracking-tight">{title}</h3>
        <p className="text-sm leading-relaxed text-gray-500">{description}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Main Page
───────────────────────────────────────── */
export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 hero-grid"
      >
        {/* Spotlight radial glow */}
        <div className="absolute inset-0 hero-spotlight pointer-events-none" />

        {/* Blurred blob accents */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-2/3 left-1/3 w-[400px] h-[200px] bg-emerald-500/6 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Stealth badge */}
          <div className="animate-fade-in delay-100 inline-flex items-center gap-2 mb-8 px-3 py-1.5 rounded-full bg-gray-900/80 border border-gray-800/80 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-gray-500 tracking-widest uppercase font-medium">
              Stealth Mode · Private Studio
            </span>
          </div>

          {/* Main headline */}
          <h1 className="animate-fade-in-up delay-200 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6">
            The universal foundation
            <br />
            <span className="gradient-text-animate">for scalable software.</span>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-in-up delay-300 max-w-2xl mx-auto text-base sm:text-lg text-gray-500 leading-relaxed mb-10">
            Omnas Labs is a private software research and development studio that
            architects and scales{' '}
            <span className="text-gray-300">high-performance web applications</span> and
            digital infrastructure — engineered for exceptional reliability, security, and scale.
          </p>

          {/* CTA buttons */}
          <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              id="hero-cta-primary"
              className="btn-outline-glow relative inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-gray-600 text-white text-sm font-medium tracking-wide transition-all duration-300 hover:border-blue-500/50 group"
            >
              Get in Touch
              <IconArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              id="hero-cta-secondary"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors duration-300 group"
            >
              Learn more
              <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-600 absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-gray-700 to-transparent mx-auto animate-pulse-slow" />
        </div>
      </section>

      {/* ── GRADIENT DIVIDER ── */}
      <div className="gradient-divider" />

      {/* ── STATS STRIP ── */}
      <section className="relative bg-gray-900/30 border-b border-gray-800/40 py-10 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Years in stealth', value: 4, suffix: '+' },
            { label: 'Systems architected', value: 30, suffix: '+' },
            { label: 'Uptime guaranteed', value: 99, suffix: '.9%' },
            { label: 'Client NDAs active', value: 100, suffix: '%' },
          ].map(({ label, value, suffix }) => (
            <div key={label} className="group">
              <div className="text-3xl font-extrabold text-white mb-1">
                <AnimatedCounter target={value} suffix={suffix} />
              </div>
              <div className="text-xs text-gray-600 uppercase tracking-widest">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT / MISSION ── */}
      <section id="about" className="relative py-28 px-6">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto">
          {/* Section label */}
          <div className="animate-fade-in-up mb-4">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-400/80">
              — Our Mission
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-start">
            {/* Left column: headline */}
            <div>
              <h2 className="animate-fade-in-up delay-100 text-3xl sm:text-4xl font-extrabold text-white leading-tight tracking-tight mb-6">
                Engineering excellence
                <br />
                <span className="gradient-text">without compromise.</span>
              </h2>
              <p className="animate-fade-in-up delay-200 text-gray-500 leading-relaxed mb-6 text-sm sm:text-base">
                Omnas Labs partners with a select group of private stakeholders to engineer{' '}
                <span className="text-gray-300 font-medium">bespoke, multi-tenant architectures</span>{' '}
                and data-intensive systems. Our engagements operate under strict NDAs to
                protect proprietary client IP — from inception to deployment.
              </p>
              <p className="animate-fade-in-up delay-300 text-gray-500 leading-relaxed text-sm sm:text-base">
                We do not take on projects indiscriminately. Every system we build is
                designed for durability, extensibility, and performance at scale — with a
                level of discretion that the industry rarely affords.
              </p>

              {/* Trust badges */}
              <div className="animate-fade-in-up delay-400 mt-8 flex flex-wrap gap-3">
                {['NDA-First Engagements', 'Zero Public Disclosures', 'SOC-2 Aligned'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 text-xs text-gray-500 border border-gray-800 rounded-full px-3 py-1 bg-gray-900/50"
                  >
                    <span className="w-1 h-1 rounded-full bg-emerald-400/70" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right column: feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FeatureCard
                icon={<IconCpuChip className="w-5 h-5" />}
                title="Multi-Tenant Architecture"
                description="Isolated, scalable tenant systems built for enterprise-grade workloads without infrastructure sprawl."
                delay="delay-100"
              />
              <FeatureCard
                icon={<IconShieldCheck className="w-5 h-5" />}
                title="Confidentiality First"
                description="All engagements are governed by watertight NDAs. We have never publicly disclosed a client or project."
                delay="delay-200"
              />
              <FeatureCard
                icon={<IconBoltSlash className="w-5 h-5" />}
                title="High-Performance Systems"
                description="Sub-100ms p99 latency benchmarks across distributed, data-intensive APIs and real-time services."
                delay="delay-300"
              />
              <FeatureCard
                icon={<IconLockClosed className="w-5 h-5" />}
                title="Proprietary IP Protection"
                description="Code, architecture diagrams, and system designs remain exclusively your property — always."
                delay="delay-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── GRADIENT DIVIDER ── */}
      <div className="gradient-divider" />

      {/* ── CONTACT ── */}
      <section id="contact" className="relative py-28 px-6">
        {/* Ambient glow */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-blue-600/6 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto text-center relative z-10">
          <span className="animate-fade-in-up text-xs font-semibold tracking-[0.2em] uppercase text-blue-400/80 mb-4 block">
            — Contact
          </span>
          <h2 className="animate-fade-in-up delay-100 text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Ready to build something
            <br />
            <span className="gradient-text">exceptional?</span>
          </h2>
          <p className="animate-fade-in-up delay-200 text-gray-500 leading-relaxed mb-10 text-sm sm:text-base">
            We entertain a limited number of new engagements per quarter. All inquiries
            are treated with the highest degree of confidentiality.
          </p>

          <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:hello@omnaslabs.com"
              id="contact-email-cta"
              className="btn-outline-glow group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-lg border border-gray-700 text-white text-sm font-medium tracking-wide transition-all duration-300 hover:border-blue-500/50 w-full sm:w-auto justify-center"
            >
              <svg
                className="w-4 h-4 text-blue-400 group-hover:text-emerald-400 transition-colors duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              hello@omnaslabs.com
            </a>
          </div>

          {/* Note */}
          <p className="animate-fade-in-up delay-400 mt-8 text-xs text-gray-700 leading-relaxed max-w-md mx-auto">
            All correspondence is subject to mutual NDA upon request. We do not share,
            sell, or disclose any client information under any circumstances.
          </p>
        </div>
      </section>

      {/* ── GRADIENT DIVIDER ── */}
      <div className="gradient-divider" />

      {/* ── FOOTER ── */}
      <footer className="relative bg-gray-950 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-1.5">
              <span className="opacity-50">
                <svg width="7" height="7" viewBox="0 0 8 8" fill="none" aria-hidden="true">
                  <rect x="4" y="0" width="5.657" height="5.657" transform="rotate(45 4 0)" fill="url(#footerGrad)" />
                  <defs>
                    <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#60a5fa" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <span className="text-xs font-bold tracking-widest text-gray-600 uppercase">OMNAS</span>
              <span className="text-xs font-bold tracking-widest text-gray-700 uppercase">LABS</span>
            </div>

            {/* Copyright */}
            <p className="text-xs text-gray-700 text-center">
              © {new Date().getFullYear()} Omnas Labs LLC. All rights reserved.
            </p>

            {/* Links */}
            <div className="flex items-center gap-6">
              <a
                href="https://github.com/omnaslabs"
                id="footer-github"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="text-gray-700 hover:text-gray-400 transition-colors duration-200"
              >
                <IconGithub className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/company/omnaslabs"
                id="footer-linkedin"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-700 hover:text-gray-400 transition-colors duration-200"
              >
                <IconLinkedin className="w-4 h-4" />
              </a>
              <a
                href="/privacy"
                id="footer-privacy"
                className="text-xs text-gray-700 hover:text-gray-500 transition-colors duration-200 tracking-wide"
              >
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
