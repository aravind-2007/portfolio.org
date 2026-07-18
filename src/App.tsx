import { useState, useEffect, lazy, Suspense } from 'react';
import Lenis from '@studio-freight/lenis';
import { LazyMotion, domAnimation } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import { ResumeModal } from './components/ResumeModal';

// Lazy loading all below-the-fold components
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Startups = lazy(() => import('./components/Startups'));
const Certificates = lazy(() => import('./components/Certificates'));
const Achievements = lazy(() => import('./components/Achievements'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

function App() {
  const [loading, setLoading] = useState(true);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  // Fallback for lazy loaded components
  const LoaderFallback = () => (
    <div className="w-full h-32 flex items-center justify-center bg-background">
      <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
    </div>
  );

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
      smoothWheel: true,
    });

    let rafId: number;

    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      {loading && <LoadingScreen onComplete={() => setLoading(false)} isVideoLoaded={isVideoLoaded} />}
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
        
        <main className="bg-background min-h-screen">
          <Hero isLoading={loading} onVideoLoaded={() => setIsVideoLoaded(true)} />
          <Suspense fallback={<LoaderFallback />}>
            <About />
            <Skills />
            <Services />
            <Projects />
            <Startups />
            <Certificates />
            <Achievements />
            <Contact />
          </Suspense>
        </main>
        
        <Suspense fallback={<LoaderFallback />}>
          <Footer />
        </Suspense>
        <ResumeModal />
    </LazyMotion>
  );
}

export default App;
