/**
 * Konfigurasi utama halaman tautan YuuDev.
 * Cukup ganti nilai `url` di bawah ini dengan link asli Anda, lalu deploy ke Vercel.
 */
window.YUUDEV_CONFIG = {
  profile: {
    name: "YuuDev",
    handle: "@yuudev",
    bio: "Kumpulan kode, produk digital, video, dan karya visual yang saya bangun.",
    // TODO: Isi dengan path foto profil (misalnya "./avatar.jpg") jika ingin mengganti monogram YD.
    avatarUrl: "",
    initials: "YD"
  },
  links: [
    {
      id: "lynk",
      group: "featured",
      platform: "Lynk.id",
      title: "Produk & Katalog Lynk.id",
      description: "tipsmaster.lynk.id | Kumpulan produk digital, template, dan resource pilihan.",
      ctaLabel: "Buka Lynk.id",
      url: "https://tipsmaster.lynk.id"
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
