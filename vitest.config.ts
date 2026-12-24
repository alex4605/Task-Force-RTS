import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    setupFiles: ['tests/setup.ts'],
    // A battle of 90 seconds takes a few seconds to simulate, more on a busy CI machine
    testTimeout: 90_000,
  },
});
