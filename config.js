/**
 * Konfigurasi utama halaman tautan & panduan Reels Mr. Wahyu (YuuDev).
 */
window.YUUDEV_CONFIG = {
  siteBaseUrl: "https://yuudev.page2.id",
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
      slug: "reels28",
      code: "#28",
      keyword: "GAS PDF",
      title: "AI Baca 50 PDF Gratis & Aman (Skripsi vs Kantor)",
      summary: "Bedain dokumen umum (NotebookLM) vs dokumen rahasia kantor (AnythingLLM + Ollama lokal).",
      steps: [
        "Dokumen umum / jurnal skripsi: buka notebooklm.google.com, upload hingga 50 PDF sekaligus, setiap jawaban ada sitasi halaman asli.",
        "Dokumen rahasia / kontrak kantor: install Ollama + AnythingLLM Desktop (anythingllm.com), pilih LLM Provider Ollama agar 100% offline."
      ],
      blocks: [
        {
          label: "Checklist & Link Resmi PDF AI",
          code: "1) Skripsi / Umum (Gratis 50 PDF + Sitasi):\nhttps://notebooklm.google.com\n\n2) Rahasia Kantor (100% Offline):\n- Install Ollama: https://ollama.com\n- Install AnythingLLM Desktop: https://anythingllm.com\n- Pilih LLM Provider: Ollama (qwen2.5-coder:1.5b atau qwen2.5:3b)"
        }
      ],
      copyLabel: "Salin Checklist PDF",
      copyText: "1) Skripsi/Umum -> https://notebooklm.google.com (50 PDF + sitasi asli)\n2) Rahasia Kantor -> https://ollama.com + https://anythingllm.com (Provider: Ollama, 100% offline)",
      externalLinks: [
        { label: "Buka NotebookLM", url: "https://notebooklm.google.com" },
        { label: "Download AnythingLLM", url: "https://anythingllm.com" },
        { label: "Download Ollama", url: "https://ollama.com" }
      ],
      externalLabel: "Buka NotebookLM",
      externalUrl: "https://notebooklm.google.com"
    },
    {
      id: "konten-27",
      slug: "reels27",
      code: "#27",
      keyword: "GAS OLLAMA",
      title: "AI Lokal Gratis di Laptop 8 GB (Anti-Docker)",
      summary: "Pakai Qwen 2.5 Coder 1.5B / 3B (~1-2 GB RAM) + VS Code extension Continue.",
      steps: [
        "Install Ollama (ollama.com), jangan paksa model 7B+ di Windows RAM 8 GB agar tidak freeze.",
        "Tarik model ringan: ollama pull qwen2.5-coder:1.5b (atau :3b jika RAM lega).",
        "Hindari Docker di RAM 8 GB: jalankan via terminal (`ollama run`) atau `pip install open-webui`, lalu colok ke VS Code pakai extension Continue."
      ],
      blocks: [
        {
          label: "1. Command Wajib Ollama (RAM 8 GB)",
          code: "ollama pull qwen2.5-coder:1.5b\nollama run qwen2.5-coder:1.5b"
        },
        {
          label: "2. Opsi UI Chat Mirip ChatGPT (Python, Tanpa Docker)",
          code: "pip install open-webui\nopen-webui serve"
        }
      ],
      copyLabel: "Salin Command Ollama",
      copyText: "ollama pull qwen2.5-coder:1.5b\nollama run qwen2.5-coder:1.5b\n# Opsional UI ringan Python (tanpa Docker):\npip install open-webui",
      externalLinks: [
        { label: "Download Ollama", url: "https://ollama.com" },
        { label: "Extension Continue (VS Code)", url: "https://www.continue.dev" }
      ],
      externalLabel: "Download Ollama",
      externalUrl: "https://ollama.com"
    },
    {
      id: "konten-26",
      slug: "reels26",
      code: "#26",
      keyword: "MAU",
      title: "Prompt AI Agent Bersihin Sampah Laptop Aman",
      summary: "Urutan 3 prompt aman: Diagnosa dulu, Backup JSON, lalu Audit Cache sebelum hapus agar folder skripsi & proyek kerja tetap aman.",
      steps: [
        "Jangan pernah suruh AI langsung 'hapus semua sampah Drive C'.",
        "Jalankan bertahap dari Prompt 1 -> Prompt 2 -> Prompt 3, dan review laporannya sebelum menyetujui penghapusan."
      ],
      blocks: [
        {
          label: "Prompt 1: Diagnosa Awal (Read-Only)",
          code: "Scan spesifikasi laptop, pemakaian RAM, proses CPU tertinggi, daftar startup apps, power plan, dan sisa disk Drive C. Jangan ubah atau hapus apa pun dulu, tampilkan laporannya saja."
        },
        {
          label: "Prompt 2: Backup & Optimasi Aman",
          code: "Simpan backup konfigurasi saat ini ke file laptop_opt_backup.json sebelum mengubah apa pun. Setelah itu sarankan startup apps non-esensial yang aman dimatikan lewat Settings Windows tanpa mematikan proteksi Windows Defender."
        },
        {
          label: "Prompt 3: Audit Cache Sebelum Hapus",
          code: "Cek ukuran folder cache aplikasi terbesar di AppData/Local dan Temp tanpa menyentuh folder project, dokumen kerja, skripsi, atau login browser. Tampilkan tabel ukurannya dulu dan tunggu persetujuan saya sebelum menghapus."
        }
      ],
      copyLabel: "Salin 3 Prompt Aman",
      copyText: "Prompt 1 (Diagnosa): Scan spesifikasi laptop, pemakaian RAM, proses CPU tertinggi, daftar startup apps, power plan, dan sisa disk Drive C. Jangan ubah atau hapus apa pun dulu, tampilkan laporannya saja.\n\nPrompt 2 (Backup): Simpan backup konfigurasi saat ini ke file laptop_opt_backup.json sebelum mengubah apa pun. Setelah itu sarankan startup apps non-esensial yang aman dimatikan lewat Settings Windows tanpa mematikan proteksi Windows Defender.\n\nPrompt 3 (Audit Cache): Cek ukuran folder cache aplikasi terbesar di AppData/Local dan Temp tanpa menyentuh folder project, dokumen kerja, skripsi, atau login browser. Tampilkan tabel ukurannya dulu dan tunggu persetujuan saya sebelum menghapus.",
      externalLinks: []
    },
    {
      id: "konten-25",
      slug: "reels25",
      code: "#25",
      keyword: "GAS MAU",
      title: "Bikin Aplikasi AI 100% Offline di HP Android",
      summary: "Stack: React Native / Expo + llama.rn + Qwen 2.5 3B (.GGUF) + SQLite.",
      steps: [
        "Siapkan HP RAM minimal 6 GB, pakai model quantized Qwen 2.5 3B (.gguf ~1.8 GB).",
        "Integrasikan engine C++ `llama.rn` dengan `expo-sqlite` untuk riwayat chat lokal.",
        "Build `.APK` lewat Expo EAS Build (`eas build -p android --profile preview`)."
      ],
      blocks: [
        {
          label: "Install Library & Build APK (Expo)",
          code: "npm install llama.rn expo-sqlite\neas build -p android --profile preview"
        }
      ],
      copyLabel: "Salin Command Build APK",
      copyText: "npm install llama.rn expo-sqlite\neas build -p android --profile preview",
      externalLinks: [
        { label: "Library llama.rn (GitHub)", url: "https://github.com/mybigday/llama.rn" }
      ]
    },
    {
      id: "konten-24",
      slug: "reels24",
      code: "#24",
      keyword: "GAS VERCEL",
      title: "Deploy Website Gratis di Vercel + Sambung Domain",
      summary: "Online-in HTML, React, sampai Next.js pakai Hobby Plan + HTTPS gratis.",
      steps: [
        "Push kode ke GitHub -> login vercel.com via GitHub -> Hobby Plan -> Import Repo -> Deploy.",
        "Sambung domain sendiri: Project Settings -> Domains -> Add Domain -> arahkan DNS A Record (`76.76.21.21`) & CNAME (`cname.vercel-dns.com`)."
      ],
      blocks: [
        {
          label: "Record DNS untuk Domain Custom di Vercel",
          code: "A Record (@): 76.76.21.21\nCNAME (www / subdomain): cname.vercel-dns.com"
        }
      ],
      copyLabel: "Salin Record DNS Vercel",
      copyText: "A Record (@): 76.76.21.21\nCNAME (www): cname.vercel-dns.com",
      externalLinks: [
        { label: "Buka Vercel", url: "https://vercel.com" }
      ],
      externalLabel: "Buka Vercel",
      externalUrl: "https://vercel.com"
    },
    {
      id: "konten-23",
      slug: "reels23",
      code: "#23",
      keyword: "GAS SERVER",
      title: "HP Android Bekas Jadi Server 24 Jam + Dashboard VPS",
      summary: "Monitor RAM/CPU, hosting web statis & bot via Termux + Cloudflare Tunnel.",
      steps: [
        "Buka repo GitHub resmi `wongsxs/android-mini-vps` dan ikuti panduan Termux + Cloudflare Tunnel.",
        "Cocok untuk belajar server rumah hemat listrik (~3-5 watt)."
      ],
      blocks: [
        {
          label: "Clone Repo Android Mini VPS (Termux)",
          code: "git clone https://github.com/wongsxs/android-mini-vps.git\ncd android-mini-vps"
        }
      ],
      copyLabel: "Salin Perintah Clone",
      copyText: "git clone https://github.com/wongsxs/android-mini-vps.git\ncd android-mini-vps",
      externalLinks: [
        { label: "Buka Repo GitHub", url: "https://github.com/wongsxs/android-mini-vps" }
      ],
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
