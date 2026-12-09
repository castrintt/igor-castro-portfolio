import type { E2EConfig } from 'e2e';
import { web } from '@e2e-dev/web';

export default {
  tests: 'e2e/**/*.e2e.ts',
  workers: 1,
  retries: 0,
  reporters: ['list'],
  targets: [
    {
      name: 'chromium',
      engine: web({
        browser: 'chromium',
        viewport: { width: 1280, height: 720 },
      }),
      app: {
        url: 'http://127.0.0.1:4173',
        command: {
          executable: 'python3',
          args: [
            '-m',
            'http.server',
            '4173',
            '--bind',
            '127.0.0.1',
            '--directory',
            'out',
          ],
          log: '.e2e/logs/app.log',
        },
      },
    },
  ],
} satisfies E2EConfig;
