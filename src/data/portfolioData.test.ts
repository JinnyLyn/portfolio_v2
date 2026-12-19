import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '../..');

function readProjectFile(relPath: string): string {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

const filesToAudit = [
  'index.html',
  'metadata.json',
  'src/data/portfolioData.ts',
  'src/components/BillboardHero.tsx',
  'src/components/ProjectGrid.tsx',
  'src/components/NarrativeSection.tsx',
  'src/components/TimelineSection.tsx',
  'src/components/TechStackSection.tsx',
  'src/components/FooterSection.tsx',
  'src/components/ProjectModal.tsx',
  'src/components/ResumeModal.tsx',
  'src/components/FullWidthBanner.tsx',
];

const forbiddenPatterns = [
  '달성했으며',
  '달성했습니다',
  '달성하였으며',
  '증명해왔습니다',
  '입증 기록',
  '실증했습니다',
  '실증하였으며',
  '길을 걷고 있습니다',
  '탄탄한 기본기를 확립',
  '활발히 전개',
  '이론 연구에 머무르지 않고',
  '실무적 분석 감각을 일상적으로 단련',
  '전문 툴체인',
  '실무 분석 및 연구에 투입 가능한',
  '정밀 식별',
  '집요한',
  '체계적',
  '철저한',
  'demonstrated',
  /\bproved\b/i,
  'cultivated',
  'rigorous',
  'actively sharpen',
  'continuously refining',
  'operational command',
  'selective entrant',
  'always driven to dive deeper',
  'formulated collaborative exploit chains',
  'Adversarial Robustness Proof',
  'validate real-world exploitability',
  '2021 – 2026',
  '30인',
  '30 Members',
  '30-member',
  '30명',
  '3개월',
  '3 Months',
  '향후 등수',
  'rankings and profiles to be linked',
  'Built for GitHub repository & Vercel deployment',
  'ctf-study-blog',
  '여백 메커니즘',
  'Blank Mechanism',
  'sub-800ms',
];

test('no forbidden AI-slop phrases or stale facts remain in app files', () => {
  const hits: string[] = [];

  for (const relPath of filesToAudit) {
    const content = readProjectFile(relPath);
    const lower = content.toLowerCase();
    for (const pattern of forbiddenPatterns) {
      const matched =
        typeof pattern === 'string'
          ? lower.includes(pattern.toLowerCase())
          : pattern.test(content);
      if (matched) {
        hits.push(`${relPath}: matched "${pattern}"`);
      }
    }
  }

  assert.deepEqual(hits, [], `Found forbidden/stale phrases:\n${hits.join('\n')}`);
});

test('showcaseProjects contains exactly 4 real user works and timelineItems has no t-6', () => {
  const dataFile = readProjectFile('src/data/portfolioData.ts');
  const idMatches = [
    ...dataFile.matchAll(/^\s{4}id:\s*'([^']+)'/gm),
  ].map((m) => m[1]);

  const projectIds = idMatches.filter((id) => !id.startsWith('t-'));
  const timelineIds = idMatches.filter((id) => id.startsWith('t-'));

  assert.deepEqual(projectIds, [
    'kics-research',
    'docentalk-hackathon',
    'bufs-camchat',
    'softbank-hackathon-2026',
  ]);
  assert.equal(projectIds.length, 4);

  assert.ok(!timelineIds.includes('t-6'), 't-6 third-party platform entry should be removed');
  assert.ok(timelineIds.includes('t-5'), 't-5 CTF entry should remain');
  assert.ok(dataFile.includes("category: 'pwn, rev'"));
});

test('required factual corrections and tags are present across data and UI', () => {
  const dataFile = readProjectFile('src/data/portfolioData.ts');
  const heroFile = readProjectFile('src/components/BillboardHero.tsx');
  const narrativeFile = readProjectFile('src/components/NarrativeSection.tsx');
  const resumeFile = readProjectFile('src/components/ResumeModal.tsx');

  // Education dates & GPA
  assert.ok(dataFile.includes('2024.03 – 2028.08 (졸업 예정)'));
  assert.ok(dataFile.includes('Mar 2024 – Aug 2028 (Expected)'));
  assert.ok(dataFile.includes('3.61'));
  assert.ok(narrativeFile.includes('2024.03 – 2028.08 (졸업 예정)'));
  assert.ok(narrativeFile.includes('Mar 2024 – Aug 2028 (Expected)'));

  // ByteDance dates & team size
  assert.ok(dataFile.includes('2022.09 – 2023.01'));
  assert.ok(dataFile.includes('Sep 2022 – Jan 2023'));
  assert.ok(dataFile.includes('20~25명 규모'));
  assert.ok(dataFile.includes('20–25 members') || dataFile.includes('20–25 Members'));
  assert.ok(resumeFile.includes('2022.09 – 2023.01'));
  assert.ok(resumeFile.includes('Sep 2022 – Jan 2023'));

  // Last updated
  assert.ok(heroFile.includes('2026. 12'));
  assert.ok(!heroFile.includes('2026. 10'));

  // Updated tags
  assert.ok(dataFile.includes('적대적 강건성 평가'));
  assert.ok(dataFile.includes('Adversarial Robustness Eval'));
  assert.ok(dataFile.includes("'gpt-4o-mini'"));
  assert.ok(dataFile.includes("'Vercel'"));

  // Renamed About subsection header
  assert.ok(narrativeFile.includes('수상 및 주요 경력'));
  assert.ok(narrativeFile.includes('Awards & Experience'));
});

test('ProjectGrid fixes single-item filter bug and renders full descriptions', () => {
  const gridFile = readProjectFile('src/components/ProjectGrid.tsx');
  assert.ok(!gridFile.includes('line-clamp-2'), 'ProjectGrid should not use line-clamp-2');
  assert.ok(gridFile.includes('line-clamp-none'));
  assert.ok(gridFile.includes('whitespace-pre-line'));
  assert.ok(gridFile.includes('showcaseProjects.length'));
  assert.ok(
    !gridFile.includes(': showcaseProjects.slice(1)'),
    'ProjectGrid must not fall back to showcaseProjects.slice(1) when filtered to 1 item'
  );
  assert.ok(gridFile.includes('md:grid-cols-3'));
});

test('third-party platform ownership & UI hygiene checks', () => {
  const footerFile = readProjectFile('src/components/FooterSection.tsx');
  const heroFile = readProjectFile('src/components/BillboardHero.tsx');
  const techFile = readProjectFile('src/components/TechStackSection.tsx');
  const timelineFile = readProjectFile('src/components/TimelineSection.tsx');

  assert.ok(!footerFile.includes('dreamhack.io'), 'Footer should not link to dreamhack.io');
  assert.ok(!heroFile.includes('animate-pulse'), 'Hero should not include pulsing status dot');
  assert.ok(!techFile.includes('animate-pulse'), 'TechStack should not include pulsing dot');
  assert.ok(!techFile.includes('Status: Active & Ongoing'), 'TechStack should not include fake status ticker');
  assert.ok(timelineFile.includes("item.id === 't-5'"), 'Timeline should render pwn/rev tags on t-5');
  assert.ok(!timelineFile.includes("item.id === 't-6'"), 'Timeline should not reference removed t-6');
});

