import { ArrowUpRight } from 'lucide-react';
import { Link } from '@/components/LangLink';
import { useLang } from '@/context/lang';
import type { Service } from '@/data/services';

export function ServiceCard({ service }: { service: Service }) {
  const { lang, t } = useLang();
  const price = service.price?.[lang] ?? service.plans?.[0]?.price[lang];

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group flex flex-col h-full bg-ivory p-8 hover:bg-ink transition-colors duration-500"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="text-xl font-bold tracking-tight group-hover:text-ivory transition-colors">
          {service.title[lang]}
        </h3>
        <ArrowUpRight className="w-5 h-5 flex-shrink-0 text-silver group-hover:text-cobalt-light group-hover:rotate-45 transition-all duration-500" />
      </div>
      <p className="text-sm text-ink/70 group-hover:text-ivory/70 leading-relaxed flex-1 transition-colors">
        {service.short[lang]}
      </p>
      {price && (
        <p className="mt-6 text-sm font-semibold text-cobalt group-hover:text-cobalt-light transition-colors">
          {service.plans && !service.price ? t('від ', 'from ') : ''}
          {price}
        </p>
      )}
    </Link>
  );
}
