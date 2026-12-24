import { Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import type { Lang } from '@/data/content';
import { LanguageProvider } from '@/context/LanguageContext';
import { Layout } from '@/components/Layout';
import { pages, NotFoundPage } from '@/pages';
import { legacyRedirects } from '@/seo/redirects';

function LangShell({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider lang={lang}>
      <Layout>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </Layout>
    </LanguageProvider>
  );
}

const pageRoutes = (
  <>
    {pages.map(({ path, Page }) =>
      path === '/' ? (
        <Route key={path} index element={<Page />} />
      ) : (
        <Route key={path} path={path.slice(1)} element={<Page />} />
      )
    )}
    <Route path="*" element={<NotFoundPage />} />
  </>
);

export function AppRoutes() {
  return (
    <Routes>
      {legacyRedirects.map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="/en" element={<LangShell lang="en" />}>
        {pageRoutes}
      </Route>
      <Route path="/" element={<LangShell lang="uk" />}>
        {pageRoutes}
      </Route>
    </Routes>
  );
}
