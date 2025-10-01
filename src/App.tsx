
import { BrowserRouter as Router } from 'react-router-dom';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import ThreeBackground from './components/ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Global GSAP animations
    gsap.fromTo('.fade-in', 
      { opacity: 0, y: 30 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.fade-in',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, []);

  return (
    <Router>
      <div className="relative min-h-screen bg-gray-900 text-white overflow-x-hidden">
        <ThreeBackground />
        <Navigation />
        
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        
        <footer className="relative z-10 bg-gray-900/80 backdrop-blur-md border-t border-gray-800 py-8">
          <div className="container mx-auto px-6 text-center">
            <p className="text-gray-400">
              © 2024 Ahamed Sabith. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;