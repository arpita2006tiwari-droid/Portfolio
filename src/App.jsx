import { useEffect } from 'react';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Analytics from './components/Analytics';
import LogoDesign from './components/LogoDesign';
import Skills from './components/Skills';
import About from './components/About';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Cursor from './components/Cursor';

function App() {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Initialize Lenis smooth momentum scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    let rafId = null;
    let isActive = true;

    function raf(time) {
      if (!isActive) return;
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      isActive = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F5F5F7] overflow-x-hidden">
      {/* Film Grain Texture Overlay */}
      <div className="grain-overlay" aria-hidden="true" />
      
      {/* Custom Liquid Mercury Cursor */}
      <Cursor />

      {/* Luxury Navigation */}
      <Navbar />

      {/* Main Page Flow */}
      <main>
        <Hero />
        <Projects />
        <Analytics />
        <LogoDesign />
        <Skills />
        <About />
        <Experience />
        <Testimonials />
        <Contact />
      </main>

      {/* Luxury Studio Footer */}
      <Footer />
    </div>
  );
}

export default App;
