import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { workspaceDesk, profileData } from '../data/portfolioData';

interface NarrativeSectionProps {
  onOpenContact: () => void;
  lang?: 'ko' | 'en';
}

export const NarrativeSection: React.FC<NarrativeSectionProps> = ({ onOpenContact, lang = 'ko' }) => {
  const isEn = lang === 'en';

  return (
    <section id="about" className="py-20 md:py-28 max-w-7xl mx-auto px-6 lg:px-12 border-t border-black/10">
      {/* 1. Refined, Minimal About Header */}
      <div className="max-w-5xl mb-12 md:mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3 block">
          {isEn ? 'About' : '소개'}
        </span>
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-neutral-950 tracking-tight leading-snug text-balance">
          {isEn ? (
            <span>Researching system vulnerabilities and adversarial AI security.</span>
          ) : (
            <span>시스템 취약점 분석과 적대적 AI 보안을 연구합니다.</span>
          )}
        </h2>
      </div>

      {/* 2. Main 2-Column Grid (Direct Match to Max Pratt About Page) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: CV Items (Clients / Hard skills / Soft skills / Languages) */}
        <div className="lg:col-span-4 space-y-10">
          {/* Key Research & Domains */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              {isEn ? 'Key Research & Projects:' : '주요 연구 및 프로젝트:'}
            </p>
            <div className="space-y-1 text-sm text-neutral-800">
              <p className="font-light">Adversarial ML Transformer (KICS '26)</p>
              <p className="font-light">SoftBank Hackathon '26 (Team Diamond)</p>
              <p className="font-light">DocenTalk AI Docent (Hackathon Winner)</p>
              <p className="font-light">BUFS Camchat CI/CD Architecture</p>
            </div>
          </div>

          {/* Hard Skills */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              {isEn ? 'Hard skills:' : '전문 기술 (Hard skills):'}
            </p>
            <div className="space-y-1 text-sm text-neutral-800">
              <p className="font-light">Python (PyTorch, TensorFlow v2, Pwntools)</p>
              <p className="font-light">Reverse Engineering (IDA Pro, Ghidra)</p>
              <p className="font-light">Binary Exploitation (GDB, Pwndbg)</p>
              <p className="font-light">C/C++ Systems & Kernel Internals</p>
              <p className="font-light">Linux Daily Driver & Bash Scripting</p>
              <p className="font-light">Network Protocols & Traffic Analysis</p>
              <p className="font-light">Git & Automated CI/CD Pipelines</p>
            </div>
          </div>

          {/* Soft Skills */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              {isEn ? 'Soft skills:' : '역량 및 협업 (Soft skills):'}
            </p>
            <div className="space-y-1 text-sm text-neutral-800">
              <p className="font-light">{isEn ? 'Team Supervision (20–25 Members, ByteDance SV)' : '인력 지침 및 팀 관리 (20~25명 규모 SV)'}</p>
              <p className="font-light">{isEn ? 'Academic Research Writing (1st Author)' : '학술 논문 집필 (제1저자 KICS)'}</p>
              <p className="font-light">{isEn ? 'Vulnerability Root Cause Analysis' : '취약점 근본 원인 분석'}</p>
              <p className="font-light">{isEn ? 'Incident Response & Collaboration' : '사고 대응 및 협업'}</p>
              <p className="font-light">{isEn ? 'Problem-solving (CTF)' : '문제 해결 (CTF)'}</p>
            </div>
          </div>

          {/* Languages & Test Scores */}
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
              {isEn ? 'Languages & Scores:' : '구사 언어 및 공인 성적:'}
            </p>
            <div className="space-y-1 text-sm text-neutral-800">
              <p className="font-light">{isEn ? 'Korean – Native' : '한국어 – 원어민 (Native)'}</p>
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-light">{isEn ? 'English – Fluent & Technical' : '영어 – 실무 및 논문 독해'}</p>
                <span className="font-mono text-xs tabular-nums font-semibold text-neutral-900">
                  TOEIC 980
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative Story + Photo + Structured Row Items */}
        <div className="lg:col-span-8 space-y-12">
          {/* Subheading (Passion for Design / Security) */}
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-light text-neutral-900 tracking-tight leading-snug">
              {isEn ? (
                <>
                  Background & Research Focus
                </>
              ) : (
                <>
                  연구 배경 및 관심 분야
                </>
              )}
            </h2>

            {/* Narrative Paragraphs */}
            <div className="space-y-5 text-neutral-700 text-sm sm:text-base leading-[1.8] font-light break-keep">
              {isEn ? (
                <>
                  <p>
                    I am an undergraduate majoring in Smart Convergence Security at Busan University of Foreign Studies, focusing on adversarial robustness in malware detection models and Linux/binary vulnerability analysis.
                  </p>
                  <p>
                    As first author, I completed an approved undergraduate thesis and presented at the KICS 2026 Summer Conference comparing BiLSTM and Transformer robustness under API injection noise. Two follow-up studies are currently in progress.
                  </p>
                  <p>
                    On the engineering side, I led development for DocenTalk (real-time voice AI docent, 2026 Startup Idea Hackathon Excellence Award) and completed the SoftBank Hackathon 2026 offline preliminary round with Team Diamond. Previously, I worked as a Korean data preprocessing team supervisor at ByteDance (Sep 2022 – Jan 2023), overseeing 20–25 remote workers, auditing task logs, and documenting root-cause analyses (RCA).
                  </p>
                  <p>
                    Outside coursework, I solve reverse engineering and pwnable challenges on Hack The Box, TryHackMe, DreamHack, and CTF competitions.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    부산외국어대학교 스마트융합보안전공 학부생입니다. 적대적 노이즈 환경에서 AI 악성코드 탐지 모델의 탐지율이 떨어지는 문제와 리눅스 시스템·바이너리 취약점 분석에 집중하고 있습니다.
                  </p>
                  <p>
                    제1저자로 API 시퀀스 기반 악성코드 탐지 모델의 강건성 비교 논문을 작성해 학부논문 승인 및 KICS 2026 하계종합학술발표회 발표를 마쳤습니다. 현재 후속 연구 2건을 진행 중입니다.
                  </p>
                  <p>
                    실시간 음성 안내 서비스 「도슨톡」(개발 총괄, 창업 해커톤 우수상)을 구현해 배포했고, SoftBank Hackathon 2026 오프라인 예선에 Team Diamond로 참여했습니다. 이전에는 ByteDance 한국인 데이터 전처리 팀 SV(2022.09–2023.01)로 20~25명 규모 원격 팀의 작업 로그 검수와 오류 원인 분석(RCA)을 맡았습니다.
                  </p>
                  <p>
                    별도로 Hack The Box, TryHackMe, DreamHack과 CTF에 참여하며 리버싱·포너블 문제를 풀고 있습니다.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* About Photo (Matches Rectangle 1949 in Webflow Template) */}
          <div className="w-full rounded-2xl overflow-hidden border border-black/10 shadow-xs group">
            <img
              src={workspaceDesk}
              alt="Jinseo Noh Security Research Environment & Daily Workspace"
              className="w-full h-auto aspect-16/9 object-cover object-center group-hover:scale-102 transition-transform duration-700 ease-out"
            />
            <div className="p-4 bg-neutral-50 border-t border-black/5 flex items-center justify-between text-xs font-mono text-neutral-500">
              <span>Security Research Environment & Virtual Sandbox Lab</span>
              <span>Busan, South Korea</span>
            </div>
          </div>

          {/* Action Button to Open Contact Drawer */}
          <div className="pt-2">
            <button
              onClick={onOpenContact}
              className="px-6 py-3 rounded-md text-xs font-semibold bg-neutral-950 text-white hover:bg-neutral-800 transition-colors cursor-pointer inline-flex items-center gap-2"
            >
              <span>{isEn ? 'Get in Touch' : '문의 및 연락하기'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 3. Structured Row Sections (Education / Approach / Awards & Recognitions) */}
          <div className="pt-8 space-y-12 border-t border-black/10">
            {/* Education Rows */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  {isEn ? 'Education:' : '학력 및 전공:'}
                </span>
              </div>
              <div className="md:col-span-9 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-black/5">
                  <p className="text-sm font-semibold text-neutral-900">
                    {isEn ? 'B.S. in Smart Convergence Security' : '부산외국어대학교 스마트융합보안전공'}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-neutral-500">
                    {isEn ? 'BUFS · Mar 2024 – Aug 2028 (Expected) · GPA 3.61' : '학사 과정 · 2024.03 – 2028.08 (졸업 예정) · 평점 3.61'}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 pb-3 border-b border-black/5">
                  <p className="text-sm font-semibold text-neutral-900">
                    {isEn ? 'Cybersecurity & Adversarial ML Research' : '적대적 AI 보안 및 악성코드 탐지 학부연구'}
                  </p>
                  <p className="text-xs font-mono tabular-nums text-neutral-500">
                    {isEn ? 'Undergraduate Research Lab (2025 – 2026)' : '제1저자 논문 연구 (2025 – 2026)'}
                  </p>
                </div>
              </div>
            </div>

            {/* Approach Rows */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  {isEn ? 'Approach:' : '연구 및 분석 접근법:'}
                </span>
              </div>
              <div className="md:col-span-9 space-y-6">
                <div className="pb-4 border-b border-black/5 space-y-1.5">
                  <p className="text-sm font-semibold text-neutral-900">
                    {isEn ? 'Static & Dynamic Reverse Engineering' : '정적 및 동적 리버스 엔지니어링'}
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    {isEn
                      ? 'Disassemble and decompile binaries with IDA Pro, Ghidra, and GDB to inspect call graphs and identify stack/heap vulnerabilities.'
                      : 'IDA Pro, Ghidra, GDB로 바이너리를 디스어셈블·디컴파일해 함수 호출 구조와 스택/힙 취약점을 분석합니다.'}
                  </p>
                </div>

                <div className="pb-4 border-b border-black/5 space-y-1.5">
                  <p className="text-sm font-semibold text-neutral-900">
                    {isEn ? 'Binary Exploitation' : '바이너리 익스플로잇 실습'}
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    {isEn
                      ? 'Practice buffer overflow, format string bugs, ROP chains, and canary/ASLR bypasses in isolated lab environments.'
                      : '버퍼 오버플로우, 포맷 스트링 취약점과 ROP, 카나리/ASLR 우회 기법을 격리 환경에서 실습합니다.'}
                  </p>
                </div>

                <div className="pb-4 border-b border-black/5 space-y-1.5">
                  <p className="text-sm font-semibold text-neutral-900">
                    {isEn ? 'Adversarial AI & Malware Analysis' : '적대적 AI 및 악성코드 분석'}
                  </p>
                  <p className="text-xs text-neutral-600 leading-relaxed font-light">
                    {isEn
                      ? 'Trace syscalls and API sequences in isolated sandboxes and measure detector degradation under adversarial noise injection.'
                      : '가상 샌드박스에서 시스템 콜과 API 시퀀스를 추적하고, 노이즈 주입 시 탐지 모델의 성능 변화를 측정합니다.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Awards & Experience Rows */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-3">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  {isEn ? 'Awards & Experience' : '수상 및 주요 경력'}
                </span>
              </div>
              <div className="md:col-span-9 space-y-3">
                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'SoftBank Hackathon 2026 Preliminary Round (Team Diamond · Certificate of Completion)' : 'SoftBank Hackathon 2026 오프라인 예선 참가 및 수료 (Team Diamond · 참여 확인증)'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">2026. 10</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'KICS 2026 Summer Conference Presentation (1st Author)' : 'KICS 2026 하계종합학술발표회 논문 발표 (제1저자)'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">2026</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'Approved Undergraduate Research Thesis (1st Author)' : '부산외국어대학교 스마트융합보안전공 승인 학부논문 (제1저자)'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">2026</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'Startup Idea Hackathon Excellence Award (DocenTalk, Team Maruvis CTO)' : '창업 아이디어 해커톤 경진대회 우수상 (도슨톡, 팀 마루비스 CTO)'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">2026</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'ByteDance Korean Data Preprocessing Team Supervisor (20–25 Members)' : 'ByteDance 한국인 데이터 전처리 팀 SV (20~25명 규모)'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">{isEn ? 'Sep 2022 – Jan 2023' : '2022.09 – 2023.01'}</span>
                </div>

                <div className="flex items-center justify-between gap-4 py-2 border-b border-black/5">
                  <span className="text-sm font-medium text-neutral-900">
                    {isEn ? 'CTF (pwn, rev) · Hack The Box · TryHackMe · DreamHack' : 'CTF (pwn, rev) · Hack The Box · TryHackMe · DreamHack'}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-neutral-500 shrink-0">2024 – 2026</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
