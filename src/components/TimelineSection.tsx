import React, { useState } from 'react';
import { timelineItems } from '../data/portfolioData';
import { ChevronDown, Trophy, FileText, Briefcase, Flag, Terminal } from 'lucide-react';

interface TimelineSectionProps {
  lang?: 'ko' | 'en';
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({ lang = 'ko' }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const isEn = lang === 'en';

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getCategoryIcon = (category: string) => {
    if (category.includes('Award')) return <Trophy className="w-3.5 h-3.5 text-neutral-500" />;
    if (category.includes('Research')) return <FileText className="w-3.5 h-3.5 text-neutral-500" />;
    if (category.includes('Work')) return <Briefcase className="w-3.5 h-3.5 text-neutral-500" />;
    if (category.includes('Hackathon') || category.includes('pwn')) {
      return <Flag className="w-3.5 h-3.5 text-neutral-500" />;
    }
    return <Terminal className="w-3.5 h-3.5 text-neutral-500" />;
  };

  return (
    <section id="timeline" className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-12 border-t border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            Timeline
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-950 mt-1 text-balance">
            {isEn ? 'Track Record' : '주요 성과 및 연구 이력'}
          </h2>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed break-keep">
            {isEn
              ? 'Thesis work, hackathons, work experience, and CTF participation. Select any row for details.'
              : '논문, 해커톤, 근무 이력, CTF 활동 기록입니다. 각 항목을 클릭하면 상세 내용을 볼 수 있습니다.'}
          </p>
        </div>

        {/* Right Column: Clean Editorial Accordion Table */}
        <div className="lg:col-span-8 divide-y divide-black/10 border-t border-b border-black/10 lg:border-t-0 lg:border-b-0">
          {timelineItems.map((item) => {
            const isExpanded = expandedId === item.id;
            const title = isEn && item.titleEn ? item.titleEn : item.title;
            const subtitle = isEn && item.subtitleEn ? item.subtitleEn : item.subtitle;
            const details = isEn && item.detailsEn ? item.detailsEn : item.details;
            const category = isEn && item.categoryEn ? item.categoryEn : item.category;

            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left flex items-baseline justify-between gap-4 group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-1 shrink-0">{getCategoryIcon(item.category)}</span>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-[17px] font-normal text-neutral-900 group-hover:text-black tracking-tight break-keep">
                        {title}
                      </h3>
                      {subtitle && (
                        <p className="text-xs text-neutral-500 font-mono mt-0.5 break-keep">
                          {subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs sm:text-sm font-mono tabular-nums text-neutral-600">
                      {isEn && item.yearEn ? item.yearEn : item.year}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-neutral-950' : ''
                      }`}
                    />
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-3.5 pt-3 pl-7 border-t border-black/[0.06] text-xs sm:text-sm text-neutral-700 leading-relaxed space-y-2.5">
                    <p className="break-keep">{details}</p>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-neutral-500">
                      <span>{isEn ? 'Domain:' : '분야:'}</span>
                      {item.id === 't-5' ? (
                        <>
                          <span className="px-2 py-0.5 rounded bg-neutral-200/70 text-neutral-800">
                            pwn
                          </span>
                          <span className="px-2 py-0.5 rounded bg-neutral-200/70 text-neutral-800">
                            rev
                          </span>
                        </>
                      ) : (
                        <span className="text-neutral-700">{category}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
