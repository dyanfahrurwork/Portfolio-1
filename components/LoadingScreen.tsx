'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Volume2, VolumeX } from 'lucide-react';
import type { Lang } from '@/lib/portfolio-data';

interface LoadingScreenProps {
  visible: boolean;
  lang: Lang;
  muted: boolean;
  onToggleMute: () => void;
  onComplete: (selectedLang: Lang) => void;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.06
) {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors if autoplay policy blocks it
  }
}

export default function LoadingScreen({
  visible,
  lang,
  muted,
  onToggleMute,
  onComplete,
}: LoadingScreenProps) {
  const [selectedLang, setSelectedLang] = useState<Lang>(lang);
  const [phase, setPhase] = useState<'idle' | 'charging' | 'burst'>('idle');
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<'idle' | 'charging' | 'burst'>('idle');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const completeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startSequence = useCallback(
    (chosen: Lang) => {
      if (phaseRef.current !== 'idle') return;
      phaseRef.current = 'charging';
      setSelectedLang(chosen);
      setPhase('charging');
      setProgress(2);

      if (!muted) {
        playTone(440, 0.09, 'square', 0.05);
        setTimeout(() => playTone(660, 0.12, 'square', 0.05), 90);
      }

      const startTime = Date.now();
      const duration = 1700;

      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(100, Math.round((elapsed / duration) * 100));
        setProgress(pct);

        if (pct >= 100) {
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          phaseRef.current = 'burst';
          setPhase('burst');

          if (!muted) {
            // Retro explosion boom + coin shower arpeggio
            playTone(110, 0.22, 'sawtooth', 0.08);
            playTone(75, 0.28, 'triangle', 0.08);
            [987.77, 1318.51, 1567.98, 1975.53, 2637.02].forEach((freq, i) => {
              setTimeout(() => playTone(freq, 0.12, 'square', 0.045), 90 + i * 75);
            });
          }

          completeTimeoutRef.current = setTimeout(() => {
            onComplete(chosen);
          }, 1500);
        }
      }, 30);
    },
    [muted, onComplete]
  );

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (completeTimeoutRef.current) clearTimeout(completeTimeoutRef.current);
    };
  }, []);

  // Explosion + scattering gold coins canvas animation on 100% burst
  useEffect(() => {
    if (!visible || phase !== 'burst') return;
    const canvas = burstCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    interface Coin {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      spin: number;
      spinSpeed: number;
      rotation: number;
      rotSpeed: number;
      alpha: number;
    }

    interface Spark {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      life: number;
      maxLife: number;
    }

    interface DollarBill {
      x: number;
      y: number;
      vx: number;
      vy: number;
      w: number;
      h: number;
      rotation: number;
      rotSpeed: number;
      flutter: number;
      flutterSpeed: number;
      alpha: number;
    }

    const coins: Coin[] = Array.from({ length: 42 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 5 + Math.random() * 14;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        radius: 10 + Math.random() * 9,
        spin: Math.random() * Math.PI * 2,
        spinSpeed: 0.18 + Math.random() * 0.22,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.16,
        alpha: 1,
      };
    });

    const bills: DollarBill[] = Array.from({ length: 34 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 13;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 5.2,
        w: 36 + Math.random() * 16,
        h: 18 + Math.random() * 8,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.14,
        flutter: Math.random() * Math.PI * 2,
        flutterSpeed: 0.12 + Math.random() * 0.14,
        alpha: 1,
      };
    });

    const sparkColors = ['#fef08a', '#f5b82e', '#22c55e', '#ff7a1a', '#ffffff'];
    const sparks: Spark[] = Array.from({ length: 75 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 16;
      const maxLife = 28 + Math.random() * 30;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.5 + Math.random() * 4.5,
        color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
        life: maxLife,
        maxLife,
      };
    });

    let frame = 0;
    let animId = 0;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Expanding shockwave rings
      if (frame < 36) {
        const t = frame / 36;
        const r1 = 30 + t * Math.max(canvas.width, canvas.height) * 0.48;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r1, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 184, 46, ${(1 - t) * 0.9})`;
        ctx.lineWidth = Math.max(1, (1 - t) * 14);
        ctx.stroke();

        const r2 = 10 + t * Math.max(canvas.width, canvas.height) * 0.34;
        ctx.beginPath();
        ctx.arc(cx, cy, r2, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(34, 197, 94, ${(1 - t) * 0.75})`;
        ctx.lineWidth = Math.max(1, (1 - t) * 9);
        ctx.stroke();
        ctx.restore();
      }

      // Explosion embers/sparks
      for (const s of sparks) {
        if (s.life <= 0) continue;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.vy += 0.12;
        s.life -= 1;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life / s.maxLife);
        ctx.fillStyle = s.color;
        ctx.fillRect(s.x - s.size / 2, s.y - s.size / 2, s.size, s.size);
        ctx.restore();
      }

      // Flying green dollar bills ($)
      for (const b of bills) {
        b.x += b.vx + Math.sin(b.flutter) * 0.9;
        b.y += b.vy;
        b.vx *= 0.985;
        b.vy += 0.24;
        b.rotation += b.rotSpeed;
        b.flutter += b.flutterSpeed;
        if (frame > 65) {
          b.alpha = Math.max(0, b.alpha - 0.032);
        }

        const scaleY = Math.max(0.35, Math.abs(Math.cos(b.flutter)));
        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rotation);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = b.alpha;

        // Bill body
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#bbf7d0';
        ctx.strokeRect(-b.w / 2 + 1.5, -b.h / 2 + 1.5, b.w - 3, b.h - 3);

        // Center oval & $ sign
        ctx.beginPath();
        ctx.arc(0, 0, b.h * 0.34, 0, Math.PI * 2);
        ctx.fillStyle = '#14532d';
        ctx.fill();

        ctx.fillStyle = '#dcfce7';
        ctx.font = `bold ${Math.round(b.h * 0.62)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 0.5);

        ctx.restore();
      }

      // Scattering spinning gold coins
      for (const c of coins) {
        c.x += c.vx;
        c.y += c.vy;
        c.vx *= 0.99;
        c.vy += 0.36; // gravity
        c.spin += c.spinSpeed;
        c.rotation += c.rotSpeed;
        if (frame > 65) {
          c.alpha = Math.max(0, c.alpha - 0.035);
        }

        const scaleX = Math.max(0.18, Math.abs(Math.cos(c.spin)));
        ctx.save();
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation);
        ctx.scale(scaleX, 1);
        ctx.globalAlpha = c.alpha;

        // Coin outer rim
        ctx.beginPath();
        ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();

        // Inner gold face
        ctx.beginPath();
        ctx.arc(0, 0, c.radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = '#facc15';
        ctx.fill();

        // Shine highlight + $ emblem
        ctx.fillStyle = '#92400e';
        ctx.font = `bold ${Math.round(c.radius * 0.95)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('$', 0, 1);

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [visible, phase]);

  // Keyboard support: Enter starts, Left/Right switches language
  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        startSequence(selectedLang);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        setSelectedLang((prev) => (prev === 'en' ? 'id' : 'en'));
        if (!muted) playTone(330, 0.05, 'square', 0.04);
      } else if (e.key === 'Escape') {
        onComplete(selectedLang);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [visible, selectedLang, muted, startSequence, onComplete]);

  // Starfield background canvas
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const stars = Array.from({ length: 145 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: i % 10 === 0 ? 2.1 : i % 4 === 0 ? 1.4 : 0.9,
      speed: 0.08 + Math.random() * 0.28,
      twinklePhase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.025 + Math.random() * 0.065,
      color:
        i % 9 === 0
          ? '#fde047'
          : i % 13 === 0
            ? '#93c5fd'
            : i % 17 === 0
              ? '#fb923c'
              : '#f8fafc',
      glow: i % 7 === 0,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.y -= s.speed;
        s.twinklePhase += s.twinkleSpeed;
        if (s.y < -4) {
          s.y = canvas.height + 4;
          s.x = Math.random() * canvas.width;
        }
        const alpha = 0.14 + 0.86 * (0.5 + 0.5 * Math.sin(s.twinklePhase));
        ctx.save();
        ctx.globalAlpha = alpha;
        if (s.glow && alpha > 0.65) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = s.color;
        }
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [visible]);

  const blocks = [
    '#ef4444',
    '#f5b82e',
    '#475569',
    '#ef4444',
    '#f5b82e',
    '#475569',
    '#ef4444',
    '#f5b82e',
    '#475569',
    '#ef4444',
  ];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Language · Bahasa"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,_#121d42_0%,_#070c1d_60%,_#040712_100%)] overflow-hidden select-none px-4"
        >
          {/* Starfield */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
          />

          {/* Explosion & Scattering Coins Canvas */}
          {phase === 'burst' && (
            <>
              <motion.div
                initial={{ opacity: 0.9 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,_rgba(254,240,138,0.85)_0%,_rgba(255,90,38,0.45)_38%,_transparent_70%)]"
              />
              <canvas
                ref={burstCanvasRef}
                className="pointer-events-none absolute inset-0 z-30 h-full w-full"
              />
            </>
          )}

          {/* CRT scanlines */}
          <div className="crt-scanlines pointer-events-none absolute inset-0" />

          {/* Main Arcade Content */}
          <div className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center px-2">
            {/* Pixel Title */}
            <h1 className="font-[family-name:var(--font-pixel)] text-[clamp(1.25rem,6.5vw,3.5rem)] tracking-wider leading-tight break-words max-w-full">
              <span className="text-[#ef4444] pixel-shadow-red">D</span>{' '}
              <span className="text-white pixel-shadow-white">FAHRUR</span>{' '}
              <span className="text-white pixel-shadow-white">R</span>
            </h1>

            <p className="mt-3 sm:mt-4 font-[family-name:var(--font-pixel)] text-[clamp(0.65rem,2.8vw,1rem)] text-[#f5b82e] pixel-shadow-gold tracking-widest">
              PORTFOLIO 2026
            </p>

            <p className="mt-2.5 sm:mt-3 font-[family-name:var(--font-pixel)] text-[clamp(0.5rem,2.2vw,0.75rem)] text-[#cbd5e1] tracking-[0.16em] sm:tracking-[0.22em]">
              DIGITAL MARKETING SPECIALIST
            </p>

            {/* 10-block arcade accent bar */}
            <div className="mt-4 sm:mt-5 flex items-center gap-1.5" aria-hidden="true">
              {blocks.map((color, idx) => (
                <span
                  key={idx}
                  className="h-2.5 w-2.5 rounded-[1px]"
                  style={{
                    backgroundColor:
                      phase === 'charging' && (idx + 1) * 10 <= progress
                        ? '#ff5a26'
                        : color,
                  }}
                />
              ))}
            </div>

            {/* Central Interactive Core Orb */}
            <div className="relative my-5 sm:my-8 flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center">
              {/* Outer energy glow */}
              <div
                className={`absolute inset-0 rounded-full transition-all duration-300 ${
                  phase === 'burst'
                    ? 'scale-150 bg-[#ff5a26]/45 blur-3xl'
                    : phase === 'charging'
                      ? 'scale-115 bg-[#ff5a26]/30 blur-2xl'
                      : 'bg-[#3b82f6]/10 blur-xl'
                }`}
              />

              <button
                type="button"
                onClick={() => startSequence(selectedLang)}
                aria-label="Start portfolio"
                className={`relative flex h-32 w-32 sm:h-36 sm:w-36 items-center justify-center overflow-hidden rounded-full border-2 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b82e] ${
                  phase === 'burst'
                    ? 'scale-115 border-[#f5b82e] bg-[radial-gradient(circle_at_35%_30%,_#ff7a1a,_#dc2626_65%,_#450a0a)] shadow-[0_0_50px_rgba(255,90,38,0.85)]'
                    : phase === 'charging'
                      ? 'animate-orb-charge border-[#ff5a26] bg-[radial-gradient(circle_at_35%_30%,_#4b5563,_#1e1b2e_65%,_#0f172a)] shadow-[0_0_35px_rgba(255,90,38,0.55)]'
                      : 'animate-orb-float border-[#1e293b] bg-[radial-gradient(circle_at_35%_30%,_#475569,_#26293d_62%,_#111322)] shadow-[inset_0_8px_18px_rgba(255,255,255,0.12),0_18px_36px_rgba(0,0,0,0.65)] hover:border-[#f5b82e]/70'
                }`}
              >
                {/* Rising orange energy fill from bottom to top (0% -> 100%) */}
                {(phase === 'charging' || phase === 'burst') && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-0 transition-all duration-75"
                    style={{
                      height: `${phase === 'burst' ? 100 : progress}%`,
                      background:
                        'linear-gradient(to top, #c2410c 0%, #ea580c 38%, #ff6b1a 75%, #fbbf24 100%)',
                      boxShadow:
                        '0 -6px 18px rgba(255, 122, 26, 0.9), inset 0 4px 12px rgba(254, 240, 138, 0.5)',
                    }}
                  >
                    <span className="absolute inset-x-0 top-0 h-[3px] bg-[#fef08a] opacity-90 blur-[1px]" />
                  </span>
                )}
                {/* Equator seam line like the Bakugan orb */}
                <span className="pointer-events-none relative z-[5] absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-black/45" />
                {/* Specular highlight */}
                <span className="pointer-events-none absolute left-6 top-5 z-[6] h-5 w-10 -rotate-25 rounded-full bg-white/18 blur-[1px]" />
                {/* Center flame emblem */}
                <Flame
                  className={`relative z-10 h-12 w-12 sm:h-14 sm:w-14 transition-colors duration-300 ${
                    phase === 'burst'
                      ? 'text-[#fef08a] drop-shadow-[0_0_16px_rgba(254,240,138,0.95)]'
                      : phase === 'charging'
                        ? 'text-white drop-shadow-[0_0_12px_rgba(255,90,38,0.9)]'
                        : 'text-[#64748b]'
                  }`}
                  strokeWidth={2}
                />
              </button>
            </div>

            {/* Language Selector or Charging Bar */}
            {phase === 'idle' ? (
              <div className="flex w-full flex-col items-center">
                <p className="font-[family-name:var(--font-pixel)] text-[10px] text-[#94a3b8] tracking-[0.2em]">
                  LANGUAGE · BAHASA
                </p>

                <div className="mt-4 flex w-full max-w-[240px] flex-col sm:w-auto sm:max-w-none sm:flex-row items-stretch sm:items-center justify-center gap-3 relative z-20">
                  <button
                    type="button"
                    onClick={() => startSequence('id')}
                    className={`font-[family-name:var(--font-pixel)] min-h-[44px] px-5 py-3 text-[10px] sm:text-xs border-2 transition-all cursor-pointer whitespace-nowrap touch-manipulation flex items-center justify-center ${
                      selectedLang === 'id'
                        ? 'border-[#f5b82e] bg-[#1e293b]/90 text-[#f5b82e] shadow-[0_0_16px_rgba(245,184,46,0.25)]'
                        : 'border-[#334155] bg-[#0f172a]/70 text-[#cbd5e1] hover:border-[#f5b82e] hover:text-[#f5b82e]'
                    }`}
                  >
                    INDONESIA
                  </button>
                  <button
                    type="button"
                    onClick={() => startSequence('en')}
                    className={`font-[family-name:var(--font-pixel)] min-h-[44px] px-5 py-3 text-[10px] sm:text-xs border-2 transition-all cursor-pointer whitespace-nowrap touch-manipulation flex items-center justify-center ${
                      selectedLang === 'en'
                        ? 'border-[#f5b82e] bg-[#1e293b]/90 text-[#f5b82e] shadow-[0_0_16px_rgba(245,184,46,0.25)]'
                        : 'border-[#334155] bg-[#0f172a]/70 text-[#cbd5e1] hover:border-[#f5b82e] hover:text-[#f5b82e]'
                    }`}
                  >
                    ENGLISH
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => startSequence(selectedLang)}
                  className="mt-5 sm:mt-7 min-h-[44px] px-4 inline-flex items-center justify-center font-[family-name:var(--font-pixel)] text-xs sm:text-sm text-[#f5b82e] tracking-widest hover:text-white transition-colors cursor-pointer animate-press-start"
                >
                  ▲ PRESS START ▲
                </button>

                <p className="mt-2 sm:mt-3 font-[family-name:var(--font-pixel)] text-[8px] sm:text-[9px] leading-relaxed text-[#64748b] max-w-xs sm:max-w-md px-2">
                  PILIH BAHASA UNTUK MEMBUKA PORTOFOLIO · ATAU TEKAN ENTER
                  <br />
                  CHOOSE A LANGUAGE TO OPEN THE PORTFOLIO · OR PRESS ENTER
                </p>
              </div>
            ) : (
              <div
                role="progressbar"
                aria-label="Loading portfolio"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="w-full max-w-sm flex flex-col items-center"
              >
                <div className="flex w-full items-center justify-between font-[family-name:var(--font-pixel)] text-[10px] text-[#f5b82e]">
                  <span
                    style={{
                      textShadow: `0 0 ${6 + Math.round(progress * 0.14)}px rgba(245, 184, 46, 0.9)`,
                    }}
                  >
                    {phase === 'burst'
                      ? 'PERFORMANCE MODE!'
                      : selectedLang === 'id'
                        ? 'MENGISI ENERGI...'
                        : 'CHARGING THE CORE'}
                  </span>
                  <span
                    className="tabular-nums text-[#fef08a]"
                    style={{
                      textShadow: `0 0 ${8 + Math.round(progress * 0.18)}px rgba(254, 240, 138, 0.95)`,
                    }}
                  >
                    {progress}%
                  </span>
                </div>
                <div
                  className="mt-3 h-4 w-full overflow-hidden border-2 bg-[#0b1224] p-0.5 transition-all duration-75"
                  style={{
                    borderColor: progress > 75 ? '#f5b82e' : '#334155',
                    boxShadow: `0 0 ${8 + Math.round(progress * 0.28)}px rgba(255, 122, 26, ${0.2 + (progress / 100) * 0.65})`,
                  }}
                >
                  <div
                    className="relative h-full bg-gradient-to-r from-[#ef4444] via-[#ff5a26] via-60% to-[#fef08a] transition-all duration-75"
                    style={{
                      width: `${progress}%`,
                      boxShadow: `0 0 ${10 + Math.round(progress * 0.25)}px rgba(245, 184, 46, 0.95), inset 0 0 8px rgba(255, 255, 255, 0.45)`,
                    }}
                  >
                    <span className="absolute right-0 top-0 bottom-0 w-2 bg-white/90 blur-[2px]" />
                  </div>
                </div>
                <p
                  className="mt-4 font-[family-name:var(--font-pixel)] text-xs text-[#ff7a1a] tracking-wider"
                  style={{
                    textShadow:
                      phase === 'burst'
                        ? '0 0 16px rgba(34, 197, 94, 0.95)'
                        : '0 0 10px rgba(255, 122, 26, 0.7)',
                  }}
                >
                  {phase === 'burst' ? 'READY TO SCALE!' : 'ROAS ENGINE ONLINE'}
                </p>
              </div>
            )}
          </div>

          {/* Bottom-left Sound Toggle */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            aria-pressed={!muted}
            className="fixed bottom-5 left-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0d1326]/90 text-[#cbd5e1] hover:border-white/35 hover:text-white transition-colors cursor-pointer"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          {/* Bottom-right Skip Button */}
          <button
            type="button"
            onClick={() => onComplete(selectedLang)}
            className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-20 min-h-[44px] inline-flex items-center justify-center font-[family-name:var(--font-pixel)] border border-[#334155] bg-[#0d1326]/90 px-4 py-2 text-[10px] text-[#cbd5e1] hover:border-[#f5b82e] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            SKIP ▸
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
