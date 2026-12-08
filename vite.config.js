import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // A aplicação é publicada no GitHub Pages em https://<usuario>.github.io/Mesa-Aberta/
  base: '/Mesa-Aberta/',
  plugins: [react()],
  test: {
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'], // lcov.info é lido pelo SonarQube
      include: ['src/utils/**/*.js'],
      exclude: ['src/**/*.test.js'],
      thresholds: { lines: 80, functions: 80, branches: 80, statements: 80 },
    },
  },
});
