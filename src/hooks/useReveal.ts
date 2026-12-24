import { useRef, useEffect, useState } from 'react';

// Content is visible in the prerendered HTML. After mounting, only elements still below the screen are
// hidden, to fade in on scroll; what the visitor already sees never waits for JavaScript.
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;

    setVisible(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Everything above the screen counts as reached, for visitors who jump down the page.
      { rootMargin: '1000000px 0px -80px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}
