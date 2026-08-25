import React from 'react';
import { PackageOpen, Gift, ExternalLink, Copy, Check, Sparkles, Database, Headphones, Film, ShieldCheck, Globe } from 'lucide-react';
import { SPECIAL_RESOURCES, DOMAIN_URL, MAIN_SITE_URL } from '../data/resources';
import { copyToClipboard, formatShareText } from '../utils/clipboard';

interface SpecialBannerProps {
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  totalResourcesCount: number;
}

export const SpecialBanner: React.FC<SpecialBannerProps> = ({ onShowToast, totalResourcesCount }) => {
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const handleCopy = async (key: string, title: string, url: string, code: string) => {
    const text = formatShareText(title, url, code);
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedKey(key);
      onShowToast(`已复制「${title}」口令！打开中国移动云盘APP即可自动转存`, 'success');
      setTimeout(() => setCopiedKey(null), 2500);
    } else {
      onShowToast('复制失败，请手动长按链接复制', 'error');
    }
  };

  return (
    <div className="w-full bg-gradient-to-b from-blue-50/70 via-slate-50 to-slate-50 pt-6 pb-4 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Welcome Title & Slogan */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/80 text-blue-800 text-xs font-semibold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            网盘吧旗下移动云盘分站 · 官方永久分享通道 · 高速免流不限速
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            移动云盘精选资源分享站
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-slate-600 flex items-center justify-center flex-wrap gap-2">
            <span>本站为网盘吧分站（139.wangpan8.com），汇聚 150+ 热门有声小说、高清国漫与经典书库</span>
            <a 
              href={MAIN_SITE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-600 hover:text-blue-700 font-semibold underline inline-flex items-center gap-0.5"
            >
              <span>访问网盘吧主站</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>

        {/* Featured 2 Key Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-6">
          
          {/* Card 1: 全部资源一键打包 */}
          <div 
            id="all-in-one-card"
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900 via-blue-900 to-slate-900 text-white p-5 sm:p-6 shadow-xl shadow-indigo-950/15 border border-indigo-700/50 flex flex-col justify-between"
          >
            {/* Background glow decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-blue-500/20 border border-blue-400/30 text-blue-300">
                    <PackageOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-amber-400 text-slate-950 uppercase tracking-wider mb-0.5">
                      终极推荐
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      全部资源一键打包合集
                    </h2>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-blue-200">提取码</div>
                  <div className="font-mono text-base font-bold text-amber-300 bg-black/30 px-2 py-0.5 rounded border border-white/10">
                    {SPECIAL_RESOURCES.allInOne.code}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed mb-4">
                {SPECIAL_RESOURCES.allInOne.description}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
              <button
                onClick={() => handleCopy('all', SPECIAL_RESOURCES.allInOne.title, SPECIAL_RESOURCES.allInOne.url, SPECIAL_RESOURCES.allInOne.code)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-medium text-xs sm:text-sm shadow-md transition-all cursor-pointer"
              >
                {copiedKey === 'all' ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey === 'all' ? '已复制打包口令' : '复制打包口令'}</span>
              </button>

              <a
                href={SPECIAL_RESOURCES.allInOne.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/30 text-white font-medium text-xs sm:text-sm border border-white/20 transition-all shadow-md"
              >
                <span>直达移动网盘</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90" />
              </a>
            </div>
          </div>

          {/* Card 2: 免费领取4T空间福利 */}
          <div 
            id="free-storage-card"
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white p-5 sm:p-6 shadow-xl shadow-teal-950/15 border border-emerald-700/50 flex flex-col justify-between"
          >
            {/* Background glow decoration */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
                    <Gift className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-400 text-slate-950 uppercase tracking-wider mb-0.5">
                      专属福利
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                      移动云盘免费领 4TB 空间
                    </h2>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-emerald-200">提取码</div>
                  <div className="font-mono text-base font-bold text-amber-300 bg-black/30 px-2 py-0.5 rounded border border-white/10">
                    {SPECIAL_RESOURCES.freeStorage.code}
                  </div>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed mb-4">
                {SPECIAL_RESOURCES.freeStorage.description}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
              <button
                onClick={() => handleCopy('storage', SPECIAL_RESOURCES.freeStorage.title, SPECIAL_RESOURCES.freeStorage.url, SPECIAL_RESOURCES.freeStorage.code)}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-medium text-xs sm:text-sm shadow-md transition-all cursor-pointer"
              >
                {copiedKey === 'storage' ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedKey === 'storage' ? '已复制领空间口令' : '复制领取口令'}</span>
              </button>

              <a
                href={SPECIAL_RESOURCES.freeStorage.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 active:bg-white/30 text-white font-medium text-xs sm:text-sm border border-white/20 transition-all shadow-md"
              >
                <span>直达领取通道</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-90" />
              </a>
            </div>
          </div>

        </div>

        {/* Quick Trust Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 py-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <Database className="w-4 h-4 text-blue-600 shrink-0" />
            <div className="text-xs font-medium text-slate-700">
              <span className="font-bold text-slate-900">{totalResourcesCount}+</span> 优质云盘资源
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <Headphones className="w-4 h-4 text-purple-600 shrink-0" />
            <div className="text-xs font-medium text-slate-700">
              <span className="font-bold text-slate-900">94+</span> 热门有声书合集
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <Film className="w-4 h-4 text-amber-600 shrink-0" />
            <div className="text-xs font-medium text-slate-700">
              <span className="font-bold text-slate-900">16+</span> 高清国漫与番剧
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <div className="text-xs font-medium text-slate-700">
              <span className="font-bold text-slate-900">100%</span> 长期有效加密分享
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
