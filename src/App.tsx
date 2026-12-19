import { ExternalLink, FileText, LayoutList, Video } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import { DocumentModal } from './components/DocumentModal';
import { DocumentsPanel } from './components/DocumentsPanel';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MediaSlidesPanel } from './components/MediaSlidesPanel';
import { StandardFormPanel } from './components/StandardFormPanel';
import {
  DOCS_MAP,
  KIAT_NOTICE_PAGE_URL,
  type DocKey,
  type DocumentItem,
  type MainTabId,
  type ProblemExample,
} from './data/bootcampData';
import { downloadDocument, downloadStaticFile } from './utils/download';

const WORKSPACE_TABS: {
  id: MainTabId;
  label: string;
  icon: typeof FileText;
}[] = [
  { id: 'docs', label: 'KIAT 사업 문서', icon: FileText },
  { id: 'standard', label: '표준문제기술서 양식', icon: LayoutList },
  { id: 'media', label: '설명회 영상 및 슬라이드', icon: Video },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<MainTabId>('docs');
  const [modalDocKey, setModalDocKey] = useState<DocKey | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  const handleDownloadKey = useCallback(
    async (key: DocKey) => {
      const doc = DOCS_MAP[key];
      await downloadDocument(doc);
      showToast(`다운로드가 시작되었습니다: ${doc.filename}`);
    },
    [showToast],
  );

  const handleDownloadItem = useCallback(
    async (doc: DocumentItem) => {
      await downloadDocument(doc);
      showToast(`다운로드가 시작되었습니다: ${doc.filename}`);
    },
    [showToast],
  );

  const handleDownloadExample = useCallback(
    async (example: ProblemExample) => {
      await downloadStaticFile(example.fileUrl, example.filename);
      showToast(`다운로드가 시작되었습니다: ${example.filename}`);
    },
    [showToast],
  );

  const handleSelectTabAndScroll = useCallback((tab: MainTabId) => {
    setActiveTab(tab);
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleScrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeModalDoc = modalDocKey ? DOCS_MAP[modalDocKey] : null;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTabAndScroll}
        onScrollTop={handleScrollTop}
        onDownloadNotice={() => handleDownloadKey('notice')}
      />

      <HeroSection onJumpToTab={handleSelectTabAndScroll} />

      {/* Main Tabbed Workspace */}
      <main
        ref={workspaceRef}
        className="flex-1 max-w-[1180px] w-full mx-auto px-5 py-10 sm:py-12 scroll-mt-20"
      >
        {/* Workspace Segmented Tab Selector */}
        <div
          role="tablist"
          aria-label="설명회 포털 메뉴"
          className="inline-flex w-full sm:w-auto items-center gap-1 p-1 bg-slate-200/75 rounded-xl mb-10 overflow-x-auto"
        >
          {WORKSPACE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                  isActive
                    ? 'bg-[#0F2544] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F2544] hover:bg-white/60'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        {activeTab === 'docs' && (
          <DocumentsPanel
            onDownload={handleDownloadKey}
            onOpenModal={(key) => setModalDocKey(key)}
          />
        )}

        {activeTab === 'standard' && (
          <StandardFormPanel
            onDownloadFormTemplate={() => handleDownloadKey('form')}
            onDownloadExample={handleDownloadExample}
          />
        )}

        {activeTab === 'media' && <MediaSlidesPanel onNotify={showToast} />}
      </main>

      {/* Institutional Footer */}
      <footer className="bg-[#09172B] text-slate-300 border-t border-slate-800">
        <div className="max-w-[1180px] mx-auto px-5 py-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 text-xs sm:text-sm">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-white mb-1.5">
              부산대학교 AI융합교육원
            </h2>
            <p className="font-medium text-slate-300 mb-1">
              교육부 · 한국산업기술진흥원(KIAT)
            </p>
            <p className="text-slate-400">
              2027년 첨단산업 인재양성 부트캠프(문제해결형) 설명회 안내 포털
            </p>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <a
              href={KIAT_NOTICE_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-teal-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              <span>KIAT 공식 사업공고 페이지 바로가기</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <p className="text-slate-400">
              KIAT 사업 문서 3종, 표준문제기술서 예시 7종 및 설명회 발표자료(15쪽)가 공식 PDF 원본으로 제공됩니다.
            </p>
          </div>
        </div>
      </footer>

      {/* Document Summary Modal */}
      <DocumentModal
        doc={activeModalDoc}
        onClose={() => setModalDocKey(null)}
        onDownload={handleDownloadItem}
        onNotify={showToast}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-lg bg-[#09172B] text-white text-xs sm:text-sm font-semibold shadow-xl border border-white/15 transition-all duration-150 pointer-events-none max-w-[90vw] truncate ${
          toastMessage
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-3'
        }`}
      >
        {toastMessage}
      </div>
    </div>
  );
}
