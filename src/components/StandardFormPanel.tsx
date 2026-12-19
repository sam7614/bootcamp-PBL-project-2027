import {
  CheckSquare,
  Download,
  ExternalLink,
  RotateCcw,
  Square,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  PROBLEM_EXAMPLES,
  STANDARD_GUIDE_SECTIONS,
  SUBMISSION_CHECKLIST,
  type ProblemExample,
  type StandardSubTabId,
} from '../data/bootcampData';

interface StandardFormPanelProps {
  onDownloadFormTemplate: () => void;
  onDownloadExample: (example: ProblemExample) => void;
}

const CHECKLIST_STORAGE_KEY = 'kiat_2027_problem_checklist_v1';

export function StandardFormPanel({
  onDownloadFormTemplate,
  onDownloadExample,
}: StandardFormPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<StandardSubTabId>('guide');
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage write failure
    }
  }, [checkedIds]);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetChecklist = () => {
    setCheckedIds([]);
  };

  const selectedExample = PROBLEM_EXAMPLES.find((ex) => ex.id === activeSubTab);

  return (
    <section aria-labelledby="standard-heading" className="space-y-8">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500 tracking-[0.01em] mb-1.5">
            02 · 표준문제기술서 작성 안내 및 공식 예시 7종
          </p>
          <h2 id="standard-heading" className="text-2xl font-bold tracking-tight text-[#0F2544]">
            표준문제기술서(예시) 양식
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            기업·기관과 함께 발굴한 현장 문제를 구조화하는 4단계 가이드와 공식 작성 예시 PDF 7종을 확인·다운로드할 수 있습니다.
          </p>
        </div>
        <p className="text-xs text-slate-500 whitespace-nowrap">
          사업단당 최소 12개 문제 작성 필수
        </p>
      </div>

      {/* Download Banner for Official Form Template (inside 붙임3) */}
      <div className="bg-[#0F2544] text-white rounded-xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-teal-300 mb-1">
            [붙임3] 사업계획서 양식 내 [붙임2] 대학주도형 표준 문제기술서 서식 수록 (30~32쪽)
          </p>
          <h3 className="text-lg font-bold tracking-tight mb-1.5">
            표준문제기술서 공식 서식 PDF 다운로드
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            기본정보, 세부내용(현황·정의·해결), 실증 사항, 유의사항 작성 가이드가 포함된 공식 서식 PDF를 내려받거나 아래 7종 분야별 작성 예시 PDF를 확인하세요.
          </p>
        </div>
        <button
          type="button"
          onClick={onDownloadFormTemplate}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2544]"
        >
          <Download className="w-4 h-4" />
          공식 서식 PDF 다운로드
        </button>
      </div>

      {/* Interactive Segmented Sub-Tab Controls */}
      <div
        role="tablist"
        aria-label="표준문제기술서 가이드 및 예시 7종 선택"
        className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto"
      >
        <button
          role="tab"
          aria-selected={activeSubTab === 'guide'}
          type="button"
          onClick={() => setActiveSubTab('guide')}
          className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
            activeSubTab === 'guide'
              ? 'bg-white text-[#0F2544] shadow-xs'
              : 'text-slate-600 hover:text-[#0F2544]'
          }`}
        >
          양식 구성 가이드
        </button>
        {PROBLEM_EXAMPLES.map((ex) => (
          <button
            key={ex.id}
            role="tab"
            aria-selected={activeSubTab === ex.id}
            type="button"
            onClick={() => setActiveSubTab(ex.id)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              activeSubTab === ex.id
                ? 'bg-white text-[#0F2544] shadow-xs'
                : 'text-slate-600 hover:text-[#0F2544]'
            }`}
          >
            {ex.shortLabel}
          </button>
        ))}
      </div>

      {/* Panel Body */}
      {activeSubTab === 'guide' ? (
        <div className="space-y-8">
          {/* Direct Download Table for All 7 Official Example PDFs */}
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-0.5">
                  공식 배포 PDF 원본 · 7개 분야별 사례
                </p>
                <h3 className="text-lg font-bold text-[#0F2544]">
                  표준문제기술서 작성 예시 PDF 7종 바로받기
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                참고용 예시이며 동일 예시 원문 제출 불가
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {PROBLEM_EXAMPLES.map((ex) => (
                <div
                  key={ex.id}
                  className="px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 mb-1 tabular-nums">
                      <span className="font-mono-tabular font-bold text-[#0F766E]">
                        예시 {ex.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{ex.domains.join(' · ')}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ex.attribute}</span>
                      <span aria-hidden="true">·</span>
                      <span>PDF {ex.pageCount}쪽</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveSubTab(ex.id)}
                      className="text-left text-sm sm:text-base font-bold text-[#0F2544] hover:text-[#0F766E] transition-colors cursor-pointer"
                    >
                      {ex.title}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setActiveSubTab(ex.id)}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      핵심 보기
                    </button>
                    <a
                      href={ex.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      열기
                    </a>
                    <button
                      type="button"
                      onClick={() => onDownloadExample(ex)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      PDF 받기
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Guide */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="pb-5 mb-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-[#0F2544]">
                표준문제기술서 4단계 구성 가이드
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                본 예시는 참고용이며 반드시 동일 형식을 따를 필요는 없으나, 동일 예시를 그대로 제출할 수는 없습니다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {STANDARD_GUIDE_SECTIONS.map((sec) => (
                <div
                  key={sec.step}
                  className="bg-slate-50/70 border border-slate-200 rounded-lg p-5 space-y-3"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-tabular text-xs font-bold text-[#0F766E]">
                      {sec.step}
                    </span>
                    <h4 className="text-base font-bold text-[#0F2544]">
                      {sec.title}
                    </h4>
                  </div>

                  <div className="space-y-2.5 text-sm leading-relaxed">
                    {sec.items.map((item) => (
                      <p key={item.heading} className="text-slate-600">
                        <strong className="font-semibold text-slate-900 mr-1.5">
                          {item.heading}:
                        </strong>
                        {item.detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Pre-Submission Readiness Checklist */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">
                  대학 자체 검증용 · 브라우저에 자동 저장
                </p>
                <h3 className="text-lg font-bold text-[#0F2544]">
                  사업계획서 제출 전 필수 점검표
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-[#0F766E] tabular-nums">
                  {checkedIds.length} / {SUBMISSION_CHECKLIST.length} 항목 확인
                </span>
                {checkedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={resetChecklist}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    초기화
                  </button>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {SUBMISSION_CHECKLIST.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    aria-pressed={isChecked}
                    className="w-full py-3.5 text-left flex items-start gap-3 hover:bg-slate-50/80 px-2 -mx-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                  >
                    <span className="mt-0.5 text-[#0D9488] shrink-0">
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                    </span>
                    <div className="text-sm leading-relaxed">
                      <span className="font-semibold text-slate-900 mr-2">
                        {item.section}
                      </span>
                      <span
                        className={
                          isChecked ? 'line-through text-slate-400' : 'text-slate-600'
                        }
                      >
                        {item.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        selectedExample && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 pb-6 mb-6 border-b border-slate-100">
              <div>
                {/* Unboxed domain metadata with typographic separators */}
                <p className="text-xs font-semibold text-[#0F766E] flex flex-wrap items-center gap-x-2 gap-y-1 mb-2 tabular-nums">
                  <span>{selectedExample.domains.join(' · ')}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-600">{selectedExample.attribute}</span>
                  <span aria-hidden="true" className="text-slate-300">
                    ·
                  </span>
                  <span className="text-slate-500">
                    PDF 원본 {selectedExample.pageCount}쪽
                  </span>
                </p>

                <h3 className="text-xl font-bold text-[#0F2544] tracking-tight">
                  {selectedExample.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={selectedExample.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  PDF 원본 열기
                </a>
                <button
                  type="button"
                  onClick={() => onDownloadExample(selectedExample)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  PDF 원본 다운로드
                </button>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full border-collapse text-sm">
                <tbody className="divide-y divide-slate-200">
                  {selectedExample.rows.map((row) => (
                    <tr key={row.field} className="flex flex-col sm:table-row">
                      <th
                        scope="row"
                        className="sm:w-44 bg-slate-50 px-4 py-3.5 text-left font-bold text-[#0F2544] align-top sm:border-r border-slate-200"
                      >
                        {row.field}
                      </th>
                      <td className="px-4 py-3.5 text-slate-700 leading-relaxed space-y-1.5">
                        {row.content.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      )}
    </section>
  );
}
