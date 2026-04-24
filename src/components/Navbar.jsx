import React from 'react';
import { motion } from 'framer-motion';
import ThemeToggle from './ThemeToggle';
import { BarChart2 } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  return (
    <motion.header
      className="fixed top-0 w-full z-50 bg-background/70 backdrop-blur-md border-b border-border/50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-foreground group">
          <div className="p-1.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            <BarChart2 className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight">Tejus Pandey</span>
        </a>
        <nav className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <li><a href="#about" className="hover:text-foreground transition-colors">About</a></li>
            <li><a href="#experience" className="hover:text-foreground transition-colors">Experience</a></li>
            <li><a href="#skills" className="hover:text-foreground transition-colors">Skills</a></li>
            <li><a href="#projects" className="hover:text-foreground transition-colors">Projects</a></li>
            <li><a href="#contact" className="hover:text-foreground transition-colors">Contact</a></li>
          </ul>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </nav>
      </div>
    </motion.header>
  );
};

export default Navbar;
