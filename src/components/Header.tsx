import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { MainTabId } from '../data/bootcampData';

interface HeaderProps {
  activeTab: MainTabId;
  onSelectTab: (tab: MainTabId) => void;
  onScrollTop: () => void;
  onDownloadNotice: () => void;
}

const NAV_ITEMS: { id: 'overview' | MainTabId; label: string }[] = [
  { id: 'overview', label: '사업 개요' },
  { id: 'docs', label: 'KIAT 사업 문서' },
  { id: 'standard', label: '표준문제기술서' },
  { id: 'media', label: '영상·슬라이드' },
];

export function Header({
  activeTab,
  onSelectTab,
  onScrollTop,
  onDownloadNotice,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: 'overview' | MainTabId) => {
    setMobileOpen(false);
    if (id === 'overview') {
      onScrollTop();
      return;
    }
    onSelectTab(id);
  };

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1180px] mx-auto h-full px-5 flex items-center justify-between gap-8">
        {/* Zone 1: Single text wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onScrollTop();
          }}
          className="text-base sm:text-lg font-extrabold tracking-tight text-[#0F2544] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded"
        >
          2027 첨단인재 부트캠프
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="주요 메뉴" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = item.id !== 'overview' && activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 rounded ${
                  isActive
                    ? 'text-[#0F2544]'
                    : 'text-slate-600 hover:text-[#0F2544]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-[17px] h-[2px] transition-opacity duration-150 ${
                    isActive ? 'bg-[#0D9488] opacity-100' : 'bg-slate-300 opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadNotice}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#0F2544] hover:bg-[#1A365D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2"
          >
            공고문 PDF 받기
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-5 py-4 shadow-sm">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = item.id !== 'overview' && activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-[#0F2544]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F2544]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadNotice();
              }}
              className="mt-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2544] hover:bg-[#1A365D] rounded-lg transition-colors"
            >
              공고문 PDF 받기
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
