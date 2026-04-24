import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Download, ArrowRight, X } from 'lucide-react';
import ImageCarousel from './ImageCarousel';

const Hero = () => {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };



  return (
    <section id="about" className="relative flex flex-col justify-center min-h-[100vh] overflow-hidden border-b border-border">
      <ImageCarousel />
      
      <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 max-w-7xl mx-auto w-full z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/50 text-secondary-foreground text-sm font-medium mb-6 backdrop-blur-sm border border-border/50">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Available for Data Analyst Roles
        </motion.div>
        
        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Tejus Pandey</span>.<br/>
          Aspiring Data Analyst.
        </motion.h1>
        
        <motion.p variants={itemVariants} className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          Turning complex data into <span className="text-foreground font-semibold">actionable insights</span>. 
          Specializing in translating numbers into business impact through intuitive dashboards and rigorous analytics.
        </motion.p>
        
        <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4">
          <a href="#projects" className="group flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all">
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <button onClick={() => setShowResumeModal(true)} className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-all border border-border/50 backdrop-blur-sm shadow-sm cursor-pointer">
            <Download className="w-4 h-4" />
            Resume
          </button>
          <div className="flex items-center gap-2 ml-auto sm:ml-0 px-2">
            <a href="https://github.com/tejus2310/my-projects" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-card border border-border text-card-foreground hover:bg-muted transition-colors shadow-sm" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/tejuspandey" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl bg-card border border-border text-card-foreground hover:bg-muted transition-colors shadow-sm" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
        </motion.div>
      </div>

      <AnimatePresence>
        {showResumeModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 sm:p-6"
            onClick={() => setShowResumeModal(false)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col w-full max-w-4xl h-[85vh] bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-border bg-muted/50">
                <h3 className="text-lg font-semibold text-foreground">Resume Preview</h3>
                <button 
                  onClick={() => setShowResumeModal(false)}
                  className="p-2 rounded-full hover:bg-background transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex-1 w-full bg-muted/30 overflow-hidden relative">
                <iframe 
                  src="/Tejus_Pandey_Resume.pdf#toolbar=0&navpanes=0&view=FitH" 
                  className="w-full h-full border-0"
                  title="Resume Preview"
                />
              </div>
              
              <div className="flex items-center justify-end p-4 border-t border-border bg-muted/50">
                <a 
                  href="/Tejus_Pandey_Resume.pdf" 
                  download="Tejus_Pandey_Resume.pdf"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-sm"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Hero;
