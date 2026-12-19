import { Download, ExternalLink, Eye } from 'lucide-react';
import {
  AWARD_ROWS,
  BUDGET_SEGMENTS,
  DOCS_MAP,
  KIAT_NOTICE_PAGE_URL,
  PRIMARY_DOC_KEYS,
  type DocKey,
} from '../data/bootcampData';

interface DocumentsPanelProps {
  onDownload: (key: DocKey) => void;
  onOpenModal: (key: DocKey) => void;
}

export function DocumentsPanel({ onDownload, onOpenModal }: DocumentsPanelProps) {
  return (
    <section aria-labelledby="docs-heading" className="space-y-12">
      {/* Section Header */}
      <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 tracking-[0.01em] mb-1.5">
            01 · KIAT 사업 문서 자료실
          </p>
          <h2 id="docs-heading" className="text-2xl font-bold tracking-tight text-[#0F2544]">
            KIAT 사업 문서 다운로드
          </h2>
          <p className="text-sm text-slate-600 mt-1.5">
            교육부·KIAT 공식 공고문, 사업 운영계획, 사업계획서 양식 PDF 원본을 바로 내려받거나 핵심 요약을 확인할 수 있습니다.
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-2 shrink-0">
          <a
            href={KIAT_NOTICE_PAGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#0D9488]" />
            KIAT 공식 사업공고 페이지
          </a>
          <p className="text-xs text-slate-500 font-mono-tabular whitespace-nowrap">
            K-pass 본신청 마감 · 2027. 1. 11.(월) 15:00
          </p>
        </div>
      </div>

      {/* 3 Document Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRIMARY_DOC_KEYS.map((key) => {
          const doc = DOCS_MAP[key];
          return (
            <article
              key={doc.key}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <p className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="text-[#0F766E] font-semibold">{doc.kicker}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {doc.fileType}
                      {doc.pageCount ? ` ${doc.pageCount}쪽` : ''}
                    </span>
                  </p>
                  {doc.key === 'notice' && (
                    <a
                      href={KIAT_NOTICE_PAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="KIAT 공식 사업공고 페이지 바로가기"
                      aria-label="KIAT 공식 사업공고 페이지 바로가기"
                      className="inline-flex items-center justify-center w-7 h-7 rounded-md text-slate-400 hover:text-[#0D9488] hover:bg-slate-100 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>

                <h3 className="text-base font-bold text-[#0F2544] leading-snug mb-5">
                  {doc.title}
                </h3>

                <dl className="space-y-3 text-sm text-slate-700 mb-6">
                  {doc.highlights.map((item) => (
                    <div key={item.label} className="leading-relaxed">
                      <dt className="inline font-semibold text-slate-900 mr-1.5">
                        {item.label}:
                      </dt>
                      <dd className="inline text-slate-600">{item.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onDownload(doc.key)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <Download className="w-3.5 h-3.5" />
                  {doc.fileUrl ? `${doc.fileType} 다운로드` : '다운로드'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal(doc.key)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
                >
                  <Eye className="w-3.5 h-3.5" />
                  핵심 요약 보기
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Institutional Reference Strip: Budget Allocation & Competition Awards */}
      <div className="pt-8 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Budget Allocation (6 cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">
              [붙임1] 예산 편성 기준 · 지원항목 간 변경·전용 불가
            </p>
            <h3 className="text-lg font-bold text-[#0F2544]">
              사업단당 9억 원 세부 배분 구조
            </h3>
          </div>

          {/* Stacked Bar */}
          <div
            className="flex h-9 w-full rounded-lg overflow-hidden text-xs font-semibold text-white tabular-nums"
            role="img"
            aria-label="교과운영 5억, 학생팀 2.5억, 멘토링 1억, 문제발굴 0.5억 비율 막대"
          >
            {BUDGET_SEGMENTS.map((seg) => (
              <div
                key={seg.label}
                style={{ width: `${seg.share}%` }}
                className={`${seg.colorClass} flex items-center justify-center px-1.5 whitespace-nowrap overflow-hidden`}
                title={`${seg.label}: ${seg.amount} (${seg.share}%)`}
              >
                {seg.share >= 20 ? seg.amount : ''}
              </div>
            ))}
          </div>

          {/* Hairline-divided tabular breakdown list */}
          <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
            {BUDGET_SEGMENTS.map((seg) => (
              <div
                key={seg.label}
                className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 font-semibold text-slate-900">
                    <span
                      aria-hidden="true"
                      className={`inline-block w-2.5 h-2.5 rounded-sm shrink-0 ${seg.colorClass}`}
                    />
                    <span className="truncate">{seg.label}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 pl-[18px]">
                    {seg.detail}
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <div className="font-bold text-[#0F2544]">{seg.amount}</div>
                  <div className="text-xs text-slate-500">{seg.share.toFixed(1)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Problem-Solving Competition Awards (6 cols) */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-1">
              대한민국 대학생 문제해결대전 · 총 50억 원 규모
            </p>
            <h3 className="text-lg font-bold text-[#0F2544]">
              우수 성과 포상 계획
            </h3>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3 px-4">훈격 / 부문</th>
                  <th className="py-3 px-4">시상 규모</th>
                  <th className="py-3 px-4 text-right">선정 규모</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {AWARD_ROWS.map((row) => (
                  <tr key={row.tier} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 font-semibold text-slate-900">
                      {row.tier}
                    </td>
                    <td className="py-3 px-4 font-bold text-[#0F766E]">
                      {row.prize}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-600">
                      {row.count}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
