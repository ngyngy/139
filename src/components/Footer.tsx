import React from 'react';
import { HardDrive, ArrowUp, Sparkles, Heart, ShieldAlert, Globe, ExternalLink, Link2, Star } from 'lucide-react';
import { DOMAIN_URL, MAIN_SITE_URL, FRIEND_LINKS, SPECIAL_RESOURCES } from '../data/resources';

interface FooterProps {
  onScrollToTop: () => void;
  onOpenGuide: () => void;
  onSelectCategory: (cat: any) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToTop,
  onOpenGuide,
  onSelectCategory,
}) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs border-t border-slate-800 pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Brand & Sub-station Info */}
          <div className="md:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-sm">
                <HardDrive className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-bold tracking-tight">移动云盘精选资源站</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-blue-900/80 text-blue-300 border border-blue-700/60 font-semibold">
                    分站 139.wangpan8.com
                  </span>
                </div>
              </div>
            </div>
            
            <p className="text-slate-400 leading-relaxed text-xs sm:text-sm max-w-md">
              本站为 <strong className="text-white">网盘吧</strong>（www.wangpan8.com）旗下移动云盘专属资源分站。专注为广大听友与读者提供高质量移动云盘资源汇总，涵盖热门网络有声小说、高清国漫番剧、经典电子书及学习工具，永久有效不限速。
            </p>

            {/* Main Station Link Card */}
            <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 max-w-md flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-slate-300">
                <Globe className="w-4 h-4 text-blue-400 shrink-0" />
                <span>
                  <strong className="text-white">网盘吧主站：</strong>
                  <span className="text-slate-400">www.wangpan8.com</span>
                </span>
              </div>
              <a
                href={MAIN_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors shrink-0"
              >
                <span>直达主站</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span>资源快捷分类</span>
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onSelectCategory('featured')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
                  <span>🌟</span>
                  <span>精选力荐专区</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('xianxia')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
                  <span>⚔️</span>
                  <span>修仙玄幻有声书</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('history')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
                  <span>⏳</span>
                  <span>年代重生与历史穿越</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('anime')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
                  <span>🎬</span>
                  <span>热门国漫与番剧 (16部)</span>
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('books')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5">
                  <span>📚</span>
                  <span>区块链原典与名校试卷</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Useful Tools & Links */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <span>站内服务与福利</span>
            </h4>
            <ul className="space-y-2">
              <li>
                <a href={MAIN_SITE_URL} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1">
                  <span>🌐 网盘吧主站官网</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={SPECIAL_RESOURCES.allInOne.url} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  📦 全部资源打包 (码: 4ura)
                </a>
              </li>
              <li>
                <a href={SPECIAL_RESOURCES.freeStorage.url} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300 transition-colors">
                  🎁 免费领取 4TB 空间 (码: z3rv)
                </a>
              </li>
              <li>
                <button onClick={onOpenGuide} className="hover:text-white transition-colors cursor-pointer">
                  📖 移动云盘一键转存教程
                </button>
              </li>
              <li>
                <button onClick={() => onSelectCategory('favorites')} className="hover:text-white transition-colors cursor-pointer">
                  💖 我的收藏夹
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Friendly Links Section in Footer */}
        <div className="pt-8 border-t border-slate-800/80 mb-8">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Link2 className="w-4 h-4 text-blue-400" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                友情链接导航
              </h4>
            </div>
            <span className="text-[11px] text-slate-500">点击直达合作精品站点</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            {FRIEND_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition-colors ${
                  link.isMainSite
                    ? 'bg-blue-900/60 hover:bg-blue-900 text-blue-200 border-blue-700/80 font-bold'
                    : 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 hover:text-white border-slate-700/70 hover:border-slate-600'
                }`}
                title={`${link.name}: ${link.desc}`}
              >
                {link.isMainSite && <Star className="w-3 h-3 text-amber-400 fill-amber-400" />}
                <span>{link.name}</span>
                {link.badge && (
                  <span className="text-[10px] px-1 rounded bg-black/40 text-slate-400">
                    {link.badge}
                  </span>
                )}
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            ))}
          </div>
        </div>

        {/* Disclaimer & Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 shrink-0 text-slate-600" />
            <span>
              免责声明：本站所有资源均收集自中国移动云盘公开分享链接，仅供学习、交流与试听试看，版权归原作者所有。
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span>© 2026 139.wangpan8.com · 网盘吧分站</span>
            <button
              onClick={onScrollToTop}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>回到顶部</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
