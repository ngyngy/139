import React from 'react';
import { Search, Heart, HelpCircle, HardDrive, Share2, Sparkles, X, Globe, ExternalLink, Link2 } from 'lucide-react';
import { DOMAIN_URL, MAIN_SITE_URL } from '../data/resources';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  favoritesCount: number;
  activeCategory: string;
  onSelectCategory: (cat: any) => void;
  onOpenGuide: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  onScrollToLinks?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  favoritesCount,
  activeCategory,
  onSelectCategory,
  onOpenGuide,
  onShowToast,
  onScrollToLinks,
}) => {
  const handleShareSite = async () => {
    const text = `移动云盘精选资源分享站（网盘吧分站 139.wangpan8.com | 海量有声小说/国漫番剧/免费4T空间福利）：${DOMAIN_URL}`;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      onShowToast('本站分享链接已复制，快去分享给好友吧！', 'success');
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">
          
          {/* Logo & Domain Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div 
              id="brand-logo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0"
            >
              <HardDrive className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-base sm:text-xl font-bold tracking-tight text-slate-900">
                  移动云盘分站
                </span>
                <span className="inline-flex items-center px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                  139.wangpan8.com
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 hidden sm:block">
                网盘吧旗下移动云盘专属资源站 · 免流不限速
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-sm sm:max-w-md mx-1 sm:mx-3">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </div>
              <input
                id="search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="搜索小说、主播、动漫、图书..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-100/80 hover:bg-slate-100 focus:bg-white text-slate-900 rounded-xl border border-transparent focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-hidden transition-all placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute inset-y-0 right-0 pr-2.5 flex items-center text-slate-400 hover:text-slate-600"
                  aria-label="清空搜索"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Main Site Portal Button */}
            <a
              id="main-site-btn"
              href={MAIN_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all shadow-2xs"
              title="访问网盘吧主站 (www.wangpan8.com)"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600 shrink-0" />
              <span className="hidden sm:inline">网盘吧主站</span>
              <span className="sm:hidden">主站</span>
              <ExternalLink className="w-3 h-3 text-blue-500 opacity-70" />
            </a>

            {/* Guide Button */}
            <button
              id="guide-btn"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition-colors"
              title="转存与使用教程"
            >
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span className="hidden md:inline">转存教程</span>
            </button>

            {/* Favorites Button */}
            <button
              id="favorites-btn"
              onClick={() => onSelectCategory(activeCategory === 'favorites' ? 'all' : 'favorites')}
              className={`inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-xl transition-all ${
                activeCategory === 'favorites'
                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                  : 'text-slate-700 hover:text-rose-600 hover:bg-rose-50/50'
              }`}
              title="我的收藏"
            >
              <Heart className={`w-4 h-4 ${favoritesCount > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}`} />
              <span className="hidden md:inline">收藏</span>
              {favoritesCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] sm:text-xs font-bold rounded-full bg-rose-500 text-white leading-none">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Friendly links quick anchor */}
            {onScrollToLinks && (
              <button
                id="header-friendlinks-btn"
                onClick={onScrollToLinks}
                className="hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
                title="查看友情链接与生态导航"
              >
                <Link2 className="w-3.5 h-3.5 text-slate-500" />
                <span>友链</span>
              </button>
            )}

            {/* Share Site */}
            <button
              id="share-site-btn"
              onClick={handleShareSite}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-blue-700 bg-slate-100 hover:bg-slate-200/80 rounded-xl transition-colors"
              title="复制本站分享口令"
            >
              <Share2 className="w-3.5 h-3.5 text-slate-500" />
              <span>分享</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
