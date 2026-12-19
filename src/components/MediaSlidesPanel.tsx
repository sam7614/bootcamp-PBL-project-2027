import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Play,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BRIEFING_SLIDES_PDF,
  SLIDE_TOC_LABELS,
  YOUTUBE_URL,
} from '../data/bootcampData';
import { copyToClipboard, downloadStaticFile } from '../utils/download';

interface MediaSlidesPanelProps {
  onNotify: (message: string) => void;
}

const EVALUATION_METRICS = [
  {
    category: '대학의 역량',
    criteria:
      '교원, 교과목, 시설, 장비, 산학협력 실적 등 대학의 교육 역량 및 AI 문제해결 역량',
    score: 15,
  },
  {
    category: '추진체계',
    criteria: '전담조직 및 대학 내 협업 체계 / 기업·기관과의 협업 체계',
    score: 10,
  },
  {
    category: '교육과정 운영',
    criteria:
      '프로젝트 수행 지원 및 교육 운영 방안 / AI 활용 지원 방안 / 프로젝트 결과물 관리 및 후속 지원 계획',
    score: 25,
  },
  {
    category: '문제발굴·매칭',
    criteria:
      '문제의 해결 필요성, 수행 가능성, 교육 적합성 / 문제 분야의 적정성 및 지역산업과의 연계성 등 · 계열별 학생 모집 및 문제-학생 매칭 방안 (사업계획서에 최소 12개 문제 작성)',
    score: 25,
  },
  {
    category: '학생 지원',
    criteria: '학생 관리 및 취·창업 방안',
    score: 5,
  },
  {
    category: '대학 밖 자원 활용',
    criteria: '산업계 전문가 및 현장 전문가 참여 방안 / 외부 인프라 활용 방안',
    score: 5,
  },
  {
    category: '제도개선',
    criteria: '학점 인정 등 학사제도 개선 방안',
    score: 5,
  },
  {
    category: '예산 집행',
    criteria: '예산 배분 및 집행 계획',
    score: 5,
  },
  {
    category: '성과 관리',
    criteria: '성과관리 계획',
    score: 5,
  },
];

export function MediaSlidesPanel({ onNotify }: MediaSlidesPanelProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const totalSlides = SLIDE_TOC_LABELS.length;
  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;
  const pageNumberLabel = String(currentSlide + 1).padStart(2, '0');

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

  const handleDownloadSlidesPdf = async () => {
    await downloadStaticFile(
      BRIEFING_SLIDES_PDF.fileUrl,
      BRIEFING_SLIDES_PDF.filename,
    );
    onNotify(`다운로드가 시작되었습니다: ${BRIEFING_SLIDES_PDF.filename}`);
  };

  return (
    <section aria-labelledby="media-heading" className="space-y-10">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 tracking-[0.01em] mb-1.5">
            03 · 통합 설명회 다시보기
          </p>
          <h2 id="media-heading" className="text-2xl font-bold tracking-tight text-[#0F2544]">
            설명회 영상 및 슬라이드
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            2027 문제해결형 첨단산업 인재양성 부트캠프 통합 설명회 공식 영상과 전체 15페이지 발표 슬라이드 자료입니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={BRIEFING_SLIDES_PDF.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0D9488]" />
            발표자료 PDF 열기
          </a>
          <button
            type="button"
            onClick={handleDownloadSlidesPdf}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <Download className="w-3.5 h-3.5" />
            설명회 슬라이드 PDF 다운로드 (15쪽)
          </button>
        </div>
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

      {/* Interactive 15-Slide Viewer */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {/* Progress Rail */}
        <div className="h-1 w-full bg-slate-100">
          <div
            className="h-full bg-[#0D9488] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Slide Toolbar */}
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-sm font-bold text-[#0F2544]">
              {pageNumberLabel} / {totalSlides}
            </span>
            <span className="text-xs font-medium text-slate-600">
              {SLIDE_TOC_LABELS[currentSlide]}
            </span>
            <span className="hidden lg:inline text-xs text-slate-400">
              · 방향키(← / →)로 이동
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadSlidesPdf}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F766E] bg-teal-50/70 hover:bg-teal-50 border border-teal-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              PDF 받기
            </button>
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
          className={`min-h-[460px] p-6 sm:p-10 flex flex-col justify-between ${
            currentSlide === 0
              ? 'bg-gradient-to-br from-[#0B1C34] via-[#102542] to-[#113C4E] text-white'
              : 'bg-white text-slate-900'
          }`}
        >
          <div className="flex-1 flex flex-col justify-center">
            {/* Slide 01: 표지 */}
            {currentSlide === 0 && (
              <div className="max-w-3xl space-y-6 py-6">
                <p className="text-xs sm:text-sm font-semibold text-teal-300 tracking-[0.02em]">
                  2027년 사업 계획 : 부트캠프·특성화 사업 통합 설명회
                </p>
                <div className="space-y-1.5">
                  <p className="text-3xl sm:text-5xl font-extrabold tracking-tight text-teal-300 leading-tight">
                    문제해결형
                  </p>
                  <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                    첨단산업 인재양성
                    <br />
                    부트캠프
                  </h3>
                </div>
                <p className="pt-4 text-sm sm:text-base font-semibold text-slate-200 font-mono-tabular">
                  2026.12. &nbsp;|&nbsp; 교육부 · 한국산업기술진흥원(KIAT)
                </p>
              </div>
            )}

            {/* Slide 02: 추진 배경 */}
            {currentSlide === 1 && (
              <div className="space-y-6">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅰ. 사업 개요 및 추진전략
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">추진 배경</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    {
                      num: '01',
                      title: '현장 문제해결 수요 확대',
                      bullets: ['기업·지자체·공공기관의 AI 기반 문제해결 수요 증가'],
                    },
                    {
                      num: '02',
                      title: '대학생 실무경험 부족',
                      bullets: ['대학 내 학습을 실무역량으로 전환할 기회가 제한적'],
                    },
                    {
                      num: '03',
                      title: 'AI 역량의 현장 적용',
                      bullets: [
                        'AI 도구 활용은 빠르게 확산',
                        '실제 문제 정의·검증 경험 부족',
                      ],
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 space-y-3"
                    >
                      <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                        {item.num}
                      </span>
                      <h4 className="text-lg font-bold text-[#0F2544]">
                        {item.title}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-1.5 rounded-xs bg-[#0D9488] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-teal-50/70 border border-teal-200/80 rounded-xl px-6 py-5 text-center">
                  <p className="text-base sm:text-lg font-bold text-[#0F2544] leading-snug text-balance">
                    현장 AI 활용 수요가 늘어나는 만큼,
                    <br className="hidden sm:inline" /> 대학생의 실무경험을 실제 문제해결 성과로 연결할 필요
                  </p>
                </div>
              </div>
            )}

            {/* Slide 03: 추진 방향 및 전략 */}
            {currentSlide === 2 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅰ. 사업 개요 및 추진전략
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    추진 방향 및 전략
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    {
                      title: '개방형 프로젝트',
                      desc: '전공에 제한 없이 모든 대학생 참여',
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
                      className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-center space-y-1"
                    >
                      <h4 className="text-base font-bold text-[#0F766E]">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700">{item.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="bg-[#0F2544] text-white rounded-lg px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                    <span className="text-xs font-bold tracking-widest text-teal-300 shrink-0 sm:w-14">
                      비 전
                    </span>
                    <p className="text-sm sm:text-base font-bold">
                      현장의 문제를 대학생의 첫 경력으로, 대학생의 역량을 현장의 성과로
                    </p>
                  </div>
                  <div className="bg-[#0F766E] text-white rounded-lg px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                    <span className="text-xs font-bold tracking-widest text-teal-100 shrink-0 sm:w-14">
                      전 략
                    </span>
                    <p className="text-sm sm:text-base font-bold">
                      현장 수요와 대학 역량을 연결하는 AI 문제해결 체계 구축
                    </p>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#1A365D] text-white text-xs font-semibold">
                        <th className="py-2.5 px-4 w-5/12 sm:w-4/12">세부 추진 전략</th>
                        <th className="py-2.5 px-4">주요 내용</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                      <tr className="bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-[#0F2544]">
                          01 현장 문제 발굴 및 대학 연계
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          ① 국가문제은행 구축 · ② 현장 문제 발굴 · ③ AI 활용 학생-문제 매칭
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-[#0F2544]">
                          02 AI 활용 문제해결 및 현장 적용 지원
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          ① AI 활용 문제해결 부트캠프 운영 · ② 후속 실증 지원 및 현장 적용
                        </td>
                      </tr>
                      <tr className="bg-slate-50/50">
                        <td className="py-3 px-4 font-bold text-[#0F2544]">
                          03 문제해결 성과 확산 및 학생 경력화
                        </td>
                        <td className="py-3 px-4 text-slate-700">
                          ① 대학생 문제해결대전 개최 · ② 학점 인정 및 문제해결 경험 인증 · ③ 취·창업 연계 지원
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Slide 04: 사업 개요 */}
            {currentSlide === 3 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅰ. 사업 개요 및 추진전략
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">사업 개요</h3>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      label: '지원대상',
                      value:
                        '대학·산업대학·교육대학·전문대학 (고등교육법 제2조 제1호~제4호)',
                    },
                    { label: '지원기간', value: '1년 (2027.3. ~ 2028.2.)' },
                    {
                      label: '지원규모',
                      value: '100개 사업단, 5,000팀 / 사업단당 50팀 이상',
                    },
                    {
                      label: '지원예산',
                      value:
                        '2027년 총 1,400억원(사업관리비 포함) / 사업단당 9억원',
                    },
                    {
                      label: '사업단 구성',
                      value:
                        '단독형(1개 대학) 또는 연합형(2개 이상 대학) 중 1개 사업단 신청',
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 rounded-lg overflow-hidden border border-slate-200"
                    >
                      <div className="sm:col-span-3 bg-[#0F2544] text-white px-4 py-3 text-sm font-bold flex items-center sm:justify-center">
                        {row.label}
                      </div>
                      <div className="sm:col-span-9 bg-slate-50/70 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 tabular-nums flex items-center">
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-teal-50/80 border border-teal-200 rounded-lg px-5 py-3 text-sm font-semibold text-[#0F766E]">
                  학생팀당 활동지원금 최대 500만원 / 대학 교과운영 및 현직자 멘토링 등 별도 지원
                </div>
              </div>
            )}

            {/* Slide 05: 사업단별 지원 개요 */}
            {currentSlide === 4 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅰ. 사업 개요 및 추진전략
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    사업단별 지원 개요
                  </h3>
                </div>

                <div className="bg-slate-100 border border-slate-200 rounded-xl px-6 py-4 flex items-center justify-between gap-4">
                  <span className="text-base sm:text-lg font-bold text-[#0F2544]">
                    사업단당 기본 지원 규모
                  </span>
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#1D4E89] tabular-nums">
                    9억원
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      num: '①',
                      title: '대학 교과운영지원금',
                      desc: '사업단 운영·교육과정 지원',
                      amount: '5억원',
                      color: 'text-[#1D4E89]',
                    },
                    {
                      num: '②',
                      title: '학생 팀프로젝트 활동지원금',
                      desc: '팀당 최대 500만원 (50개팀)',
                      amount: '2.5억원',
                      color: 'text-[#1D4E89]',
                    },
                    {
                      num: '③',
                      title: '현직자 멘토링 지원금',
                      desc: '팀당 최대 200만원 (50개팀)',
                      amount: '1억원',
                      color: 'text-[#0F766E]',
                    },
                    {
                      num: '④',
                      title: '문제발굴 및 검증비',
                      desc: '기업·기관 문제발굴·검증',
                      amount: '0.5억원',
                      color: 'text-[#0F766E]',
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="text-base font-bold text-[#0F2544]">
                          <span className="text-[#0F766E] mr-1.5">{item.num}</span>
                          {item.title}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600">{item.desc}</p>
                      </div>
                      <div
                        className={`text-xl sm:text-2xl font-extrabold tabular-nums shrink-0 ${item.color}`}
                      >
                        {item.amount}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm font-medium text-slate-600">
                  ※ 지원항목 간 예산 변경·전용 불가
                </p>
              </div>
            )}

            {/* Slide 06: 운영 유형 및 학기별 운영계획 */}
            {currentSlide === 5 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    운영 유형 및 학기별 운영계획
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    대학주도형과 기업·기관주도형을 학기별로 모두 운영
                  </p>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-center border-collapse text-sm min-w-[540px]">
                    <thead>
                      <tr className="bg-[#0F2544] text-white text-xs sm:text-sm font-bold">
                        <th className="py-3 px-4 w-28">구분</th>
                        <th className="py-3 px-4 border-l border-white/15">
                          1학기 | 대학주도형
                        </th>
                        <th className="py-3 px-4 border-l border-white/15">
                          2학기 | 기업·기관주도형
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 tabular-nums">
                      <tr>
                        <td className="py-3 px-4 font-bold text-[#0F2544] bg-slate-50">
                          운영 시기
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800 border-l border-slate-200">
                          2027.3. ~ 6.
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-800 border-l border-slate-200">
                          2027.9. ~ 12.
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-[#0F2544] bg-slate-50">
                          문제 원천
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          대학과 기업·기관이 함께 발굴
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          기업·기관이 국가문제은행에 등록
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-[#0F2544] bg-slate-50">
                          교육과정
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          교과·비교과 과정
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          15주 정규 교과 과정
                        </td>
                      </tr>
                      <tr className="bg-amber-50/70">
                        <td className="py-3 px-4 font-bold text-[#0F766E]">
                          학점 인정
                        </td>
                        <td className="py-3 px-4 font-bold text-[#0F766E] border-l border-amber-200/70">
                          권장
                        </td>
                        <td className="py-3 px-4 font-bold text-rose-700 border-l border-amber-200/70">
                          필수
                        </td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-bold text-[#0F2544] bg-slate-50">
                          문제 검증
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          표준문제기술서 작성 및 대학 자체 정제
                          <br />→ 중앙검증위원회(KIAT) 최종 검토
                        </td>
                        <td className="py-3 px-4 text-slate-700 border-l border-slate-200">
                          산·학·연 전문가
                          <br />
                          중앙문제검증위원회(KIAT) 검증
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-teal-50/80 border border-teal-200 rounded-lg px-4 py-3 text-xs sm:text-sm text-slate-700">
                  ※ 사업단 선정 시, 1·2학기 유형 모두 운영 필수 →{' '}
                  <strong className="text-[#0F2544] underline decoration-teal-500/60 underline-offset-2">
                    연간 50팀 이상
                  </strong>
                  을 학기별로 배분하며, 2학기 비중 확대 권장
                </div>
              </div>
            )}

            {/* Slide 07: 운영 방식(예) */}
            {currentSlide === 6 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">운영 방식(예)</h3>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-bold text-slate-800">
                    학기 중 프로젝트 운영 단계(15주 정규 교과 예시)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {[
                      {
                        weeks: '1~3주',
                        title: '문제 정의',
                        desc: '현장 관찰·인터뷰',
                        headerBg: 'bg-[#0F766E]',
                      },
                      {
                        weeks: '4~7주',
                        title: '해결안 설계',
                        desc: '가설·대안·설계',
                        headerBg: 'bg-[#1D4E89]',
                      },
                      {
                        weeks: '8~12주',
                        title: '현장 검증',
                        desc: '시제품·사용자 검증',
                        headerBg: 'bg-[#0F766E]',
                      },
                      {
                        weeks: '13~15주',
                        title: '개선·발표',
                        desc: '반복 개선·최종 발표',
                        headerBg: 'bg-[#1D4E89]',
                      },
                    ].map((phase) => (
                      <div
                        key={phase.weeks}
                        className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                      >
                        <div
                          className={`${phase.headerBg} text-white px-4 py-2 text-xs font-bold font-mono-tabular`}
                        >
                          {phase.weeks}
                        </div>
                        <div className="p-4 space-y-1">
                          <h4 className="text-base font-bold text-[#0F2544]">
                            {phase.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600">
                            {phase.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-teal-50/75 border border-teal-200 rounded-lg px-4 py-3 text-xs sm:text-sm flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-bold text-[#0F766E]">학기 외 후속 연계</span>
                  <span className="text-slate-700">
                    문제해결대전 참여 → 우수과제 현장 적용·사업화·R&amp;D 연계 등{' '}
                    <strong className="text-rose-700">후속 실증 지원</strong>
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-[#0F2544]">문제 예시</h4>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700">
                    {[
                      '(인문사회) AI VOC 분석을 통한 캠퍼스 개선 서비스 기획 - 대학',
                      '(자연과학) 공공주택 단지 열환경 개선 우선지역 추천 시스템 개발 - 지자체',
                      '(예체능) 박물관 활성화를 위한 AI 기반 초개인화 큐레이션 서비스 개발 - 공공기관',
                      '(의학) 응급실 과밀화 원인 분석 및 흐름 개선 시스템 개발 - 공공기관',
                      '(공학) AI 기반 반도체 제조 공정 예지보전 시스템 개발 - 기업',
                    ].map((example) => (
                      <li key={example} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-500 shrink-0"
                        />
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Slide 08: 대학의 역할 */}
            {currentSlide === 7 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">대학의 역할</h3>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      num: '01',
                      title: '사업 추진체계 구축',
                      lines: [
                        '단독형(1개 대학) / 연합형(2개 이상 대학) 선택, 주관·참여대학 및 담당 조직 결정',
                      ],
                    },
                    {
                      num: '02',
                      title: '학생 모집 및 팀 구성',
                      lines: [
                        '전공 계열별 재학생 수 및 계열별 문제 수요 등 고려한 참여 학생 모집(팀당 4~6인)',
                        '지도교수, 현직자, 대학원생 멘토 등 단계별 멘토링 지원',
                      ],
                    },
                    {
                      num: '03',
                      title: '부트캠프 운영',
                      lines: [
                        '문제 발굴(사업단당 최소 12개), 문제 구조화, 문제 검증, 맞춤형 매칭',
                        '15주간 몰입형 부트캠프 형식으로 프로젝트 수행, 후속 실증 지원 및 현장 적용',
                      ],
                    },
                    {
                      num: '04',
                      title: '학생 인증 및 지원 체계 마련',
                      lines: [
                        '학생 인증수단 마련 및 인턴십 연계, 창업 지원 등 지원 체계 마련',
                      ],
                    },
                    {
                      num: '05',
                      title: '학사 및 교원 운영제도 개선',
                      lines: [
                        '부트캠프를 정규 교과목으로 편성하는 등 학점 인정을 위한 학사제도 개선',
                      ],
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="border border-slate-200 rounded-xl px-5 py-3.5 bg-slate-50/50 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center"
                    >
                      <div className="md:col-span-4 flex items-center gap-3">
                        <span className="font-mono-tabular text-xs font-bold text-[#0F766E] w-7">
                          {item.num}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#0F2544]">
                          {item.title}
                        </span>
                      </div>
                      <div className="md:col-span-8 text-xs sm:text-sm text-slate-700 space-y-0.5 leading-relaxed">
                        {item.lines.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 09: 대학별 추진 내용 ① */}
            {currentSlide === 8 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    대학별 추진 내용
                  </h3>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-[#0F2544]">
                  ① 사업단 운영체계 및 기업·기관과의 협력체계 구축
                </h4>

                <div className="space-y-3">
                  {[
                    {
                      num: '01',
                      title: '사업단 형태 결정',
                      main: '단독형(1개 대학) / 연합형(2개 이상 대학) 선택, 주관·참여대학 및 담당 조직 결정',
                      note: '※ 기존 부트캠프 및 교내 타 사업단 인력 활용 가능하나, 전 분야 지원 사업인 만큼 기존 조직을 재구성하거나 인력 추가를 권장함',
                    },
                    {
                      num: '02',
                      title: '협력기관과 역할 협의',
                      main: '문제 제시·멘토 파견·현장검증 역할 및 참여 기간 조율, 협약서 등 참여 증빙 확보',
                      note: '※ 후속실증 등 안정적인 사업 수행을 위해 기업·기관의 1년 이상 참여 권장',
                    },
                    {
                      num: '03',
                      title: '인력·인프라 준비',
                      main: '총괄책임자·참여인력·참여학과, 공간·장비 공동활용 및 연합형 대학 간 분담 합의',
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-start"
                    >
                      <div className="md:col-span-3 flex items-center gap-2.5">
                        <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                          {item.num}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#0F2544]">
                          {item.title}
                        </span>
                      </div>
                      <div className="md:col-span-9 space-y-1">
                        <p className="text-sm font-medium text-slate-800">{item.main}</p>
                        {item.note && (
                          <p className="text-xs text-rose-700 leading-relaxed">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-[#1A3F6E] text-white rounded-lg px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm">
                  <span className="font-bold text-teal-200 shrink-0">
                    사업계획서 양식
                  </span>
                  <span className="font-medium">
                    사업단 조직도 · 참여기관 협약서 · 기관별 업무분장 · 교육 인프라 확보계획
                  </span>
                </div>
              </div>
            )}

            {/* Slide 10: 대학별 추진 내용 ② */}
            {currentSlide === 9 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    대학별 추진 내용
                  </h3>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-[#0F2544]">
                  ② 문제발굴·검증 및 매칭 체계 구축
                </h4>

                <div className="space-y-2.5">
                  {[
                    {
                      num: '01',
                      title: '현장 문제 확보',
                      desc: (
                        <>
                          기업·기관 수요조사, 목표 문제 수의{' '}
                          <strong className="text-rose-700">
                            1.2배 이상 발굴 권장 · 사업계획서 최소 12개 제시
                          </strong>
                        </>
                      ),
                    },
                    {
                      num: '02',
                      title: '표준문제기술서 작성',
                      desc: '문제 배경·목표·기대 결과물·난이도·필요 역량·데이터·협력기관 등 정리',
                    },
                    {
                      num: '03',
                      title: '검증 및 매칭 설계',
                      desc: '대학 자체 검증기준, 중앙 검토 후 등록절차, 학생 역량·전공 기반 매칭기준 수립',
                    },
                  ].map((item) => (
                    <div
                      key={item.num}
                      className="border border-slate-200 rounded-xl px-4 py-3 bg-slate-50/50 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center"
                    >
                      <div className="md:col-span-3 flex items-center gap-2.5">
                        <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                          {item.num}
                        </span>
                        <span className="text-sm font-bold text-[#0F2544]">
                          {item.title}
                        </span>
                      </div>
                      <div className="md:col-span-9 text-xs sm:text-sm text-slate-800">
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    {
                      step: '문제 발굴',
                      text: '기업·기관과 협력하여 학부생 수행이 가능한 현장 문제 확보',
                    },
                    {
                      step: '문제 구조화',
                      text: '표준문제기술서 작성 · 분야·난이도·필요 역량·기대 결과물 구체화',
                    },
                    {
                      step: '문제 검증',
                      text: '대학 자체 검증 후 중앙문제검증위원회(KIAT) 최종 검토·확정',
                    },
                    {
                      step: '학생팀 매칭',
                      text: '학생 전공·역량·관심과 문제 특성을 고려하여 팀 구성 및 매칭',
                    },
                  ].map((box, i) => (
                    <div
                      key={box.step}
                      className="border border-slate-200 rounded-lg overflow-hidden bg-slate-50/70 flex flex-col"
                    >
                      <div className="bg-[#1A3F6E] text-white px-3.5 py-2 text-xs font-bold flex items-center justify-between">
                        <span>{box.step}</span>
                        {i < 3 && (
                          <ArrowRight className="w-3.5 h-3.5 text-teal-300 hidden lg:inline" />
                        )}
                      </div>
                      <p className="p-3.5 text-xs text-slate-700 leading-relaxed">
                        {box.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#1A3F6E] text-white rounded-lg px-5 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-sm">
                  <span className="font-bold text-teal-200 shrink-0">
                    사업계획서 양식
                  </span>
                  <span className="font-medium">
                    문제별 사전정보(12개 이상) · 협력기관 확인 · 자체 검증기준 · 문제·팀 매칭계획
                  </span>
                </div>
              </div>
            )}

            {/* Slide 11: 대학별 추진 내용 ③~⑤ */}
            {currentSlide === 10 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅱ. 2027년 사업 추진내용
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    대학별 추진 내용
                  </h3>
                </div>

                <div className="space-y-5">
                  {[
                    {
                      heading: '③ 학생 모집 및 팀 구성·매칭',
                      form: '학생 모집·선발 계획 · 전공계열 목표비중 · 팀 매칭 기준 · 참여·기여도 관리기준',
                    },
                    {
                      heading: '④ 지도교수·현직자 멘토 확보 및 활동기준 수립',
                      form: '지도교수·멘토 명단 · 팀별 배정표 · 멘토 활동계획 · 회의록·활동일지 양식',
                      note: '※ 출제기관 현직자 멘토 참여 가능 여부 확인 (불가시 관련 분야 출제기관 외 현직자 확보 필요)',
                    },
                    {
                      heading: '⑤ 교과목 편성·학사제도 사전 협의',
                      form: '교과목 개설·강의계획서 · 학점 인정 근거 · 15주 주차별 운영계획 · 연합 학사협의 자료',
                    },
                  ].map((block) => (
                    <div key={block.heading} className="space-y-2">
                      <h4 className="text-base sm:text-lg font-bold text-[#0F2544]">
                        {block.heading}
                      </h4>
                      <div className="bg-[#1A3F6E] text-white rounded-lg px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                        <span className="text-xs sm:text-sm font-bold text-teal-200 shrink-0">
                          사업계획서 양식
                        </span>
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{block.form}</p>
                          {block.note && (
                            <p className="text-xs text-amber-300">{block.note}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 12: 2027년 선정평가 계획 ① */}
            {currentSlide === 11 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅲ. 신규대학 선정 계획
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    2027년 선정평가 계획
                  </h3>
                </div>

                <div className="space-y-2">
                  <h4 className="text-base font-bold text-[#0F2544]">
                    ① 선정 대상 및 규모
                  </h4>
                  <p className="text-base sm:text-lg font-bold text-[#0F2544]">
                    ✓ (선정규모) 단독·연합형{' '}
                    <span className="text-amber-700 underline decoration-amber-400 underline-offset-4">
                      총 100개 사업단
                    </span>
                    <span className="block sm:inline sm:ml-3 text-xs sm:text-sm font-medium text-slate-600 mt-1 sm:mt-0">
                      ※ 대학·사업단 유형·지역 구분 없이 분야별 선정 예정
                    </span>
                  </p>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: '신청요건',
                      lines: [
                        '문제 발굴 및 학생 지원 역량을 갖춘 대학·산업대학·교육대학·전문대학 (고등교육법 제2조 제1호~제4호)',
                        '단독형 또는 연합형으로 대학별 1개 사업단 신청',
                      ],
                    },
                    {
                      label: '평가방법',
                      lines: [
                        '기관평가인증 및 재정지원 제한대학 해당 여부 등 기본 적격성 확인',
                        '대학 역량, 사업 수행계획 등을 종합 평가',
                      ],
                    },
                    {
                      label: '평가주체',
                      lines: [
                        '사업 전문성이 높은 산·학·연 전문가 평가위원회 구성·운영',
                        '평가 공정성 확보를 위해 상피제 적용',
                      ],
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 rounded-lg overflow-hidden border border-slate-200"
                    >
                      <div className="sm:col-span-3 bg-[#1A3F6E] text-white px-4 py-4 text-sm font-bold flex items-center sm:justify-center">
                        {row.label}
                      </div>
                      <div className="sm:col-span-9 bg-slate-50/70 px-5 py-3.5 text-sm text-slate-800 space-y-1.5">
                        {row.lines.map((line) => (
                          <p key={line} className="leading-relaxed">
                            · {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 13: 2027년 선정평가 계획 ② 선정 평가 지표 */}
            {currentSlide === 12 && (
              <div className="space-y-4">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅲ. 신규대학 선정 계획
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    ② 선정 평가 지표
                  </h3>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
                    <thead>
                      <tr className="bg-[#0F2544] text-white font-bold">
                        <th className="py-2.5 px-4 w-36">구분</th>
                        <th className="py-2.5 px-4">평가항목</th>
                        <th className="py-2.5 px-4 w-20 text-right">배점</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 tabular-nums">
                      {EVALUATION_METRICS.map((row) => (
                        <tr key={row.category} className="hover:bg-slate-50/70">
                          <td className="py-2.5 px-4 font-bold text-[#0F2544] bg-slate-50/80">
                            {row.category}
                          </td>
                          <td className="py-2.5 px-4 text-slate-700 leading-snug">
                            {row.criteria}
                          </td>
                          <td className="py-2.5 px-4 text-right font-bold text-[#0F2544]">
                            {row.score}
                          </td>
                        </tr>
                      ))}
                      <tr className="bg-[#1A3F6E] text-white font-bold">
                        <td colSpan={2} className="py-2.5 px-4 text-right">
                          합계
                        </td>
                        <td className="py-2.5 px-4 text-right tabular-nums">100</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Slide 14: 사업계획서 작성 시 유의사항 */}
            {currentSlide === 13 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅲ. 신규대학 선정 계획
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    사업계획서 작성 시 유의사항
                  </h3>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: '중복 지원 방지',
                      lines: [
                        '타 재정지원사업에서 지원받는 문제에 대한 중복 지원 불가',
                        '사업별 역할 분담 및 차별화 방안 기술',
                      ],
                    },
                    {
                      label: '다른 유형 부트캠프',
                      lines: [
                        '첨단인재형·실전인재형과 동시 선정 가능',
                        '습득한 전공·실무 지식의 현장 문제해결 활용 방안 및 역할 분담 필수',
                      ],
                    },
                    {
                      label: '신청 단위',
                      lines: [
                        '문제해결형 내 대학별 1개 사업단만 지원 가능',
                        '단독형 및 연합형 중복 신청 불가',
                      ],
                    },
                    {
                      label: '목표 타당성',
                      lines: [
                        '참여(예정) 학과가 다른 부트캠프·재정지원사업과 중복되는 경우',
                        '학생정원 등 인재양성 목표의 타당성 교차 점검 예정',
                      ],
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-1 sm:grid-cols-12 rounded-lg overflow-hidden border border-slate-200"
                    >
                      <div className="sm:col-span-3 bg-[#0F2544] text-white px-4 py-4 text-sm font-bold flex items-center sm:justify-center text-center">
                        {row.label}
                      </div>
                      <div className="sm:col-span-9 bg-slate-50/70 px-5 py-3.5 text-sm text-slate-800 space-y-1">
                        {row.lines.map((line) => (
                          <p key={line} className="leading-relaxed">
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Slide 15: 2027년 사업 추진일정(안) */}
            {currentSlide === 14 && (
              <div className="space-y-5">
                <div className="pb-3 border-b-2 border-[#0F2544]">
                  <p className="text-xs font-semibold text-[#0F766E] mb-1">
                    Ⅳ. 신청 방법 및 추진일정
                  </p>
                  <h3 className="text-2xl font-bold text-[#0F2544]">
                    2027년 사업 추진일정(안)
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {[
                    { period: "'26.12. ~ '27.1", event: '가신청 및 본신청 접수' },
                    { period: '~2027.2.', event: '신규 사업단 선정' },
                    {
                      period: '2027.3. ~ 6.',
                      event: '1학기 대학주도형 부트캠프 운영',
                    },
                    {
                      period: '2027.8.',
                      event: '대학주도형 권역별 예선 및 우수과제 후속 실증',
                    },
                    {
                      period: '2027.9. ~ 12.',
                      event: '2학기 기업·기관주도형 부트캠프 운영',
                    },
                    {
                      period: '2028.1. ~ 2.',
                      event: '기업·기관주도형 권역별 예선 및 전국 종합 본선, 사업 종료',
                    },
                  ].map((row) => (
                    <div
                      key={row.period}
                      className="grid grid-cols-1 sm:grid-cols-12 rounded-lg overflow-hidden border border-slate-200"
                    >
                      <div className="sm:col-span-3 bg-[#0F2544] text-white px-4 py-3 text-sm font-bold font-mono-tabular flex items-center sm:justify-center">
                        {row.period}
                      </div>
                      <div className="sm:col-span-9 bg-slate-50/70 px-5 py-3 text-sm sm:text-base font-medium text-slate-800 flex items-center">
                        {row.event}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Slide Footer Number */}
          <div
            className={`mt-6 pt-3 border-t flex items-center justify-between text-xs font-mono-tabular ${
              currentSlide === 0
                ? 'border-white/15 text-slate-300'
                : 'border-slate-200 text-slate-400'
            }`}
          >
            <span>2027 첨단산업 인재양성 부트캠프(문제해결형) 통합 설명회</span>
            <span className="font-bold">{pageNumberLabel}</span>
          </div>
        </div>

        {/* Bottom TOC Selector */}
        <div
          aria-label="슬라이드 목차"
          className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-start gap-1.5 overflow-x-auto"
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
