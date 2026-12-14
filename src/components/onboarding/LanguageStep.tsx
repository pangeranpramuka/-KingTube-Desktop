import { Globe, Languages, Sparkles } from 'lucide-react';
import { appLanguageOptions } from '../../lib/i18n/appLanguageOptions';
import { useAppLanguage } from '../../lib/i18n/useAppLanguage';
import { REGION_OPTIONS } from '../../lib/regionOptions';
import { SETTINGS } from '../../lib/settings/schema';
import { usePreference } from '../../lib/usePreference';
import { Select } from '../ui/Select';

export function LanguageStep() {
  const [appLanguage, setAppLanguage] = useAppLanguage();
  const [trendingRegion, setTrendingRegion] = usePreference(SETTINGS.TRENDING_REGION, 'ID');

  return (
    <div className="flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto">
      <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-red-900/30 text-primary border border-primary/30 shadow-[0_0_20px_rgba(229,0,0,0.2)]">
        <Globe size={32} />
      </div>

      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
        <Sparkles size={14} />
        <span>Welcome to KingTube Desktop</span>
      </div>

      <h1 className="mb-3 text-4xl font-bold tracking-tight text-chrome-neutral-100 sm:text-5xl">
        Pilih Bahasa & Wilayah
      </h1>
      <p className="mb-10 text-base text-chrome-neutral-400">
        Sesuaikan bahasa aplikasi dan lokasi tren video sesuai keinginan Anda.
      </p>

      <div className="w-full space-y-4 text-start bg-surface-container/60 backdrop-blur-md p-6 rounded-2xl border border-outline-soft/40 shadow-lg">
        {/* App Language Choice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Languages size={20} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Bahasa Aplikasi (App Language)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Pilih bahasa antarmuka KingTube
              </span>
            </div>
          </div>
          <div className="w-full sm:w-48">
            <Select
              value={appLanguage || 'id'}
              onChange={(val) => setAppLanguage(val)}
              options={appLanguageOptions()}
            />
          </div>
        </div>

        {/* Trending Region Choice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <Globe size={20} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Wilayah Konten (Content Region)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Lagu & video tren akan disesuaikan dengan negara ini
              </span>
            </div>
          </div>
          <div className="w-full sm:w-48">
            <Select
              value={trendingRegion || 'ID'}
              onChange={(val) => setTrendingRegion(val)}
              options={REGION_OPTIONS}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LanguageStep;
