'use client';

import React, { useState } from 'react';
import LoadingScreen from './LoadingScreen';
import PixelCursorFX from './PixelCursorFX';
import Header from './Header';
import HeroSection from './HeroSection';
import ResultsAndWork from './ResultsAndWork';
import ExperienceAndContact from './ExperienceAndContact';
import type { Lang } from '@/lib/portfolio-data';

interface PortfolioShellProps {
  initialShowIntro?: boolean;
}

export default function PortfolioShell({
  initialShowIntro = true,
}: PortfolioShellProps) {
  const [showIntro, setShowIntro] = useState(initialShowIntro);
  const [lang, setLang] = useState<Lang>('en');
  const [muted, setMuted] = useState(true);

  const handleIntroComplete = (selectedLang: Lang) => {
    setLang(selectedLang);
    setShowIntro(false);
  };

  return (
    <div className="min-h-screen bg-[#060a17] text-[#eef1fa]">
      <PixelCursorFX />
      <LoadingScreen
        visible={showIntro}
        lang={lang}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        onComplete={handleIntroComplete}
      />

      <Header lang={lang} onChangeLang={setLang} />

      <main>
        <HeroSection lang={lang} />
        <ResultsAndWork lang={lang} />
        <ExperienceAndContact
          lang={lang}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
        />
      </main>
    </div>
  );
}
