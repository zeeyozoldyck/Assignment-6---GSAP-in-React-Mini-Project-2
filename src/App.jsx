import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Stats from './components/Stats';
import Story from './components/Story';
import CTA from './components/CTA';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="app-container">
      <Hero />
      <Features />
      <Gallery />
      <Stats />
      <Story />
      <CTA />
      
      <footer style={{ 
        padding: '60px 40px', 
        textAlign: 'center', 
        color: '#333', 
        fontSize: '0.75rem', 
        background: '#000',
        letterSpacing: '0.3em',
        textTransform: 'uppercase'
      }}>
        &copy; 2024 Digital Experience &bull; Portfolio Edition
      </footer>
    </main>
  );
}

export default App;
