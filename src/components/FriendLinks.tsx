import React from 'react';
import { ExternalLink, Link2, Sparkles, Globe, Compass, Star } from 'lucide-react';
import { FRIEND_LINKS, MAIN_SITE_URL } from '../data/resources';

interface FriendLinksProps {
  onShowToast?: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const FriendLinks: React.FC<FriendLinksProps> = ({ onShowToast }) => {
  return (
    <section id="friend-links-section" className="w-full bg-white border-t border-slate-200/90 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold mb-1.5">
              <Link2 className="w-3.5 h-3.5 text-blue-600" />
              <span>合作站点与生态导航</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              友情链接 · 优质网盘与导航推荐
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Globe className="w-4 h-4 text-slate-400" />
            <span>网盘吧主站：</span>
            <a 
              href={MAIN_SITE_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-bold text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center gap-0.5"
            >
              <span>www.wangpan8.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 13 Friendly Links Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {FRIEND_LINKS.map((link) => {
            const isMain = link.isMainSite;
            return (
              <a
                key={link.id}
                id={`friend-link-${link.id}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                  isMain
                    ? 'bg-gradient-to-br from-blue-50 via-indigo-50/40 to-white border-blue-300/80 hover:border-blue-500 shadow-xs hover:shadow-md'
                    : link.highlight
                    ? 'bg-slate-50/70 hover:bg-white border-slate-200/90 hover:border-blue-400 shadow-2xs hover:shadow-xs'
                    : 'bg-white hover:bg-slate-50/60 border-slate-200/70 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {isMain ? (
                        <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                      ) : (
                        <Globe className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                      )}
                      <h3 className={`font-bold text-sm truncate transition-colors ${
                        isMain ? 'text-blue-900 group-hover:text-blue-600' : 'text-slate-800 group-hover:text-blue-600'
                      }`}>
                        {link.name}
                      </h3>
                    </div>

                    {link.badge && (
                      <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold whitespace-nowrap ${
                        isMain
                          ? 'bg-blue-600 text-white'
                          : link.badge.includes('第1')
                          ? 'bg-amber-100 text-amber-800 border border-amber-300/60'
                          : link.badge.includes('第4')
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300/60'
                          : 'bg-slate-100 text-slate-600 border border-slate-200/80'
                      }`}>
                        {link.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed mb-2">
                    {link.desc}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100/90 flex items-center justify-between text-[11px] text-slate-400 group-hover:text-blue-600 transition-colors">
                  <span className="font-mono truncate max-w-[180px]">{link.url.replace('http://', '').replace('https://', '').replace(/\/$/, '')}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
};
