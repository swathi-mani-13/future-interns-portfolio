import { useEffect, useState } from 'react';

export function useImagePreloader(urls = []) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!urls.length) {
      setReady(true);
      return;
    }

    let cancelled = false;

    const loadOne = (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
      });

    // Cap preload wait at 600ms so slow networks never stall initial render
    const timeout = new Promise((resolve) => setTimeout(resolve, 600));

    Promise.race([Promise.all(urls.map(loadOne)), timeout]).then(() => {
      if (!cancelled) setReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [urls]);

  return ready;
}
