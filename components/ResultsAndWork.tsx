'use client';

import React, { useState } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  ABILITIES,
  BRANDS,
  EDUCATION,
  RESULT_CARDS,
  SKILLS_LIST,
  UI_COPY,
  WORK_ITEMS,
  filterWorkItems,
  getWorkCategoryCounts,
  type Lang,
  type ResultCard,
  type WorkCategory,
  type WorkItem,
} from '@/lib/portfolio-data';

interface ResultsAndWorkProps {
  lang: Lang;
}

const ACCENT_STYLES: Record<
  ResultCard['accentColor'],
  { bar: string; metric: string; link: string; tag: string }
> = {
  orange: {
    bar: 'bg-[#ff5a26]',
    metric: 'text-[#ff7a1a]',
    link: 'text-[#ff7a1a] hover:text-[#ffa25c]',
    tag: 'text-[#ff7a1a]',
  },
  blue: {
    bar: 'bg-[#3b82f6]',
    metric: 'text-[#60a5fa]',
    link: 'text-[#60a5fa] hover:text-[#93c5fd]',
    tag: 'text-[#60a5fa]',
  },
  gold: {
    bar: 'bg-[#f5b82e]',
    metric: 'text-[#f5b82e]',
    link: 'text-[#f5b82e] hover:text-[#fde047]',
    tag: 'text-[#f5b82e]',
  },
  emerald: {
    bar: 'bg-[#22c55e]',
    metric: 'text-[#22c55e]',
    link: 'text-[#22c55e] hover:text-[#4ade80]',
    tag: 'text-[#22c55e]',
  },
  purple: {
    bar: 'bg-[#a855f7]',
    metric: 'text-[#c084fc]',
    link: 'text-[#c084fc] hover:text-[#d8b4fe]',
    tag: 'text-[#c084fc]',
  },
  rose: {
    bar: 'bg-[#f43f5e]',
    metric: 'text-[#fb7185]',
    link: 'text-[#fb7185] hover:text-[#fda4af]',
    tag: 'text-[#fb7185]',
  },
};

export default function ResultsAndWork({ lang }: ResultsAndWorkProps) {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('all');
  const [showAllWork, setShowAllWork] = useState(false);
  const [selectedResult, setSelectedResult] = useState<ResultCard | null>(null);
  const [selectedWork, setSelectedWork] = useState<WorkItem | null>(null);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const t = UI_COPY[lang];
  const filteredWork = filterWorkItems(WORK_ITEMS, activeCategory);
  const visibleWork = showAllWork ? filteredWork : filteredWork.slice(0, 6);
  const counts = getWorkCategoryCounts(WORK_ITEMS);

  const categories: WorkCategory[] = ['all', 'cpas', 'paid-media', 'seo'];

  return (
    <>
      {/* Brands Strip */}
      <section aria-label={t.brandsTitle} className="border-y border-white/[0.06] bg-[#080d1e]/60 py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94a3b8]">
            {t.brandsTitle}
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {BRANDS.map((brand) => (
              <div
                key={brand.id}
                className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#0d1326] px-3.5 py-3 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  {failedLogos[brand.id] ? (
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[10px] font-bold text-white"
                      style={{ backgroundColor: brand.accent }}
                    >
                      {brand.monogram}
                    </span>
                  ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1 shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={
                          brand.logoSrc ??
                          `https://www.google.com/s2/favicons?domain=${brand.domain}&sz=128`
                        }
                        alt={`${brand.name} logo`}
                        width={24}
                        height={24}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedLogos((prev) => ({ ...prev, [brand.id]: true }))
                        }
                        className="h-6 w-6 object-contain"
                      />
                    </span>
                  )}
                  <span className="truncate text-xs font-semibold text-white">
                    {brand.name}
                  </span>
                </div>
                <span className="mt-1.5 text-[10px] text-[#94a3b8]">
                  {brand.sector}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.about.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.about.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94a3b8]">{t.about.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Bio */}
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xl sm:text-2xl font-bold leading-snug text-white">
                {t.about.lead1}
                <span className="text-[#f5b82e]">{t.about.leadHighlight}</span>
                {t.about.lead2}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#94a3b8]">
                {t.about.p1}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#94a3b8]">
                {t.about.p2}
              </p>

              {/* Clean inline skill metadata */}
              <div className="pt-3 border-t border-white/[0.08]">
                <p className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-xs font-mono text-[#cbd5e1]">
                  {SKILLS_LIST.map((skill, idx) => (
                    <React.Fragment key={skill}>
                      <span>{skill}</span>
                      {idx < SKILLS_LIST.length - 1 && (
                        <span aria-hidden="true" className="text-white/25">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>

            {/* Right Education & Certification */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#94a3b8]">
                {t.about.eduTitle}
              </h3>

              {EDUCATION.map((edu) => {
                const style = ACCENT_STYLES[edu.accent];
                return (
                  <div
                    key={edu.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#0d1326] p-5"
                  >
                    <div className={`h-1 w-10 rounded-full ${style.bar}`} />
                    <p className={`mt-3 text-[11px] font-semibold uppercase tracking-wider ${style.tag}`}>
                      {edu.period}
                    </p>
                    <h4 className="mt-1 text-base font-bold text-white">
                      {edu.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#94a3b8]">
                      {edu.detail[lang]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="border-t border-white/[0.06] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.results.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.results.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94a3b8]">{t.results.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {RESULT_CARDS.map((card) => {
              const style = ACCENT_STYLES[card.accentColor];
              return (
                <article
                  key={card.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0d1326] p-6 hover:border-white/20 transition-colors"
                >
                  <div>
                    <div className={`h-1 w-12 rounded-full ${style.bar}`} />
                    <p className="mt-4 text-xs font-medium text-[#94a3b8]">
                      {card.client} <span aria-hidden="true">·</span> {card.channel}
                    </p>
                    <p className={`mt-2 font-mono text-4xl sm:text-5xl font-extrabold tabular-nums ${style.metric}`}>
                      {card.heroMetric}
                      {card.heroSuffix && (
                        <sup className="ml-0.5 text-2xl">{card.heroSuffix}</sup>
                      )}
                    </p>
                    <h3 className="mt-2 text-base font-bold text-white">
                      {card.headline[lang]}
                    </h3>

                    <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-4">
                      {card.metrics.map((m) => (
                        <div key={m.label.en}>
                          <dt className="text-[11px] text-[#94a3b8]">{m.label[lang]}</dt>
                          <dd className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-dashed border-white/10 pt-4 text-xs">
                    <span className="text-[#64748b]">{card.period}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedResult(card)}
                      className={`min-h-[44px] inline-flex items-center font-semibold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${style.link}`}
                    >
                      {t.results.viewProof}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-[#64748b]">{t.results.footnote}</p>
        </div>
      </section>

      {/* Skills / Abilities Section */}
      <section id="skills" className="border-t border-white/[0.06] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.skills.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.skills.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94a3b8]">{t.skills.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ABILITIES.map((ability) => (
              <div
                key={ability.number}
                className="rounded-2xl border border-white/[0.08] bg-[#0d1326] p-6 hover:border-white/20 transition-colors"
              >
                <span className="font-mono text-xs font-bold text-[#ff7a1a]">
                  {ability.number}
                </span>
                <h3 className="mt-3 text-lg font-bold text-white">
                  {ability.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                  {ability.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Section */}
      <section id="work" className="border-t border-white/[0.06] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a1a]">
                {t.work.kicker}
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                {t.work.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#94a3b8]">{t.work.subtitle}</p>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter work"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setShowAllWork(false);
                  }}
                  aria-pressed={active}
                  className={`min-h-[44px] inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#ff5a26] text-white'
                      : 'border border-white/10 bg-[#0d1326] text-[#94a3b8] hover:text-white'
                  }`}
                >
                  <span>{t.work.tabs[cat]}</span>
                  <span className="font-mono text-[11px] opacity-80 tabular-nums">
                    {counts[cat]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Work Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleWork.map((item) => {
              const style = ACCENT_STYLES[item.accentColor];
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1326] hover:border-white/25 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedWork(item)}
                    className="flex flex-1 flex-col justify-between p-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ff5a26]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className={`font-mono text-[11px] font-bold uppercase tracking-wider ${style.tag}`}>
                          {item.badge}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#64748b] group-hover:text-white transition-colors" />
                      </div>
                      <p className="mt-3 text-xs font-medium text-[#94a3b8]">
                        {item.client} <span aria-hidden="true">·</span> {item.channel}
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-white">
                        {item.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#94a3b8]">
                        {item.summary[lang]}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-white/[0.07] pt-3.5 font-mono text-xs font-semibold text-white tabular-nums">
                      {item.highlight}
                    </div>
                  </button>
                </article>
              );
            })}
          </div>

          {filteredWork.length > 6 && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllWork((prev) => !prev)}
                className="rounded-xl border border-white/15 bg-[#0d1326] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-white/30 transition-colors cursor-pointer"
              >
                {showAllWork
                  ? t.work.showLess
                  : `${t.work.showMore} (+${filteredWork.length - 6})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Proof Modal (for Results cards) */}
      {selectedResult && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedResult.client} proof details`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedResult(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0d1326] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#ff7a1a]">
                  {selectedResult.client} · {selectedResult.channel}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {selectedResult.heroMetric}
                  {selectedResult.heroSuffix ?? ''} — {selectedResult.headline[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedResult(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#94a3b8] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                  Goal
                </h4>
                <p className="mt-1 text-[#cbd5e1]">{selectedResult.proof.goal[lang]}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                  Execution
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedResult.proof.actions[lang].map((act) => (
                    <li key={act} className="flex items-start gap-2 text-[#cbd5e1]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22c55e]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/10 pt-3 text-xs font-mono text-[#94a3b8]">
                Tools: {selectedResult.proof.tools.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Case Study Modal (for Selected Work cards) */}
      {selectedWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedWork.client} case study`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-[#0d1326] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#ff7a1a]">
                  {selectedWork.client} · {selectedWork.channel}
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  {selectedWork.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedWork(null)}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-[#94a3b8] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                  Goal
                </h4>
                <p className="mt-1 text-[#cbd5e1]">{selectedWork.goal[lang]}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#94a3b8]">
                  Actions
                </h4>
                <ul className="mt-2 space-y-1.5 text-[#cbd5e1]">
                  {selectedWork.actions[lang].map((act) => (
                    <li key={act} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a1a]" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#f5b82e]">
                  Verified Results
                </h4>
                <ul className="mt-2 space-y-1 font-mono text-xs text-white tabular-nums">
                  {selectedWork.results.map((res) => (
                    <li key={res}>{res}</li>
                  ))}
                </ul>
              </div>

              <div className="text-xs font-mono text-[#94a3b8]">
                Tools: {selectedWork.tools.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
