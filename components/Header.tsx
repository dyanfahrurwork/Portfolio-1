'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CONTACT, UI_COPY, type Lang } from '@/lib/portfolio-data';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export default function Header({ lang, onChangeLang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const navItems = [
    { label: t.cv, href: CONTACT.cvUrl, external: true },
    { label: t.about, href: '#about', external: false },
    { label: t.results, href: '#results', external: false },
    { label: t.work, href: '#work', external: false },
    { label: t.experience, href: '#experience', external: false },
    { label: t.contact, href: '#contact', external: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#060a17]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5a26] rounded-lg"
        >
          <span className="relative flex h-10 w-10 items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-[#f5b82e] via-[#ff5a26] to-[#ef4444] opacity-90 shadow-[0_0_24px_rgba(255,90,38,0.55)]"
              style={{
                clipPath:
                  'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
              }}
            />
            <span
              aria-hidden="true"
              className="absolute inset-[2px] bg-[radial-gradient(circle_at_30%_25%,_#1e293b,_#060a17_75%)]"
              style={{
                clipPath:
                  'polygon(50% 0%, 95% 25%, 95% 75%, 50% 100%, 5% 75%, 5% 25%)',
              }}
            />
            <span className="relative z-10 font-[family-name:var(--font-pixel)] text-xs text-[#f5b82e] drop-shadow-[0_0_8px_rgba(245,184,46,0.85)]">
              D
            </span>
          </span>
          <span className="flex flex-col leading-tight min-w-0">
            <span className="text-xs sm:text-sm font-bold tracking-wide text-white uppercase truncate">
              Dyan Fahrur Rozie
            </span>
            <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.16em] sm:tracking-[0.2em] text-[#94a3b8] uppercase truncate">
              Digital Marketing
            </span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="min-h-[44px] inline-flex items-center text-xs font-medium uppercase tracking-[0.14em] text-[#94a3b8] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-[#ff5a26] to-[#ff7a1a] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(255,90,38,0.3)] hover:brightness-110 transition-all whitespace-nowrap shrink-0"
          >
            {t.collab}
          </a>

          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-lg border border-white/10 bg-[#0d1326] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className={`min-h-[40px] sm:min-h-[36px] min-w-[36px] rounded-md px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-white text-[#060a17]'
                  : 'text-[#94a3b8] hover:text-white'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[40px] sm:min-h-[36px] min-w-[36px] rounded-md px-2.5 py-1.5 text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-white text-[#060a17]'
                  : 'text-[#94a3b8] hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#0d1326] text-[#cbd5e1] hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/[0.07] bg-[#080d1e] px-4 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileOpen(false)}
                className="min-h-[44px] flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-[#cbd5e1] hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 min-h-[44px] inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#ff5a26] to-[#ff7a1a] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              {t.collab}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
