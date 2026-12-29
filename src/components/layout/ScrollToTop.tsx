import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      let attempts = 0;
      const scroll = () => {
        const element = document.getElementById(hash.slice(1));
        if (element) { element.scrollIntoView({ behavior: 'smooth' }); clearInterval(timer); }
        else if (++attempts >= 30) clearInterval(timer);
      };
      const timer = setInterval(scroll, 100);
      scroll();
      return () => clearInterval(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};
