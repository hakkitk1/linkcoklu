import { defineConfig } from 'astro/config';

// Statik çıktı: her sayfa düz HTML + JS, sunucu gerekmez.
export default defineConfig({
  output: 'static',
});
