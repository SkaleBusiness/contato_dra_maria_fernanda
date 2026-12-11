import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { HeroPortrait } from './components/HeroPortrait';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  LocationPinIcon,
  WhatsAppIcon,
} from './components/Icons';

const WHATSAPP_NUMBER = '556496750016';
const WHATSAPP_MESSAGE =
  'Olá, vim pelo Instagram e quero falar com o atendimento da Dra. Maria Fernanda.';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const CLINIC_MAPS_URL = 'https://share.google/a8589KlqXfgSvV37w';
const SKALE_INSTAGRAM_URL = 'https://www.instagram.com/skale.business/';
const SKALE_LOGO_SRC = '/assets/aistudio/5_c0724c72.png';

export default function App() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.7,
            delay,
            ease: [0.16, 1, 0.3, 1] as const,
          },
        };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden text-[#78464D]">
      <AmbientBackdrop />

      {/* Centered mobile-first composition (480px–500px max width on desktop) */}
      <div className="relative z-10 mx-auto flex min-h-dvh w-full max-w-[500px] flex-col sm:py-6">
        <main className="relative flex flex-1 flex-col sm:overflow-hidden sm:rounded-[32px] sm:border sm:border-white/75 sm:bg-[#FCF9F7]/45 sm:shadow-[0_24px_64px_-20px_rgba(120,70,77,0.16)] sm:backdrop-blur-[20px]">
          {/* 04. Protagonist Portrait */}
          <HeroPortrait />

          {/* Content Container overlapping bottom portrait gradient */}
          <div className="relative z-10 -mt-10 flex flex-1 flex-col px-5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-7">
            {/* 05. Professional Identification */}
            <header className="text-center">
              <motion.div {...fadeUp(0.18)}>
                <h1 className="font-editorial text-balance text-[clamp(1.7rem,6.4vw,2.15rem)] font-medium leading-[1.12] tracking-[0.04em] text-[#78464D]">
                  DRA. MARIA FERNANDA VELOSO
                </h1>
              </motion.div>

              <motion.p
                {...fadeUp(0.3)}
                className="mt-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8C535C]"
              >
                Saúde da Mulher
              </motion.p>

              {/* Unboxed typographic credentials */}
              <motion.div
                {...fadeUp(0.4)}
                className="mt-3.5 space-y-1 text-[13px] font-normal leading-relaxed text-[#78464D]/92"
              >
                <p className="font-medium tracking-[0.01em] text-[#78464D]">
                  Médica <span className="mx-1.5 text-[#8C535C]" aria-hidden="true">·</span> CRM 37687
                </p>
                <p className="text-[#78464D]/88">
                  Pós-graduanda em Ginecologia Ambulatorial
                </p>
                <p className="text-[12.5px] tracking-[0.04em] text-[#8C535C]">
                  Rio Verde – GO
                </p>
              </motion.div>

              <motion.p
                {...fadeUp(0.5)}
                className="font-editorial mx-auto mt-4 max-w-[340px] text-[17px] italic leading-[1.45] text-[#78464D]/92"
              >
                “Cuidado, escuta e acolhimento em todas as fases da sua vida.”
              </motion.p>
            </header>

            {/* Primary & Secondary Action Stack */}
            <section
              aria-label="Agendamento e Localização"
              className="mt-6 flex flex-col gap-3.5"
            >
              {/* 07. Botão Principal — Agendamento via WhatsApp */}
              <motion.div {...fadeUp(0.58)}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Agende sua consulta — Converse com nossa equipe pelo WhatsApp"
                  className="liquid-glass-rosewood group flex min-h-[72px] w-full items-center justify-between gap-3.5 px-5 py-4 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78464D]"
                >
                  {/* Spaced luminous shimmer sweep */}
                  <span
                    aria-hidden="true"
                    className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                  />

                  <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] border border-white/30 bg-white/15 shadow-inner transition-transform duration-200 group-hover:scale-105">
                      <WhatsAppIcon className="h-[22px] w-[22px] text-white" />
                    </span>

                    <div className="min-w-0 text-left">
                      <span className="block text-[16px] font-medium leading-tight tracking-[0.01em] text-white">
                        Agende sua consulta
                      </span>
                      <span className="mt-1 block text-[12.5px] font-light leading-snug text-white/88">
                        Converse com nossa equipe pelo WhatsApp.
                      </span>
                    </div>
                  </div>

                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/12 text-white/90 transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRightIcon className="h-4 w-4" />
                  </span>
                </a>
              </motion.div>

              {/* 08. Botão Secundário — Localização do consultório */}
              <motion.div {...fadeUp(0.68)}>
                <a
                  href={CLINIC_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Localização do consultório — Veja como chegar"
                  className="liquid-glass-pearl group flex min-h-[66px] w-full items-center justify-between gap-3.5 px-5 py-3.5 text-[#78464D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78464D]"
                >
                  <span
                    aria-hidden="true"
                    className="animate-glass-glide pointer-events-none absolute -top-10 left-1/4 h-20 w-1/2 rounded-full bg-white/40 blur-xl"
                  />

                  <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] border border-[#D9B5BA]/60 bg-white/65 text-[#78464D] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] transition-transform duration-200 group-hover:-translate-y-0.5">
                      <LocationPinIcon className="h-[19px] w-[19px]" />
                    </span>

                    <div className="min-w-0 text-left">
                      <span className="block text-[15px] font-medium leading-tight tracking-[0.01em] text-[#78464D]">
                        Localização do consultório
                      </span>
                      <span className="mt-0.5 block text-[12.5px] font-normal leading-snug text-[#8C535C]">
                        Veja como chegar.
                      </span>
                    </div>
                  </div>

                  <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center text-[#8C535C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#78464D]">
                    <ArrowUpRightIcon className="h-4 w-4" />
                  </span>
                </a>
              </motion.div>
            </section>

            {/* Assinatura Institucional — Skale Marketing (Horizontal 3-part card) */}
            <motion.footer
              {...fadeUp(0.76)}
              className="mt-auto pt-8"
            >
              <a
                href={SKALE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gestão de Tráfego Pago e Marketing por Skale Marketing — Instagram oficial"
                className="skale-glass-card group flex min-h-[68px] w-full flex-row items-center justify-between gap-3.5 px-4 py-3.5 sm:gap-5 sm:px-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#78464D]"
              >
                {/* Lado Esquerdo: texto institucional exato */}
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11.5px] font-medium leading-[1.35] tracking-[0.01em] text-[#78464D]/85 sm:text-[12px]">
                    Gestão de Tráfego Pago e Marketing por
                  </p>
                </div>

                {/* Centro: linha divisória vertical de 1px */}
                <span
                  aria-hidden="true"
                  className="h-9 w-px shrink-0 bg-[#78464D]/22"
                />

                {/* Lado Direito: logomarca oficial da Skale Marketing em destaque */}
                <div className="flex shrink-0 items-center justify-center pl-0.5">
                  <img
                    src={SKALE_LOGO_SRC}
                    alt="Skale Marketing"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="-my-2.5 h-[68px] w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-[74px]"
                  />
                </div>
              </a>
            </motion.footer>
          </div>
        </main>
      </div>
    </div>
  );
}
