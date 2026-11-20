'use client';

import React from 'react';
import Image from 'next/image';
import {
  Mail,
  MessageCircle,
  Briefcase,
  ExternalLink,
  Volume2,
  VolumeX,
  ArrowUp,
  Flame,
} from 'lucide-react';
import { CONTACT, EXPERIENCES, UI_COPY, type Lang } from '@/lib/portfolio-data';

interface ExperienceAndContactProps {
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
}

export default function ExperienceAndContact({
  lang,
  muted,
  onToggleMute,
}: ExperienceAndContactProps) {
  const t = UI_COPY[lang];

  return (
    <>
      {/* Experience Section */}
      <section id="experience" className="border-t border-white/[0.06] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.experience.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.experience.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94a3b8]">{t.experience.subtitle}</p>
          </div>

          <div className="mt-10 space-y-5">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.role}`}
                className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#0d1326] p-6 sm:grid-cols-12"
              >
                <div className="sm:col-span-1">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#060a17] font-mono text-xs font-bold text-[#ff7a1a]">
                    {exp.number}
                  </span>
                </div>

                <div className="sm:col-span-11">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#94a3b8]">
                    <span className="font-mono font-semibold text-[#f5b82e]">
                      {exp.period}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{exp.type[lang]}</span>
                  </div>

                  <h3 className="mt-1.5 text-xl font-bold text-white">
                    {exp.company}
                  </h3>
                  <p className="text-sm font-medium text-[#cbd5e1]">{exp.role}</p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#94a3b8] list-disc pl-5">
                    {exp.bullets[lang].map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>

                  <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#94a3b8]">
                    {exp.tags.map((tag, idx) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {idx < exp.tags.length - 1 && (
                          <span aria-hidden="true" className="text-white/25">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/[0.06] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#0f1730] via-[#0b1124] to-[#060a17] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            {/* Left Player 1 Card */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080d1e] shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden border-b border-white/10 bg-[#0d1326]">
                  <Image
                    src="/assets/aistudio/ChatGPT_Image_Sep_10__2026__02_27_02_PM_edc9059b.png"
                    alt="Dyan Fahrur Rozie"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080d1e] via-[#080d1e]/60 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-center">
                    <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#f5b82e]/40 bg-[#080d1e]/85 px-3.5 py-1.5 font-[family-name:var(--font-pixel)] text-[9px] text-[#f5b82e] backdrop-blur-sm text-center">
                      <Flame className="h-3 w-3 shrink-0 text-[#ff5a26]" />
                      {t.contact.playerBadge}
                    </span>
                  </div>
                </div>
                <div className="px-5 py-4 text-center">
                  <p className="text-lg font-bold text-white">{CONTACT.name}</p>
                  <p className="mt-0.5 text-xs text-[#94a3b8]">{CONTACT.location}</p>
                  <p className="mt-3 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#4ade80]">
                    Meta · Google · TikTok · CPAS · SEO
                  </p>
                </div>
              </div>
            </div>

            {/* Right Contact Details */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.contact.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white text-balance">
                {t.contact.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#94a3b8]">
                {t.contact.subtitle}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="rounded-xl border border-white/10 bg-[#0d1326] p-4 hover:border-white/25 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#ff7a1a]" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-white">
                    {CONTACT.email}
                  </p>
                </a>

                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-[#0d1326] p-4 hover:border-white/25 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#22c55e]" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-white">
                    {CONTACT.phoneDisplay}
                  </p>
                </a>

                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-white/10 bg-[#0d1326] p-4 hover:border-white/25 transition-colors"
                >
                  <Briefcase className="h-4 w-4 text-[#38bdf8]" />
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-[#94a3b8]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-white">
                    {CONTACT.name}
                  </p>
                </a>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5a26] to-[#ff7a1a] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,90,38,0.3)] hover:brightness-110 transition-all whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.contact.ctaWa}
                </a>

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0d1326] px-5 py-3 text-sm font-semibold text-white hover:border-white/30 transition-colors whitespace-nowrap"
                >
                  <Mail className="h-4 w-4" />
                  {t.contact.ctaEmail}
                </a>

                <a
                  href={CONTACT.canvaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0d1326] px-5 py-3 text-sm font-semibold text-[#cbd5e1] hover:text-white transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.contact.ctaCanva}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#64748b] sm:flex-row sm:px-6">
          <p>
            © 2026 {CONTACT.name} · {CONTACT.role}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#home"
              className="inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Bottom-Left Sound Toggle (matching mnabielworks.com) */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? 'Unmute sound' : 'Mute sound'}
        aria-pressed={!muted}
        className="fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0d1326]/90 text-[#cbd5e1] shadow-lg backdrop-blur-md hover:border-white/35 hover:text-white transition-colors cursor-pointer"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>

      {/* Floating Bottom-Right Collab Button (matching mnabielworks.com) */}
      <a
        href="#contact"
        aria-label={`Collaborate with ${CONTACT.name}`}
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full border border-[#ff5a26]/50 bg-[#0d1326]/95 px-4 py-2.5 text-xs font-bold text-white shadow-[0_8px_28px_rgba(255,90,38,0.35)] backdrop-blur-md hover:bg-[#ff5a26] transition-colors whitespace-nowrap"
      >
        <Flame className="h-4 w-4 text-[#f5b82e]" />
        <span>{t.footer.floatingCollab}</span>
      </a>
    </>
  );
}
