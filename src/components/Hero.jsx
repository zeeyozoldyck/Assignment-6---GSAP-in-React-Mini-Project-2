import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const shapesRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline();

    gsap.set(shapesRef.current, {
      opacity: 0,
      scale: 0,
    });

    tl.from(titleRef.current, {
      y: 120,
      opacity: 0,
      duration: 1.5,
      ease: 'expo.out',
    })
    .from(subtitleRef.current, {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out'
    }, '-=1')
    .to(shapesRef.current, {
      opacity: 0.4,
      scale: 1,
      duration: 1.2,
      stagger: 0.15,
      ease: 'back.out(1.2)',
    }, '-=0.8');

    shapesRef.current.forEach((shape, index) => {
      gsap.to(shape, {
        y: 'random(-40, 40)',
        x: 'random(-40, 40)',
        rotation: 'random(-25, 25)',
        duration: 'random(3, 5)',
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: index * 0.3,
      });
    });
  }, []);

  return (
    <section ref={sectionRef} style={{ 
      backgroundImage: 'linear-gradient(to bottom, rgba(3,3,3,0.8), rgba(3,3,3,1)), url(/hero-bg.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}>
      <div 
        className="shape" 
        ref={el => shapesRef.current[0] = el}
        style={{ top: '15%', left: '10%', background: 'var(--accent-1)', width: '200px', height: '200px' }}
      />
      <div 
        className="shape" 
        ref={el => shapesRef.current[1] = el}
        style={{ bottom: '15%', right: '10%', background: 'var(--accent-2)', width: '250px', height: '250px' }}
      />
      <div 
        className="shape" 
        ref={el => shapesRef.current[2] = el}
        style={{ top: '55%', left: '5%', background: 'var(--accent-3)', width: '120px', height: '120px' }}
      />
      <div 
        className="shape" 
        ref={el => shapesRef.current[3] = el}
        style={{ top: '8%', right: '15%', background: 'var(--accent-1)', width: '180px', height: '180px' }}
      />

      <div className="container" style={{ textAlign: 'center', zIndex: 2 }}>
        <h1 className="hero-title" ref={titleRef}>
          Beyond <br /> The Screen
        </h1>
        <p className="hero-subtitle" ref={subtitleRef}>
          High-end digital experiences crafted with precision, motion, and purpose.
        </p>
      </div>
    </section>
  );
};

export default Hero;
