import { browser } from 'k6/browser';
import { check } from 'k6';

// 1. Konfigurasi Skenario Stress Test
export const options = {
  scenarios: {
    ui_ramping_stress: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '10s', target: 5 },   // 10 detik pertama: naikkan perlahan dari 0 ke 5 users
        { duration: '20s', target: 20 },  // 20 detik berikutnya: genjot sampai 20 users
        { duration: '10s', target: 0 },   // 10 detik terakhir: turunkan kembali ke 0 users
      ],
      options: {
        browser: {
          type: 'chromium',
          headless: true, // Wajib true agar hemat resource komputer
        },
      },
    },
  },
};

// 2. Alur Pengujian UI
export default async function () {
  const page = await browser.newPage();

  try {
    // Akses URL website kamu
    await page.goto('http://localhost:5173/');

    // Interaksi dengan elemen di halaman
    const contactBtn = page.locator('a:has-text("Get in touch")');
    await contactBtn.click();

    // Validasi apakah tombol berhasil diklik dan halaman merespons
    check(page, {
      'Halaman berhasil memuat konten': () => page.locator('body').isVisible(),
    });
  } finally {
    // Selalu tutup page setelah pengujian selesai
    await page.close();
  }
}