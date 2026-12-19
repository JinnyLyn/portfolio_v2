import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useSiteTransition } from './SiteTransitionOverlay';

interface NavbarProps {
  onOpenContact: () => void;
  onOpenResume?: () => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  lang?: 'ko' | 'en';
  onToggleLang?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenContact,
  onOpenResume,
  onNavigate,
  activeSection,
  lang = 'ko',
  onToggleLang,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openExternal } = useSiteTransition();
  const isEn = lang === 'en';

  const navItems = [
    { id: 'projects', label: isEn ? 'Projects' : '프로젝트' },
    { id: 'about', label: isEn ? 'About' : '소개' },
    { id: 'timeline', label: isEn ? 'Timeline' : '이력' },
    { id: 'skills', label: isEn ? 'Skills' : '기술 스택' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#fafaf9]/90 backdrop-blur-md border-b border-black/[0.06]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="group flex items-baseline gap-2 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm"
        >
          <span className="font-bold text-[17px] tracking-tight text-neutral-950 group-hover:text-neutral-600 transition-colors">
            {isEn ? profileData.nameEn : profileData.nameKo}
          </span>
          <span className="hidden sm:inline text-xs font-mono text-neutral-400">
            {isEn ? profileData.nameKo : profileData.nameEn}
          </span>
        </a>

        {/* Zone 2: Minimal Text Navigation */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm ${
                  isActive
                    ? 'text-neutral-950 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-950 font-medium'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute left-0 right-0 -bottom-[2px] h-[1.5px] bg-neutral-950"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language, CV & Primary Contact Action */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {onToggleLang && (
            <button
              onClick={onToggleLang}
              className="px-2.5 py-1.5 text-xs font-mono font-medium text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm"
              title={isEn ? '한국어로 전환' : 'Switch to English'}
            >
              {isEn ? 'KO' : 'EN'}
            </button>
          )}
          {onOpenResume && (
            <button
              onClick={onOpenResume}
              className="px-3 py-1.5 text-xs font-medium text-neutral-800 border border-black/15 rounded-md hover:border-black/40 hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900"
              title={isEn ? 'Curriculum Vitae' : '이력서(CV) 보기'}
            >
              CV
            </button>
          )}
          <button
            onClick={onOpenContact}
            className="px-4 py-1.5 text-xs font-semibold bg-neutral-950 text-white rounded-md hover:bg-neutral-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900"
          >
            {isEn ? 'Contact' : '연락하기'}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          {onToggleLang && (
            <button
              onClick={onToggleLang}
              className="px-2 py-1 text-xs font-mono font-medium text-neutral-700 border border-black/12 rounded-md bg-white whitespace-nowrap shrink-0"
            >
              {isEn ? 'KO' : 'EN'}
            </button>
          )}
          <button
            onClick={onOpenContact}
            className="px-3 py-1.5 text-xs font-semibold bg-neutral-950 text-white rounded-md whitespace-nowrap shrink-0"
          >
            {isEn ? 'Contact' : '연락하기'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-neutral-800 hover:bg-black/5 rounded-md transition-colors cursor-pointer shrink-0"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-black/[0.06] bg-[#fafaf9] overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2.5 rounded-md text-sm transition-colors ${
                    activeSection === item.id
                      ? 'bg-neutral-900 text-white font-semibold'
                      : 'text-neutral-700 hover:bg-neutral-100 font-medium'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              {onOpenResume && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="text-left px-3 py-2.5 rounded-md text-sm font-medium text-neutral-700 hover:bg-neutral-100"
                >
                  {isEn ? 'Curriculum Vitae (CV)' : '이력서 (CV)'}
                </button>
              )}
              <div className="mt-2 pt-3 border-t border-black/[0.06] flex items-center justify-between px-3 text-xs text-neutral-500">
                <span className="font-mono">{profileData.email}</span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openExternal(profileData.github, 'GitHub · JinnyLyn');
                  }}
                  className="font-semibold text-neutral-900 flex items-center gap-0.5 cursor-pointer"
                >
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
