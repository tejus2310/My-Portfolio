import React, { useState } from 'react';
import { motion } from 'framer-motion';

const skills = [
  { id: 1, name: "SQL", description: "Complex Queries, Joins, Window Functions, Optimization", icon: "🐘", level: "Advanced" },
  { id: 2, name: "Power BI", description: "DAX, Interactive Dashboards, Data Modeling", icon: "📊", level: "Advanced" },
  { id: 3, name: "Tableau", description: "Visual Analytics, Storytelling, Calculated Fields", icon: "📈", level: "Intermediate" },
  { id: 4, name: "Excel", description: "Advanced Formulas, Pivot Tables, Power Query", icon: "📗", level: "Advanced" },
  { id: 5, name: "Data Cleaning", description: "ETL Processes, Outlier Detection, Normalization", icon: "🧹", level: "Advanced" },
  { id: 6, name: "Data Visualization", description: "Best Practices, UI/UX for Data, KPI Design", icon: "🎨", level: "Intermediate" }
];

const Skills = () => {
  const [hoveredId, setHoveredId] = useState(null);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-24 px-6 max-w-7xl mx-auto bg-muted/30 rounded-3xl my-10">
      <div className="mb-12 md:mb-16 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Core Toolstack</h2>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          The technologies I use to extract, transform, and visualize data for strategic decision making.
        </p>
      </div>

      <motion.div 
        className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
      >
        {skills.map((skill) => {
          const isDimmed = hoveredId !== null && hoveredId !== skill.id;
          
          return (
            <motion.div 
              key={skill.id}
              variants={item}
              className={`relative p-6 rounded-2xl bg-card border border-border shadow-sm transition-all duration-300 text-center flex flex-col items-center justify-center ${
                isDimmed ? 'opacity-40 blur-[2px]' : 'opacity-100 z-10'
              }`}
              onMouseEnter={() => setHoveredId(skill.id)}
              onMouseLeave={() => setHoveredId(null)}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-4xl mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
              <div className="absolute top-4 right-4 text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md bg-secondary text-secondary-foreground border border-border/50">
                {skill.level}
              </div>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
};

export default Skills;
