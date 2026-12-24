import { lazy, useState, type ComponentType } from 'react';

// A page in its own chunk. Once preloaded it renders synchronously, which prerendering and hydration
// rely on; otherwise it suspends while the chunk loads.
export function lazyPage(load: () => Promise<ComponentType>) {
  let loaded: ComponentType | undefined;
  const preload = () =>
    load().then((component) => {
      loaded = component;
    });
  const Lazy = lazy(() => load().then((component) => ({ default: component })));

  function Page() {
    // Pinned per mount, so a page does not remount when its preload finishes.
    const [Component] = useState<ComponentType>(() => loaded ?? Lazy);
    return <Component />;
  }

  return Object.assign(Page, { preload });
}
