import React, { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../types';
import { showcaseProjects } from '../data/portfolioData';
import { useSiteTransition } from './SiteTransitionOverlay';

interface ProjectGridProps {
  onSelectProject: (project: ProjectItem) => void;
  lang?: 'ko' | 'en';
}

const renderStructuredDescription = (text: string) => {
  const lines = text.split('\n').filter(Boolean);
  return (
    <div className="space-y-1.5 text-[13px] leading-[1.6] text-neutral-700 whitespace-pre-line line-clamp-none">
      {lines.map((line, idx) => {
        const colonIdx = line.indexOf(':');
        if (colonIdx > 0 && colonIdx <= 10) {
          const label = line.slice(0, colonIdx);
          const body = line.slice(colonIdx + 1).trim();
          return (
            <p key={idx} className="break-keep">
              <span className="font-semibold text-neutral-950">{label}:</span>{' '}
              <span>{body}</span>
            </p>
          );
        }
        return (
          <p key={idx} className="break-keep">
            {line}
          </p>
        );
      })}
    </div>
  );
};

export const ProjectGrid: React.FC<ProjectGridProps> = ({ onSelectProject, lang = 'ko' }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'research' | 'project'>('all');
  const isEn = lang === 'en';
  const { openExternal } = useSiteTransition();

  const researchCount = showcaseProjects.filter((item) => item.category === 'research').length;
  const projectCount = showcaseProjects.filter((item) => item.category === 'project').length;

  const filteredProjects = showcaseProjects.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const showFeaturedSplit = activeCategory !== 'project' && filteredProjects.length > 0;
  const heroProject = showFeaturedSplit ? filteredProjects[0] : null;
  const gridProjects = showFeaturedSplit
    ? filteredProjects.length > 1
      ? filteredProjects.slice(1)
      : []
    : filteredProjects;

  return (
    <section id="projects" className="py-14 md:py-22 max-w-7xl mx-auto px-6 lg:px-12 border-t border-black/10">
      {/* Section Header with Category Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
        <div>
          <span className="text-xs font-mono tracking-widest uppercase text-neutral-500">
            Selected Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-neutral-950 mt-1 text-balance">
            {isEn ? 'Projects & Research' : '프로젝트 및 연구'}
          </h2>
        </div>

        {/* Underline Filter Tabs */}
        <div
          role="tablist"
          aria-label={isEn ? 'Filter projects' : '프로젝트 분류'}
          className="flex items-center gap-6 border-b border-black/10 text-[13px]"
        >
          {[
            {
              id: 'all' as const,
              label: isEn ? `All (${showcaseProjects.length})` : `전체 (${showcaseProjects.length})`,
            },
            {
              id: 'research' as const,
              label: isEn ? `Research (${researchCount})` : `연구 / 논문 (${researchCount})`,
            },
            {
              id: 'project' as const,
              label: isEn ? `Projects (${projectCount})` : `프로젝트 (${projectCount})`,
            },
          ].map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative pb-2.5 whitespace-nowrap transition-colors cursor-pointer tabular-nums focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 rounded-sm ${
                  isActive
                    ? 'text-neutral-950 font-semibold'
                    : 'text-neutral-500 hover:text-neutral-900 font-medium'
                }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-neutral-950" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Horizontal Split Card (Research / Thesis) */}
      {heroProject && (
        <article
          onClick={() => onSelectProject(heroProject)}
          className="group bg-white border border-black/[0.08] rounded-xl overflow-hidden cursor-pointer hover:border-black/25 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 mb-6"
        >
          {/* Unobstructed Image Frame */}
          <div className="lg:col-span-5 relative bg-neutral-100 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] overflow-hidden">
            {heroProject.image ? (
              <img
                src={heroProject.image}
                alt={isEn && heroProject.titleEn ? heroProject.titleEn : heroProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="w-full h-full bg-neutral-200" />
            )}
          </div>

          {/* Editorial Content Panel */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-neutral-500">
                <span>
                  {heroProject.category === 'research'
                    ? isEn
                      ? 'Academic Research · Approved Thesis'
                      : '학술 연구 · 승인 학부논문'
                    : isEn
                    ? 'Featured Project'
                    : '주요 프로젝트'}
                </span>
                <span className="tabular-nums">
                  {isEn && heroProject.periodEn ? heroProject.periodEn : heroProject.period} ·{' '}
                  {isEn && heroProject.roleEn ? heroProject.roleEn : heroProject.role}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl lg:text-[26px] font-medium text-neutral-950 tracking-tight leading-snug group-hover:text-neutral-700 transition-colors break-keep">
                {isEn && heroProject.titleEn ? heroProject.titleEn : heroProject.title}
              </h3>

              {renderStructuredDescription(
                isEn && heroProject.descriptionEn ? heroProject.descriptionEn : heroProject.description
              )}
            </div>

            {/* Key Metrics Row (clean tabular figures) + Footer */}
            <div className="space-y-5 pt-4 border-t border-black/[0.06]">
              {heroProject.stats && heroProject.stats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {heroProject.stats.map((stat, idx) => (
                    <div key={idx}>
                      <div className="text-[11px] font-mono text-neutral-500">
                        {isEn && stat.labelEn ? stat.labelEn : stat.label}
                      </div>
                      <div className="text-sm font-semibold font-mono tabular-nums text-neutral-950 mt-0.5">
                        {isEn && stat.valueEn ? stat.valueEn : stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs font-mono text-neutral-500">
                  {(isEn && heroProject.tagsEn ? heroProject.tagsEn : heroProject.tags).join(' · ')}
                </p>

                <div className="flex items-center gap-3 shrink-0">
                  {heroProject.externalLink && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openExternal(
                          heroProject.externalLink!,
                          isEn && heroProject.titleEn ? heroProject.titleEn : heroProject.title
                        );
                      }}
                      className="text-xs font-semibold text-neutral-700 hover:text-neutral-950 inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <span>{isEn ? 'Live Demo' : '배포 페이지'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <span className="text-xs font-semibold text-neutral-950 inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                    <span>{isEn ? 'Case Study' : '상세 보기'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* Balanced 3-Column Editorial Grid (Zero Orphan Cards) */}
      {gridProjects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gridProjects.map((project) => {
            const title = isEn && project.titleEn ? project.titleEn : project.title;
            const period = isEn && project.periodEn ? project.periodEn : project.period;
            const role = isEn && project.roleEn ? project.roleEn : project.role;
            const description =
              isEn && project.descriptionEn ? project.descriptionEn : project.description;
            const tags = isEn && project.tagsEn ? project.tagsEn : project.tags;

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group bg-white border border-black/[0.08] rounded-xl overflow-hidden cursor-pointer hover:border-black/25 transition-all duration-300 flex flex-col h-full"
              >
                {/* Unobstructed Top Image Frame */}
                <div className="aspect-[16/10] w-full bg-neutral-100 overflow-hidden shrink-0">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="w-full h-full bg-neutral-200" />
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
                      <span className="tabular-nums">{period}</span>
                      <span className="truncate">{role}</span>
                    </div>

                    <h3 className="text-lg font-medium text-neutral-950 tracking-tight leading-snug group-hover:text-neutral-700 transition-colors break-keep">
                      {title}
                    </h3>

                    {renderStructuredDescription(description)}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 border-t border-black/[0.06] flex items-center justify-between gap-3">
                    <p className="text-[11px] font-mono text-neutral-500 leading-relaxed">
                      {tags.join(' · ')}
                    </p>
                    <div className="flex items-center gap-2 shrink-0">
                      {project.externalLink && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openExternal(project.externalLink!, title);
                          }}
                          className="p-1.5 rounded-md text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 transition-colors cursor-pointer"
                          title={isEn ? 'Live Link' : '서비스 열기'}
                          aria-label={isEn ? `Open ${title}` : `${title} 열기`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <span className="p-1 text-neutral-900 group-hover:translate-x-0.5 transition-transform">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
