import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Play,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BUDGET_SEGMENTS,
  SLIDE_TOC_LABELS,
  YOUTUBE_URL,
} from '../data/bootcampData';
import { copyToClipboard } from '../utils/download';

interface MediaSlidesPanelProps {
  onNotify: (message: string) => void;
}

export function MediaSlidesPanel({ onNotify }: MediaSlidesPanelProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const totalSlides = SLIDE_TOC_LABELS.length;
  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'ArrowRight') {
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
      } else if (event.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides]);

  const handleCopyUrl = async () => {
    const ok = await copyToClipboard(YOUTUBE_URL);
    if (ok) {
      setCopiedUrl(true);
      onNotify('YouTube 설명회 영상 URL이 복사되었습니다.');
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } else {
      onNotify('URL 복사에 실패했습니다. 직접 선택해 복사해 주세요.');
    }
  };

  return (
    <section aria-labelledby="media-heading" className="space-y-10">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 tracking-[0.01em] mb-1.5">
            03 · 통합 설명회 다시보기
          </p>
          <h2 id="media-heading" className="text-2xl font-bold tracking-tight text-[#0F2544]">
            설명회 영상 및 슬라이드
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            2027 문제해결형 첨단산업 인재양성 부트캠프 통합 설명회 공식 영상 링크와 7장 핵심 슬라이드 요약입니다.
          </p>
        </div>
        <p className="text-xs text-slate-500 whitespace-nowrap">
          방향키(← / →)로 슬라이드 이동 가능
        </p>
      </div>

      {/* Official YouTube Briefing Card (No iframe) */}
      <div className="bg-[#0B1C34] text-white rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube에서 설명회 공식 영상 열기"
          className="lg:col-span-4 group relative aspect-video rounded-lg border border-white/15 bg-gradient-to-br from-[#132F54] to-[#0E3F4B] flex flex-col items-center justify-center gap-3 overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
        >
          <span className="w-14 h-14 rounded-full bg-[#0D9488] group-hover:bg-[#0F766E] group-hover:scale-105 transition-transform duration-150 flex items-center justify-center shadow-lg">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </span>
          <span className="text-xs font-semibold text-slate-200">
            YouTube 공식 설명회 영상
          </span>
        </a>

        <div className="lg:col-span-8 space-y-4">
          <p className="text-xs font-semibold text-teal-300 tracking-[0.01em]">
            설명회 다시보기 · 교육부 · 한국산업기술진흥원(KIAT)
          </p>
          <h3 className="text-xl font-bold tracking-tight text-white">
            2027 문제해결형 첨단산업 인재양성 부트캠프 설명회 영상
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
            사업 추진 배경, 1·2학기 운영 방식, 대학별 준비사항 및 선정평가 계획을 YouTube 공식 영상으로 확인하실 수 있습니다.
          </p>

          <div className="font-mono-tabular text-xs text-teal-200 bg-black/25 border border-white/10 rounded-lg px-3.5 py-2.5 break-all">
            {YOUTUBE_URL}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <ExternalLink className="w-4 h-4" />
              YouTube에서 설명회 영상 보기
            </a>
            <button
              type="button"
              onClick={handleCopyUrl}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-100 bg-white/10 hover:bg-white/15 border border-white/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              {copiedUrl ? (
                <Check className="w-4 h-4 text-teal-300" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {copiedUrl ? 'URL 복사됨' : 'URL 복사'}
            </button>
          </div>
        </div>
      </div>

      {/* Interactive 7-Slide Viewer */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Progress Rail */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-[#0D9488] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Slide Toolbar */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-sm font-bold text-[#0F2544]">
              {currentSlide + 1} / {totalSlides}
            </span>
            <span className="text-xs text-slate-500 hidden sm:inline">
              {SLIDE_TOC_LABELS[currentSlide]}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentSlide === 0}
              onClick={() => setCurrentSlide((prev) => Math.max(prev - 1, 0))}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-100 disabled:opacity-40 disabled:pointer-events-none border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              이전
            </button>
            <button
              type="button"
              disabled={currentSlide === totalSlides - 1}
              onClick={() =>
                setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
              }
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0F2544] hover:bg-[#1A365D] disabled:opacity-40 disabled:pointer-events-none rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              다음
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide Stage */}
        <div
          className={`min-h-[380px] p-7 sm:p-10 flex flex-col justify-center ${
            currentSlide === 0
              ? 'bg-gradient-to-br from-[#09172B] via-[#0F2544] to-[#114B5F] text-white'
              : 'bg-white text-slate-900'
          }`}
        >
          {currentSlide === 0 && (
            <div className="max-w-2xl space-y-5">
              <p className="text-xs font-semibold text-teal-300 tracking-[0.02em]">
                2027년 사업 계획 · 부트캠프·특성화 사업 통합 설명회
              </p>
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white text-balance">
                2027 첨단인재 부트캠프
                <br />
                문제해결형 설명회
              </h3>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                현장의 문제를 대학생의 첫 경력으로, 대학생의 역량을 현장의 성과로
              </p>
              <p className="pt-2 text-sm font-semibold text-teal-200 font-mono-tabular">
                2026. 12. &nbsp;·&nbsp; 교육부 · 한국산업기술진흥원(KIAT)
              </p>
            </div>
          )}

          {currentSlide === 1 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  I. 사업 개요 및 추진전략
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">추진 배경</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    num: '01',
                    title: '현장 문제해결 수요 확대',
                    desc: '기업·지자체·공공기관의 AI 기반 현장 문제해결 수요가 빠르게 증가하고 있습니다.',
                  },
                  {
                    num: '02',
                    title: '대학생 실무경험 부족',
                    desc: '대학 내 학습을 실제 현장 실무역량으로 전환할 수 있는 집중 프로젝트 기회가 제한적입니다.',
                  },
                  {
                    num: '03',
                    title: 'AI 역량의 현장 적용',
                    desc: 'AI 도구 활용은 확산되고 있으나, 실제 문제를 정의하고 검증하는 경험은 부족합니다.',
                  },
                ].map((item) => (
                  <div
                    key={item.num}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                      {item.num}
                    </span>
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide === 2 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  I. 사업 개요 및 추진전략
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">
                  추진 방향 및 3대 세부 전략
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    title: '개방형 프로젝트',
                    desc: '전공에 제한 없이 모든 대학생이 참여',
                  },
                  {
                    title: '실전형 프로젝트',
                    desc: '기업·지자체·공공기관의 실제 애로 해결',
                  },
                  {
                    title: '학생 주도형 프로젝트',
                    desc: '대학생이 AI 기반으로 직접 기획·실행',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-1.5"
                  >
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h4 className="text-sm font-bold text-[#0F2544] mb-2">
                  3대 세부 전략
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  ① 현장 문제 발굴 및 대학 연계(국가문제은행·AI 매칭) &nbsp;·&nbsp;
                  ② AI 활용 문제해결 및 후속 실증 지원 &nbsp;·&nbsp;
                  ③ 문제해결대전·학점 인정·취창업 연계
                </p>
              </div>
            </div>
          )}

          {currentSlide === 3 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  I. 사업 개요 및 추진전략
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">
                  사업 개요 및 사업단당 9억 원 예산 구조
                </h3>
              </div>

              <div className="flex h-10 rounded-lg overflow-hidden text-xs font-semibold text-white tabular-nums">
                {BUDGET_SEGMENTS.map((seg) => (
                  <div
                    key={seg.label}
                    style={{ width: `${seg.share}%` }}
                    className={`${seg.colorClass} flex items-center justify-center px-2 whitespace-nowrap overflow-hidden`}
                  >
                    {seg.share >= 11 ? `${seg.amount}` : '0.5억'}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {BUDGET_SEGMENTS.map((seg) => (
                  <div
                    key={seg.label}
                    className="border border-slate-200 rounded-lg p-4 space-y-1 tabular-nums"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
                      <span
                        aria-hidden="true"
                        className={`w-2.5 h-2.5 rounded-sm ${seg.colorClass}`}
                      />
                      <span>{seg.label}</span>
                    </div>
                    <div className="text-lg font-bold text-[#0F2544]">
                      {seg.amount}
                    </div>
                    <p className="text-xs text-slate-500">{seg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide === 4 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  II. 2027년 사업 추진내용
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">
                  운영 방식(예) · 15주 프로젝트 단계
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    weeks: '1~3주차',
                    title: '문제 정의',
                    desc: '현장 관찰·인터뷰 및 원인 진단',
                  },
                  {
                    weeks: '4~7주차',
                    title: '해결안 설계',
                    desc: '가설 설정·대안 도출·설계',
                  },
                  {
                    weeks: '8~12주차',
                    title: '현장 검증',
                    desc: '시제품 제작·사용자 검증',
                  },
                  {
                    weeks: '13~15주차',
                    title: '개선·발표',
                    desc: '반복 개선 및 최종 발표',
                  },
                ].map((phase) => (
                  <div
                    key={phase.weeks}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-1.5"
                  >
                    <p className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                      {phase.weeks}
                    </p>
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {phase.title}
                    </h4>
                    <p className="text-sm text-slate-600">{phase.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h4 className="text-sm font-bold text-[#0F2544] mb-1.5">
                  분야별 문제 예시
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  (인문사회) AI VOC 캠퍼스 개선 서비스 · (자연과학) 공공주택 열환경 개선 추천 · (예체능) 박물관 초개인화 큐레이션 · (의학) 응급실 과밀화 분석 · (공학) 반도체 공정 예지보전
                </p>
              </div>
            </div>
          )}

          {currentSlide === 5 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  II. 2027년 사업 추진내용
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">
                  대학의 역할 및 추진 내용
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    num: '01',
                    title: '추진체계 구축',
                    desc: '단독형/연합형 선택, 주관·참여대학 협약 및 전담조직 구성',
                  },
                  {
                    num: '02',
                    title: '문제발굴·검증',
                    desc: '사업계획서 최소 12개 문제 작성, 자체 검증 후 중앙 검토',
                  },
                  {
                    num: '03',
                    title: '팀 구성·매칭',
                    desc: '팀당 4~6인 모집, 지도교수·현직자·대학원생 멘토 매칭',
                  },
                  {
                    num: '04',
                    title: '학사제도 개선',
                    desc: '정규 교과목 편성 등 학점인정 체계 마련 및 성과 인증',
                  },
                ].map((role) => (
                  <div
                    key={role.num}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2"
                  >
                    <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                      {role.num}
                    </span>
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {role.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {role.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {currentSlide === 6 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] mb-1.5">
                  V. 향후 추진 일정(안)
                </p>
                <h3 className="text-2xl font-bold text-[#0F2544]">
                  향후 추진 일정
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    date: "'26.12.17 ~ 12.24",
                    title: '가신청 접수',
                    desc: '12월 24일 15:00 마감 · 사업 공고 및 수요조사',
                  },
                  {
                    date: "'27.1.6 ~ 1.11",
                    title: '본신청 접수',
                    desc: '1월 11일 15:00 마감 · K-pass 사업계획서 접수',
                  },
                  {
                    date: "'27.2월 중",
                    title: '평가 및 선정',
                    desc: '서면 검토 및 발표평가 · 총 100개 사업단 확정',
                  },
                  {
                    date: "'27.3월 ~ '28.2월",
                    title: '1·2학기 운영',
                    desc: '1학기 대학주도형 · 2학기 기업/기관주도형 · 문제해결대전',
                  },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-1.5"
                  >
                    <p className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                      {step.date}
                    </p>
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {step.title}
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom TOC Selector */}
        <div
          aria-label="슬라이드 목차"
          className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto"
        >
          {SLIDE_TOC_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                idx === currentSlide
                  ? 'bg-[#0F2544] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400 hover:text-[#0F2544]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
