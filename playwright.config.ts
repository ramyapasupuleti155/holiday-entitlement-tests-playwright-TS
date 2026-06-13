import { defineConfig, devices } from '@playwright/test';

import { ENV } from './Config/Env';

const browserMap: Record<string, any> = {
  chrome:{ ...devices['Desktop Chrome'], channel: 'chrome' },
  edge:{ ...devices['Desktop Edge'], channel: 'msedge' },
  firefox: devices['Desktop Firefox']
};

export default defineConfig({
  testDir: './Tests',
  timeout: 30 * 1000,
  use: {
    baseURL: ENV.baseURL,
    headless: false,
    viewport: null,
    launchOptions: {
      args: ['--start-maximized'],
    },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: ENV.browser,
      use: {...browserMap[ENV.browser]},
    },
  ],
});
