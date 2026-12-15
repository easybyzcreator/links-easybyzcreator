import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import {
  GraduationCap,
  ArrowUpRight,
  Percent,
  Smartphone,
  Award,
  CheckCircle2,
} from 'lucide-react';
import { TranslationContent } from '../data/translations';

interface SchoolPartnershipSectionProps {
  t: TranslationContent;
}

export const SchoolPartnershipSection: React.FC<SchoolPartnershipSectionProps> = ({ t }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const translateY = useTransform(smoothProgress, [0, 1], [-14, 14]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.98, 1.015, 0.98]);

  return (
    <section
      id="escolas"
      className="py-8 px-4 bg-[#FAF7F2] border-t border-[#E5D9C8]"
      ref={containerRef}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative rounded-3xl bg-[#F3ECE1] border border-[#D98218]/35 p-4 sm:p-5 shadow-sm overflow-hidden"
      >
        {/* Header metadata */}
        <div className="flex items-center justify-between mb-2.5 text-[11px] font-bold uppercase tracking-widest text-[#D98218]">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-[#D98218]" />
            <span>{t.schools.kicker}</span>
          </div>
          <span className="text-[#6B5447] font-semibold text-[10px]">
            {t.schools.badge}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-[13px] sm:text-[14.5px] font-extrabold uppercase tracking-wide text-[#3A2B22] font-heading leading-snug mb-2.5">
          {t.schools.titleStart}{' '}
          <span className="text-[#D98218]">{t.schools.titleHighlight}</span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-[13.5px] text-[#4A372D] leading-relaxed mb-4 bg-white p-3.5 rounded-xl border border-[#E5D9C8]">
          {t.schools.description}
        </p>

        {/* Image + 4 floating callouts */}
        <div className="relative mb-5 pt-3 pb-2">
          <div className="absolute inset-0 max-w-sm mx-auto bg-gradient-to-tr from-[#D98218]/12 via-transparent to-[#F5B747]/15 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            style={{
              y: translateY,
              scale,
            }}
            className="relative will-change-transform flex justify-center items-center"
          >
            <a
              href={t.schools.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative w-full rounded-2xl overflow-visible group cursor-pointer"
              title="Easy Byz - Parceria com Escolas e Mentores"
            >
              <div className="relative z-10 flex justify-center items-center px-1">
                <img
                  src="/images/sections/school-partnership.png"
                  alt="Aluna e aplicativo Web App Easy Byz de confeitaria e gastronomia"
                  className="w-auto h-auto max-h-[460px] sm:max-h-[520px] max-w-full object-contain drop-shadow-[0_14px_26px_rgba(58,43,34,0.22)] transform group-hover:scale-[1.01] transition-transform duration-500"
                />
              </div>

              {/* TAG 1: 10% Comissão (Superior Direita) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
                className="absolute top-2 sm:top-5 right-0 sm:right-1 z-20 pointer-events-auto"
              >
                <div className="bg-white/95 backdrop-blur-md border border-[#E2D5C1] p-2 sm:p-2.5 rounded-2xl shadow-lg flex items-center gap-2 sm:gap-2.5 max-w-[155px] sm:max-w-[215px]">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#D98218]/15 text-[#D98218] flex items-center justify-center shrink-0 border border-[#D98218]/30">
                    <Percent className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs font-extrabold text-[#3A2B22] leading-tight block">
                      {t.schools.tag1Title}
                    </span>
                    <p className="text-[8px] sm:text-[10px] text-[#5C473B] leading-tight mt-0.5">
                      {t.schools.tag1Desc}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* TAG 2: Web App PWA (Superior Esquerda) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                className="absolute top-2 sm:top-5 left-0 sm:left-1 z-20 pointer-events-auto"
              >
                <div className="bg-white/95 backdrop-blur-md border border-[#E2D5C1] p-2 sm:p-2.5 rounded-2xl shadow-lg flex items-center gap-2 sm:gap-2.5 max-w-[155px] sm:max-w-[220px]">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#D98218]/15 text-[#D98218] flex items-center justify-center shrink-0 border border-[#D98218]/30">
                    <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs font-extrabold text-[#3A2B22] leading-tight block">
                      {t.schools.tag2Title}
                    </span>
                    <p className="text-[8px] sm:text-[10px] text-[#5C473B] leading-tight mt-0.5">
                      {t.schools.tag2Desc}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* TAG 3: Chancela Oficial (Inferior Esquerda) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.8 }}
                className="absolute bottom-24 sm:bottom-28 left-0 sm:left-1 z-20 pointer-events-auto"
              >
                <div className="bg-white/95 backdrop-blur-md border border-[#E2D5C1] p-2 sm:p-2.5 rounded-2xl shadow-lg flex items-center gap-2 sm:gap-2.5 max-w-[155px] sm:max-w-[215px]">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#D98218]/15 text-[#D98218] flex items-center justify-center shrink-0 border border-[#D98218]/30">
                    <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs font-extrabold text-[#3A2B22] leading-tight block">
                      {t.schools.tag3Title}
                    </span>
                    <p className="text-[8px] sm:text-[10px] text-[#5C473B] leading-tight mt-0.5">
                      {t.schools.tag3Desc}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* TAG 4: 0% Taxa Abusiva (Inferior Direita) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 1.3 }}
                className="absolute bottom-2 sm:bottom-5 right-0 sm:right-1 z-20 pointer-events-auto"
              >
                <div className="bg-white/95 backdrop-blur-md border border-[#E2D5C1] p-2 sm:p-2.5 rounded-2xl shadow-lg flex items-center gap-2 sm:gap-2.5 max-w-[185px] sm:max-w-[260px]">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#D98218]/15 border border-[#D98218]/30 text-[#D98218] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs font-extrabold text-[#3A2B22] leading-tight block">
                      {t.schools.tag4Title}
                    </span>
                    <p className="text-[8px] sm:text-[10px] text-[#5C473B] leading-tight mt-0.5 font-medium">
                      {t.schools.tag4Desc}
                    </p>
                    <p className="text-[7.5px] sm:text-[9.5px] text-[#C97310] font-bold leading-tight mt-0.5">
                      {t.schools.tag4Extra}
                    </p>
                  </div>
                </div>
              </motion.div>
            </a>
          </motion.div>
        </div>

        {/* Main CTA -> Directs to Pati's WhatsApp +1 803 888 9018 with pre-filled school partnership message */}
        <a
          href={t.schools.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-full py-3.5 px-10 rounded-xl font-heading font-extrabold text-xs sm:text-[13px] text-white uppercase tracking-wider bg-[#D98218] hover:bg-[#C47212] shadow-md shadow-[#D98218]/25 transition-all duration-200 active:scale-95 text-center"
        >
          <span className="text-center leading-snug">
            <span className="block">{t.schools.ctaLine1}</span>
            <span className="block">{t.schools.ctaLine2}</span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-white shrink-0 absolute right-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </motion.div>
    </section>
  );
};
