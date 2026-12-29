import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMetadata, headTags } from '@/seo/metadata';

/** The static build and client navigation use the same route metadata. */
export default function SEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = getMetadata(pathname);
    document.title = m.title;
    document.head.querySelectorAll('[data-sparx-seo], [data-rh="true"], meta[name="seo-placeholder"]').forEach(el => el.remove());
    const fragment = document.createDocumentFragment();
    for (const tag of headTags(m)) {
      const el = document.createElement(tag.tag);
      el.setAttribute('data-sparx-seo', '');
      for (const [key, value] of Object.entries(tag.attrs)) el.setAttribute(key, value);
      if (tag.text !== undefined) el.textContent = tag.text;
      fragment.appendChild(el);
    }
    document.head.appendChild(fragment);
  }, [pathname]);
  return null;
}
