import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// format 'preserve' zodat het oude adres /Gemeenten/landelijke_subsidiemogelijkheden_3352.html exact blijft bestaan.
export default defineConfig({
  site: 'https://gelderlandsportland.nl',
  trailingSlash: 'ignore',
  build: { format: 'preserve' },
  integrations: [sitemap({ filter: (p) => !p.includes('404') })],
});
