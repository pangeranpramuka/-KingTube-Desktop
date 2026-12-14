import React from 'react';
import { ExternalLink, Smartphone, Sparkles } from 'lucide-react';
import { openExternal } from '../../lib/openExternal';

export const PLAYSTORE_DEV_URL = "https://play.google.com/store/apps/dev?id=6854515995682979468";

export function PlayStoreBanner({ variant = 'sidebar' }: { variant?: 'sidebar' | 'home' | 'compact' }) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    void openExternal(PLAYSTORE_DEV_URL);
  };

  if (variant === 'sidebar') {
    return (
      <div
        onClick={handleClick}
        className="sidebar-when-expanded group relative mx-2 my-2 cursor-pointer overflow-hidden rounded-xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-surface-container-high to-emerald-900/20 p-3 transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_4px_16px_rgba(16,185,129,0.2)]"
      >
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md">
            <Smartphone size={16} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-[11px] font-bold tracking-wide text-emerald-400 uppercase">
              <span>Google Play</span>
              <Sparkles size={10} className="text-emerald-300 animate-pulse" />
            </div>
            <p className="truncate text-xs font-semibold text-chrome-neutral-100 group-hover:text-emerald-300 transition-colors">
              Pangeran Pramuka Dev
            </p>
          </div>
          <ExternalLink size={12} className="shrink-0 text-chrome-neutral-400 group-hover:text-emerald-300 transition-colors" />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={handleClick}
      className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-950/60 via-surface-container-high to-surface-container-low p-4 shadow-md transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_6px_24px_rgba(16,185,129,0.25)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg">
            <Smartphone size={24} />
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <span>Google Play Store</span>
              <Sparkles size={12} className="text-emerald-300" />
            </div>
            <h3 className="text-base font-bold text-chrome-neutral-100 group-hover:text-emerald-300 transition-colors">
              Aplikasi Android Pangeran Pramuka Dev
            </h3>
            <p className="text-xs text-chrome-neutral-400">
              Temukan aplikasi resmi Android lainnya di Google Play Store!
            </p>
          </div>
        </div>
        <div className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-emerald-500">
          <span>Lihat di Play Store</span>
          <ExternalLink size={14} />
        </div>
      </div>
    </div>
  );
}

export default PlayStoreBanner;
