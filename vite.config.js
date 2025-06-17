import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: {
    drop: ['console', 'debugger'],
  },
  build: {
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2022',
    rollupOptions: {
      input: 'code.ts',
      output: {
        dir: './',
        entryFileNames: `[name].js`,
        format: 'es',
        generatedCode: {
          preset: 'es2015'
        }
      }
    }
  }
});
