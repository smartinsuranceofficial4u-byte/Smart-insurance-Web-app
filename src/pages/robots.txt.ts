import type { APIRoute } from 'astro';
import { siteConfig } from '../config/siteConfig.js';

const sitemapLine = siteConfig.siteUrl ? `\nSitemap: ${new URL('/sitemap-index.xml', siteConfig.siteUrl).toString()}` : '';

export const GET: APIRoute = () => new Response(`User-agent: *\nAllow: /${sitemapLine}\n`, {
  headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
