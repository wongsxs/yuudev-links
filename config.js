/**
 * Konfigurasi utama halaman tautan & panduan Reels Mr. Wahyu (YuuDev).
 */
window.YUUDEV_CONFIG = {
  profile: {
    name: "Mr. Wahyu | AI & Coding Lab",
    handle: "@wahyuditri_",
    bio: "Lab AI Lokal, Otomasi & Trik Tech Praktis. Kumpulan command, prompt, dan link resmi dari Reels.",
    avatarUrl: "./avatar.png",
    initials: "MW"
  },
  reelsGuides: [
    {
      id: "konten-28",
      code: "#28",
      keyword: "GAS PDF",
      title: "AI Baca 50 PDF Gratis & Aman (Skripsi vs Kantor)",
      summary: "Bedain dokumen umum (NotebookLM) vs dokumen rahasia kantor (AnythingLLM + Ollama lokal).",
      steps: [
        "Dokumen umum / jurnal skripsi: buka notebooklm.google.com, upload hingga 50 PDF sekaligus, setiap jawaban ada sitasi halaman asli.",
        "Dokumen rahasia / kontrak kantor: install Ollama + AnythingLLM Desktop (anythingllm.com), pilih LLM Provider Ollama agar 100% offline."
      ],
      copyLabel: "Salin Checklist PDF",
      copyText: "1) Skripsi/Umum -> https://notebooklm.google.com (50 PDF + sitasi asli)\n2) Rahasia Kantor -> https://ollama.com + https://anythingllm.com (Provider: Ollama, 100% offline)",
      externalLabel: "Buka NotebookLM",
      externalUrl: "https://notebooklm.google.com"
    },
    {
      id: "konten-27",
      code: "#27",
      keyword: "GAS OLLAMA",
      title: "AI Lokal Gratis di Laptop 8 GB (Anti-Docker)",
      summary: "Pakai Qwen 2.5 Coder 1.5B / 3B (~1-2 GB RAM) + VS Code extension Continue.",
      steps: [
        "Install Ollama (ollama.com), jangan paksa model 7B+ di Windows RAM 8 GB.",
        "Tarik model ringan: ollama pull qwen2.5-coder:1.5b (atau :3b jika RAM lega).",
        "Hindari Docker di RAM 8 GB: jalankan via terminal (`ollama run`) atau `pip install open-webui`, dan colok ke VS Code pakai extension Continue."
      ],
      copyLabel: "Salin Command Ollama",
      copyText: "ollama pull qwen2.5-coder:1.5b\nollama run qwen2.5-coder:1.5b\n# Opsional UI ringan Python (tanpa Docker):\npip install open-webui",
      externalLabel: "Download Ollama",
      externalUrl: "https://ollama.com"
    },
    {
      id: "konten-26",
      code: "#26",
      keyword: "MAU",
      title: "Prompt AI Agent Bersihin Sampah Laptop Aman",
      summary: "Urutan 3 prompt aman: Diagnosa dulu, Backup JSON, lalu Audit Cache sebelum hapus.",
      steps: [
        "Jangan pernah suruh AI langsung 'hapus semua sampah Drive C'.",
        "Jalankan bertahap: Diagnosa -> Backup -> Cek ukuran folder cache AppData/Local."
      ],
      copyLabel: "Salin 3 Prompt Aman",
      copyText: "Prompt 1 (Diagnosa): Scan pemakaian RAM, CPU tertinggi, startup apps, dan sisa disk Drive C. Jangan ubah atau hapus apa pun dulu.\n\nPrompt 2 (Backup): Simpan backup setelan awal ke backup.json, lalu sarankan startup non-esensial yang aman dimatikan lewat Settings Windows.\n\nPrompt 3 (Audit Cache): Cek ukuran folder cache aplikasi terbesar di AppData/Local tanpa menyentuh folder kerja/dokumen, tunggu persetujuan saya sebelum menghapus."
    },
    {
      id: "konten-25",
      code: "#25",
      keyword: "GAS MAU",
      title: "Bikin Aplikasi AI 100% Offline di HP Android",
      summary: "Stack: React Native / Expo + llama.rn + Qwen 2.5 3B (.GGUF) + SQLite.",
      steps: [
        "Siapkan HP RAM minimal 6 GB, pakai model quantized Qwen 2.5 3B (.gguf ~1.8 GB).",
        "Integrasikan engine C++ `llama.rn` dengan `expo-sqlite` untuk riwayat chat lokal.",
        "Build `.APK` lewat Expo EAS Build (`eas build -p android --profile preview`)."
      ],
      copyLabel: "Salin Command Build APK",
      copyText: "npm install llama.rn expo-sqlite\neas build -p android --profile preview"
    },
    {
      id: "konten-24",
      code: "#24",
      keyword: "GAS VERCEL",
      title: "Deploy Website Gratis di Vercel + Sambung Domain",
      summary: "Online-in HTML, React, sampai Next.js pakai Hobby Plan + HTTPS gratis.",
      steps: [
        "Push kode ke GitHub -> login vercel.com via GitHub -> Hobby Plan -> Import Repo -> Deploy.",
        "Sambung domain sendiri: Project Settings -> Domains -> Add Domain -> arahkan DNS A Record (`76.76.21.21`) & CNAME (`cname.vercel-dns.com`)."
      ],
      copyLabel: "Salin Record DNS Vercel",
      copyText: "A Record (@): 76.76.21.21\nCNAME (www): cname.vercel-dns.com",
      externalLabel: "Buka Vercel",
      externalUrl: "https://vercel.com"
    },
    {
      id: "konten-23",
      code: "#23",
      keyword: "GAS SERVER",
      title: "HP Android Bekas Jadi Server 24 Jam + Dashboard VPS",
      summary: "Monitor RAM/CPU, hosting web statis & bot via Termux + Cloudflare Tunnel.",
      steps: [
        "Buka repo GitHub resmi `wongsxs/android-mini-vps` dan ikuti panduan Termux + Cloudflare Tunnel.",
        "Cocok untuk belajar server rumah hemat listrik (~3-5 watt)."
      ],
      copyLabel: "Salin Perintah Clone",
      copyText: "git clone https://github.com/wongsxs/android-mini-vps.git\ncd android-mini-vps",
      externalLabel: "Buka Repo GitHub",
      externalUrl: "https://github.com/wongsxs/android-mini-vps"
    }
  ],
  links: [
    {
      id: "lynk",
      group: "featured",
      platform: "Lynk.id",
      title: "Produk & Katalog Lynk.id",
      description: "lynk.id/tipsmaster | Kumpulan produk digital, template, dan resource pilihan.",
      ctaLabel: "Buka Lynk.id",
      url: "https://lynk.id/tipsmaster"
    },
    {
      id: "saweria",
      group: "featured",
      platform: "Saweria",
      title: "Traktir Kopi via Saweria",
      description: "saweria.co/care | Dukung eksperimen AI gratis & konten berikutnya.",
      ctaLabel: "Dukung via Saweria",
      url: "https://saweria.co/care"
    },
    {
      id: "youtube",
      group: "video",
      platform: "YouTube",
      title: "YouTube",
      description: "@unclewahyu | Video panjang, tutorial, dan Shorts.",
      url: "https://www.youtube.com/@unclewahyu"
    },
    {
      id: "tiktok",
      group: "video",
      platform: "TikTok",
      title: "TikTok",
      description: "@yuudev.id | Video singkat dan update harian.",
      url: "https://www.tiktok.com/@yuudev.id"
    },
    {
      id: "github",
      group: "directory",
      platform: "GitHub",
      title: "GitHub",
      description: "@wongsxs | Repositori kode dan proyek open source.",
      url: "https://github.com/wongsxs"
    },
    {
      id: "shutterstock",
      group: "directory",
      platform: "Shutterstock",
      title: "Shutterstock",
      description: "WahyuRelax | Portofolio foto, ilustrasi, dan aset stok.",
      url: "https://www.shutterstock.com/id/g/WahyuRelax"
    },
    {
      id: "instagram",
      group: "directory",
      platform: "Instagram",
      title: "Instagram",
      description: "@wahyuditri_ | Reels, cerita, dan update terbaru.",
      url: "https://www.instagram.com/wahyuditri_"
    },
    {
      id: "facebook",
      group: "directory",
      platform: "Facebook",
      title: "Facebook",
      description: "Halaman profil dan kiriman terbaru.",
      url: "https://www.facebook.com/profile.php?id=61579057443796"
    }
  ]
};
