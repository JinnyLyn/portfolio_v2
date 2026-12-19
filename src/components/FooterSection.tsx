import React, { useState } from 'react';
import { Github, Mail, Phone, Copy, Check, FileText } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useSiteTransition } from './SiteTransitionOverlay';

interface FooterSectionProps {
  onOpenContact: () => void;
  onOpenResume?: () => void;
  lang?: 'ko' | 'en';
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenContact,
  onOpenResume,
  lang = 'ko',
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const isEn = lang === 'en';
  const { openExternal } = useSiteTransition();

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="w-full bg-[#121316] text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Info Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-10 border-b border-white/10 gap-3 text-xs font-mono text-neutral-400">
          <div>Portfolio 2026 · Jinseo Noh</div>
          <div className="text-white font-sans text-sm font-medium tracking-tight">
            {isEn ? 'Jinseo Noh / AI Security Researcher' : '노진서 / AI 보안 연구원'}
          </div>
          <div>Busan, KR</div>
        </div>

        {/* Center Call to Action */}
        <div className="py-20 md:py-24 flex flex-col items-center justify-center text-center space-y-6">
          <p className="text-xs font-mono tracking-widest uppercase text-neutral-400">
            {isEn ? 'Research & collaboration inquiries' : '보안 연구 및 협업 문의'}
          </p>

          <button
            onClick={onOpenContact}
            className="group relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-sm"
          >
            <span className="text-4xl sm:text-6xl md:text-7xl font-light tracking-tight text-white group-hover:text-neutral-300 transition-colors">
              Get in touch
            </span>
            <div className="h-[1.5px] w-0 group-hover:w-full bg-white transition-all duration-300 mx-auto mt-2" />
          </button>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-neutral-300">
            <button
              onClick={copyEmail}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-colors cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">{isEn ? 'Copied' : '복사 완료'}</span>
                </>
              ) : (
                <>
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{profileData.email}</span>
                  <Copy className="w-3 h-3 text-neutral-500" />
                </>
              )}
            </button>

            <a
              href={`tel:${profileData.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-400" />
              <span>{profileData.phone}</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} {isEn ? 'Jinseo Noh' : '노진서 (Jinseo Noh)'}</p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => openExternal(profileData.github, 'GitHub · JinnyLyn')}
              className="px-4 py-2 rounded-md border border-white/20 text-white hover:bg-white hover:text-black font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </button>

            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="px-4 py-2 rounded-md border border-white/20 text-white hover:bg-white hover:text-black font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>CV</span>
              </button>
            )}

            <button
              onClick={onOpenContact}
              className="px-4 py-2 rounded-md border border-white/20 text-white hover:bg-white hover:text-black font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{isEn ? 'Message' : '메시지'}</span>
            </button>
          </div>

          <div className="text-right hidden lg:block text-[11px] font-mono text-neutral-500">
            Adversarial ML & Systems Security
          </div>
        </div>
      </div>
    </footer>
  );
};
