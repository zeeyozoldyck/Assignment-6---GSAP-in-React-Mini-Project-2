import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Gallery = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    const panels = gsap.utils.toArray('.panel');
    
    let scrollTween = gsap.to(wrapperRef.current, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        scrub: 1,
        snap: 1 / (panels.length - 1),
        end: () => "+=" + wrapperRef.current.offsetWidth
      }
    });

    panels.forEach((panel, i) => {
      const title = panel.querySelector('h2');
      const text = panel.querySelector('p');
      const img = panel.querySelector('.panel-image');

      gsap.from([title, text], {
        opacity: 0,
        x: 100,
        duration: 1,
        stagger: 0.1,
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "left center",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(img, {
        scale: 0.8,
        opacity: 0.5,
        duration: 1.2,
        scrollTrigger: {
          trigger: panel,
          containerAnimation: scrollTween,
          start: "left center",
          toggleActions: "play none none reverse"
        }
      });
      
      if (i === panels.length - 1) {
        gsap.to(img, {
          scale: 1.1,
          scrollTrigger: {
            trigger: panel,
            containerAnimation: scrollTween,
            start: "left center",
            scrub: true
          }
        });
      }
    });

    return () => {
      scrollTween.kill();
    };
  }, []);

  const items = [
    { title: "Deep Void", desc: "Journey into the unknown depths of design." },
    { title: "Neon Edge", desc: "Where the future meets the present." },
    { title: "Chrome Soul", desc: "Reflections of a digital age." },
    { title: "Stellar Path", desc: "Navigating through cosmic interfaces." },
    { title: "Quantum Flow", desc: "The fluid nature of modern interactions." }
  ];

  return (
    <div style={{ overflow: 'hidden' }}>
      <section ref={sectionRef} style={{ padding: 0 }}>
        <div className="horizontal-wrapper" ref={wrapperRef}>
          {items.map((item, i) => (
            <div key={i} className="panel">
              <div className="container panel-content">
                <div>
                  <h2 style={{ fontSize: '4rem', marginBottom: '24px', color: 'var(--accent-1)' }}>{item.title}</h2>
                  <p style={{ color: 'var(--secondary)', fontSize: '1.2rem', maxWidth: '400px' }}>{item.desc}</p>
                </div>
                <div className="panel-image">
                  <img 
                    src={`https://picsum.photos/1200/1500?random=${i + 10}`} 
                    alt={item.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Gallery;
