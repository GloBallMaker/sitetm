import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import type { Lang } from '@/data/content';
import { LanguageProvider } from '@/context/LanguageContext';
import { Layout } from '@/components/Layout';
import { HomePage } from '@/pages/HomePage';
import { PracticesPage } from '@/pages/PracticesPage';
import { PracticeDetailPage } from '@/pages/PracticeDetailPage';
import { ServicesPage } from '@/pages/ServicesPage';
import { ServiceDetailPage } from '@/pages/ServiceDetailPage';
import { AboutPage } from '@/pages/AboutPage';
import { TeamPage } from '@/pages/TeamPage';
import { InsightsPage } from '@/pages/InsightsPage';
import { ArticlePage } from '@/pages/ArticlePage';
import { ContactsPage } from '@/pages/ContactsPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { legacyRedirects } from '@/seo/redirects';

function LangShell({ lang }: { lang: Lang }) {
  return (
    <LanguageProvider lang={lang}>
      <Layout>
        <Outlet />
      </Layout>
    </LanguageProvider>
  );
}

const pageRoutes = (
  <>
    <Route index element={<HomePage />} />
    <Route path="services" element={<ServicesPage />} />
    <Route path="services/:slug" element={<ServiceDetailPage />} />
    <Route path="practices" element={<PracticesPage />} />
    <Route path="practices/:slug" element={<PracticeDetailPage />} />
    <Route path="about" element={<AboutPage />} />
    <Route path="team" element={<TeamPage />} />
    <Route path="blog" element={<InsightsPage />} />
    <Route path="blog/:slug" element={<ArticlePage />} />
    <Route path="contacts" element={<ContactsPage />} />
    <Route path="privacy" element={<PrivacyPage />} />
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
