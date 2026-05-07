import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.from(cardsRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
        toggleActions: 'play none none reverse',
      },
      y: 80,
      opacity: 0,
      rotateX: -15,
      duration: 1,
      stagger: 0.15,
      ease: 'power4.out',
    });
  }, []);

  const features = [
    { title: 'Bold Innovation', desc: 'We challenge the status quo with every line of code and every pixel.' },
    { title: 'Elite Performance', desc: 'Optimization is at our core, ensuring fluid interactions on any device.' },
    { title: 'Modern Aesthetics', desc: 'Minimalist designs that speak volumes through clarity and purpose.' },
    { title: 'Full Immersion', desc: 'Storytelling that captures attention and never lets go.' },
  ];

  return (
    <section ref={containerRef}>
      <div className="container">
        <h2 style={{ marginBottom: '64px', textAlign: 'center', fontSize: '3rem' }}>Our DNA</h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div 
              key={i} 
              className="feature-card glass-card"
              ref={el => cardsRef.current[i] = el}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--accent-1)', marginBottom: '16px', letterSpacing: '0.2em' }}>0{i + 1}</div>
              <h3 style={{ marginBottom: '12px', fontSize: '1.5rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
