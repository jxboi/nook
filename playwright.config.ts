import { defineConfig } from '@playwright/test';

const phone = (width: number, height: number) => ({ viewport: { width, height }, hasTouch: true, isMobile: true });

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'phone', use: phone(390, 844) },
    { name: 'small-phone', use: phone(320, 568) },
  ],
  webServer: { command: 'npm run build && npm run preview -- --port 4173 --strictPort', port: 4173, reuseExistingServer: false },
});
