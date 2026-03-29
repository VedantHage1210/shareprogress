import React, { useState, useEffect } from 'react';
import { useSpring, animated } from 'react-spring';

const Confetti = ({ isActive }) => {
  const [particles, setParticles] = useState([]);
  
  useEffect(() => {
    if (isActive) {
      const newParticles = Array.from({ length: 50 }).map((_, i) => ({
        id: i,
        x: Math.random() * window.innerWidth,
        delay: Math.random() * 500,
        size: Math.random() * 8 + 4,
        color: `hsl(${Math.random() * 360}, 70%, 50%)`,
        speed: 2000 + Math.random() * 2000
      }));
      setParticles(newParticles);
    } else {
      setParticles([]);
    }
  }, [isActive]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {particles.map((particle) => (
        <Particle key={particle.id} {...particle} />
      ))}
    </div>
  );
};

const Particle = ({ x, delay, size, color, speed }) => {
  const props = useSpring({
    from: { 
      opacity: 1,
      transform: `translate(${x}px, -20px) rotate(0deg)`
    },
    to: { 
      opacity: 0,
      transform: `translate(${x + (Math.random() * 100 - 50)}px, ${window.innerHeight + 20}px) rotate(${360 + Math.random() * 360}deg)`
    },
    config: { 
      duration: speed,
    },
    delay,
  });

  return (
    <animated.div
      style={{
        ...props,
        position: 'absolute',
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: '50%',
        willChange: 'transform, opacity'
      }}
    />
  );
};

export default Confetti;