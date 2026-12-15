import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Handshake, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PARTNERS } from '../data/content';
import { Partner } from '../types';
import { PartnerModal } from './PartnerModal';
import { TranslationContent } from '../data/translations';

interface PartnersSectionProps {
  t: TranslationContent;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({ t }) => {
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const handleCardClick = (partner: Partner) => {
    setSelectedPartner(partner);
  };

  return (
    <section id="parceiros" className="py-8 px-4 bg-[#FAF7F2] border-t border-[#E5D9C8]">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#D98218]/12 border border-[#D98218]/30 flex items-center justify-center shrink-0">
            <Handshake className="w-4 h-4 text-[#D98218]" />
          </div>
          <div>
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#3A2B22] font-heading">
              {t.partners.title}
            </h2>
            <p className="text-[11px] text-[#6B5447] font-medium">
              {t.partners.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Unified 3-Column Responsive Grid */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {PARTNERS.map((partner, index) => (
          <motion.div
            key={partner.id}
            onClick={() => handleCardClick(partner)}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * index, duration: 0.3 }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="group flex flex-col justify-between p-2.5 rounded-2xl bg-white hover:bg-[#FDFBF7] border border-[#E5D9C8] hover:border-[#D98218] transition-all duration-200 shadow-sm hover:shadow-md relative overflow-hidden cursor-pointer"
          >
            {/* Top Image / Logo Poster Container */}
            <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-white border border-[#EFE7DB] p-1.5 flex items-center justify-center mb-2.5">
              <img
                src={partner.logoUrl}
                alt={`${partner.name} logo`}
                className={`w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ${
                  partner.id === 'miria-paula'
                    ? 'scale-125'
                    : partner.id === 'geeprint' || partner.id === 'val-nutri'
                    ? 'scale-115'
                    : partner.id === 'biizhub'
                    ? 'scale-100'
                    : partner.id === 'andreia-cakes' ||
                      partner.id === 'alem-da-marca' ||
                      partner.id === 'astrine' ||
                      partner.id === 'l3-marketing' ||
                      partner.id === 'simpmais' ||
                      partner.id === 'grafike' ||
                      partner.id === 'fabrine-fernandes'
                    ? 'scale-110'
                    : 'scale-105'
                }`}
              />
              <div className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#FAF7F2] border border-[#D98218]/60 flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-3 h-3 text-[#D98218]" />
              </div>
            </div>

            {/* Title and 3-line Subtitle */}
            <div className="w-full text-center mb-2.5 flex-1 flex flex-col justify-start items-center">
              <h3 className="font-heading font-extrabold text-[11px] sm:text-xs text-[#3A2B22] group-hover:text-[#D98218] transition-colors leading-tight line-clamp-1 w-full text-center">
                {partner.name}
              </h3>

              <p className="text-[9px] sm:text-[9.5px] text-[#C97310] font-semibold mt-1 leading-snug line-clamp-3 min-h-[38px] w-full text-center">
                {partner.category}
              </p>
            </div>

            {/* Action Button */}
            <div className="w-full py-1.5 px-2 rounded-full bg-[#F3ECE1] border border-[#E2D5C1] group-hover:border-[#D98218] group-hover:bg-[#D98218] group-hover:text-white flex items-center justify-center gap-1 text-[9px] font-bold uppercase tracking-wider text-[#3A2B22] transition-all whitespace-nowrap">
              <span className="truncate">{t.partners.viewDetails}</span>
              <ArrowUpRight className="w-2.5 h-2.5 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Partner Details Modal */}
      <PartnerModal
        partner={selectedPartner}
        onClose={() => setSelectedPartner(null)}
        t={t}
      />
    </section>
  );
};
