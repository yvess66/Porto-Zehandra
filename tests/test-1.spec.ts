import { test, expect, devices } from '@playwright/test';

// ==========================================
// TEST 1: Navigasi Utama & Fitur Website
// ==========================================
test('Pengujian Navigasi Portofolio', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page).toHaveTitle(/Porto Zehandra/i);

  await page.getByRole('link', { name: 'Get in touch' }).click();

  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Instagram' }).click();
  const instagramPage = await popupPromise;
  await expect(instagramPage).toHaveURL(/instagram\.com/);

  await page.getByRole('link', { name: 'Welth Welth Mobile' }).click();
  await page.getByRole('button', { name: '← Back to work' }).click();

  const themeButton = page.getByRole('button', { name: 'Toggle theme' });
  await expect(themeButton).toBeVisible();
  await themeButton.click();
});

// ==========================================
// TEST 2: Responsive Check (Tampilan HP / Mobile)
// Gunakan { browserName, viewport } langsung di dalam parameter test
// ==========================================
test('Memastikan elemen penting muncul di HP', async ({ browser }) => {
  // Buat konteks browser baru dengan ukuran layar iPhone 13
  const context = await browser.newContext({
    ...devices['iPhone 13'],
  });
  const page = await context.newPage();

  await page.goto('http://localhost:5173/');
  await expect(page.getByRole('link', { name: 'Get in touch' })).toBeVisible();

  await context.close();
});

// ==========================================
// TEST 3: Visual Snapshot (Mengecek Perubahan Desain)
// ==========================================
test('Pengujian Tampilan Visual (Snapshot)', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await expect(page).toHaveScreenshot('homepage-desktop.png');
});