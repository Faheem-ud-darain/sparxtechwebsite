import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';
import { SmoothScroll } from '@/components/layout/SmoothScroll';
import { BlobCursor } from '@/components/animations/BlobCursor';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import Background from '@/components/animations/Background';
import PageTransition from '@/components/animations/PageTransition';
import { lazy, Suspense } from 'react';
import SEO from '@/components/SEO';
import CookieConsent from '@/components/layout/CookieConsent';
import Header from '@/components/layout/Header';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Analytics } from '@vercel/analytics/react';

import Home from '@/pages/Home';

// Lazy load other sub-pages for performance
const About = lazy(() => import('@/pages/About'));
const Portfolio = lazy(() => import('@/pages/Portfolio'));
const CaseStudy = lazy(() => import('@/pages/CaseStudy'));
const Team = lazy(() => import('@/pages/Team'));
const Terms = lazy(() => import('@/pages/Terms'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const Blog = lazy(() => import('@/pages/Blog'));
const BlogPost = lazy(() => import('@/pages/BlogPost'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const ServicesIndex = lazy(() => import('@/pages/ServicesIndex'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <>
      <Suspense fallback={null}>
        <AnimatePresence initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/portfolio" element={<PageTransition><Portfolio /></PageTransition>} />
            <Route path="/project/:slug" element={<PageTransition><CaseStudy /></PageTransition>} />
            <Route path="/team" element={<PageTransition><Team /></PageTransition>} />
            <Route path="/terms" element={<PageTransition><Terms /></PageTransition>} />
            <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicy /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
            <Route path="/blog/:slug" element={<PageTransition><BlogPost /></PageTransition>} />
            <Route path="/services" element={<PageTransition><ServicesIndex /></PageTransition>} />
            <Route path="/services/:slug" element={<PageTransition><ServiceDetail /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </>
  );
}

export function AppContent({ isStatic = false }: { isStatic?: boolean }) {
  return (
    <div className="relative bg-[#030303] selection:bg-green-500/30 min-h-screen">
      <LazyMotion features={domAnimation}>
        <SmoothScroll>
          {!isStatic && <Background />}
          {!isStatic && <BlobCursor />}
          <SEO />
          <ScrollToTop />
          <CookieConsent />
          <Header />
          <AnimatedRoutes />
          {!isStatic && <SpeedInsights />}
          {!isStatic && <Analytics />}
        </SmoothScroll>
      </LazyMotion>
    </div>
  );
}
function App() {
  return <Router><AppContent /></Router>;
}
export default App;
