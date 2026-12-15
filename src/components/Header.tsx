import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Share2,
  Check,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  ArrowDown,
} from 'lucide-react';
import { BRAND_INFO } from '../data/content';
import { Language, TranslationContent } from '../data/translations';

interface HeaderProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  t: TranslationContent;
}

const LANGUAGE_OPTIONS: { code: Language; short: string; label: string }[] = [
  { code: 'pt', short: 'BR PT', label: 'Português' },
  { code: 'en', short: 'EN US', label: 'English' },
  { code: 'es', short: 'ES', label: 'Español' },
];

export const Header: React.FC<HeaderProps> = ({ language, onChangeLanguage, t }) => {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentLang = LANGUAGE_OPTIONS.find((l) => l.code === language) || LANGUAGE_OPTIONS[0];

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Easy Byz Creator | Software Sob Medida',
          text: 'Conheça as soluções digitais e aplicativos personalizados da Easy Byz Creator',
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const scrollToSection = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { label: t.nav.home, target: 'inicio' },
    { label: t.nav.about, target: 'quem-somos' },
    { label: t.nav.pillars, target: 'pilares' },
    { label: t.nav.solutions, target: 'solucoes' },
    { label: t.nav.leadership, target: 'lideranca' },
    { label: t.nav.partners, target: 'parceiros' },
    { label: t.nav.schools, target: 'escolas' },
    { label: t.nav.contact, target: 'contato' },
  ];

  return (
    <header id="inicio" className="relative w-full bg-[#FAF7F2]">
      {/* Rounded Hero Image Wrapper */}
      <div className="px-3.5 pt-3.5 sm:px-5 sm:pt-5">
        <div className="relative w-full">
          {/* Top Overlay Bar: Language Selector (Left) + Menu Button (Right) */}
          <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-3.5 pt-3.5 pb-6 bg-gradient-to-b from-black/75 via-black/30 to-transparent rounded-t-2xl">
            {/* Top Left: Language Switcher (BR PT / EN / ES) in warm orange */}
            <div className="relative" ref={langRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-label="Selecionar idioma"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#D98218] hover:bg-[#C47212] text-white font-bold text-[11px] tracking-wider uppercase shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{currentLang.short}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 mt-1.5 w-36 rounded-xl bg-[#FAF7F2] border border-[#D98218]/45 shadow-xl overflow-hidden py-1 z-40"
                  >
                    {LANGUAGE_OPTIONS.map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => {
                          onChangeLanguage(opt.code);
                          setLangOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                          language === opt.code
                            ? 'bg-[#D98218]/15 text-[#C97310]'
                            : 'text-[#3A2B22] hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[10px] opacity-75">{opt.short}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Top Right: White & Orange Menu Trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.menuButton}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1A1410]/85 hover:bg-[#1A1410] border border-[#D98218] text-white font-bold text-[11px] tracking-wider uppercase shadow-md backdrop-blur-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span className="text-white">{menuOpen ? t.nav.closeMenu : t.nav.menuButton}</span>
              {menuOpen ? (
                <X className="w-4 h-4 text-[#F5B747]" />
              ) : (
                <Menu className="w-4 h-4 text-[#F5B747]" />
              )}
            </button>
          </div>

          {/* Slide-down Navigation Drawer (White & Orange) */}
          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2 }}
                className="absolute top-14 right-3 left-3 z-40 rounded-2xl bg-white/95 backdrop-blur-md border border-[#D98218]/60 p-4 shadow-2xl"
              >
                <div className="grid grid-cols-2 gap-1.5">
                  {navItems.map((item) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => scrollToSection(item.target)}
                      className="text-left px-3 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide text-[#3A2B22] hover:text-[#D98218] hover:bg-[#FAF3E8] border border-transparent hover:border-[#D98218]/30 transition-all cursor-pointer truncate"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-[#E6DAC8] flex items-center justify-between gap-2">
                  <a
                    href={BRAND_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-lg bg-[#D98218] hover:bg-[#C47212] text-white font-bold text-xs uppercase tracking-wider text-center transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={BRAND_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-lg bg-[#FAF3E8] text-[#D98218] border border-[#D98218]/40 hover:bg-[#F3E8D4] font-bold text-xs uppercase tracking-wider text-center transition-colors"
                  >
                    Site Oficial
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Rounded Hero Image */}
          <div className="rounded-2xl overflow-hidden shadow-md border border-[#E5D9C8]">
            <img
              src="/images/showcase/post1.webp"
              alt="Easy Byz Creator — Software Sob Medida para o Seu Negócio"
              className="w-full h-auto block select-none"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Hero Action CTA + Social Links Bar */}
      <div className="px-4 py-6 bg-[#FAF7F2] border-b border-[#E5D9C8] flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => scrollToSection('solucoes')}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D98218] hover:bg-[#C47212] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-md shadow-[#D98218]/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
        >
          <span>{t.nav.ctaSolutions}</span>
          <ArrowDown className="w-4 h-4" />
        </button>

        {/* Complete Social Links Row (including YouTube) */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
          <a
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Easy Byz Creator"
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#3A2B22] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm"
          >
            <Instagram className="w-4 h-4" />
          </a>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Easy Byz Creator"
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#D98218] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm"
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <a
            href={BRAND_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Easy Byz Creator"
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#3A2B22] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm"
          >
            <Facebook className="w-4 h-4" />
          </a>

          <a
            href={BRAND_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube Easy Byz Creator"
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#3A2B22] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm"
          >
            <Youtube className="w-4 h-4" />
          </a>

          <a
            href={BRAND_INFO.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Site Oficial Easy Byz Creator"
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#3A2B22] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm"
          >
            <Globe className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={handleShare}
            aria-label={t.nav.shareLabel}
            className="w-10 h-10 rounded-full bg-white border border-[#E2D5C3] flex items-center justify-center text-[#3A2B22] hover:text-white hover:border-[#D98218] hover:bg-[#D98218] transition-all shadow-sm cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#D98218]" />
            ) : (
              <Share2 className="w-4 h-4" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-xs font-semibold text-[#C97310] bg-white border border-[#D98218]/40 px-3.5 py-1 rounded-full shadow-sm"
            >
              {t.nav.copiedToast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
