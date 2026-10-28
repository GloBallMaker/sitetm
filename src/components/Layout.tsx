import { ReactNode, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useLang } from '@/context/lang';
import { trackPageView } from '@/lib/analytics';

// Anchors of the old one-page site (e.g. tmlaw.com.ua/#team) that may still be linked from elsewhere.
const legacyAnchors: Record<string, string> = {
  '#about-me': '/about',
  '#services-2': '/services',
  '#team': '/team',
  '#contacts': '/contacts',
};

export function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { lp } = useLang();

  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView();
  }, [location.pathname]);

  useEffect(() => {
    const target = legacyAnchors[location.hash];
    if (target && (location.pathname === '/' || location.pathname === '/en')) {
      navigate(lp(target), { replace: true });
    }
  }, [location.hash, location.pathname, navigate, lp]);

  return (
    <div className="min-h-screen flex flex-col bg-ivory">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
