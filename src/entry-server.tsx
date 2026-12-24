import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from '@/AppRoutes';
import { SeoCollectorContext, type SeoCollector } from '@/seo/collector';
import { renderHead } from '@/seo/head';

export { getPrerenderRoutes } from '@/seo/routes';
export { legacyRedirects } from '@/seo/redirects';
export { SITE_URL } from '@/seo/site';
// Must finish before render(): renderToString cannot wait for lazily loaded pages.
export { preloadAllPages } from '@/pages';

// Used by scripts/prerender.mjs to produce static HTML for every route.
export function render(url: string) {
  const collector: SeoCollector = {};
  const html = renderToString(
    <StrictMode>
      <SeoCollectorContext.Provider value={collector}>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </SeoCollectorContext.Provider>
    </StrictMode>
  );
  return {
    html,
    head: collector.data ? renderHead(collector.data) : '',
    lang: collector.data?.lang ?? 'uk',
  };
}
