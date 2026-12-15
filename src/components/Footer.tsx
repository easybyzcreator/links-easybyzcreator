import React from 'react';
import { motion } from 'motion/react';
import { ChevronUp, Instagram, Facebook, Youtube, Globe, MessageCircle } from 'lucide-react';
import { BRAND_INFO } from '../data/content';
import { TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent;
}

export const Footer: React.FC<FooterProps> = ({ t }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contato"
      className="pt-8 pb-12 px-4 bg-[#2A1F18] border-t border-[#D98218]/30 flex flex-col items-center text-center text-[#F5EFE6]"
    >
      {/* Scroll to Top Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={scrollToTop}
        aria-label={t.footer.backToTop}
        className="w-9 h-9 rounded-full bg-[#3A2B22] border border-[#E09F3E]/35 flex items-center justify-center text-[#F5EFE6] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all mb-6 cursor-pointer"
      >
        <ChevronUp className="w-4 h-4" />
      </motion.button>

      {/* Social Links Footer Row (including YouTube) */}
      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F5B747] mb-3.5">
        {t.footer.socialHeading}
      </p>

      <div className="flex items-center justify-center gap-3 flex-wrap mb-7">
        <a
          href={BRAND_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram Easy Byz Creator"
          className="w-10 h-10 rounded-full bg-[#3A2B22] border border-[#E09F3E]/30 flex items-center justify-center text-[#F5EFE6] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all"
        >
          <Instagram className="w-4 h-4" />
        </a>

        <a
          href={BRAND_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Easy Byz Creator"
          className="w-10 h-10 rounded-full bg-[#3A2B22] border border-[#E09F3E]/30 flex items-center justify-center text-[#F5B747] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all"
        >
          <MessageCircle className="w-4 h-4" />
        </a>

        <a
          href={BRAND_INFO.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook Easy Byz Creator"
          className="w-10 h-10 rounded-full bg-[#3A2B22] border border-[#E09F3E]/30 flex items-center justify-center text-[#F5EFE6] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all"
        >
          <Facebook className="w-4 h-4" />
        </a>

        <a
          href={BRAND_INFO.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube Easy Byz Creator"
          className="w-10 h-10 rounded-full bg-[#3A2B22] border border-[#E09F3E]/30 flex items-center justify-center text-[#F5EFE6] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all"
        >
          <Youtube className="w-4 h-4" />
        </a>

        <a
          href={BRAND_INFO.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Site Oficial Easy Byz Creator"
          className="w-10 h-10 rounded-full bg-[#3A2B22] border border-[#E09F3E]/30 flex items-center justify-center text-[#F5EFE6] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all"
        >
          <Globe className="w-4 h-4" />
        </a>
      </div>

      {/* Developed By Link with Pure White Official Logo */}
      <a
        href={BRAND_INFO.websiteUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col items-center justify-center transition-all"
      >
        <span className="text-[10px] tracking-[0.25em] text-[#D7CCC0] uppercase font-semibold mb-3 group-hover:text-[#F5B747] transition-colors">
          {t.footer.developedBy}
        </span>

        <div className="w-[105px] h-[105px] sm:w-[120px] sm:h-[120px] transition-transform group-hover:scale-105 flex items-center justify-center">
          <img
            src={BRAND_INFO.footerLogoUrl}
            alt="Easy Byz Creator"
            className="w-full h-full object-contain brightness-0 invert drop-shadow-md transition-all"
            referrerPolicy="no-referrer"
          />
        </div>
      </a>

      <p className="text-[10px] text-[#C5B8AA] mt-6">
        © {new Date().getFullYear()} {t.footer.rights}
      </p>
    </footer>
  );
};
