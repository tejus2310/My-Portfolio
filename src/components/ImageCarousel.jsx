import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  '/projects/project1.png', // SQL Dashboard
  '/projects/project2.png', // Power BI Dashboard
  '/projects/project3.png', // Tableau Dashboard
  '/projects/project4.png', // HR Dashboard
];

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000); // Slide every 4 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      {/* Decorative gradient overlays for blur and edge fading */}
      <div className="absolute inset-0 bg-background/40 z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10 mix-blend-multiply opacity-80"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10 mix-blend-multiply opacity-80"></div>
      
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Dashboard Preview ${currentIndex + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-primary' : 'w-2 bg-muted'}`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageCarousel;
