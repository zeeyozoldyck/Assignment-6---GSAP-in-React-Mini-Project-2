import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StatItem = ({ target, label }) => {
  const numberRef = useRef(null);

  useEffect(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2.5,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: numberRef.current,
        start: 'top 90%',
      },
      onUpdate: () => {
        numberRef.current.innerText = Math.floor(obj.val) + '+';
      }
    });
  }, [target]);

  return (
    <div className="stat-card">
      <div className="stat-number" ref={numberRef}>0+</div>
      <div style={{ color: 'var(--secondary)', marginTop: '16px', textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.8rem', fontWeight: 600 }}>
        {label}
      </div>
    </div>
  );
};

const Stats = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.to(sectionRef.current, {
      background: 'radial-gradient(circle at 50% 50%, #0a051a 0%, #030303 100%)',
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }, []);

  return (
    <section ref={sectionRef}>
      <div className="container">
        <div className="stats-grid">
          <StatItem target={150} label="Global Projects" />
          <StatItem target={92} label="Happy Clients" />
          <StatItem target={38} label="Creative Awards" />
        </div>
        <div style={{ marginTop: '100px', textAlign: 'center' }}>
          <button className="btn">Explore Our Journey</button>
        </div>
      </div>
    </section>
  );
};

export default Stats;
