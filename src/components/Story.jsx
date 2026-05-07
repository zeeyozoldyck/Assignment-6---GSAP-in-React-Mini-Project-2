import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Story = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=400%',
        pin: true,
        scrub: 1,
      }
    });

    cards.forEach((card, i) => {
      if (i === 0) return;

      tl.fromTo(card, 
        { y: '120vh', rotate: 15, scale: 0.8 },
        { 
          y: 0, 
          rotate: 0, 
          scale: 1,
          duration: 1.5,
          ease: 'power2.inOut'
        }
      );
      
      if (i > 0) {
        tl.to(cards[i-1], {
          scale: 0.85,
          opacity: 0.3,
          y: -50,
          duration: 0.8,
        }, '-=1.2');
      }
    });

  }, []);

  const stories = [
    { title: "The Concept", text: "Every great project starts with a spark of madness and a clear vision of what could be.", color: "#0a0a0a" },
    { title: "The Process", text: "We iterate, break, and rebuild until the experience feels natural and undeniable.", color: "#111111" },
    { title: "The Legacy", text: "Leaving a mark on the digital landscape that inspires the next generation of creators.", color: "#161616" }
  ];

  return (
    <section ref={containerRef} style={{ padding: 0 }}>
      <div className="story-container">
        {stories.map((s, i) => (
          <div 
            key={i} 
            className="story-card glass-card"
            ref={el => cardsRef.current[i] = el}
            style={{ 
              zIndex: i + 1,
              backgroundColor: s.color,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            <h2 style={{ fontSize: '3rem', marginBottom: '24px', color: 'var(--accent-1)' }}>{s.title}</h2>
            <p style={{ maxWidth: '350px', lineHeight: '1.8', color: 'var(--secondary)' }}>{s.text}</p>
            <button className="btn" style={{ marginTop: '40px', transform: 'scale(0.9)' }}>Learn More</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Story;
