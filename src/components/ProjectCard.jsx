import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Database, Activity, BarChart, TrendingUp } from 'lucide-react';

const ProjectCard = ({ project, isHovered, onHover, onLeave }) => {
  // Determine if this card is currently dimmed because another card is hovered
  const isDimmed = isHovered !== null && isHovered !== project.id;
  
  // Icon mapper based on tools (simplified)
  const getIcon = (tools) => {
    const list = tools.join(" ").toLowerCase();
    if (list.includes("sql")) return <Database className="w-5 h-5" />;
    if (list.includes("power bi")) return <BarChart className="w-5 h-5" />;
    if (list.includes("tableau")) return <Activity className="w-5 h-5" />;
    return <TrendingUp className="w-5 h-5" />;
  };

  return (
    <motion.div
      className={`relative p-6 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between h-full transition-all duration-300 ${
        isDimmed ? 'opacity-40 blur-[2px]' : 'opacity-100 z-10'
      }`}
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={onLeave}
      whileHover={{ scale: 1.05, y: -5 }}
      layout
    >
      <div>
        <div className="w-full h-40 mb-6 rounded-xl overflow-hidden relative group">
          <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-background/50 backdrop-blur-md text-primary flex items-center justify-center z-10 shadow-sm border border-border/50">
            {getIcon(project.tools)}
          </div>
          <img 
            src={`/projects/project${project.id}.png`} 
            alt={project.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
          />
        </div>
        <h3 className="text-xl font-bold mb-3">{project.title}</h3>
        <p className="text-muted-foreground mb-6 line-clamp-3">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tools.map((tool, idx) => (
            <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-md">
              {tool}
            </span>
          ))}
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="p-3 bg-primary/10 border border-primary/30 rounded-xl mb-4">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider block mb-1">Business Impact</span>
          <span className="text-sm font-semibold text-foreground">{project.metrics[1]}</span>
        </div>
        <ul className="space-y-2">
          {project.metrics.map((metric, idx) => (
            <li key={idx} className="flex items-center gap-2 text-sm text-foreground/80 before:content-[''] before:block before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary">
              {metric}
            </li>
          ))}
        </ul>
        <div className="pt-4 mt-4 border-t border-border">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Repository
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
