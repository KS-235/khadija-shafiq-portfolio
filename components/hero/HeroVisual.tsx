'use client';

import { useRef, type MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Brain, Code2, Cpu, Sparkles } from 'lucide-react';

interface OrbitIcon {
  Icon: typeof Brain;
  angle: number;
  radius: number;
  duration: number;
}

const ORBIT_ICONS: OrbitIcon[] = [
  { Icon: Brain, angle: 20, radius: 130, duration: 16 },
  { Icon: Cpu, angle: 150, radius: 150, duration: 20 },
  { Icon: Code2, angle: 270, radius: 130, duration: 18 },
];

const CHIPS = [
  { label: 'AI Agents', position: 'left-0 top-6' },
  { label: 'Full-Stack', position: 'bottom-4 right-0' },
];

/**
 * Right-column hero centerpiece: a holographic, glowing "AI core" —
 * layered conic-gradient rings, a glass core with a pulsing spark,
 * orbiting capability icons, and two floating glass chips. Tilts subtly
 * toward the pointer for a lightweight 3D feel (disabled under
 * `prefers-reduced-motion` via the app-level MotionConfig).
 */
export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 150,
    damping: 20,
  });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>): void {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave(): void {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto flex h-[280px] w-[280px] items-center justify-center sm:h-[360px] sm:w-[360px] lg:h-[420px] lg:w-[420px] xl:h-[480px] xl:w-[480px]"
      style={{ perspective: 1000 }}
    >
      {/* Ambient glow behind everything */}
      <div className="glow-orb absolute inset-0 bg-full-gradient opacity-30 animate-pulse-glow" />

      <motion.div
        style={{ rotateX, rotateY }}
        className="relative flex h-full w-full items-center justify-center [transform-style:preserve-3d]"
      >
        {/* Outer rotating ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(79,70,229,0.55), rgba(6,182,212,0.55), rgba(168,85,247,0.55), rgba(79,70,229,0.55))',
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        />

        {/* Inner counter-rotating ring */}
        <motion.div
          className="absolute inset-8 rounded-full opacity-70"
          style={{
            background:
              'conic-gradient(from 90deg, rgba(6,182,212,0.5), transparent 45%, rgba(168,85,247,0.5))',
            WebkitMask:
              'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 1px))',
          }}
          animate={{ rotate: -360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        />

        {/* Glass core */}
        <div className="noise relative flex h-[58%] w-[58%] items-center justify-center rounded-full border border-white/10 bg-white/[0.04] shadow-glow-lg backdrop-blur-2xl">
          <div className="absolute inset-0 rounded-full bg-full-gradient opacity-10" />

          {/* Holographic grid inside the core */}
          <div
            className="absolute inset-0 rounded-full opacity-25"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
              maskImage: 'radial-gradient(circle, black 35%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(circle, black 35%, transparent 75%)',
            }}
          />

          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white/5 shadow-glow sm:h-16 sm:w-16"
          >
            <Sparkles className="h-6 w-6 text-white/90 sm:h-7 sm:w-7" aria-hidden />
          </motion.div>
        </div>

        {/* Orbiting capability icons — outer div carries orbit rotation,
            inner div counter-rotates at the same rate so icons stay upright */}
        {ORBIT_ICONS.map(({ Icon, angle, radius, duration }, i) => (
          <motion.div
            key={i}
            className="absolute left-1/2 top-1/2 h-0 w-0"
            initial={{ rotate: angle }}
            animate={{ rotate: angle + 360 }}
            transition={{ duration, repeat: Infinity, ease: 'linear' }}
          >
            <div style={{ transform: `translate(${radius}px, -50%)` }}>
              <motion.div
                initial={{ rotate: -angle }}
                animate={{ rotate: -angle - 360 }}
                transition={{ duration, repeat: Infinity, ease: 'linear' }}
                className="glass flex h-9 w-9 items-center justify-center rounded-xl shadow-card sm:h-10 sm:w-10"
              >
                <Icon className="h-4 w-4 text-white/80" aria-hidden />
              </motion.div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Floating glass chips */}
      {CHIPS.map((chip) => (
        <motion.div
          key={chip.label}
          className={`glass absolute ${chip.position} animate-float rounded-full px-3 py-1.5 text-xs font-medium text-text/90 shadow-card`}
        >
          {chip.label}
        </motion.div>
      ))}
    </div>
  );
}
