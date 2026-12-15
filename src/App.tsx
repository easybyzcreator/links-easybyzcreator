/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { EditorialSections } from './components/EditorialSections';
import { PartnersSection } from './components/PartnersSection';
import { SchoolPartnershipSection } from './components/SchoolPartnershipSection';
import { Footer } from './components/Footer';
import { Language, TRANSLATIONS } from './data/translations';

export default function App() {
  const [language, setLanguage] = useState<Language>('pt');
  const t = TRANSLATIONS[language];

  return (
    <div className="min-h-screen bg-[#EFE8DC] text-[#3A2B22] relative selection:bg-[#D98218] selection:text-white font-sans py-0 sm:py-6 md:py-10">
      {/* Subtle warm ambient glow on desktop outer frame */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[600px] bg-[#D98218]/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[650px] h-[500px] bg-[#C67D19]/8 rounded-full blur-[150px]" />
      </div>

      {/* Main Centered Container (Light Cream Surface) */}
      <main className="relative z-10 w-full max-w-[520px] mx-auto min-h-screen sm:min-h-0 rounded-none sm:rounded-[32px] bg-[#FAF7F2] sm:border sm:border-[#E2D6C3] sm:shadow-[0_20px_60px_-18px_rgba(58,43,34,0.18)] flex flex-col justify-between overflow-hidden">
        <div className="w-full">
          {/* 1. Top Hero (post1 image + PT/EN/ES switcher + white/orange Menu + Social links w/ YouTube) */}
          <Header language={language} onChangeLanguage={setLanguage} t={t} />

          {/* 2. Quem Somos + Nossos Pilares + Showcase Images + Story Copy + Liderança & Propósito */}
          <EditorialSections t={t} />

          {/* 3. Highlighted Partners Block */}
          <PartnersSection t={t} />

          {/* 4. School & Mentor Partnerships Block */}
          <SchoolPartnershipSection t={t} />
        </div>

        {/* 5. Footer */}
        <Footer t={t} />
      </main>
    </div>
  );
}
