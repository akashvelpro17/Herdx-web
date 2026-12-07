// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const excludedSitemapPaths = new Set([
  '/404/',
  '/404.html',
  '/ranches-feedlots/',
  '/herd-management-app/',
  '/rfid-cattle-tags/',
  '/herd-analytics/',
  '/herdview-smart-reader/',
  '/herdview-handheld-reader-hhrtm/',
  '/rfid-installation/',
  '/herdview-campaign/',
  '/special-offer/',
  '/shop/',
  '/products/area-monitoring/',
]);

export default defineConfig({
  site: 'https://herdx.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !excludedSitemapPaths.has(new URL(page).pathname),
    }),
  ],
  redirects: {
    '/ranches-feedlots/': '/solutions/',
    '/herd-management-app/': '/products/cattle-management-software/',
    '/rfid-cattle-tags/': '/products/rfid-cattle-tags/',
    '/herd-analytics/': '/products/herdview-insights/',
    '/herdview-smart-reader/': '/products/smart-reader/',
    '/herdview-handheld-reader-hhrtm/': '/products/handheld-reader/',
    '/rfid-installation/': '/support/',
    '/herdview-campaign/': '/free-trial/',
    '/special-offer/': '/free-trial/',
    '/shop/': 'https://shop.herdx.com/',
    '/products/area-monitoring/': '/solutions/area-monitoring/',
  },
});
