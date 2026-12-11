import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

const PORTRAIT_SRC = '/assets/aistudio/IMG_4959.JPG_5edb15b4.jpeg';

export function HeroPortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const parallaxScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[45svh] min-h-[340px] max-h-[465px] overflow-hidden select-none sm:rounded-t-[32px]"
    >
      {/* Parallax + Cinematic entrance wrapper */}
      <motion.div
        className="relative h-full w-full will-change-transform"
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: parallaxY,
                scale: parallaxScale,
              }
        }
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 1.05,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {!imageError ? (
          <img
            src={PORTRAIT_SRC}
            alt="Dra. Maria Fernanda Veloso — Médica com atuação em Saúde da Mulher"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="async"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[50%_13%]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#EBD4D7] via-[#F5E8EA] to-[#FCF9F7] px-6 text-center">
            <span className="font-editorial text-3xl tracking-wide text-[#78464D]">
              Dra. Maria Fernanda Veloso
            </span>
            <span className="mt-1 text-xs uppercase tracking-[0.22em] text-[#B58189]">
              Saúde da Mulher
            </span>
          </div>
        )}
      </motion.div>

      {/* Diffused cinematic edge illumination (pearlescent rose glow at sides & top corners) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 85% at 50% 25%, rgba(255, 255, 255, 0) 56%, rgba(241, 231, 226, 0.38) 84%, rgba(245, 232, 234, 0.62) 100%)',
        }}
      />

      {/* Side feathering on desktop frame for softer integration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 hidden sm:block"
        style={{
          background:
            'linear-gradient(90deg, rgba(245, 232, 234, 0.52) 0%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 hidden sm:block"
        style={{
          background:
            'linear-gradient(270deg, rgba(245, 232, 234, 0.52) 0%, transparent 100%)',
        }}
      />

      {/* Seamless multi-stop bottom gradient blending into #FCF9F7 / #F5E8EA / #F1E7E2 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%]"
        style={{
          background:
            'linear-gradient(to bottom, rgba(241, 231, 226, 0) 0%, rgba(217, 181, 186, 0.22) 28%, rgba(241, 231, 226, 0.66) 56%, rgba(245, 232, 234, 0.92) 78%, rgba(252, 249, 247, 1) 100%)',
        }}
      />
    </div>
  );
}
