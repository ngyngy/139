import React from 'react';
import { 
  X, Copy, ExternalLink, Key, User, BookOpen, 
  Check, Share2, Sparkles, Smartphone, ShieldCheck, Heart 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ResourceItem } from '../types';
import { copyToClipboard, formatShareText } from '../utils/clipboard';
import { DOMAIN_URL } from '../data/resources';

interface ResourceDetailModalProps {
  resource: ResourceItem | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ResourceDetailModal: React.FC<ResourceDetailModalProps> = ({
  resource,
  onClose,
  isFavorite,
  onToggleFavorite,
  onShowToast,
}) => {
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [copiedCode, setCopiedCode] = React.useState(false);

  if (!resource) return null;

  const handleCopyFull = async () => {
    const text = formatShareText(resource.title, resource.url, resource.code);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedLink(true);
      onShowToast(`已复制完整转存口令！打开中国移动云盘APP即可转存`, 'success');
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCopyCode = async () => {
    if (!resource.code) return;
    const success = await copyToClipboard(resource.code);
    if (success) {
      setCopiedCode(true);
      onShowToast(`提取码 ${resource.code} 已复制`, 'success');
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  return (
    <AnimatePresence>
      <div 
        id="resource-modal-overlay"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/60 backdrop-blur-xs overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8"
        >
          {/* Top Modal Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white relative">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white backdrop-blur-xs">
                    {resource.type === 'anime' ? '国漫动画' : resource.type === 'book' ? '精品图书' : '精选有声小说'}
                  </span>
                  {resource.episodes && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-400 text-slate-950">
                      {resource.episodes}
                    </span>
                  )}
                  {resource.isFeatured && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500 text-white flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      精选力荐
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                  {resource.cleanTitle}
                </h2>
              </div>

              {/* Close Button & Favorite */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => onToggleFavorite(resource.id)}
                  className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
                  title="收藏本资源"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-400 text-rose-400' : ''}`} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
                  title="关闭"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            
            {/* Meta Info Bar */}
            <div className="flex flex-wrap items-center gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs sm:text-sm">
              {resource.anchor && (
                <div className="flex items-center gap-1.5 text-slate-700">
                  <User className="w-4 h-4 text-slate-400" />
                  <span>主播演播: <strong className="font-semibold text-slate-900">{resource.anchor}</strong></span>
                </div>
              )}
              {resource.code && (
                <div className="flex items-center gap-2 text-slate-700 ml-auto">
                  <Key className="w-4 h-4 text-blue-600" />
                  <span>提取码:</span>
                  <button
                    onClick={handleCopyCode}
                    className="font-mono font-bold text-blue-700 bg-blue-100 hover:bg-blue-200 px-2 py-0.5 rounded-lg border border-blue-300 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <span>{resource.code}</span>
                    {copiedCode ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-blue-500" />}
                  </button>
                </div>
              )}
            </div>

            {/* Recommendation Copy / Description */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                资源推荐与内容简介
              </h4>
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {resource.description || '暂无详细介绍，点击下方链接即可前往移动云盘查看与转存全部章节。'}
              </div>
            </div>

            {/* Tags */}
            <div>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                题材标签
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {resource.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Mobile App Transfer Tip Box */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-xs sm:text-sm text-amber-900 flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-amber-950">移动云盘一键转存小技巧：</p>
                <p className="mt-1 text-amber-800 leading-relaxed">
                  点击下方“复制完整口令”，然后打开手机上的【中国移动云盘 APP】，系统将自动识别剪贴板并弹出转存窗口，操作最方便！
                </p>
              </div>
            </div>

            {/* Raw Link Box */}
            <div className="p-3 bg-slate-100 rounded-xl font-mono text-xs text-slate-600 break-all border border-slate-200">
              <span className="font-semibold text-slate-800">云盘地址：</span>
              {resource.url}
            </div>

          </div>

          {/* Modal Action Footer */}
          <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex items-center gap-3">
            <button
              onClick={handleCopyFull}
              className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all shadow-md cursor-pointer ${
                copiedLink
                  ? 'bg-emerald-600 text-white'
                  : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white'
              }`}
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? '已复制转存口令' : '复制完整转存口令'}</span>
            </button>

            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-900 active:bg-black text-white text-sm font-bold transition-colors shadow-md"
            >
              <span>直达移动云盘</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
