import React from 'react';
import { 
  Copy, ExternalLink, Heart, Headphones, Film, BookOpen, 
  Wrench, Check, Sparkles, User, ListMusic, Key, Info, Share2 
} from 'lucide-react';
import { ResourceItem } from '../types';
import { copyToClipboard, formatShareText } from '../utils/clipboard';

interface ResourceCardProps {
  resource: ResourceItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (resource: ResourceItem) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
  onShowToast,
}) => {
  const [isCopied, setIsCopied] = React.useState(false);
  const [isCodeCopied, setIsCodeCopied] = React.useState(false);

  const handleCopyLink = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = formatShareText(resource.title, resource.url, resource.code);
    const success = await copyToClipboard(text);
    if (success) {
      setIsCopied(true);
      onShowToast(`已复制「${resource.cleanTitle}」移动云盘转存口令！`, 'success');
      setTimeout(() => setIsCopied(false), 2000);
    } else {
      onShowToast('复制失败，请手动长按链接', 'error');
    }
  };

  const handleCopyCodeOnly = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!resource.code) return;
    const success = await copyToClipboard(resource.code);
    if (success) {
      setIsCodeCopied(true);
      onShowToast(`提取码 ${resource.code} 已复制到剪贴板！`, 'success');
      setTimeout(() => setIsCodeCopied(false), 2000);
    }
  };

  const getTypeIcon = () => {
    switch (resource.type) {
      case 'anime':
        return <Film className="w-3.5 h-3.5 text-amber-500" />;
      case 'book':
        return <BookOpen className="w-3.5 h-3.5 text-emerald-500" />;
      case 'tool':
      case 'collection':
        return <Wrench className="w-3.5 h-3.5 text-indigo-500" />;
      default:
        return <Headphones className="w-3.5 h-3.5 text-blue-500" />;
    }
  };

  const getTypeLabel = () => {
    switch (resource.type) {
      case 'anime': return '国漫动画';
      case 'book': return '精品图书';
      case 'tool': return '实用工具';
      case 'collection': return '综合合集';
      default: return '有声小说';
    }
  };

  return (
    <div
      id={`resource-card-${resource.id}`}
      onClick={() => onOpenDetail(resource)}
      className="group relative bg-white rounded-2xl border border-slate-200/90 hover:border-blue-400 p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
    >
      {/* Top Meta Bar */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {/* Type badge */}
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700">
              {getTypeIcon()}
              <span>{getTypeLabel()}</span>
            </span>

            {/* Status / Episodes Badge */}
            {resource.episodes && (
              <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium ${
                resource.isFinished
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/60'
                  : 'bg-amber-50 text-amber-700 border border-amber-200/60'
              }`}>
                {resource.episodes}
              </span>
            )}

            {/* Featured Hot badge */}
            {resource.isFeatured && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200">
                <Sparkles className="w-2.5 h-2.5" />
                推荐
              </span>
            )}
          </div>

          {/* Favorite Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(resource.id);
            }}
            className={`p-1.5 rounded-lg transition-colors ${
              isFavorite
                ? 'text-rose-500 bg-rose-50 hover:bg-rose-100'
                : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100'
            }`}
            title={isFavorite ? '取消收藏' : '加入收藏'}
            aria-label="收藏"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1 mb-1.5 leading-snug">
          {resource.cleanTitle}
        </h3>

        {/* Subtitle / Anchor Info */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mb-2.5">
          {resource.anchor && (
            <div className="flex items-center gap-1 text-slate-600">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>主播: <strong className="font-medium text-slate-800">{resource.anchor}</strong></span>
            </div>
          )}
          {resource.code && (
            <button
              onClick={handleCopyCodeOnly}
              className="inline-flex items-center gap-1 font-mono font-medium px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200/60 transition-colors"
              title="点击复制提取码"
            >
              <Key className="w-3 h-3 text-blue-500" />
              <span>提取码: <span className="font-bold">{resource.code}</span></span>
              {isCodeCopied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-2.5 h-2.5 text-blue-400 opacity-70" />}
            </button>
          )}
        </div>

        {/* Recommendation Text / Description snippet */}
        {resource.description && (
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 sm:line-clamp-3 mb-3 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
            {resource.description}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {resource.tags.slice(0, 4).map((tag, idx) => (
            <span
              key={idx}
              className="inline-block text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
        <button
          onClick={handleCopyLink}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-semibold transition-all shadow-xs cursor-pointer ${
            isCopied
              ? 'bg-emerald-600 text-white'
              : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white'
          }`}
          title="复制移动云盘一键转存口令"
        >
          {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{isCopied ? '已复制口令' : '复制口令'}</span>
        </button>

        <a
          href={resource.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-800 border border-slate-200/90 hover:border-slate-300 transition-colors shadow-2xs"
          title="在新窗口打开移动云盘链接"
        >
          <span>直达网盘</span>
          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
        </a>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetail(resource);
          }}
          className="inline-flex items-center justify-center p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-blue-600 border border-slate-200/80 transition-colors shrink-0"
          title="查看文案与推荐详情"
          aria-label="查看详情"
        >
          <Info className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
