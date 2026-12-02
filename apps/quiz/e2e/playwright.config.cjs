const { resolve } = require('node:path');
const { defineConfig, devices } = require('@playwright/test');

const localURL = 'http://127.0.0.1:4173/';
const suppliedURL = process.env.PEATALE_BASE_URL;

module.exports = defineConfig({
  testDir: '.',
  timeout: 90_000,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: suppliedURL || localURL,
    headless: false,
    launchOptions: { slowMo: 450 },
    trace: 'retain-on-failure',
  },
  webServer: suppliedURL ? undefined : {
    command: 'node scripts/build.mjs && node scripts/serve.mjs',
    cwd: resolve(__dirname, '..'),
    env: { PORT: '4173' },
    url: localURL,
  },
});
