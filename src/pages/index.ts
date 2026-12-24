import { matchPath } from 'react-router-dom';
import { insights } from '@/data/articles';
import { loadArticleBody } from '@/data/articleBodies';
import { lazyPage } from '@/lib/lazyPage';
import { stripLang } from '@/lib/i18n';

export const HomePage = lazyPage(() => import('@/pages/HomePage').then((m) => m.HomePage));
export const ServicesPage = lazyPage(() => import('@/pages/ServicesPage').then((m) => m.ServicesPage));
export const ServiceDetailPage = lazyPage(() => import('@/pages/ServiceDetailPage').then((m) => m.ServiceDetailPage));
export const PracticesPage = lazyPage(() => import('@/pages/PracticesPage').then((m) => m.PracticesPage));
export const PracticeDetailPage = lazyPage(() => import('@/pages/PracticeDetailPage').then((m) => m.PracticeDetailPage));
export const AboutPage = lazyPage(() => import('@/pages/AboutPage').then((m) => m.AboutPage));
export const TeamPage = lazyPage(() => import('@/pages/TeamPage').then((m) => m.TeamPage));
export const InsightsPage = lazyPage(() => import('@/pages/InsightsPage').then((m) => m.InsightsPage));
export const ArticlePage = lazyPage(() => import('@/pages/ArticlePage').then((m) => m.ArticlePage));
export const ContactsPage = lazyPage(() => import('@/pages/ContactsPage').then((m) => m.ContactsPage));
export const PrivacyPage = lazyPage(() => import('@/pages/PrivacyPage').then((m) => m.PrivacyPage));
export const NotFoundPage = lazyPage(() => import('@/pages/NotFoundPage').then((m) => m.NotFoundPage));

// Language-independent paths; AppRoutes mounts them at the root and under /en.
export const pages = [
  { path: '/', Page: HomePage },
  { path: '/services', Page: ServicesPage },
  { path: '/services/:slug', Page: ServiceDetailPage },
  { path: '/practices', Page: PracticesPage },
  { path: '/practices/:slug', Page: PracticeDetailPage },
  { path: '/about', Page: AboutPage },
  { path: '/team', Page: TeamPage },
  { path: '/blog', Page: InsightsPage },
  { path: '/blog/:slug', Page: ArticlePage },
  { path: '/contacts', Page: ContactsPage },
  { path: '/privacy', Page: PrivacyPage },
];

// Loads everything the page at this URL needs to render without suspending.
export async function preloadPage(pathname: string) {
  const path = stripLang(pathname);
  const page = pages.find((p) => matchPath(p.path, path))?.Page ?? NotFoundPage;
  const slug = matchPath('/blog/:slug', path)?.params.slug;
  await Promise.all([page.preload(), slug && loadArticleBody(slug)]);
}

export const preloadAllPages = () =>
  Promise.all([
    ...pages.map((p) => p.Page.preload()),
    NotFoundPage.preload(),
    ...insights.map((a) => loadArticleBody(a.slug)),
  ]);
