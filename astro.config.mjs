import { defineConfig } from 'astro/config';

// Statik çıktı: her sayfa düz HTML + JS, sunucu gerekmez.
// Alt yol yalnızca yayında verilir (GitHub Pages: BASE_PATH=/linkcoklu);
// kök alan adına (Natro vb.) yüklerken boş bırakılır.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
});
