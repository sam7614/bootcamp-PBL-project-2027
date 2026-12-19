import { ArrowRight, ExternalLink, Globe, PlayCircle } from 'lucide-react';
import {
  HERO_KPIS,
  KIAT_NOTICE_PAGE_URL,
  type MainTabId,
} from '../data/bootcampData';

interface HeroSectionProps {
  onJumpToTab: (tab: MainTabId) => void;
}

export function HeroSection({ onJumpToTab }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-[#0B1C34] text-white border-b border-slate-800 overflow-hidden"
    >
      {/* Subtle geometric institutional background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-teal-500/15 blur-3xl"
      />

      <div className="relative max-w-[1180px] mx-auto px-5 pt-7 pb-12 sm:pt-8 sm:pb-14">
        <div className="mb-7 pb-4 border-b border-white/12 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm sm:text-base font-extrabold tracking-tight text-white">
            부산대학교 AI융합교육원
          </p>
          <a
            href={KIAT_NOTICE_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teal-300 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1C34] rounded"
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span>KIAT 사업공고 페이지</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
          </a>
        </div>

        <div className="max-w-3xl">
          {/* Unboxed editorial institutional kicker */}
          <p className="text-xs sm:text-sm font-medium tracking-[0.01em] text-teal-300 flex flex-wrap items-center gap-x-2 gap-y-1 mb-4">
            <span className="font-mono-tabular">2026. 12.</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>교육부 · 한국산업기술진흥원(KIAT)</span>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <span>통합 설명회 공식 안내</span>
          </p>

          <h1 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold tracking-[-0.025em] leading-[1.24] text-white text-balance mb-4">
            2027년 첨단산업 인재양성 부트캠프(문제해결형) 설명회
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
            현장의 문제를 대학생의 첫 경력으로, 대학생의 역량을 현장의 성과로 연결하는
            문제해결형 부트캠프 사업 공고·표준문제기술서·설명회 핵심 자료를 한곳에서 확인하세요.
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-10">
            <button
              type="button"
              onClick={() => onJumpToTab('docs')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1C34]"
            >
              사업 문서 확인하기
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onJumpToTab('media')}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-100 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1C34]"
            >
              <PlayCircle className="w-4 h-4" />
              설명회 영상·슬라이드 보기
            </button>
          </div>
        </div>

        {/* Full-width 4-column Operational KPI Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/15 rounded-xl bg-white/[0.04] divide-y sm:divide-y-0 sm:divide-x divide-white/12 overflow-hidden">
          {HERO_KPIS.map((kpi) => (
            <div key={kpi.label} className="p-5 flex flex-col justify-between">
              <div className="text-xs font-semibold text-teal-300 tracking-[0.01em] mb-1.5">
                {kpi.label}
              </div>
              <div className="text-lg sm:text-xl font-bold text-white tabular-nums tracking-tight mb-1">
                {kpi.value}
              </div>
              <div className="text-xs text-slate-300 leading-relaxed">
                {kpi.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
