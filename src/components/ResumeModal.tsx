import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Download, ExternalLink, Mail, Phone, Github, Award, CheckCircle2, BookOpen } from 'lucide-react';
import { profileData, showcaseProjects, timelineItems, skillCategories } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: 'ko' | 'en';
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, lang = 'ko' }) => {
  const isEn = lang === 'en';

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-pointer print:hidden"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="relative w-full max-w-4xl max-h-[92vh] bg-white rounded-2xl shadow-2xl z-10 flex flex-col overflow-hidden my-auto border border-black/10 print:max-h-none print:shadow-none print:border-none print:rounded-none"
        >
          {/* Header Controls (Hidden on print) */}
          <div className="p-4 sm:px-6 bg-neutral-900 text-white flex items-center justify-between shrink-0 print:hidden">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <h2 className="text-sm font-semibold tracking-tight">
                {isEn ? 'Curriculum Vitae (CV) Preview' : '공식 이력서(CV) 미리보기'}
              </h2>
              <span className="text-xs font-mono text-neutral-400 hidden sm:inline">
                · A4 Print & PDF Ready
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="px-3.5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-neutral-950 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isEn ? 'Print / Save as PDF' : '인쇄 및 PDF 저장'}</span>
              </button>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Body */}
          <div id="printable-resume" className="p-6 sm:p-10 md:p-12 overflow-y-auto space-y-8 bg-white text-neutral-900 font-sans print:p-0 print:overflow-visible">
            {/* CV Header: Candidate Name, Target Role, Contact Facts */}
            <div className="border-b border-black/15 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <div>
                  <h1 className="text-3xl font-bold tracking-tight text-neutral-950 font-serif">
                    {profileData.nameKo} <span className="font-sans font-light text-xl text-neutral-600">/ {profileData.nameEn}</span>
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-emerald-800 mt-1">
                    {isEn ? profileData.targetRoleEn : profileData.targetRole}
                  </p>
                </div>

                <div className="text-xs font-mono text-neutral-600 space-y-1 sm:text-right">
                  <p className="flex items-center sm:justify-end gap-1.5">
                    <Mail className="w-3 h-3 text-neutral-400" />
                    <a href={`mailto:${profileData.email}`} className="hover:underline">{profileData.email}</a>
                  </p>
                  <p className="flex items-center sm:justify-end gap-1.5">
                    <Phone className="w-3 h-3 text-neutral-400" />
                    <span>{profileData.phone}</span>
                  </p>
                  <p className="flex items-center sm:justify-end gap-1.5">
                    <Github className="w-3 h-3 text-neutral-400" />
                    <a href={profileData.github} target="_blank" rel="noreferrer" className="hover:underline">github.com/JinnyLyn</a>
                  </p>
                </div>
              </div>

              {/* Education & Language Tag strip */}
              <div className="mt-4 pt-3 border-t border-black/5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-700">
                <div>
                  <span className="font-semibold text-neutral-900">
                    {isEn ? (profileData.education.schoolEn || profileData.education.school) : profileData.education.school}
                  </span>
                  <span className="text-neutral-500 ml-1.5">
                    {isEn
                      ? `${profileData.education.majorEn || profileData.education.major} · ${profileData.education.periodEn} · GPA ${profileData.education.gpa}`
                      : `${profileData.education.major} · ${profileData.education.period} · 평점 ${profileData.education.gpa}`}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                    TOEIC 980
                  </span>
                  <span className="text-neutral-400">·</span>
                  <span className="text-neutral-600">
                    {isEn ? 'Korean (Native) / English (Technical & Business)' : '한국어 (원어민) / 영어 (실무·논문 독해)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Section 1: Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                {isEn ? 'Summary' : '요약'}
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-800 leading-relaxed">
                {isEn ? (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>Adversarial ML Research:</strong> First author of an approved undergraduate thesis and KICS 2026 paper comparing BiLSTM and Transformer malware detectors under up to 50% API injection noise (Transformer F1 0.94, ASR 9.2% vs BiLSTM F1 0.40, ASR 74.4%). Two follow-up studies in progress.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>Systems & Binary Security:</strong> Static/dynamic binary analysis and pwnable practice with IDA Pro, Binary Ninja, Ghidra, GDB/Pwndbg, and Pwntools on Linux. Active on Hack The Box, TryHackMe, DreamHack, and CTFs.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>Projects & Experience:</strong> Lead Developer/CTO of DocenTalk (2026 Startup Idea Hackathon Excellence Award), SoftBank Hackathon 2026 offline preliminary round (Team Diamond), and ByteDance Korean data preprocessing team Supervisor (Sep 2022 – Jan 2023, 20–25 members).</span>
                    </li>
                  </>
                ) : (
                  <>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>적대적 머신러닝 연구:</strong> API 시퀀스 기반 악성코드 탐지 모델에 최대 50% 노이즈 API를 주입해 Transformer(F1 0.94, ASR 9.2%)와 BiLSTM(F1 0.40, ASR 74.4%)을 비교한 논문으로 학부논문 승인 및 KICS 2026 하계종합학술발표회 발표(제1저자, 후속 연구 2건 진행 중).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>시스템 및 바이너리 보안:</strong> Linux 환경에서 IDA Pro, Binary Ninja, Ghidra, GDB/Pwndbg, Pwntools로 바이너리 정적·동적 분석 및 취약점 문제를 풀이(Hack The Box, TryHackMe, DreamHack, CTF).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-700 font-bold">•</span>
                      <span><strong>프로젝트 및 근무 경력:</strong> 도슨톡 개발 총괄(2026 창업 해커톤 우수상, 국제신문 보도), SoftBank Hackathon 2026 오프라인 예선 참가 및 수료(Team Diamond), ByteDance 한국인 데이터 전처리 팀 SV(2022.09–2023.01, 20~25명 규모).</span>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Section 2: Research & Publications */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                {isEn ? 'Research & Academic Publications' : '학술 연구 및 논문'}
              </h2>
              <div className="p-4 rounded-xl bg-neutral-50 border border-black/5 space-y-2 text-xs sm:text-sm">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-semibold text-neutral-950">
                    {isEn
                      ? profileData.research.titleEn
                      : profileData.research.title}
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 shrink-0">{isEn ? 'Jun 2026' : '2026. 06'}</span>
                </div>
                <p className="text-xs text-neutral-600 font-mono">
                  {isEn ? (
                    <><strong>Authors:</strong> Jinseo Noh (First Author), Jungsoo Rhee* (Corresponding Author, BUFS)</>
                  ) : (
                    <><strong>저자:</strong> 노진서 (제1저자), 이정수* (교신저자, 부산외국어대학교)</>
                  )}
                </p>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {isEn
                    ? 'Problem: Dynamic API sequence malware detectors drop sharply under adversarial API injection (up to 50% noise). Role: First author; designed injection scenarios, trained BiLSTM-AutoEncoder and Transformer models on 43,876 sandbox sequences, and evaluated F1/ASR. Impact: Under 50% noise, Transformer held F1 0.94 (ASR 9.2%) vs BiLSTM F1 0.40 (ASR 74.4%). Approved undergraduate thesis and KICS 2026 2-page Short Paper (two follow-up studies in progress).'
                    : '문제: 악성코드 동적 API 시퀀스에 노이즈 API를 최대 50% 주입할 때 딥러닝 탐지 모델의 탐지율이 급락함. 역할: 제1저자로 API 주입 시나리오 설계, 공개 샌드박스 데이터셋 43,876개 기반 BiLSTM 오토인코더·Transformer 학습 및 평가 수행. 결과: 50% 노이즈 환경에서 Transformer(F1 0.94, ASR 9.2%)와 BiLSTM(F1 0.40, ASR 74.4%)의 성능 차이를 확인. 학부논문 승인 및 KICS 2026 발표(후속 연구 2건 진행 중).'}
                </p>
              </div>
            </div>

            {/* Section 3: Key Projects & Hackathons */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                {isEn ? 'Projects & Hackathons' : '주요 프로젝트 및 해커톤'}
              </h2>
              <div className="space-y-3">
                {/* SoftBank Hackathon */}
                <div className="p-3.5 rounded-xl border border-black/5 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-neutral-900">
                      SoftBank Hackathon 2026 — Team Diamond
                    </h3>
                    <span className="font-mono text-xs text-neutral-500 shrink-0">{isEn ? 'Oct 2026' : '2026. 10'}</span>
                  </div>
                  <p className="text-xs text-neutral-600">
                    {isEn
                      ? 'Hosted by SoftBank Corp. · Facilitated by Progate & KOREC (Bwell Korea)'
                      : '주최: SoftBank Corp. / 주관: Progate & KOREC (Bwell Korea)'}
                  </p>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {isEn
                      ? 'Problem: Build and demo a working prototype within a 2-day offline preliminary window. Role: Team member (Team Diamond). Impact: Passed individual screening, completed the offline preliminary round (Oct 10–11, 2026), and received the Certificate of Completion.'
                      : '문제: 제한된 2일 오프라인 예선 시간 내에 아이디어 구현과 데모 완성. 역할: Team Diamond 팀원. 결과: 개별 서류 심사 합격 후 오프라인 예선(2026.10.10–10.11) 완주 및 참여 확인증 수료.'}
                  </p>
                </div>

                {/* DocenTalk */}
                <div className="p-3.5 rounded-xl border border-black/5 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-neutral-900">
                      {isEn
                        ? 'DocenTalk — Real-time Voice AI Docent (Team Maruvis CTO)'
                        : '도슨톡 (DocenTalk) — 실시간 AI 음성 도슨트 (팀 마루비스 CTO)'}
                    </h3>
                    <span className="font-mono text-xs text-neutral-500 shrink-0">{isEn ? 'May 2026' : '2026. 05'}</span>
                  </div>
                  <p className="text-xs text-neutral-600">
                    {isEn
                      ? '2026 Startup Idea Hackathon Excellence Award · Kookje Daily News Press Coverage'
                      : '2026 창업 아이디어 해커톤 경진대회 우수상 (상금 50만원) · 국제신문 보도'}
                  </p>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {isEn
                      ? 'Problem: One-way museum audio guides cannot answer spontaneous visitor questions. Role: Lead Developer/CTO; built real-time voice Q&A with OpenAI Realtime API and gpt-4o-mini, and deployed on Vercel (object-diary.vercel.app). Impact: Won Excellence Award at the 2026 Startup Idea Hackathon.'
                      : '문제: 박물관·전시관의 일방향 오디오 가이드는 관람객의 즉흥 질문에 답하지 못함. 역할: 개발 총괄(CTO). OpenAI Realtime API와 gpt-4o-mini 기반 실시간 음성 질의응답 구조 설계 및 Vercel 배포(object-diary.vercel.app). 결과: 2026 창업 아이디어 해커톤 우수상 수상 및 국제신문 보도.'}
                  </p>
                </div>

                {/* BUFS Camchat */}
                <div className="p-3.5 rounded-xl border border-black/5 space-y-1.5 text-xs sm:text-sm">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-neutral-900">
                      {isEn
                        ? 'BUFS_Camchat — Campus Academic Info Chatbot (Dev & Deployment Lead)'
                        : 'BUFS_Camchat — 교내 학사 정보 챗봇 (개발 및 배포 리드)'}
                    </h3>
                    <span className="font-mono text-xs text-neutral-500 shrink-0">2026 ~</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">
                    {isEn
                      ? 'Problem: Campus academic notices and policies are scattered across pages. Role: Dev & Deployment Lead; set up Git branching workflow and CI/CD deployment pipeline (maruvis.kr). Impact: Enabled parallel team development with automated build and deployment.'
                      : '문제: 교내 학사 공지와 규정이 여러 페이지에 분산되어 정보 탐색이 어려움. 역할: 개발 및 배포 리드(Git 브랜치 전략 수립, CI/CD 자동화 구축, maruvis.kr). 결과: 팀원 간 코드 충돌을 줄이고 자동 빌드·배포되는 협업 환경 구축.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Section 4: Work Experience */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                {isEn ? 'Work Experience' : '실무 경력'}
              </h2>
              <div className="p-3.5 rounded-xl border border-black/5 space-y-1 text-xs sm:text-sm">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-neutral-900">
                    ByteDance — Data Preprocessing Team, Supervisor (SV)
                  </h3>
                  <span className="font-mono text-xs text-neutral-500 shrink-0">
                    {isEn ? 'Sep 2022 – Jan 2023' : '2022.09 – 2023.01'}
                  </span>
                </div>
                <p className="text-xs text-neutral-700 leading-relaxed">
                  {isEn
                    ? 'Supervised a 20–25 member remote Korean data preprocessing team, overseeing shift allocation, task log audits, data quality checks, and root-cause analysis (RCA) documentation.'
                    : '한국인 원격 팀원 20~25명 규모 데이터 전처리 팀의 인력 배치, 작업 로그 검수, 데이터 품질 기준 확인 및 오류 원인 분석(RCA)을 담당.'}
                </p>
              </div>
            </div>

            {/* Section 5: Technical Skills & Tools */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
                {isEn ? 'Technical Skills & Tools' : '기술 스택 및 도구'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-lg bg-neutral-50 border border-black/5 space-y-1">
                  <span className="font-semibold text-neutral-900 font-mono block">AI & Machine Learning</span>
                  <p className="text-neutral-700">
                    {isEn
                      ? 'Python, PyTorch, TensorFlow v2, Scikit-learn, Transformer, BiLSTM, Adversarial Robustness Eval'
                      : 'Python, PyTorch, TensorFlow v2, Scikit-learn, Transformer, BiLSTM, 적대적 강건성 평가'}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-black/5 space-y-1">
                  <span className="font-semibold text-neutral-900 font-mono block">Systems & Security</span>
                  <p className="text-neutral-700">Pwntools, IDA Pro, Binary Ninja, Ghidra, GDB, Pwndbg, C/C++, Linux, Network Protocols</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-black/5 space-y-1">
                  <span className="font-semibold text-neutral-900 font-mono block">Infrastructure & Dev</span>
                  <p className="text-neutral-700">Linux (Daily Driver), Git, CI/CD, Vercel, OpenAI Realtime API, gpt-4o-mini</p>
                </div>
                <div className="p-3 rounded-lg bg-neutral-50 border border-black/5 space-y-1">
                  <span className="font-semibold text-neutral-900 font-mono block">Languages & Certification</span>
                  <p className="text-neutral-700">
                    {isEn
                      ? <>Korean (Native), English (Technical & Business, <strong>TOEIC 980</strong>)</>
                      : <>한국어 (원어민), 영어 (실무·논문 독해, <strong>TOEIC 980</strong>)</>}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Footer (Hidden on print) */}
          <div className="p-4 sm:px-6 bg-neutral-50 border-t border-black/10 flex items-center justify-between shrink-0 print:hidden text-xs">
            <span className="text-neutral-500">
              {isEn ? 'Use the print button to export as clean PDF.' : '인쇄 버튼을 눌러 PDF로 저장하거나 바로 인쇄할 수 있습니다.'}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-full text-neutral-600 hover:text-black hover:bg-neutral-200/60 transition-colors cursor-pointer"
              >
                {isEn ? 'Close' : '닫기'}
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2 rounded-full bg-neutral-950 text-white hover:bg-neutral-800 transition-colors font-medium flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{isEn ? 'Print / PDF' : '인쇄 / PDF 저장'}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
