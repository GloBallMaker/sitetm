import { services } from '@/data/services';

// Permanent (301) redirects from the old Weblium-built tmlaw.com.ua.
// Blog posts kept their /blog/<slug> URLs and need no redirect.
// These are emitted to dist/_redirects (Netlify / Cloudflare Pages) and mirrored in vercel.json;
// the client router also follows them as a fallback.
export const legacyRedirects: [from: string, to: string][] = [
  ['/home', '/'],
  ['/en/home', '/en'],
  ['/home/politika', '/privacy'],
  ['/politika', '/privacy'],
  ['/en/home/politika-1', '/en/privacy'],
  ['/home/blog-1', '/blog'],
  ['/blog-1', '/blog'],
  ['/en/home/blog-1', '/en/blog'],
  ...services.flatMap((s): [string, string][] => [
    [`/home/${s.legacySlug}`, `/services/${s.slug}`],
    // The old sitemap also listed root-level copies of the service pages.
    [`/${s.legacySlug}`, `/services/${s.slug}`],
    [`/en/home/${s.legacySlug}`, `/en/services/${s.slug}`],
  ]),
].filter(([from, to]) => from !== to) as [string, string][];
