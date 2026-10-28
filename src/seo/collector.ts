import { createContext } from 'react';
import type { HeadData } from '@/seo/head';

// During prerendering the <Seo> component writes its data here instead of touching the DOM.
export interface SeoCollector {
  data?: HeadData;
}

export const SeoCollectorContext = createContext<SeoCollector | null>(null);
