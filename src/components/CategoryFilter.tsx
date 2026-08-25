import React from 'react';
import { 
  LayoutGrid, Sparkles, Swords, Building2, Clock, 
  Compass, Rocket, Film, BookOpen, Wrench, Heart,
  SlidersHorizontal, CheckCircle2, Radio, FileCode2
} from 'lucide-react';
import { CategoryId } from '../types';
import { CATEGORIES } from '../data/resources';

interface CategoryFilterProps {
  activeCategory: CategoryId;
  onSelectCategory: (id: CategoryId) => void;
  statusFilter: 'all' | 'finished' | 'ongoing';
  onStatusFilterChange: (status: 'all' | 'finished' | 'ongoing') => void;
  typeFilter: 'all' | 'audiobook' | 'anime' | 'book' | 'tool';
  onTypeFilterChange: (type: 'all' | 'audiobook' | 'anime' | 'book' | 'tool') => void;
  categoryCounts: Record<string, number>;
  sortBy: 'default' | 'episodes' | 'name';
  onSortByChange: (sort: 'default' | 'episodes' | 'name') => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  LayoutGrid,
  Sparkles,
  Swords,
  Building2,
  Clock,
  Compass,
  Rocket,
  Film,
  BookOpen,
  Wrench,
  Heart,
};

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  activeCategory,
  onSelectCategory,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  categoryCounts,
  sortBy,
  onSortByChange,
}) => {
  return (
    <div className="sticky top-16 sm:top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 py-3 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || LayoutGrid;
            const isSelected = activeCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs shadow-blue-500/20 font-semibold'
                    : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200/80 hover:text-slate-900'
                }`}
              >
                <IconComponent className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                <span>{cat.name}</span>
                {cat.badge && (
                  <span className={`px-1.5 py-0.2 text-[10px] font-bold rounded-full uppercase leading-none ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {cat.badge}
                  </span>
                )}
                <span className={`text-[11px] px-1 rounded-sm ${
                  isSelected ? 'text-blue-100 bg-blue-700/60' : 'text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Secondary Sub-filters & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 mt-1 border-t border-slate-100 text-xs text-slate-600">
          
          {/* Quick Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 flex items-center gap-1 mr-1">
              <SlidersHorizontal className="w-3 h-3" />
              筛选:
            </span>
            
            {/* Status toggle */}
            <button
              onClick={() => onStatusFilterChange('all')}
              className={`px-2.5 py-1 rounded-lg transition-colors ${
                statusFilter === 'all' 
                  ? 'bg-slate-800 text-white font-medium' 
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              全部状态
            </button>
            <button
              onClick={() => onStatusFilterChange(statusFilter === 'finished' ? 'all' : 'finished')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
                statusFilter === 'finished'
                  ? 'bg-emerald-600 text-white font-medium'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <CheckCircle2 className="w-3 h-3" />
              完结全本
            </button>
            <button
              onClick={() => onStatusFilterChange(statusFilter === 'ongoing' ? 'all' : 'ongoing')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg transition-colors ${
                statusFilter === 'ongoing'
                  ? 'bg-amber-600 text-white font-medium'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
            >
              <Radio className="w-3 h-3" />
              连载更新中
            </button>
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-1.5 ml-auto">
            <span className="text-slate-400">排序:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as any)}
              className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 py-1 px-2 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              <option value="default">默认推荐</option>
              <option value="episodes">按集数/篇幅</option>
              <option value="name">按名称 A-Z</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};
