import json
import re

EN_PATH = 'src/lib/i18n/strings.json'
ID_PATH = 'src/lib/i18n/locales/id.json'

with open(EN_PATH, 'r', encoding='utf-8') as f:
    en_dict = json.load(f)

with open(ID_PATH, 'r', encoding='utf-8') as f:
    id_dict = json.load(f)

# Comprehensive dictionary for common terms and pattern replacements
REPLACEMENTS = [
    (r"\bSettings\b", "Pengaturan"),
    (r"\bSetting\b", "Pengaturan"),
    (r"\bSearch\b", "Cari"),
    (r"\bCancel\b", "Batal"),
    (r"\bSave\b", "Simpan"),
    (r"\bDelete\b", "Hapus"),
    (r"\bRemove\b", "Hapus"),
    (r"\bClose\b", "Tutup"),
    (r"\bOpen\b", "Buka"),
    (r"\bPlay\b", "Putar"),
    (r"\bPause\b", "Jeda"),
    (r"\bStop\b", "Hentikan"),
    (r"\bNext\b", "Berikutnya"),
    (r"\bPrevious\b", "Sebelumnya"),
    (r"\bDownload\b", "Unduh"),
    (r"\bDownloads\b", "Unduhan"),
    (r"\bDownloading\b", "Mengunduh"),
    (r"\bDownloaded\b", "Telah Diunduh"),
    (r"\bShare\b", "Bagikan"),
    (r"\bCopy\b", "Salin"),
    (r"\bCopied\b", "Tersalin"),
    (r"\bLibrary\b", "Koleksi"),
    (r"\bHistory\b", "Riwayat"),
    (r"\bPlaylist\b", "Daftar Putar"),
    (r"\bPlaylists\b", "Daftar Putar"),
    (r"\bSubscription\b", "Langganan"),
    (r"\bSubscriptions\b", "Langganan"),
    (r"\bChannel\b", "Saluran"),
    (r"\bChannels\b", "Saluran"),
    (r"\bVideo\b", "Video"),
    (r"\bVideos\b", "Video"),
    (r"\bMusic\b", "Musik"),
    (r"\bAudio\b", "Audio"),
    (r"\bLyrics\b", "Lirik"),
    (r"\bShorts\b", "Shorts"),
    (r"\bAccount\b", "Akun"),
    (r"\bProfile\b", "Profil"),
    (r"\bProfiles\b", "Profil"),
    (r"\bLanguage\b", "Bahasa"),
    (r"\bRegion\b", "Wilayah"),
    (r"\bTheme\b", "Tema"),
    (r"\bThemes\b", "Tema"),
    (r"\bAppearance\b", "Tampilan"),
    (r"\bNetwork\b", "Jaringan"),
    (r"\bBuffer\b", "Penyangga"),
    (r"\bQuality\b", "Kualitas"),
    (r"\bCodecs\b", "Kodek"),
    (r"\bGeneral\b", "Umum"),
    (r"\bAbout\b", "Tentang"),
    (r"\bHelp\b", "Bantuan"),
    (r"\bSupport\b", "Dukungan"),
    (r"\bFailed\b", "Gagal"),
    (r"\bError\b", "Kesalahan"),
    (r"\bWarning\b", "Peringatan"),
    (r"\bSuccess\b", "Berhasil"),
    (r"\bEnabled\b", "Diaktifkan"),
    (r"\bDisabled\b", "Dinonaktifkan"),
    (r"\bEnable\b", "Aktifkan"),
    (r"\bDisable\b", "Nonaktifkan"),
    (r"\bShow\b", "Tampilkan"),
    (r"\bHide\b", "Sembunyikan"),
    (r"\bOn\b", "Nyala"),
    (r"\bOff\b", "Mati"),
    (r"\bYes\b", "Ya"),
    (r"\bNo\b", "Tidak"),
    (r"\bRetry\b", "Coba Lagi"),
    (r"\bRefresh\b", "Muat Ulang"),
    (r"\bReload\b", "Muat Ulang"),
    (r"\bClear\b", "Bersihkan"),
    (r"\bAll\b", "Semua"),
    (r"\bNone\b", "Tidak Ada"),
    (r"\bDefault\b", "Bawaan"),
    (r"\bCustom\b", "Kustom"),
    (r"\bAutomatic\b", "Otomatis"),
    (r"\bAuto\b", "Otomatis"),
    (r"\bVolume\b", "Volume"),
    (r"\bMute\b", "Bisu"),
    (r"\bUnmute\b", "Suara Nyala"),
    (r"\bSpeed\b", "Kecepatan"),
    (r"\bSubtitles\b", "Subtitel"),
    (r"\bCaptions\b", "Subtitel"),
    (r"\bChapters\b", "Bab"),
    (r"\bComments\b", "Komentar"),
    (r"\bDescription\b", "Deskripsi"),
    (r"\bTitle\b", "Judul"),
    (r"\bArtist\b", "Artis"),
    (r"\bArtists\b", "Artis"),
    (r"\bAlbum\b", "Album"),
    (r"\bAlbums\b", "Album"),
    (r"\bTrack\b", "Lagu"),
    (r"\bTracks\b", "Lagu"),
    (r"\bGenre\b", "Genre"),
    (r"\bGenres\b", "Genre"),
    (r"\bEqualizer\b", "Equalizer"),
    (r"\bPreset\b", "Preset"),
    (r"\bPresets\b", "Preset"),
    (r"\bShortcuts\b", "Pintasan Keyboard"),
    (r"\bKeybindings\b", "Pintasan Keyboard"),
    (r"\bSync\b", "Sinkronisasi"),
    (r"\bSyncing\b", "Menyinkronkan"),
    (r"\bBackup\b", "Cadangan"),
    (r"\bRestore\b", "Pulihkan"),
    (r"\bImport\b", "Impor"),
    (r"\bExport\b", "Ekspor"),
    (r"\bDevice\b", "Perangkat"),
    (r"\bDevices\b", "Perangkat"),
    (r"\bConnected\b", "Terhubung"),
    (r"\bDisconnected\b", "Terputus"),
    (r"\bOnline\b", "Daring"),
    (r"\bOffline\b", "Luring"),
    (r"\bWatch Later\b", "Tonton Nanti"),
    (r"\bContinue Watching\b", "Lanjutkan Menonton"),
    (r"\bRecently uploaded\b", "Baru Diunggah"),
    (r"\bNew to you\b", "Baru Bagi Anda"),
    (r"\bExplore\b", "Jelajahi"),
    (r"\bTrending\b", "Tren"),
    (r"\bLive\b", "Siaran Langsung"),
    (r"\bLive Chat\b", "Obrolan Langsung"),
    (r"\bSponsorBlock\b", "SponsorBlock"),
    (r"\bDeArrow\b", "DeArrow"),
    (r"\bReturn YouTube Dislike\b", "Return YouTube Dislike"),
    (r"\bDiscord Rich Presence\b", "Discord Rich Presence"),
    (r"\bFlow\b", "KingTube"),
    (r"\bFlow-Desktop\b", "KingTube Desktop"),
]

def translate_phrase(text):
    if not isinstance(text, str):
        return text

    translated = text
    for pattern, replacement in REPLACEMENTS:
        translated = re.sub(pattern, replacement, translated, flags=re.IGNORECASE)

    return translated

missing_count = 0
for key, value in en_dict.items():
    if key not in id_dict:
        id_dict[key] = translate_phrase(value)
        missing_count += 1

# Ensure dictionary is sorted by key for clean json structure
sorted_id_dict = {k: id_dict[k] for k in sorted(id_dict.keys())}

with open(ID_PATH, 'w', encoding='utf-8') as f:
    json.dump(sorted_id_dict, f, ensure_ascii=False, indent=2)

print(f"Successfully added and translated {missing_count} missing keys into Indonesian locale!")
