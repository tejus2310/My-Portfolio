import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const experiences = [
  {
    id: 1,
    role: "Post LLM Trainee",
    company: "Ethara.ai",
    date: "January 2026 - Present",
    icon: <Briefcase className="w-5 h-5" />,
    description: (
      <div className="space-y-4 mt-2">
        <p>
          I train Large Language Models (LLMs) according to client requirements, optimizing their prompt responses for accuracy and relevance.
        </p>
        <div>
          <h5 className="font-bold underline text-foreground mb-2 uppercase text-sm tracking-wide">Projects Worked On:</h5>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            <li><strong>SkyForge:</strong> Trained client LLMs to accurately provide solutions to STEM questions.</li>
            <li><strong>Skyscrappers:</strong> Trained client LLMs for image recognition and effective prompt formulation.</li>
            <li><strong>Vindex:</strong> Trained client LLMs to solve STEM problems by leveraging web scraping capabilities.</li>
            <li><strong>Jaeger (Current):</strong> Building validation environments using Docker images to test and evaluate client LLM behavior.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    id: 2,
    role: "Bachelor's in Computer Applications",
    company: "Accurate Institute of Management and Technology - Gautam Buddha Nagar, Uttar Pradesh",
    date: "2023 - 2026",
    icon: <GraduationCap className="w-5 h-5" />,
    description: "Studied computer applications and various programming languages.",
  },
  {
    id: 3,
    role: "Higher Secondary",
    company: "Ashok Memorial Public School - Faridabad, Haryana",
    date: "2022 - 2023",
    icon: <GraduationCap className="w-5 h-5" />,
    description: "Studied Commerce and achieved 7.3 CGPA.",
  },
  {
    id: 4,
    role: "Matriculation",
    company: "Ashok Memorial Public School - Faridabad, Haryana",
    date: "2020 - 2021",
    icon: <GraduationCap className="w-5 h-5" />,
    description: "Studied Core Subjects and achieved 6.9 CGPA.",
  }
];

const Timeline = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto border-b border-border/50">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Experience & Education</h2>
        <p className="text-lg text-muted-foreground">My professional journey and academic background.</p>
      </div>

      <div className="relative border-l border-border/50 ml-4 md:ml-6 space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline dot/icon */}
            <div className="absolute -left-6 top-0 w-12 h-12 rounded-full bg-card border-2 border-primary flex items-center justify-center text-primary shadow-lg shadow-primary/20">
              {exp.icon}
            </div>

            <div className="bg-card/50 border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                <div>
                  <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  <h4 className="text-lg font-medium text-primary/80">{exp.company}</h4>
                </div>
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full w-fit">
                  <Calendar className="w-4 h-4" />
                  {exp.date}
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
