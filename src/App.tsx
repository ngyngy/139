import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { 
  Search, HardDrive, PackageOpen, Gift, Filter, 
  HelpCircle, ArrowUp, RefreshCw, Layers, Sparkles, 
  AlertCircle, CheckCircle2, Bookmark, FolderHeart
} from 'lucide-react';
import { ResourceItem, CategoryId } from './types';
import { RESOURCES_DATA, CATEGORIES, SPECIAL_RESOURCES, DOMAIN_URL } from './data/resources';
import { Header } from './components/Header';
import { SpecialBanner } from './components/SpecialBanner';
import { CategoryFilter } from './components/CategoryFilter';
import { ResourceCard } from './components/ResourceCard';
import { ResourceDetailModal } from './components/ResourceDetailModal';
import { HowToGuideModal } from './components/HowToGuideModal';
import { FriendLinks } from './components/FriendLinks';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';
import { copyToClipboard } from './utils/clipboard';

const FAVORITES_STORAGE_KEY = 'wangpan8_139_favorites';

export default function App() {
  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'finished' | 'ongoing'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'audiobook' | 'anime' | 'book' | 'tool'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'episodes' | 'name'>('default');

  // Modal & Toast States
  const [selectedResource, setSelectedResource] = useState<ResourceItem | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Favorites in LocalStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Save favorites to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error('Failed to save favorites', e);
    }
  }, [favorites]);

  // Toast Helper
  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString().slice(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle Favorite
  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('已从收藏夹中移除', 'info');
        return prev.filter((item) => item !== id);
      } else {
        showToast('已成功加入我的收藏夹！', 'success');
        return [...prev, id];
      }
    });
  }, [showToast]);

  // Category counts calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: RESOURCES_DATA.length,
      favorites: favorites.length,
      featured: RESOURCES_DATA.filter((r) => r.isFeatured).length,
    };

    CATEGORIES.forEach((cat) => {
      if (cat.id !== 'all' && cat.id !== 'favorites' && cat.id !== 'featured') {
        counts[cat.id] = RESOURCES_DATA.filter((r) => r.category === cat.id).length;
      }
    });

    return counts;
  }, [favorites]);

  // Filtered & Sorted Resources
  const filteredResources = useMemo(() => {
    let list = [...RESOURCES_DATA];

    // 1. Category Filter
    if (activeCategory === 'favorites') {
      list = list.filter((r) => favorites.includes(r.id));
    } else if (activeCategory === 'featured') {
      list = list.filter((r) => r.isFeatured);
    } else if (activeCategory !== 'all') {
      list = list.filter((r) => r.category === activeCategory);
    }

    // 2. Search Query Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter((r) => {
        const titleMatch = r.title.toLowerCase().includes(q) || r.cleanTitle.toLowerCase().includes(q);
        const anchorMatch = r.anchor?.toLowerCase().includes(q);
        const tagMatch = r.tags.some((t) => t.toLowerCase().includes(q));
        const descMatch = r.description?.toLowerCase().includes(q);
        const codeMatch = r.code?.toLowerCase().includes(q);
        return titleMatch || anchorMatch || tagMatch || descMatch || codeMatch;
      });
    }

    // 3. Status Filter
    if (statusFilter === 'finished') {
      list = list.filter((r) => r.isFinished === true);
    } else if (statusFilter === 'ongoing') {
      list = list.filter((r) => r.isFinished === false);
    }

    // 4. Type Filter
    if (typeFilter !== 'all') {
      list = list.filter((r) => r.type === typeFilter);
    }

    // 5. Sorting
    if (sortBy === 'episodes') {
      list.sort((a, b) => {
        const getEp = (str?: string) => {
          if (!str) return 0;
          const match = str.match(/\d+/);
          return match ? parseInt(match[0], 10) : 0;
        };
        return getEp(b.episodes) - getEp(a.episodes);
      });
    } else if (sortBy === 'name') {
      list.sort((a, b) => a.cleanTitle.localeCompare(b.cleanTitle, 'zh-Hans-CN'));
    }

    return list;
  }, [activeCategory, searchQuery, statusFilter, typeFilter, sortBy, favorites]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToLinks = () => {
    const el = document.getElementById('friend-links-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setStatusFilter('all');
    setTypeFilter('all');
    setSortBy('default');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

      {/* Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        favoritesCount={favorites.length}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenGuide={() => setIsGuideOpen(true)}
        onShowToast={showToast}
        onScrollToLinks={scrollToLinks}
      />

      {/* Special Highlights Banner (4T Storage & All-in-one package) */}
      <SpecialBanner
        onShowToast={showToast}
        totalResourcesCount={RESOURCES_DATA.length}
      />

      {/* Category Navigation & Sub-filters */}
      <CategoryFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        typeFilter={typeFilter}
        onTypeFilterChange={setTypeFilter}
        categoryCounts={categoryCounts}
        sortBy={sortBy}
        onSortByChange={setSortBy}
      />

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Results Bar Info */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-900 text-base">
              {activeCategory === 'favorites'
                ? '我的收藏列表'
                : activeCategory === 'featured'
                ? '精选力荐合集'
                : CATEGORIES.find((c) => c.id === activeCategory)?.name || '全部资源'}
            </span>
            <span className="text-xs bg-slate-200/80 px-2 py-0.5 rounded-full font-medium text-slate-700">
              共 {filteredResources.length} 项资源
            </span>
            {searchQuery && (
              <span className="text-xs text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-md">
                搜索: &quot;{searchQuery}&quot;
              </span>
            )}
          </div>

          {(searchQuery || statusFilter !== 'all' || activeCategory !== 'all') && (
            <button
              onClick={handleClearFilters}
              className="text-xs font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
              <span>重置所有筛选</span>
            </button>
          )}
        </div>

        {/* Resources Grid */}
        {filteredResources.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {filteredResources.map((resource) => (
              <ResourceCard
                key={resource.id}
                resource={resource}
                isFavorite={favorites.includes(resource.id)}
                onToggleFavorite={handleToggleFavorite}
                onOpenDetail={setSelectedResource}
                onShowToast={showToast}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16 px-4 bg-white rounded-3xl border border-slate-200/80 my-4 shadow-2xs">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
              {activeCategory === 'favorites' ? (
                <FolderHeart className="w-8 h-8 text-rose-400" />
              ) : (
                <Search className="w-8 h-8 text-slate-400" />
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">
              {activeCategory === 'favorites' ? '您还没有收藏任何资源' : '没有找到匹配的资源'}
            </h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
              {activeCategory === 'favorites'
                ? '浏览资源时点击右上角的爱心图标，即可将喜爱的小说或动漫存入收藏夹以便随时转存。'
                : '请尝试更换关键词搜索，或点击下方按钮重置筛选条件浏览全部内容。'}
            </p>
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm transition-colors cursor-pointer shadow-md"
            >
              <RefreshCw className="w-4 h-4" />
              <span>浏览全部移动云盘资源</span>
            </button>
          </div>
        )}

      </main>

      {/* Floating Back to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-blue-600 shadow-lg border border-slate-200/80 backdrop-blur-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
        title="返回顶部"
        aria-label="返回顶部"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      {/* Resource Detail Modal */}
      <ResourceDetailModal
        resource={selectedResource}
        onClose={() => setSelectedResource(null)}
        isFavorite={selectedResource ? favorites.includes(selectedResource.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onShowToast={showToast}
      />

      {/* How To Guide Modal */}
      <HowToGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onShowToast={showToast}
      />

      {/* Friendly Links Section */}
      <FriendLinks onShowToast={showToast} />

      {/* Footer */}
      <Footer
        onScrollToTop={scrollToTop}
        onOpenGuide={() => setIsGuideOpen(true)}
        onSelectCategory={setActiveCategory}
      />

    </div>
  );
}
