import { Link as RouterLink, type LinkProps } from 'react-router-dom';
import type { Lang } from '@/data/content';
import { useLang } from '@/context/lang';
import { localizePath } from '@/lib/i18n';

// Drop-in replacement for react-router's Link that keeps the visitor in their language.
// Pass `locale` to link into the other language explicitly (language switcher, UA-only articles).
export function Link({ to, locale, ...rest }: Omit<LinkProps, 'to'> & { to: string; locale?: Lang }) {
  const { lang } = useLang();
  const target = to.startsWith('/') ? localizePath(to, locale ?? lang) : to;
  return <RouterLink to={target} {...rest} />;
}
