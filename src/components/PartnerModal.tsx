import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ExternalLink, MessageCircle } from 'lucide-react';
import { Partner } from '../types';
import { TranslationContent } from '../data/translations';

interface PartnerModalProps {
  partner: Partner | null;
  onClose: () => void;
  t: TranslationContent;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ partner, onClose, t }) => {
  if (!partner) return null;

  const isWhatsapp = partner.url.includes('wa.me') || partner.url.includes('whatsapp');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#2C2018]/75 backdrop-blur-sm"
        />

        {/* Modal Dialog Card */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 16 }}
          transition={{ type: 'spring', damping: 26, stiffness: 320 }}
          className="relative w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-3xl bg-[#FAF7F2] border border-[#D98218]/45 p-5 sm:p-6 shadow-2xl z-10"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-[#EFE7DA] hover:bg-[#E2D5C1] text-[#3A2B22] transition-colors cursor-pointer"
            aria-label={t.partners.modalBack}
          >
            <X className="w-4 h-4" />
          </button>

          {/* Quiet Header Kicker */}
          <div className="flex items-center gap-1.5 text-[#D98218] text-[10px] font-bold uppercase tracking-widest mb-4">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{t.partners.modalBadge}</span>
          </div>

          {/* Large Logo Poster Container */}
          <div className="relative w-full aspect-square max-w-[200px] mx-auto rounded-2xl bg-white border border-[#E5D9C8] p-4 flex items-center justify-center shadow-sm mb-4">
            <img
              src={partner.logoUrl}
              alt={`${partner.name} logo`}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Content: Title & Full Category Subtitle */}
          <div className="text-center mb-5">
            <h3 className="font-heading font-extrabold text-lg sm:text-xl text-[#3A2B22] tracking-tight leading-snug">
              {partner.name}
            </h3>

            <p className="text-xs sm:text-sm text-[#C97310] font-semibold mt-1.5 leading-relaxed">
              {partner.category}
            </p>

            {partner.tagline && (
              <p className="text-xs sm:text-[13px] text-[#4A372D] mt-2.5 leading-relaxed whitespace-pre-line">
                {partner.tagline}
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-2">
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-[#D98218] hover:bg-[#C47212] text-white font-extrabold text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-md shadow-[#D98218]/25 hover:scale-[1.01] active:scale-[0.98] transition-all text-center"
            >
              <span>
                {partner.buttonText ||
                  (isWhatsapp ? t.partners.modalWhatsapp : t.partners.modalWebsite)}
              </span>
              {isWhatsapp ? (
                <MessageCircle className="w-4 h-4 shrink-0" />
              ) : (
                <ExternalLink className="w-4 h-4 shrink-0" />
              )}
            </a>

            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 px-4 rounded-xl bg-[#EFE7DA] hover:bg-[#E5D9C8] text-[#4A372D] hover:text-[#3A2B22] font-semibold text-xs transition-colors cursor-pointer"
            >
              {t.partners.modalBack}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
