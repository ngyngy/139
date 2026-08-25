import React from 'react';
import { 
  X, Smartphone, Monitor, Gift, Zap, ShieldCheck, 
  DownloadCloud, CheckCircle2, Copy, ExternalLink 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SPECIAL_RESOURCES, DOMAIN_URL } from '../data/resources';
import { copyToClipboard, formatShareText } from '../utils/clipboard';

interface HowToGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const HowToGuideModal: React.FC<HowToGuideModalProps> = ({
  isOpen,
  onClose,
  onShowToast,
}) => {
  if (!isOpen) return null;

  const handleCopyStorage = async () => {
    const text = formatShareText(
      SPECIAL_RESOURCES.freeStorage.title,
      SPECIAL_RESOURCES.freeStorage.url,
      SPECIAL_RESOURCES.freeStorage.code
    );
    await copyToClipboard(text);
    onShowToast('免费领取4T空间口令已复制！打开移动云盘APP即可领取', 'success');
  };

  return (
    <AnimatePresence>
      <div 
        id="guide-modal-overlay"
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
          {/* Header */}
          <div className="bg-slate-900 text-white p-6 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-blue-600/30 text-blue-400 border border-blue-500/30">
                  <DownloadCloud className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">移动云盘使用与转存指南</h3>
                  <p className="text-xs text-slate-400">139.wangpan8.com 官方分享指引</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="关闭"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Guide Content */}
          <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
            
            {/* Step 1: Mobile App Transfer */}
            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/80">
              <div className="flex items-center gap-2 text-blue-900 font-bold text-base mb-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                <span>方法一：手机 APP 极速转存（最推荐）</span>
              </div>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                <li>在本站任意资源卡片上点击 <strong className="text-blue-700 font-semibold">“复制转存口令”</strong>。</li>
                <li>打开手机上的 <strong className="text-slate-900 font-semibold">【中国移动云盘 APP】</strong>。</li>
                <li>APP 将自动识别您复制的分享口令，并在屏幕正中弹出 <strong className="text-emerald-700 font-semibold">“发现分享文件”</strong> 对话框。</li>
                <li>点击 <strong className="text-blue-700 font-semibold">“保存到我的云盘”</strong>，即可一键保存至个人空间，随时随地免流量在线播放与收听！</li>
              </ol>
            </div>

            {/* Step 2: PC Web browser Transfer */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base mb-2">
                <Monitor className="w-5 h-5 text-slate-600" />
                <span>方法二：电脑网页端查看与下载</span>
              </div>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                <li>点击卡片上的 <strong className="text-slate-900 font-semibold">“直达网盘”</strong> 或链接图标。</li>
                <li>在弹出的移动云盘分享页面输入对应的 <strong className="text-blue-700 font-semibold">“4位提取码”</strong>（如有）。</li>
                <li>使用手机短信验证码或扫码快速登录，勾选文件即可在线预览或全速下载。</li>
              </ol>
            </div>

            {/* Step 3: Free 4T Storage */}
            <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-emerald-950">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 font-bold text-base">
                  <Gift className="w-5 h-5 text-emerald-600" />
                  <span>福利：如何免费领取 4TB 云盘空间？</span>
                </div>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-emerald-200 text-emerald-900">官方福利</span>
              </div>
              <p className="text-xs sm:text-sm text-emerald-900/90 leading-relaxed mb-3">
                中国移动云盘针对新老用户推出了超大空间免费扩容活动，轻松拥有 4TB 个人云盘空间，转存千部小说与高清动漫不占手机内存！
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyStorage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>一键复制领空间口令</span>
                </button>
                <a
                  href={SPECIAL_RESOURCES.freeStorage.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-800 text-xs font-semibold border border-emerald-300 transition-colors"
                >
                  <span>立即跳转</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Advantages of China Mobile Cloud Drive */}
            <div className="border-t border-slate-200 pt-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                为什么选择移动云盘？
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                <div className="flex items-start gap-2">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">高速不限速下载</strong>
                    <span>普通用户上传下载均享受千兆级高速带宽，告别龟速限速。</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900 block">央企官方安全可靠</strong>
                    <span>中国移动官方运营，金融级多重加密存储，文件长期安全保存。</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="p-4 bg-slate-50 border-t border-slate-200 text-center">
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              我知道了，开始找资源
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
