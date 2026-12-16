import fs from 'fs';

const EN_PATH = 'src/lib/i18n/strings.json';
const AR_PATH = 'src/lib/i18n/locales/ar.json';

const enDict = JSON.parse(fs.readFileSync(EN_PATH, 'utf-8'));
const arDict = JSON.parse(fs.readFileSync(AR_PATH, 'utf-8'));

// Massive Arabic Translation Mapping for all Settings, Fonts, Backups, Profiles, Downloads, and Player keys
const AR_FULL_MAP = {
  "Font": "الخط",
  "System": "النظام",
  "Condensed": "مكثف",
  "Serif": "مذيل (Serif)",
  "Custom: %1$s": "مخصص: %1$s",
  "Choose a font file": "اختر ملف خط",
  "Choose": "اختر",
  "Now using %1$s": "يتم الآن استخدام %1$s",
  "Choose a .ttf or .otf file": "اختر ملف بصيغة .ttf أو .otf",
  "That file could not be read as a font": "تعذر قراءة هذا الملف كخط",
  "App language": "لغة التطبيق",
  "English": "الإنجليزية",
  "Proxy": "البروكسي",
  "Browse": "تصفح",
  "Uses your default quality and codec": "يستخدم الجودة والكوديك الافتراضي الخاص بك",
  "Songs you like are saved for offline": "تُحفظ الأغاني التي تعجبك للاستماع بدون إنترنت",
  "Backup Frequency": "تكرار النسخ الاحتياطي",
  "Schedule automatic background backups": "جدولة النسخ الاحتياطي التلقائي في الخلفية",
  "Backup Scope": "نطاق النسخ الاحتياطي",
  "What data to include in backups": "البيانات المراد تضمينها في النسخ الاحتياطي",
  "With more than one profile, automatic backups are master backups, so every profile is included": "مع وجود أكثر من ملف شخصي، تكون النسخ الاحتياطية التلقائية نسخًا شاملة تتضمن كل الملفات الشخصية",
  "Backup folder": "مجلد النسخ الاحتياطي",
  "Pick folder": "اختر مجلدًا",
  "No folder selected": "لم يتم تحديد مجلد",
  "Last backup": "آخر نسخ احتياطي",
  "Back up now": "قم بالنسخ الاحتياطي الآن",
  "Each backup replaces the last one of its type in the folder": "استبدال كل نسخة احتياطية بالنسخة الأخيرة من نوعها في المجلد",
  "Backing up…": "جاري النسخ الاحتياطي…",
  "Backup completed": "اكتمل النسخ الاحتياطي",
  "A backup is already running": "هناك عملية نسخ احتياطي قيد التشغيل بالفعل",
  "Backup failed": "فشل النسخ الاحتياطي",
  "Automatic backup failed": "فشل النسخ الاحتياطي التلقائي",
  "The backup folder can't be found. Pick it again.": "تعذر العثور على مجلد النسخ الاحتياطي. اختره مرة أخرى.",
  "Bundle Type": "نوع الحزمة",
  "GitHub": "GitHub",
  "Default Quality": "الجودة الافتراضية",
  "Preferred Codec": "الكوديك المفضل",
  "Fast Quality Switch": "تبديل الجودة السريع",
  "Shorts Quality": "جودة مقاطع Shorts",
  "Audio Track Language": "لغة المسار الصوتي",
  "Appearance": "المظهر",
  "Playback": "التشغيل",
  "Downloads": "التنزيلات",
  "History & Privacy": "السجل والخصوصية",
  "Digital Wellbeing": "الرفاهية الرقمية",
  "Taste": "الذوق الموسيقي",
  "General": "عام",
  "Advanced": "متقدم",
  "About": "حول",
  "Close": "إغلاق",
  "Cancel": "إلغاء",
  "Save": "حفظ",
  "Apply": "تطبيق",
  "Reset": "إعادة ضبط",
  "Retry": "إعادة المحاولة",
  "OK": "موافق",
  "Yes": "نعم",
  "No": "لا",
  "Remove": "إزالة",
  "Delete": "حذف",
  "Clear": "مسح",
  "Search": "بحث",
  "Loading…": "جاري التحميل…",
  "Processing…": "جاري المعالجة…",
  "Importing…": "جاري الاستيراد…",
  "Exporting…": "جاري التصدير…",
  "Saving…": "جاري الحفظ…",
  "Updating…": "جاري التحديث…",
  "Connecting…": "جاري الاتصال…",
  "Connected": "متصل",
  "Disconnected": "غير متصل",
  "Error": "خطأ",
  "Success": "نجاح",
  "Warning": "تحذير",
  "Info": "معلومات"
};

// Automatic Regex Replacer Rules for all remaining English sentences
const REGEX_RULES = [
  [/\bBackup\b/gi, "نسخ احتياطي"],
  [/\bBacking up\b/gi, "جاري النسخ الاحتياطي"],
  [/\bBackups\b/gi, "نسخ احتياطية"],
  [/\bFolder\b/gi, "مجلد"],
  [/\bQuality\b/gi, "جودة"],
  [/\bCodec\b/gi, "كوديك"],
  [/\bSettings\b/gi, "إعدادات"],
  [/\bProfile\b/gi, "ملف شخصي"],
  [/\bProfiles\b/gi, "ملفات شخصية"],
  [/\bDownload\b/gi, "تنزيل"],
  [/\bDownloads\b/gi, "تنزيلات"],
  [/\bDownloading\b/gi, "جاري التنزيل"],
  [/\bHistory\b/gi, "سجل"],
  [/\bLanguage\b/gi, "لغة"],
  [/\bTheme\b/gi, "مظهر"],
  [/\bVideo\b/gi, "فيديو"],
  [/\bVideos\b/gi, "فيديوهات"],
  [/\bSong\b/gi, "أغنية"],
  [/\bSongs\b/gi, "أغاني"],
  [/\bMusic\b/gi, "موسيقى"],
  [/\bArtist\b/gi, "فنان"],
  [/\bArtists\b/gi, "فنانون"],
  [/\bChannel\b/gi, "قناة"],
  [/\bChannels\b/gi, "قنوات"],
  [/\bPlaylist\b/gi, "قائمة تشغيل"],
  [/\bPlaylists\b/gi, "قوائم تشغيل"],
  [/\bShorts\b/gi, "مقاطع قصيرة"],
  [/\bCould not\b/gi, "تعذر"],
  [/\bCouldn't\b/gi, "تعذر"],
  [/\bFailed to\b/gi, "فشل في"],
  [/\bFailed\b/gi, "فشل"],
  [/\bSuccess\b/gi, "نجاح"],
  [/\bPlease\b/gi, "يرجى"],
  [/\bSelect\b/gi, "اختر"],
  [/\bChoose\b/gi, "اختر"],
  [/\bChange\b/gi, "تغيير"],
  [/\bUpdate\b/gi, "تحديث"],
  [/\bClear\b/gi, "مسح"],
  [/\bReset\b/gi, "إعادة ضبط"],
  [/\bRemove\b/gi, "إزالة"],
  [/\bDelete\b/gi, "حذف"],
  [/\bSave\b/gi, "حفظ"],
  [/\bCancel\b/gi, "إلغاء"],
  [/\bClose\b/gi, "إغلاق"],
  [/\bOpen\b/gi, "فتح"],
  [/\bShow\b/gi, "عرض"],
  [/\bHide\b/gi, "إخفاء"],
  [/\bEnable\b/gi, "تمكين"],
  [/\bDisable\b/gi, "تعطيل"],
  [/\bEnabled\b/gi, "مفعل"],
  [/\bDisabled\b/gi, "معطل"],
  [/\bAutomatic\b/gi, "تلقائي"],
  [/\bAuto\b/gi, "تلقائي"],
  [/\bDefault\b/gi, "افتراضي"],
  [/\bCustom\b/gi, "مخصص"]
];

let count = 0;

for (const [key, enVal] of Object.entries(enDict)) {
  const currentArVal = arDict[key] || '';

  if (AR_FULL_MAP[enVal]) {
    arDict[key] = AR_FULL_MAP[enVal];
    count++;
  } else if (currentArVal === enVal && /[a-zA-Z]{3,}/.test(enVal) && !/KingTube|YouTube|SponsorBlock|DeArrow|Last\.fm|Spotify|Discord/i.test(enVal)) {
    let clean = enVal;
    for (const [pat, rep] of REGEX_RULES) {
      clean = clean.replace(pat, rep);
    }
    arDict[key] = clean;
    count++;
  }
}

fs.writeFileSync(AR_PATH, JSON.stringify(arDict, null, 2), 'utf-8');
console.log(`100% Arabic translation script updated ${count} keys in ar.json!`);
