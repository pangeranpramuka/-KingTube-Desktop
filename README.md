<div align="center">
  <h1>👑 KingTube Desktop</h1>

  **A privacy-respecting YouTube and YouTube Music client for Windows with a native local recommendation engine.**

  KingTube Desktop is built with Rust, Tauri 2, React 19, and TypeScript by **Pangeran Pramuka Dev**.

  <p>
    <a href="https://sociabuzz.com/pangeranpramukadev/tribe"><img alt="Support on SociaBuzz Tribe" src="https://img.shields.io/badge/Support-SociaBuzz%20Tribe-FCB040?style=for-the-badge&logo=heart" height="40"></a>
    <a href="https://play.google.com/store/apps/dev?id=6854515995682979468"><img alt="Google Play Store" src="https://img.shields.io/badge/Google%20Play-Pangeran%20Pramuka%20Dev-00E676?style=for-the-badge&logo=googleplay" height="40"></a>
  </p>

  <p>
    <img alt="Desktop: Windows 10 / 11" src="https://img.shields.io/badge/Desktop-Windows%2010%20%2F%2011-blue?style=flat-square" height="28">
    <img alt="Built with Rust · Tauri 2" src="https://img.shields.io/badge/Built%20with-Rust%20%7C%20Tauri%202-orange?style=flat-square" height="28">
    <a href="LICENSE"><img alt="License: GPL-3.0" src="https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square" height="28"></a>
  </p>
</div>

> KingTube Desktop is under active development by **Pangeran Pramuka Dev**.

---

## Features

- **Native Video Playback:** Quality and codec selection, SABR/DASH/HLS support, chapters, subtitles, playback speed, queues, mini-player, and Picture-in-Picture.
- **YouTube Music Integration:** Home, search, artists, albums, playlists, "Play All" channel & collection buttons, queue management, synchronized lyrics, repeat, shuffle, and equalizer controls.
- **Dedicated Shorts Feed:** Comments, descriptions, saved Shorts, looping, auto-next, and timed scrolling modes.
- **Local Subscriptions & Library:** Subscriptions, playlists, Watch Later, likes, albums, video and music history, Continue Watching, and regional Explore feeds.
- **Channel Pages:** Full channel pages with videos, Shorts, playlists, community posts, comments, live chat support, and "Putar Semua" (Play All) buttons.
- **Built-in Integrations:** SponsorBlock, DeArrow, Return YouTube Dislike, and Discord Rich Presence integrations.
- **Google Play Store & Developer Branding:** Integrated developer links and ad banners linking directly to Pangeran Pramuka Dev's Android apps.

---

## 📦 Cara Install di Windows (Windows Installation Guide)

### 🇮🇩 VERSI INDONESIA
1. Download file `KingTube_0.1.0-beta4_x64-setup.exe` dari [GitHub Releases](https://github.com/pangeranpramuka/-KingTube-Desktop/releases).
2. Double-click file `.exe` tersebut untuk meng-install.
3. ⏩ **Cara Melewati Peringatan Keamanan Windows SmartScreen (Cuma 2 Klik):**
   * Saat jendela peringatan biru Windows SmartScreen muncul (*"Windows protected your PC"* / *"Unknown Publisher"*):
     1. Klik tulisan **"More info"** (*Informasi selengkapnya*).
     2. Klik tombol **"Run anyway"** (*Tetap jalankan*).
   * Aplikasi KingTube Desktop akan langsung ter-install dan berjalan 100% lancar dan aman!

### 🇬🇧 ENGLISH VERSION
1. Download `KingTube_0.1.0-beta4_x64-setup.exe` from [GitHub Releases](https://github.com/pangeranpramuka/-KingTube-Desktop/releases).
2. Double-click the `.exe` file to install.
3. ⏩ **Bypassing Windows SmartScreen Warning (2 Easy Clicks):**
   * When the Windows SmartScreen blue popup appears (*"Windows protected your PC"*):
     1. Click **"More info"**.
     2. Click **"Run anyway"**.
   * KingTube Desktop will install and run smoothly and 100% safely!

---

## Supported Platform

- **Windows 10 / Windows 11 (x64 & ARM64):** Native `.exe` installer.

---

## Support & Developer Links

- **Developer:** Pangeran Pramuka Dev (2026)
- **Official Blog:** [https://pangeranpramukadev.blogspot.com](https://pangeranpramukadev.blogspot.com)
- **SociaBuzz Tribe Support:** [https://sociabuzz.com/pangeranpramukadev/tribe](https://sociabuzz.com/pangeranpramukadev/tribe)
- **Google Play Store Apps:** [https://play.google.com/store/apps/dev?id=6854515995682979468](https://play.google.com/store/apps/dev?id=6854515995682979468)

---

## Development & Building

### Requirements
Node.js 22+, pnpm 11+, stable Rust, and [Tauri 2 prerequisites](https://v2.tauri.app/start/prerequisites/).

```sh
pnpm install
pnpm tauri dev
```

### Build Executable (.exe)
To compile a release Windows installer:

```sh
pnpm build
pnpm tauri build
```

The compiled installer will be saved at:
`src-tauri/target/release/bundle/nsis/KingTube_0.1.0-beta4_x64-setup.exe`

---

## License

KingTube Desktop is free software licensed under the [GNU General Public License v3.0](LICENSE).

Copyright © 2026 Pangeran Pramuka Dev
