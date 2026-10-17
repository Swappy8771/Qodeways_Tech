import { useEffect } from 'react';
import { site } from '../config/site';

/** Sets the browser tab title for the current page. */
export const usePageTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | ${site.name}` : `${site.name} — IT Services & Software`;
  }, [title]);
};
