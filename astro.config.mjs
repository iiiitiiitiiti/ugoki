// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://iiiitiiitiiti.github.io',
  base: '/ugoki',
  build: {
    inlineStylesheets: 'never',
  },
  vite: {
    build: {
      // CSS は縮めない。縮めると animation と animation-timeline が1つの宣言にまとめられ、
      // ブラウザがその宣言ごと捨てるので、スクロール連動の動きが付かなくなる（docs/decisions/014）
      cssMinify: false,
    },
  },
});
