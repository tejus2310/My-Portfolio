import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

const MouseGlow = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth follow physics
  const x = useSpring(mouseX, { stiffness: 400, damping: 40 });
  const y = useSpring(mouseY, { stiffness: 400, damping: 40 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Intense dynamic vibrant colors calculated based on screen location
  const background = useMotionTemplate`radial-gradient(800px circle at ${x}px ${y}px, hsl(calc((${x} + ${y}) / 4) 90% 60% / 0.2), transparent 40%)`;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{ background }}
      />
      {/* Secondary vibrant core for that intense antigravity aesthetic */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-20 transition-opacity duration-300"
        style={{ 
          background: useMotionTemplate`radial-gradient(300px circle at ${x}px ${y}px, hsl(calc((${x} + ${y}) / 4 + 60) 90% 60% / 0.25), transparent 50%)` 
        }}
      />
    </>
  );
};

export default MouseGlow;
