import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import AboutMe from '../components/AboutMe';
import Timeline from '../components/Timeline';
import Contact from '../components/Contact';

const Home = () => {
  const [theme, setTheme] = useState('dark'); // Default to dark as requested for premium look

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <AboutMe />
        <Timeline />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
};

export default Home;
