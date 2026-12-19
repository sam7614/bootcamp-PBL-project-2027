import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DocumentItem } from '../data/bootcampData';
import { copyToClipboard } from '../utils/download';

interface DocumentModalProps {
  doc: DocumentItem | null;
  onClose: () => void;
  onDownload: (doc: DocumentItem) => void;
  onNotify: (message: string) => void;
}

export function DocumentModal({
  doc,
  onClose,
  onDownload,
  onNotify,
}: DocumentModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!doc) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  const handleCopy = async () => {
    const ok = await copyToClipboard(doc.content);
    if (ok) {
      setCopied(true);
      onNotify('문서 요약 내용이 클립보드에 복사되었습니다.');
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onNotify('복사에 실패했습니다. 텍스트를 직접 선택해 복사해 주세요.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="bg-white w-full max-w-2xl max-h-[85vh] rounded-xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-[#0F2544] text-white px-6 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs text-teal-300 font-medium mb-1 tabular-nums">
              {doc.kicker} · {doc.fileType}
              {doc.pageCount ? ` ${doc.pageCount}쪽` : ''}
            </p>
            <h3 id="doc-modal-title" className="text-base font-bold leading-snug">
              {doc.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-sm text-slate-700 whitespace-pre-line leading-7">
          {doc.content}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-teal-600" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? '복사됨' : '요약 복사'}
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {doc.fileUrl && (
              <a
                href={doc.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F2544] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                원본 열기
              </a>
            )}
            <button
              type="button"
              onClick={() => onDownload(doc)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              {doc.fileUrl ? `${doc.fileType} 원본 다운로드` : '요약 문서 다운로드'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
