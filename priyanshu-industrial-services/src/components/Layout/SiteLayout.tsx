import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { PageTransition } from '../UI/MotionPrimitives';

interface SiteLayoutProps {
  children: ReactNode;
}

export default function SiteLayout({ children }: SiteLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-white text-[#252B33]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#101C2C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <PageTransition routeKey={pathname}>{children}</PageTransition>
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
