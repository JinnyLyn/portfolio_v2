import React from 'react';
import { skillCategories, profileData } from '../data/portfolioData';
import { FileCode2, Cpu, Network, Terminal, GitBranch, Layers } from 'lucide-react';

interface TechStackSectionProps {
  lang?: 'ko' | 'en';
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ lang = 'ko' }) => {
  const isEn = lang === 'en';

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCode2':
        return <FileCode2 className="w-4 h-4 text-neutral-500" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4 text-neutral-500" />;
      case 'Network':
      case 'Wifi':
        return <Network className="w-4 h-4 text-neutral-500" />;
      case 'Terminal':
        return <Terminal className="w-4 h-4 text-neutral-500" />;
      case 'GitBranch':
        return <GitBranch className="w-4 h-4 text-neutral-500" />;
      default:
        return <Layers className="w-4 h-4 text-neutral-500" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 max-w-7xl mx-auto px-6 lg:px-12 border-t border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* Left Column: Heading */}
        <div className="lg:col-span-4">
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-500">
            Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-950 mt-1 text-balance">
            {isEn ? 'Tools & Domains' : '보안 기술 스택'}
          </h2>
          <p className="mt-3 text-sm text-neutral-600 leading-relaxed break-keep">
            {isEn
              ? 'Tools used for binary analysis, malware detection experiments, Linux workflows, and deployment.'
              : '바이너리 분석, 악성코드 탐지 실험, Linux 환경, 배포 자동화에 주로 사용하는 도구입니다.'}
          </p>
        </div>

        {/* Right Column: Clean Hairline Grid with Unboxed Tool Lists */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-black/10">
            {skillCategories.map((item, idx) => {
              const catName = isEn && item.categoryEn ? item.categoryEn : item.category;
              const desc = isEn && item.descriptionEn ? item.descriptionEn : item.description;
              const skillsList = isEn && item.skillsEn ? item.skillsEn : item.skills;
              const isLastOdd =
                idx === skillCategories.length - 1 && skillCategories.length % 2 === 1;

              return (
                <div
                  key={idx}
                  className={`py-6 border-b border-black/10 flex flex-col justify-between gap-4 ${
                    isLastOdd
                      ? 'sm:col-span-2 sm:flex-row sm:items-center sm:gap-8'
                      : 'sm:pr-8'
                  }`}
                >
                  <div className={isLastOdd ? 'space-y-1.5 sm:max-w-md' : 'space-y-2'}>
                    <div className="flex items-center gap-2.5">
                      {getIcon(item.iconName)}
                      <h3 className="text-base font-medium text-neutral-950 tracking-tight">
                        {catName}
                      </h3>
                    </div>
                    <p className="text-[13px] text-neutral-600 leading-relaxed break-keep">
                      {desc}
                    </p>
                  </div>

                  <p
                    className={`text-xs font-mono text-neutral-800 leading-relaxed ${
                      isLastOdd ? 'sm:text-right shrink-0' : ''
                    }`}
                  >
                    {skillsList.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quiet Self-Study & CTF Notes (No dark status banner) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
            {profileData.activities.map((act, idx) => {
              const title = isEn && act.titleEn ? act.titleEn : act.title;
              const description = isEn && act.descriptionEn ? act.descriptionEn : act.description;
              const tags = isEn && act.tagsEn ? act.tagsEn : act.tags;

              return (
                <div key={idx} className="space-y-1.5 sm:pr-8">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500">
                    {title}
                  </h4>
                  <p className="text-[13px] text-neutral-700 leading-relaxed break-keep">
                    {description}
                  </p>
                  <p className="text-xs font-mono text-neutral-500 pt-0.5">
                    {tags.join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
