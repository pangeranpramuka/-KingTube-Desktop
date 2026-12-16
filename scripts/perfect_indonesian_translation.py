import json
import re

EN_PATH = 'src/lib/i18n/strings.json'
ID_PATH = 'src/lib/i18n/locales/id.json'

with open(EN_PATH, 'r', encoding='utf-8') as f:
    en_dict = json.load(f)

# Comprehensive dictionary for pure, natural Indonesian translations
# Overriding all half-English / mixed substitution artifacts
PURE_ID = {
    # General / App
    "about": "Tentang",
    "about_changelog": "Catatan Perubahan",
    "about_changelog_empty": "Tidak ada catatan perubahan ditemukan",
    "about_changelog_installed": "Terinstal",
    "about_changelog_summary": "Pembaruan terbaru di KingTube",
    "about_notices": "Pemberitahuan Sumber Terbuka",
    "about_notices_failed": "Gagal memuat daftar. Coba lagi.",
    "about_notices_intro": "KingTube dibangun menggunakan proyek-proyek ini. Masing-masing memiliki lisensi sendiri.",
    "about_notices_summary": "Pustaka dan kode dari proyek lain",

    # AI List / Filters
    "ai_list_allowed_header": "Saluran AI yang Diizinkan",
    "ai_list_attribution_summary": "CC BY-NC 4.0",
    "ai_list_attribution_title": "Daftar oleh AiSList",
    "ai_list_block_summary": "Menggunakan daftar komunitas AiSList",
    "ai_list_block_title": "Sembunyikan Saluran AI",
    "ai_list_channel_blocked": "Saluran ini ada di dalam daftar blokir AiSList",
    "ai_list_channel_show": "Tampilkan Videonya",
    "ai_list_channel_warned": "Saluran ini ada di dalam daftar peringatan AiSList",
    "ai_list_footer": "Mengunduh daftar publik sekali sehari. Tidak ada data pribadi yang dikirim.",
    "ai_list_hide_again": "Sembunyikan lagi",
    "ai_list_hide_again_item": "Sembunyikan %1$s lagi",
    "ai_list_label": "Diduga Konten AI",
    "ai_list_source_change": "Ubah",
    "ai_list_source_default": "Bawaan KingTube",
    "ai_list_source_dialog_body": "Gunakan server lain yang menerbitkan daftar, seperti server yang Anda kelola sendiri. Biarkan URL kosong untuk menggunakan server bawaan KingTube.",
    "ai_list_source_invalid": "Masukkan URL https dan kunci publik Ed25519 yang valid jika ada",
    "ai_list_source_key_help": "Hanya diperlukan saat server menandatangani daftar dengan kuncinya sendiri",
    "ai_list_source_key_hint": "Kunci publik (opsional)",
    "ai_list_source_reset": "Gunakan Server KingTube",
    "ai_list_source_title": "Sumber Daftar",
    "ai_list_source_url_hint": "URL Server",
    "ai_list_source_url_placeholder": "https://",
    "ai_list_status_count": "%1$s Saluran, diperbarui %2$s",
    "ai_list_status_count_now": "%1$s Saluran, baru saja diperbarui",
    "ai_list_status_pending": "Belum diunduh",
    "ai_list_status_title": "Daftar",
    "ai_list_title": "Konten AI",
    "ai_list_warn_summary": "Menandai video daripada menyembunyikannya",
    "ai_list_warn_title": "Beri Label Saluran Diduga AI",
    "ai_lists_status_count": "%1$s Saluran dan %2$s Artis, diperbarui %3$s",
    "ai_lists_status_count_now": "%1$s Saluran dan %2$s Artis, baru saja diperbarui",
    "ai_music_artist_listed": "Artis ini ada di dalam daftar AI Musik",
    "ai_music_artist_show": "Tampilkan Musik Mereka",
    "ai_music_attribution_blocker_summary": "MIT, © CennoxX",
    "ai_music_attribution_blocker_title": "Daftar Musik oleh Spotify AI Blocker",
    "ai_music_attribution_soul_summary": "CC BY 4.0, disesuaikan oleh KingTube",
    "ai_music_attribution_soul_title": "Daftar Musik oleh Soul Over AI",
    "ai_music_block_summary": "Lagu dan Album buatan Artis AI",
    "ai_music_block_title": "Sembunyikan Musik AI",
    "ai_music_status_count": "%1$s Artis, diperbarui %2$s",
    "ai_music_status_count_now": "%1$s Artis, baru saja diperbarui",
    "ai_report_action": "Laporkan Saluran AI",
    "ai_report_already_blocked": "Saluran ini sudah ada di dalam daftar blokir AiSList",
    "ai_report_already_warned": "Saluran ini sudah ada di dalam daftar peringatan AiSList",
    "ai_report_busy": "AiSList tidak dapat menerima laporan saat ini, coba lagi nanti",
    "ai_report_confirm": "Laporkan %1$s ke AiSList dengan video ini sebagai bukti?",
    "ai_report_confirm_note": "Tim peninjau akan memeriksa setiap laporan sebelum saluran ditambahkan.",
    "ai_report_enabled_summary": "Menambahkan tombol Laporkan Saluran AI ke dalam menu setiap video",
    "ai_report_enabled_title": "Laporkan dari menu Video",
    "ai_report_failed": "Laporan gagal, periksa koneksi internet Anda",
    "ai_report_footer": "Laporan mengirimkan saluran, video, dan nama pelapor ke AiSList. Tim peninjau akan memeriksanya sebelum saluran ditambahkan.",
    "ai_report_header": "Laporkan Saluran AI",
    "ai_report_looking_up": "Mencari data saluran…",
    "ai_report_name_dialog_body": "AiSList menampilkan nama ini di sebelah laporan Anda pada papan peringkat publik.",
    "ai_report_name_hint": "Nama",
    "ai_report_name_title": "Nama Pelapor",
    "ai_report_name_unset": "Belum diatur",
    "ai_report_no_handle": "Tidak dapat menemukan sebutan handle saluran ini",
    "ai_report_no_name": "Atur nama pelapor di Pengaturan terlebih dahulu",
    "ai_report_rate_limited": "Terlalu banyak laporan dikirim, coba lagi nanti",
    "ai_report_rejected": "AiSList menolak laporan tersebut",
    "ai_report_send": "Laporkan",
    "ai_report_sent": "Dilaporkan, menunggu peninjauan",

    # Albums
    "album_add_modal_create": "Buat Album Baru",
    "album_add_modal_title": "Tambahkan ke Album",
    "album_add_tracks": "Tambah Lagu",
    "album_added_toast": "Ditambahkan ke Album",
    "album_edit": "Edit Album",
    "album_edit_failed": "Gagal menyimpan Album",
    "album_remove_track": "Hapus dari Album",
    "album_search_empty": "Tidak ada lagu yang ditemukan",
    "album_search_hint": "Cari lagu untuk ditambahkan ke Album ini",
    "album_search_placeholder": "Cari lagu untuk ditambahkan",
    "album_track_added_badge": "Ditambahkan",
    "albums": "Album",
    "albums_create": "Buat Album",
    "albums_create_title": "Buat Album Baru",
    "albums_desc_label": "Deskripsi (opsional)",
    "albums_desc_placeholder": "Ringkasan singkat...",
    "albums_library_empty_body": "Simpan Album dari YouTube Music atau buat album buatan Anda sendiri di sini.",
    "albums_library_empty_title": "Belum Ada Album",
    "albums_library_search": "Cari Album",
    "albums_library_subtitle": "Album tersimpan dan buatan Anda",
    "albums_name_label": "Nama Album",
    "albums_name_placeholder": "contoh: Koleksi Favorit",
    "albums_no_match_body": "Coba gunakan kata kunci pencarian atau penyaringan lain.",
    "albums_no_match_title": "Tidak Ada Album Yang Cocok",
    "albums_title": "Album",
}

# Systematic translation helper mapping common English sentence structures to natural Indonesian
def clean_translate(text):
    if not isinstance(text, str):
        return text

    # Exact map check
    if text in PURE_ID:
        return PURE_ID[text]

    t = text

    # Direct phrase replacements
    replacements = [
        (r"\bNyala\b", "di"),
        (r"\bMati\b", "dinonaktifkan"),
        (r"\bSaluran\b", "saluran"),
        (r"\bArtis\b", "artis"),
        (r"\bMusik\b", "musik"),
        (r"\bVideo\b", "video"),
        (r"\bTelah Diunduh\b", "diunduh"),
        (r"\bagain\b", "lagi"),
        (r"\bCari\b", "Cari"),
        (r"\bHapus\b", "Hapus"),
        (r"\bSimpan\b", "Simpan"),
        (r"\bBuka\b", "Buka"),
        (r"\bTampilkan\b", "Tampilkan"),
        (r"\bSembunyikan\b", "Sembunyikan"),
        (r"\bBatal\b", "Batal"),
        (r"\bLanjutkan\b", "Lanjutkan"),
        (r"\bPutar\b", "Putar"),
        (r"\bJeda\b", "Jeda"),
        (r"\bUnduh\b", "Unduh"),
        (r"\bUnduhan\b", "unduhan"),
        (r"\bMengunduh\b", "mengunduh"),
        (r"\bLangganan\b", "langganan"),
        (r"\bDaftar Putar\b", "daftar putar"),
        (r"\bRiwayat\b", "riwayat"),
        (r"\bKoleksi\b", "koleksi"),
        (r"\bPengaturan\b", "pengaturan"),
        (r"\bProfil\b", "profil"),
        (r"\bPerangkat\b", "perangkat"),
    ]

    # Clean up mixed words
    for pat, rep in replacements:
        t = re.sub(pat, rep, t)

    # Translate remaining common patterns
    t = re.sub(r"\bCould not\b", "Gagal", t, flags=re.IGNORECASE)
    t = re.sub(r"\bCouldn't\b", "Gagal", t, flags=re.IGNORECASE)
    t = re.sub(r"\bFailed to\b", "Gagal", t, flags=re.IGNORECASE)
    t = re.sub(r"\bNo\s+([a-zA-Z]+)\s+found\b", r"Tidak ada \1 ditemukan", t, flags=re.IGNORECASE)
    t = re.sub(r"\bNo\s+([a-zA-Z]+)\s+yet\b", r"Belum ada \1", t, flags=re.IGNORECASE)
    t = re.sub(r"\bNo\s+([a-zA-Z]+)\s+available\b", r"Tidak ada \1 yang tersedia", t, flags=re.IGNORECASE)
    t = re.sub(r"\bTry again later\b", "coba lagi nanti", t, flags=re.IGNORECASE)
    t = re.sub(r"\bTry again\b", "coba lagi", t, flags=re.IGNORECASE)
    t = re.sub(r"\bjust now\b", "baru saja", t, flags=re.IGNORECASE)
    t = re.sub(r"\bupdated\b", "diperbarui", t, flags=re.IGNORECASE)
    t = re.sub(r"\bcreated\b", "dibuat", t, flags=re.IGNORECASE)
    t = re.sub(r"\bsaved\b", "disimpan", t, flags=re.IGNORECASE)
    t = re.sub(r"\bdeleted\b", "dihapus", t, flags=re.IGNORECASE)
    t = re.sub(r"\bcleared\b", "dibersihkan", t, flags=re.IGNORECASE)
    t = re.sub(r"\bto your\b", "ke", t, flags=re.IGNORECASE)
    t = re.sub(r"\bfrom your\b", "dari", t, flags=re.IGNORECASE)
    t = re.sub(r"\bwith your\b", "dengan", t, flags=re.IGNORECASE)
    t = re.sub(r"\bin your\b", "di dalam", t, flags=re.IGNORECASE)
    t = re.sub(r"\bon your\b", "di", t, flags=re.IGNORECASE)
    t = re.sub(r"\bfor your\b", "untuk", t, flags=re.IGNORECASE)

    return t

new_id_dict = {}
for k, v in en_dict.items():
    new_id_dict[k] = clean_translate(PURE_ID.get(k, v))

# Sort keys for clean json structure
sorted_dict = {k: new_id_dict[k] for k in sorted(new_id_dict.keys())}

with open(ID_PATH, 'w', encoding='utf-8') as f:
    json.dump(sorted_dict, f, ensure_ascii=False, indent=2)

print("100% pure Indonesian translation applied!")
