# Mr. Wahyu | AI & Coding Lab (`@wahyuditri_`)

Kumpulan command, prompt, dan tautan resmi dari konten Reels **Mr. Wahyu** (`YuuDev`):

- Halaman Web Interaktif (1x klik salin): [yuudev.page2.id](https://yuudev.page2.id)
- Saweria: [saweria.co/care](https://saweria.co/care)
- Katalog Lynk.id: [lynk.id/tipsmaster](https://lynk.id/tipsmaster)

---

## Arsip Panduan & Command Reels

### Reels #28 — AI Baca 50 PDF Gratis & Aman (Skripsi vs Kantor)
- **Dokumen umum / skripsi (gratis hingga 50 PDF + sitasi halaman asli):** buka [notebooklm.google.com](https://notebooklm.google.com)
- **Dokumen rahasia / kontrak kantor (100% offline):**
  1. Install [Ollama](https://ollama.com) + tarik model ringan (`qwen2.5-coder:1.5b` atau `qwen2.5:3b`)
  2. Install [AnythingLLM Desktop](https://anythingllm.com) lalu pilih LLM Provider **Ollama**

---

### Reels #27 — AI Lokal Gratis di Laptop 8 GB (Anti-Docker)
1. Install [Ollama](https://ollama.com) (hindari model 7B+ di Windows RAM 8 GB agar tidak freeze).
2. Tarik dan jalankan model ringan via terminal:
```bash
ollama pull qwen2.5-coder:1.5b
ollama run qwen2.5-coder:1.5b
```
3. Opsional UI chat mirip ChatGPT tanpa Docker (pakai Python):
```bash
pip install open-webui
open-webui serve
```
4. Untuk auto-complete kode di VS Code, install extension **Continue** (`continue.dev`) lalu arahkan ke provider **Ollama**.

---

### Reels #26 — 3 Prompt Aman Bersihin Sampah Laptop Pakai AI Agent
Jangan pernah suruh AI langsung *"hapus semua sampah Drive C"*. Jalankan berurutan 3 prompt berikut:

**Prompt 1: Diagnosa Awal (Read-Only)**
```text
Scan spesifikasi laptop, pemakaian RAM, proses CPU tertinggi, daftar startup apps, power plan, dan sisa disk Drive C. Jangan ubah atau hapus apa pun dulu, tampilkan laporannya saja.
```

**Prompt 2: Backup & Optimasi Aman**
```text
Simpan backup konfigurasi saat ini ke file laptop_opt_backup.json sebelum mengubah apa pun. Setelah itu sarankan startup apps non-esensial yang aman dimatikan lewat Settings Windows tanpa mematikan proteksi Windows Defender.
```

**Prompt 3: Audit Cache Sebelum Hapus**
```text
Cek ukuran folder cache aplikasi terbesar di AppData/Local dan Temp tanpa menyentuh folder project, dokumen kerja, skripsi, atau login browser. Tampilkan tabel ukurannya dulu dan tunggu persetujuan saya sebelum menghapus.
```

---

### Reels #25 — Bikin Aplikasi AI 100% Offline di HP Android
- Minimal RAM HP **6 GB**, gunakan model quantized **Qwen 2.5 3B (`.gguf` ~1.8 GB)** + engine C++ [llama.rn](https://github.com/mybigday/llama.rn) + `expo-sqlite`.
```bash
npm install llama.rn expo-sqlite
eas build -p android --profile preview
```

---

### Reels #24 — Deploy Website Gratis di Vercel + Sambung Domain
1. Push kode ke GitHub -> login [vercel.com](https://vercel.com) -> pilih **Hobby Plan** -> Import Repo -> Deploy.
2. Sambung domain custom (`Settings -> Domains -> Add Domain`):
```text
A Record (@): 76.76.21.21
CNAME (www): cname.vercel-dns.com
```

---

### Reels #23 — HP Android Bekas Jadi Server 24 Jam + Dashboard VPS
Repo & panduan Termux + Cloudflare Tunnel tersedia lengkap di:
- [github.com/wongsxs/android-mini-vps](https://github.com/wongsxs/android-mini-vps)

```bash
git clone https://github.com/wongsxs/android-mini-vps.git
cd android-mini-vps
```
