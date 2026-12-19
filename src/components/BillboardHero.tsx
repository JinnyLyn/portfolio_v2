import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, FileText } from 'lucide-react';
import { profileData } from '../data/portfolioData';
import { useSiteTransition } from './SiteTransitionOverlay';

interface BillboardHeroProps {
  onOpenContact: () => void;
  onOpenResume?: () => void;
  onExploreProjects: () => void;
  lang: 'ko' | 'en';
  onToggleLang?: () => void;
}

export const BillboardHero: React.FC<BillboardHeroProps> = ({
  onOpenContact,
  onOpenResume,
  onExploreProjects,
  lang,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const { openExternal } = useSiteTransition();

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const isEn = lang === 'en';

  return (
    <section id="hero" className="pt-10 pb-16 md:pt-16 md:pb-24 max-w-7xl mx-auto px-6 lg:px-12">
      {/* Quiet Editorial Top Rule */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-3.5 mb-12 text-xs font-mono text-neutral-500">
        <span>
          {isEn
            ? 'Busan, KR · Smart Convergence Security (BUFS)'
            : '부산외국어대학교 스마트융합보안전공'}
        </span>
        <span className="tabular-nums">
          {isEn ? 'Updated 2026. 12' : '최종 업데이트 2026. 12'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Summary & Hairline Fact Sheet */}
        <div className="lg:col-span-4 flex flex-col space-y-8 order-2 lg:order-1 pt-1">
          <div className="space-y-4 text-neutral-700 text-sm leading-[1.75] break-keep">
            {isEn ? (
              <>
                <p>
                  I study binary reverse engineering (IDA Pro, GDB) and adversarial machine learning, practicing vulnerability analysis on Hack The Box, TryHackMe, and CTF competitions.
                </p>
                <p>
                  First author of &ldquo;A Study on the Robustness Comparison of Deep Learning-based Malware Detection Systems using API Sequence Analysis,&rdquo; approved as an undergraduate thesis and presented at KICS 2026 (two follow-up studies in progress).
                </p>
                <p>
                  Built DocenTalk as Lead Developer/CTO (Startup Hackathon Excellence Award), completed the SoftBank Hackathon 2026 offline preliminary round, and supervised a 20–25 member data preprocessing team at ByteDance (Sep 2022 – Jan 2023).
                </p>
              </>
            ) : (
              <>
                <p>
                  바이너리 리버싱(IDA Pro, GDB)과 적대적 머신러닝(Adversarial ML)을 공부하고, Hack The Box·TryHackMe·CTF에서 취약점 분석 문제를 풉니다.
                </p>
                <p>
                  제1저자로 적대적 API 주입 환경에서 BiLSTM과 Transformer 악성코드 탐지 모델의 강건성을 비교한 논문을 KICS 2026에서 발표했습니다(학부논문 승인 완료, 후속 연구 2건 진행 중).
                </p>
                <p>
                  실시간 음성 도슨트 「도슨톡」 개발 총괄(창업 해커톤 우수상), SoftBank Hackathon 2026 오프라인 예선 참가, ByteDance 한국인 데이터 전처리 팀 SV(2022.09–2023.01)를 맡았습니다.
                </p>
              </>
            )}
          </div>

          {/* Hairline Contact Table */}
          <dl className="border-t border-b border-black/10 divide-y divide-black/[0.05] text-xs text-neutral-700">
            <div className="flex items-center justify-between py-2.5 gap-3">
              <dt className="font-semibold text-neutral-900 shrink-0">{isEn ? 'Email' : '이메일'}</dt>
              <dd>
                <button
                  onClick={() => copyToClipboard(profileData.email, 'email')}
                  className="font-mono text-neutral-800 hover:text-black flex items-center gap-1.5 group transition-colors cursor-pointer"
                  title="Click to copy"
                >
                  <span>{profileData.email}</span>
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black" />
                  )}
                </button>
              </dd>
            </div>

            <div className="flex items-center justify-between py-2.5 gap-3">
              <dt className="font-semibold text-neutral-900 shrink-0">{isEn ? 'Phone' : '연락처'}</dt>
              <dd>
                <button
                  onClick={() => copyToClipboard(profileData.phone, 'phone')}
                  className="font-mono tabular-nums text-neutral-800 hover:text-black flex items-center gap-1.5 group transition-colors cursor-pointer"
                  title="Click to copy"
                >
                  <span>{profileData.phone}</span>
                  {copiedPhone ? (
                    <Check className="w-3.5 h-3.5 text-emerald-700" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black" />
                  )}
                </button>
              </dd>
            </div>

            <div className="flex items-center justify-between py-2.5 gap-3">
              <dt className="font-semibold text-neutral-900 shrink-0">GitHub</dt>
              <dd>
                <button
                  onClick={() => openExternal(profileData.github, 'GitHub · JinnyLyn')}
                  className="font-mono text-neutral-800 hover:text-black flex items-center gap-1 group transition-colors cursor-pointer"
                >
                  <span>github.com/JinnyLyn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400 group-hover:text-black" />
                </button>
              </dd>
            </div>

            <div className="flex items-center justify-between py-2.5 gap-3">
              <dt className="font-semibold text-neutral-900 shrink-0">{isEn ? 'English' : '어학'}</dt>
              <dd className="font-mono tabular-nums text-neutral-900 font-medium">TOEIC 980</dd>
            </div>

            <div className="flex items-start justify-between py-2.5 gap-3">
              <dt className="font-semibold text-neutral-900 shrink-0">{isEn ? 'Education' : '학력'}</dt>
              <dd className="text-right text-neutral-800 tabular-nums">
                {isEn ? 'Mar 2024 – Aug 2028 (Exp.) · GPA 3.61' : '2024.03 – 2028.08 (예정) · GPA 3.61'}
              </dd>
            </div>
          </dl>

          {/* Action Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={onOpenContact}
              className="px-4 py-2.5 rounded-md text-xs font-semibold bg-neutral-950 text-white hover:bg-neutral-800 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>{isEn ? 'Get in touch' : '연락하기'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="px-4 py-2.5 rounded-md text-xs font-semibold border border-black/15 bg-white text-neutral-900 hover:border-black/40 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5 text-neutral-500" />
                <span>{isEn ? 'View CV' : '이력서 (CV)'}</span>
              </button>
            )}
            <button
              onClick={onExploreProjects}
              className="px-2 py-2.5 text-xs font-medium text-neutral-600 hover:text-neutral-950 underline underline-offset-4 decoration-black/20 hover:decoration-black/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isEn ? 'Selected Works' : '연구·프로젝트'}
            </button>
          </div>
        </div>

        {/* Right Column: Editorial Display Headline */}
        <div className="lg:col-span-8 order-1 lg:order-2 flex flex-col justify-center space-y-8">
          <div className="space-y-5">
            <h1 className="text-4xl sm:text-6xl xl:text-[68px] font-light tracking-[-0.03em] text-neutral-950 leading-[1.06] text-balance">
              {isEn ? (
                <>
                  AI Security Researcher
                  <br />
                  <span className="font-serif italic font-normal text-neutral-900">Jinseo Noh</span>
                </>
              ) : (
                <>
                  AI 보안 연구원{' '}
                  <span className="font-medium text-neutral-950">노진서</span>
                </>
              )}
            </h1>

            <p className="text-lg sm:text-2xl font-light text-neutral-600 tracking-tight leading-snug">
              {isEn ? (
                <>
                  Adversarial ML <span className="text-neutral-300">/</span> Systems Security{' '}
                  <span className="text-neutral-300">/</span> Malware Robustness
                </>
              ) : (
                <>
                  적대적 머신러닝 <span className="text-neutral-300">/</span> 시스템 보안{' '}
                  <span className="text-neutral-300">/</span> 악성코드 강건성
                </>
              )}
            </p>
          </div>

          {/* Concise Research Statement */}
          <div className="pt-6 border-t border-black/10">
            <p className="text-lg sm:text-xl lg:text-[22px] text-neutral-800 font-light leading-[1.6] max-w-2xl break-keep">
              {isEn ? (
                <>
                  Evaluating evasion attacks on{' '}
                  <span className="font-serif italic font-normal text-neutral-950">
                    deep learning malware detectors
                  </span>{' '}
                  and analyzing binary vulnerabilities in Linux environments.
                </>
              ) : (
                <>
                  딥러닝 악성코드 탐지 모델에 대한 회피 공격을 실험하고, Linux 환경의 바이너리 취약점을 분석합니다.
                </>
              )}
            </p>
          </div>

          {/* Unboxed Credential Summary Line (Zero-Pill) */}
          <p className="text-xs font-mono text-neutral-500 leading-relaxed pt-1 break-keep">
            {isEn ? (
              <>
                KICS 2026 (1st Author) · Approved Thesis · DocenTalk (CTO) · IDA Pro / Binary Ninja / GDB ·{' '}
                <span className="whitespace-nowrap">CTF (pwn, rev)</span>
              </>
            ) : (
              <>
                KICS 2026 (제1저자) · 승인 학부논문 · 도슨톡 개발 총괄 · IDA Pro / Binary Ninja / GDB ·{' '}
                <span className="whitespace-nowrap">CTF (pwn, rev)</span>
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
};
