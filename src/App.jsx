import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="bg-[#080b11] min-h-screen text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Top Fixed Floating Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>

      {/* Modern Footer */}
      <Footer />
    </div>
  );
}
