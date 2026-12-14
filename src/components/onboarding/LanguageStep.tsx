import { Compass, Globe, Languages, Sparkles, Type } from 'lucide-react';
import { appLanguageOptions } from '../../lib/i18n/appLanguageOptions';
import { useAppLanguage } from '../../lib/i18n/useAppLanguage';
import { REGION_OPTIONS } from '../../lib/regionOptions';
import { CONTENT_LANGUAGE_OPTIONS } from '../../lib/contentLanguages';
import { SETTINGS } from '../../lib/settings/schema';
import { useBoolPref, usePreference } from '../../lib/usePreference';
import { Select } from '../ui/Select';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { getString } from '../../lib/i18n/index';

export function LanguageStep() {
  const [appLanguage, setAppLanguage] = useAppLanguage();
  const [regionPicker, setRegionPicker] = useBoolPref(SETTINGS.SHOW_REGION_PICKER_IN_EXPLORE, true);
  const [trendingRegion, setTrendingRegion] = usePreference(SETTINGS.TRENDING_REGION, 'ID');
  const [contentLanguage, setContentLanguage] = usePreference(SETTINGS.CONTENT_LANGUAGE, 'id');
  const [originalTitles, setOriginalTitles] = useBoolPref(SETTINGS.ORIGINAL_TITLES, false);

  return (
    <div className="flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-2xl mx-auto pb-6">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary/20 to-red-900/30 text-primary border border-primary/30 shadow-[0_0_20px_rgba(229,0,0,0.2)]">
        <Globe size={32} />
      </div>

      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
        <Sparkles size={14} />
        <span>Selamat Datang di KingTube Desktop</span>
      </div>

      <h1 className="mb-2 text-3xl font-bold tracking-tight text-chrome-neutral-100 sm:text-4xl">
        Bahasa & Wilayah (Language & Region)
      </h1>
      <p className="mb-6 text-sm text-chrome-neutral-400">
        Atur seluruh konfigurasi bahasa antarmuka, negara tren, dan bahasa konten YouTube Anda.
      </p>

      <div className="w-full space-y-3.5 text-start bg-surface-container/60 backdrop-blur-md p-5 rounded-2xl border border-outline-soft/40 shadow-lg">
        {/* 1. App Language Choice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Languages size={18} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Bahasa Aplikasi (App language)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Pilih bahasa tampilan untuk menu KingTube
              </span>
            </div>
          </div>
          <div className="w-full sm:w-52">
            <Select
              value={appLanguage || 'id'}
              onChange={(val) => setAppLanguage(val)}
              options={appLanguageOptions()}
            />
          </div>
        </div>

        {/* 2. Show Region Picker in Explore */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-sky-500/10 text-sky-400">
              <Compass size={18} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Pemilih Wilayah (Region Picker)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Tampilkan ikon bola dunia pada header Jelajahi
              </span>
            </div>
          </div>
          <ToggleSwitch checked={regionPicker} onChange={setRegionPicker} />
        </div>

        {/* 3. Trending Region Choice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-400">
              <Globe size={18} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Negara Konten (Content country)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Lagu & video tren disesuaikan dengan negara ini
              </span>
            </div>
          </div>
          <div className="w-full sm:w-52">
            <Select
              value={trendingRegion || 'ID'}
              onChange={(val) => setTrendingRegion(val)}
              options={REGION_OPTIONS}
            />
          </div>
        </div>

        {/* 4. Content Language Choice */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-purple-500/10 text-purple-400">
              <Languages size={18} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Bahasa Konten (Content Language)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Bahasa YouTube menuliskan tanggal, jumlah tayangan & label
              </span>
            </div>
          </div>
          <div className="w-full sm:w-52">
            <Select
              value={contentLanguage || 'id'}
              onChange={(val) => setContentLanguage(val)}
              options={[
                { value: '', label: getString('settings_content_language_default') },
                ...CONTENT_LANGUAGE_OPTIONS,
              ]}
            />
          </div>
        </div>

        {/* 5. Original Titles */}
        <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-high/60 border border-outline-soft/30">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-amber-500/10 text-amber-400">
              <Type size={18} />
            </div>
            <div>
              <label className="text-sm font-bold text-chrome-neutral-100 block">
                Judul Asli (Original titles)
              </label>
              <span className="text-xs text-chrome-neutral-400">
                Tampilkan judul asli daripada terjemahan otomatis YouTube
              </span>
            </div>
          </div>
          <ToggleSwitch checked={originalTitles} onChange={setOriginalTitles} />
        </div>
      </div>
    </div>
  );
}

export default LanguageStep;
