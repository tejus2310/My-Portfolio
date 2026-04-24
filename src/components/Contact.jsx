import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Award, Compass } from 'lucide-react';

const Contact = () => {
  return (
    <footer id="contact" className="py-24 px-6 bg-card border-t border-border">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Let's Connect</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            I'm currently seeking new opportunities where I can apply my analytical skills to solve real-world problems. Let's discuss how my structured approach to data can add value metrics to your business.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8">
            <a href="mailto:tejuspandey284@gmail.com" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors group">
              <div className="p-3 rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium text-lg">tejuspandey284@gmail.com</span>
            </a>
            <a href="tel:96671334518" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-colors group">
              <div className="p-3 rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <span className="font-medium text-lg">96671334518</span>
            </a>
          </div>

          <div className="flex justify-center gap-4">
            <a href="https://github.com/tejus2310/my-projects" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-background border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://www.linkedin.com/in/tejuspandey" target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-background border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all shadow-sm">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-border/50 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} Tejus Pandey. Crafted with React & Tailwind.</p>
      </div>
    </footer>
  );
};

export default Contact;
