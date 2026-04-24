import React from 'react';
import { motion } from 'framer-motion';

const AboutMe = () => {
  return (
    <section id="about-me" className="py-24 px-6 max-w-4xl mx-auto border-b border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">Who I Am</h2>
        
        <div className="prose prose-invert max-w-none text-lg md:text-xl text-muted-foreground leading-relaxed space-y-6">
          <p>
            I am currently pursuing my <span className="text-foreground font-semibold">BCA (Bachelor of Computer Applications)</span> and actively bridging the gap between raw data and actionable business strategy.
          </p>
          <p>
            My goal is to translate numbers into competitive advantages. Whether it's building interactive dashboards, running complex SQL queries, or identifying deep trends, I strive to present clear, data-driven solutions.
          </p>
          <p className="border-l-4 border-primary pl-6 py-2 italic text-foreground/90 bg-primary/5 rounded-r-lg">
            Beyond the screen, you can find me on the field—I'm highly passionate about Cricket and Volleyball, and I inherently bring that teamplayer mentality directly into my professional workflows. Looking to tackle major technical challenges and potentially collaborate on Google-scale problems!
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutMe;
