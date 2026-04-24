import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-12 md:mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Featured Work</h2>
        <p className="text-lg text-muted-foreground max-w-2xl">
          A showcase of my analytical capabilities, highlighting technical proficiency across modern data stacks.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        {projects.map((project) => (
          <motion.div variants={item} key={project.id}>
            <ProjectCard 
              project={project}
              isHovered={hoveredId}
              onHover={setHoveredId}
              onLeave={() => setHoveredId(null)}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
