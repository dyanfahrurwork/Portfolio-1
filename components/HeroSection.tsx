'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowUpRight, FileText, MessageCircle, Flame, TrendingUp } from 'lucide-react';
import { CONTACT, UI_COPY, type Lang } from '@/lib/portfolio-data';

interface HeroSectionProps {
  lang: Lang;
}

export default function HeroSection({ lang }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;

  const kpis = [
    { label: t.kpi1Label, value: '11+', desc: t.kpi1Desc, accent: 'text-[#ff7a1a]' },
    { label: t.kpi2Label, value: '104.7×', desc: t.kpi2Desc, accent: 'text-[#f5b82e]' },
    { label: t.kpi3Label, value: 'Rp860M', desc: t.kpi3Desc, accent: 'text-[#38bdf8]' },
    { label: t.kpi4Label, value: '+114%', desc: t.kpi4Desc, accent: 'text-[#22c55e]' },
  ];

  return (
    <section id="home" className="relative overflow-x-clip pt-10 pb-14 sm:pt-16 sm:pb-20">
      {/* Subtle top atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-full max-w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,90,38,0.12),_rgba(59,130,246,0.06)_45%,_transparent_75%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 min-w-0"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
              {t.status}
            </p>

            <h1 className="mt-4 text-[clamp(1.75rem,6.5vw,3.25rem)] font-extrabold tracking-tight leading-[1.12] text-white text-balance">
              {t.titleStart}
              <span className="bg-gradient-to-r from-[#ff5a26] via-[#ff8a2b] to-[#f5b82e] bg-clip-text text-transparent">
                {t.titleHighlight}
              </span>
            </h1>

            <p className="mt-5 sm:mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94a3b8]">
              {t.bio}
            </p>

            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={CONTACT.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5a26] to-[#ff7a1a] px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(255,90,38,0.3)] hover:brightness-110 transition-all whitespace-nowrap"
              >
                <FileText className="h-4 w-4" />
                {t.ctaCv}
              </a>

              <a
                href="#work"
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0d1326] px-5 py-3 text-sm font-semibold text-white hover:border-white/30 hover:bg-[#131b35] transition-all whitespace-nowrap"
              >
                {t.ctaWork}
                <ArrowUpRight className="h-4 w-4 text-[#94a3b8]" />
              </a>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-[#22c55e]/30 bg-[#22c55e]/10 px-5 py-3 text-sm font-semibold text-[#4ade80] hover:bg-[#22c55e]/20 transition-all whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                {t.ctaWa}
              </a>
            </div>
          </motion.div>

          {/* Right Trading-Card Profile Card (matching mnabielworks.com "EX" card) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <article
              aria-label="Profile card"
              className="relative mx-auto max-w-md overflow-hidden rounded-2xl border border-[#f5b82e]/35 bg-gradient-to-b from-[#131b35] via-[#0d1326] to-[#090e1d] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
            >
              {/* Top foil bar */}
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-[family-name:var(--font-pixel)] text-xs text-[#f5b82e] tracking-wider">
                      DYAN EX
                    </span>
                    <span className="text-[11px] font-medium text-[#94a3b8]">
                      · {CONTACT.role}
                    </span>
                  </div>
                </div>
                <span className="font-mono text-xs font-bold text-[#ff7a1a] tabular-nums">
                  11Y+
                </span>
              </div>

              {/* Portrait Photo Frame */}
              <div className="relative mt-4 h-64 w-full overflow-hidden rounded-xl border border-white/15 bg-[#0b1124]">
                <Image
                  src="/assets/aistudio/WhatsApp_Image_2026-08-26_at_00.18.31_cd2688c1.jpeg"
                  alt={`Portrait of ${CONTACT.name}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 420px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060a17]/90 via-[#060a17]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-base font-bold text-white leading-tight">
                    {CONTACT.name}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-[#cbd5e1]">{CONTACT.location}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[#4ade80]">
                      <TrendingUp className="h-3 w-3" />
                      7 Agencies
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Ability Block */}
              <div className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Flame className="h-3.5 w-3.5 text-[#ff5a26]" />
                    {t.cardAbility}
                  </span>
                  <span className="font-mono text-xs font-bold text-[#f5b82e] tabular-nums">
                    ROAS 22.95×
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#94a3b8]">
                  {t.cardDesc}
                </p>
              </div>

              {/* Card Footer Stats */}
              <div className="mt-3.5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#94a3b8]">
                <span>strong vs: WASTED BUDGET</span>
                <span className="text-[#f5b82e]">strength: DATA-DRIVEN</span>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3 font-mono text-[10px] font-semibold tracking-widest text-[#cbd5e1]">
                <span>META</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>GOOGLE</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>TIKTOK</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>CPAS</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>SEO</span>
              </div>
            </article>
          </motion.div>
        </div>

        {/* 4-Column KPI Strip */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/[0.08] bg-[#0d1326] p-5"
            >
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#94a3b8]">
                {kpi.label}
              </p>
              <p className={`mt-2 font-mono text-2xl sm:text-3xl font-bold tabular-nums ${kpi.accent}`}>
                {kpi.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-[#94a3b8]">
                {kpi.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
