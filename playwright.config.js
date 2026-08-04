import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright config for black-box e2e tests of the TodoMVC Stimulus app.
 *
 * We test the BUILT artifact via `vite preview` (not the dev server) so the
 * suite exercises exactly what gets deployed to GitHub Pages. The app is served
 * under the `/todomvc-stimulus/` base path (see vite.config.js), so baseURL
 * includes it and specs navigate with `page.goto('')`.
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? [['html'], ['github'], ['list']] : [['html'], ['list']],

  use: {
    baseURL: 'http://localhost:4173/todomvc-stimulus/',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // Firefox/WebKit can be enabled here once needed:
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    // { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],

  webServer: {
    command: 'npm run build && npm run preview -- --port 4173 --strictPort',
    url: 'http://localhost:4173/todomvc-stimulus/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
