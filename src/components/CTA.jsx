import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CTA = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const btnRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom bottom',
        scrub: 1,
      }
    });

    tl.to(sectionRef.current, {
      backgroundColor: '#000',
      duration: 1
    })
    .fromTo(titleRef.current, 
      { scale: 1.4, y: 100, opacity: 0 },
      { scale: 1, y: 0, opacity: 1, duration: 1 }, 0
    )
    .to(titleRef.current, {
      y: -50,
      scale: 0.9,
      duration: 1
    }, 1)
    .from(subtitleRef.current, {
      opacity: 0,
      y: 40,
      duration: 1
    }, 0.5)
    .from(btnRef.current, {
      scale: 0,
      opacity: 0,
      duration: 1
    }, 0.8)
    .to(glowRef.current, {
      opacity: 0.8,
      scale: 2,
      duration: 1
    }, 1);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = btnRef.current.getBoundingClientRect();
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);

      if (Math.abs(x) < 150 && Math.abs(y) < 150) {
        gsap.to(btnRef.current, {
          x: x * 0.4,
          y: y * 0.4,
          duration: 0.4,
          ease: 'power2.out'
        });
        gsap.to(glowRef.current, {
          x: x * 0.6,
          y: y * 0.6,
          duration: 0.6,
          ease: 'power2.out'
        });
      } else {
        gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
        gsap.to(glowRef.current, { x: 0, y: 0, duration: 0.8 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} style={{ background: '#030303' }}>
      <div ref={glowRef} className="glow" style={{ background: 'radial-gradient(circle, var(--accent-1) 0%, transparent 70%)' }}></div>
      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 10 }}>
        <h2 ref={titleRef} className="cta-title">
          Start Your <br /> Evolution
        </h2>
        <p ref={subtitleRef} style={{ color: 'var(--secondary)', marginBottom: '56px', fontSize: '1.4rem', fontWeight: 300 }}>
          Let's build the next generation of the web together.
        </p>
        <div style={{ perspective: '1000px' }}>
          <button ref={btnRef} className="btn" style={{ fontSize: '1rem', padding: '24px 64px' }}>
            Launch Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
