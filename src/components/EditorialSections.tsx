import React from 'react';
import { Lightbulb, Sparkles, Quote, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO } from '../data/content';
import { TranslationContent } from '../data/translations';

interface EditorialSectionsProps {
  t: TranslationContent;
}

const FlourishDivider: React.FC = () => (
  <div className="flex items-center justify-center gap-3 my-3" aria-hidden="true">
    <span className="h-px w-12 bg-[#D98218]/40" />
    <svg viewBox="0 0 36 10" className="w-8 h-2.5" fill="none">
      <path
        d="M2 5C7 1 12 9 18 5C24 1 29 9 34 5"
        stroke="#D98218"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
    <span className="h-px w-12 bg-[#D98218]/40" />
  </div>
);

interface ActionButtonProps {
  href: string;
  line1: string;
  line2: string;
  variant?: 'orange' | 'brown';
}

const CenteredTwoLineButton: React.FC<ActionButtonProps> = ({
  href,
  line1,
  line2,
  variant = 'orange',
}) => {
  const variantClasses =
    variant === 'brown'
      ? 'bg-[#2A1F18] hover:bg-[#3A2B22] text-[#F5B747] border border-[#D98218]/60 shadow-[#2A1F18]/25'
      : 'bg-[#D98218] hover:bg-[#C47212] text-white shadow-[#D98218]/25';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative w-full py-3.5 px-10 rounded-xl font-extrabold text-xs sm:text-[13px] uppercase tracking-wider flex items-center justify-center shadow-md hover:scale-[1.01] active:scale-[0.98] transition-all text-center ${variantClasses}`}
    >
      <span className="text-center leading-snug">
        <span className="block">{line1}</span>
        <span className="block">{line2}</span>
      </span>
      <ArrowUpRight className="w-4 h-4 shrink-0 absolute right-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </a>
  );
};

export const EditorialSections: React.FC<EditorialSectionsProps> = ({ t }) => {
  return (
    <div className="w-full bg-[#FAF7F2] text-[#3A2B22]">
      {/* 1. QUEM SOMOS + NOSSOS PILARES */}
      <section
        id="quem-somos"
        className="px-4 sm:px-6 py-9 bg-[#FAF7F2] text-center"
      >
        <h2 className="font-script text-[40px] sm:text-[46px] text-[#3A2B22] leading-tight">
          {t.whoWeAre.title}
        </h2>
        <FlourishDivider />

        <p className="mt-4 text-[14px] sm:text-[15px] text-[#4A372D] leading-[1.7]">
          {t.whoWeAre.p1}
        </p>

        {/* Quote Card */}
        <div className="my-6 rounded-2xl bg-[#F2ECE1] border border-[#E2D5C1] p-5 shadow-sm">
          <div className="flex justify-center mb-2">
            <Quote className="w-6 h-6 text-[#D98218] fill-[#D98218]/25" />
          </div>
          <p className="text-[14px] sm:text-[15px] italic text-[#3A2B22] leading-[1.65] font-medium">
            {t.whoWeAre.quote}
          </p>
        </div>

        <p className="text-[14px] sm:text-[15px] text-[#4A372D] leading-[1.7]">
          {t.whoWeAre.p2}
        </p>

        {/* NOSSOS PILARES — 2 cards per row */}
        <div id="pilares" className="mt-10 pt-8 border-t border-[#E5D9C8]">
          <h2 className="font-script text-[40px] sm:text-[46px] text-[#3A2B22] leading-tight">
            {t.pillars.title}
          </h2>
          <FlourishDivider />

          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3.5 text-left">
            {t.pillars.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white border border-[#E5D9C8] p-3 sm:p-4 shadow-sm flex flex-col"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#D98218]/12 border border-[#D98218]/30 flex items-center justify-center mb-2">
                  <Lightbulb className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D98218]" />
                </div>
                <h3 className="text-[12.5px] sm:text-[14px] font-bold text-[#C97310] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11.5px] sm:text-[13px] text-[#4A372D] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Strategic Action Button 1 (After Pillars) */}
          <div className="mt-6">
            <CenteredTwoLineButton
              href={t.ctas.pillarsUrl}
              line1={t.ctas.pillarsLine1}
              line2={t.ctas.pillarsLine2}
            />
          </div>
        </div>
      </section>

      {/* 2. ROUNDED IMAGE: 4 PAÍSES / SOFTWARE SOB MEDIDA PARA NEGÓCIOS REAIS */}
      <div className="px-4 sm:px-6 bg-[#FAF7F2]">
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
          <img
            src="/images/showcase/about-photo.webp"
            alt="Easy Byz Creator — Software Sob Medida Para Negócios Reais em 4 Países"
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* 3. STORYTELLING TEXT BLOCK 1 */}
      <section className="px-4 sm:px-6 py-8 bg-[#FAF7F2]">
        <p className="text-[14px] sm:text-[15px] font-semibold text-[#3A2B22] leading-[1.7] text-center">
          {t.storyOne.lead}
        </p>

        <p className="mt-3.5 text-[14px] sm:text-[15px] text-[#4A372D] leading-[1.7] text-center">
          {t.storyOne.body}
        </p>

        <div className="mt-5 space-y-3">
          {t.storyOne.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white border border-[#E5D9C8] p-3.5 flex items-start gap-2.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#D98218] shrink-0 mt-1" />
              <p className="text-[13.5px] sm:text-[14px] text-[#4A372D] leading-relaxed">
                <strong className="text-[#C97310] font-bold">{item.title}</strong>{' '}
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-[#F2ECE1] border border-[#E2D5C1] p-4 sm:p-5 text-center shadow-sm">
          <p className="text-[13.5px] sm:text-[14px] italic text-[#3A2B22] leading-relaxed font-medium">
            {t.storyOne.quote}
          </p>
        </div>

        {/* Strategic Action Button (Before Solutions Showcase) */}
        <div className="mt-6">
          <CenteredTwoLineButton
            href={t.ctas.productsUrl}
            line1={t.ctas.productsLine1}
            line2={t.ctas.productsLine2}
            variant="brown"
          />
        </div>
      </section>

      {/* 4. THREE ROUNDED IMAGES WITH STRATEGIC ACTION BUTTONS BETWEEN THEM */}
      <section id="solucoes" className="w-full bg-[#FAF7F2] px-4 sm:px-6 flex flex-col">
        {/* Image 1: Easy Kioski POS */}
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
          <img
            src="/images/showcase/post2.webp"
            alt="Conheça o Easy Kioski POS"
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Break & CTA 2: Quero o EASY KIOSKI para o meu negócio */}
        <div className="py-5">
          <CenteredTwoLineButton
            href={t.ctas.kioskiUrl}
            line1={t.ctas.kioskiLine1}
            line2={t.ctas.kioskiLine2}
          />
        </div>

        {/* Image 2: Feiras de Rua e Food Trucks */}
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
          <img
            src="/images/showcase/post3.webp"
            alt="Feito para Feiras de Rua e Food Trucks"
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Break & CTA 3: Preciso de um sistema de auto atendimento para o meu negócio */}
        <div className="py-5">
          <CenteredTwoLineButton
            href={t.ctas.eventsUrl}
            line1={t.ctas.eventsLine1}
            line2={t.ctas.eventsLine2}
          />
        </div>

        {/* Image 3: Atuação Global */}
        <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
          <img
            src="/images/showcase/post4.webp"
            alt="Atuação Global Para Negócios Locais"
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 5. STORYTELLING TEXT BLOCK 2 + STRATEGIC HIRE CTA */}
      <section className="px-4 sm:px-6 py-8 bg-[#FAF7F2]">
        <p className="text-[14px] sm:text-[15px] font-semibold text-[#3A2B22] leading-[1.7] text-center">
          {t.storyTwo.lead}
        </p>

        <p className="mt-3.5 text-[14px] sm:text-[15px] text-[#4A372D] leading-[1.7] text-center">
          {t.storyTwo.body}
        </p>

        <div className="mt-5 space-y-3">
          {t.storyTwo.highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white border border-[#E5D9C8] p-3.5 flex items-start gap-2.5 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#D98218] shrink-0 mt-1" />
              <p className="text-[13.5px] sm:text-[14px] text-[#4A372D] leading-relaxed">
                <strong className="text-[#C97310] font-bold">{item.title}</strong>{' '}
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Strategic CTA Card 4 */}
        <div className="mt-6 rounded-2xl bg-[#F2ECE1] border border-[#D98218]/35 p-4 sm:p-5 text-center shadow-sm">
          <p className="text-[15px] sm:text-[17px] font-bold text-[#3A2B22] mb-3.5 leading-snug">
            <span className="block">{t.ctas.contractTitleLine1}</span>
            <span className="block">{t.ctas.contractTitleLine2}</span>
          </p>
          <CenteredTwoLineButton
            href={t.ctas.contractUrl}
            line1={t.ctas.contractLine1}
            line2={t.ctas.contractLine2}
          />
          <a
            href={BRAND_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-1.5 text-[11.5px] font-bold text-[#C97310] hover:text-[#3A2B22] transition-colors"
          >
            <span>{t.ctas.contractSecondary}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* 6. ROUNDED FOUNDER IMAGE + BODY STARTING DIRECTLY AT THE QUOTE BOX */}
      <section id="lideranca" className="w-full bg-[#FAF7F2]">
        <div className="px-4 sm:px-6">
          <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
            <img
              src="/images/showcase/showcase-bottom.webp"
              alt="Patrícia Guimarães (Pati) — Fundadora Easy Byz Creator"
              className="w-full h-auto block"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-[#FAF7F2] text-[#3A2B22] px-4 sm:px-6 py-8">
          <div className="rounded-xl bg-[#F2ECE1] border border-[#E2D6C3] p-4 sm:p-5 text-center shadow-sm">
            <div className="flex justify-center mb-1.5">
              <Quote className="w-5 h-5 text-[#D98218] fill-[#D98218]/25" />
            </div>
            <p className="text-[14px] sm:text-[15px] italic text-[#3A2B22] leading-[1.65] font-medium">
              {t.leadership.quote}
            </p>
          </div>

          <div className="mt-5 space-y-4 text-[14px] sm:text-[15px] text-[#4A372D] leading-[1.7] text-center">
            <p>{t.leadership.p1}</p>
            <p>{t.leadership.p2}</p>
          </div>

          <div className="mt-7 pt-2 text-center">
            <div className="font-script text-[34px] sm:text-[38px] text-[#3A2B22] leading-snug">
              {t.leadership.signatureName}
            </div>
            <div className="mt-1 text-[10px] font-extrabold tracking-[0.16em] text-[#C97310] uppercase">
              {t.leadership.signatureRole}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
