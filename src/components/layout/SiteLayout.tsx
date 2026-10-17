import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar      from './Navbar';
import Footer      from './Footer';
import WhatsAppFAB from '../ui/WhatsAppFAB';
import { usePageViews } from '../../app/analytics';

/** Scroll to top on page change, or to the #section when the URL has a hash. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait a frame so the new page's sections exist before scrolling.
      requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }));
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

/** Shared shell for every route: header, page content, footer, WhatsApp button. */
export default function SiteLayout() {
  usePageViews();

  return (
    <div className="min-h-screen flex flex-col bg-[#070511] text-white overflow-x-hidden">
      <ScrollManager />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
