import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173/too-small/'

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL, isMobile: true, hasTouch: true },
  projects: [
    { name: 'Chromium', use: { browserName: 'chromium' } },
    { name: 'WebKit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
  },
})
