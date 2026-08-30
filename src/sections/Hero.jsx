import React, { useState, useEffect } from 'react';
import { ArrowRight, Code2, Cpu, Play, Terminal, Download, Sparkles, MapPin, CheckCircle2, ChevronRight, Award } from 'lucide-react';
import Button from '../components/Button';

export default function Hero() {
  const roles = [
    "Python Educator & 10-Hr Course Creator",
    "Hardware & IoT Innovator (Arduino Footstep Generator)",
    "Solar Geyser & Renewable Tech Researcher",
    "C / C++ & Low-Level Systems Programmer",
    "DBMS & Relational Architecture Specialist",
  ];

  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(80);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = roles[currentRoleIndex];

      if (!isDeleting) {
        setDisplayText(fullText.substring(0, displayText.length + 1));
        if (displayText.length === fullText.length) {
          setTimeout(() => setIsDeleting(true), 2000);
          setTypingSpeed(100);
        }
      } else {
        setDisplayText(fullText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(70);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRoleIndex, typingSpeed]);

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Gradients & Grid */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/3 -right-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Top Academic Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-cyan-300 text-xs sm:text-sm font-medium shadow-md shadow-cyan-500/10">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span>B.Tech CSE @ Lovely Professional University • Batch of 2029</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <div className="text-slate-400 font-mono text-base sm:text-lg flex items-center justify-center lg:justify-start gap-2">
                <span>Hello world, I'm</span>
                <span className="inline-flex items-center text-xs px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                  <MapPin className="w-3 h-3 text-cyan-400 mr-1" /> Bhagalpur, Bihar
                </span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-white leading-tight">
                Harshit <span className="text-gradient-cyan">Kumar</span>
              </h1>
            </div>

            {/* Typewriter Dynamic Role */}
            <div className="h-14 sm:h-12 flex items-center justify-center lg:justify-start">
              <div className="text-lg sm:text-2xl font-bold font-mono text-slate-200 flex items-center gap-1.5">
                <span className="text-cyan-400">&gt;</span>
                <span className="text-white border-b-2 border-cyan-400/60 pb-0.5">{displayText}</span>
                <span className="w-2.5 h-6 bg-cyan-400 animate-pulse ml-0.5 inline-block"></span>
              </div>
            </div>

            {/* Tagline / Bio Summary */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Passionate engineering student blending software craftsmanship in <span className="text-cyan-300 font-semibold">Python, C, C++, and DBMS</span> with hands-on hardware innovation like the <span className="text-amber-300 font-semibold">Arduino Footstep Generator</span>, <span className="text-emerald-300 font-semibold">Solar Geyser research</span>, and authoring a <span className="text-red-400 font-semibold">10-Hour Python Masterclass on YouTube</span>.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={ArrowRight}
                iconPosition="right"
              >
                Explore Projects
              </Button>
              <Button
                variant="gradientAmber"
                size="lg"
                href="#experience"
                icon={Play}
                iconPosition="left"
              >
                10-Hr Python Course
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#contact"
              >
                Contact Me
              </Button>
            </div>

            {/* Key Quick Stats Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-slate-800/80">
              <div className="glass-panel p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                <span className="text-xl sm:text-2xl font-black font-mono text-cyan-400 block">10+ Hrs</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Python Masterclass</span>
              </div>
              <div className="glass-panel p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                <span className="text-xl sm:text-2xl font-black font-mono text-emerald-400 block">90%</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">10th DAV Bhagalpur</span>
              </div>
              <div className="glass-panel p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                <span className="text-xl sm:text-2xl font-black font-mono text-amber-400 block">3+</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">Flagship Inventions</span>
              </div>
              <div className="glass-panel p-3 rounded-xl border border-slate-800 text-center lg:text-left">
                <span className="text-xl sm:text-2xl font-black font-mono text-purple-400 block">2029</span>
                <span className="text-[11px] text-slate-400 uppercase tracking-wider font-mono">LPU CSE Batch</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Terminal & Code Simulation */}
          <div className="lg:col-span-5 relative">
            <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-700/80 shadow-2xl relative">
              {/* Terminal Title Bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  <span className="text-xs font-mono text-slate-400 ml-2">harshit@portfolio: ~</span>
                </div>
                <span className="text-[11px] font-mono text-cyan-400/80 px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">
                  engineer.py
                </span>
              </div>

              {/* Code Snippet in Terminal */}
              <div className="font-mono text-xs sm:text-sm text-slate-300 space-y-2.5 leading-relaxed overflow-x-auto">
                <p>
                  <span className="text-purple-400">class</span> <span className="text-yellow-300">HarshitKumar</span>:
                </p>
                <div className="pl-4 space-y-1 text-slate-300">
                  <p><span className="text-cyan-400">origin</span> = <span className="text-emerald-300">"Bhagalpur, Bihar"</span></p>
                  <p><span className="text-cyan-400">education</span> = <span className="text-emerald-300">"B.Tech CSE @ LPU ('29)"</span></p>
                  <p><span className="text-cyan-400">academic_record</span> = &#123;</p>
                  <div className="pl-4 text-xs space-y-0.5">
                    <p><span className="text-cyan-300">"10th_DAV_Public"</span>: <span className="text-amber-400">"90%"</span>,</p>
                    <p><span className="text-cyan-300">"12th_SKP_Vidya_Vihar"</span>: <span className="text-amber-400">"77%"</span>,</p>
                  </div>
                  <p>&#125;</p>
                  <p><span className="text-cyan-400">languages</span> = [<span className="text-emerald-300">"Python"</span>, <span className="text-emerald-300">"C"</span>, <span className="text-emerald-300">"C++"</span>, <span className="text-emerald-300">"SQL"</span>]</p>
                  <p><span className="text-cyan-400">core_domains</span> = [<span className="text-emerald-300">"DBMS"</span>, <span className="text-emerald-300">"Embedded IoT"</span>, <span className="text-emerald-300">"Green Energy"</span>]</p>
                  <p><span className="text-cyan-400">milestones</span> = [</p>
                  <div className="pl-4 text-xs space-y-0.5">
                    <p><span className="text-amber-300">"Arduino Footstep Power Gen"</span>,</p>
                    <p><span className="text-emerald-300">"Solar Geyser R&D Prototype"</span>,</p>
                    <p><span className="text-red-300">"YouTube 10-Hr Python Masterclass"</span></p>
                  </div>
                  <p>]</p>
                </div>
                <div className="pt-2 border-t border-slate-800/80 text-xs">
                  <p className="text-cyan-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Status: Ready to build, collaborate & innovate.</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Hardware Badge */}
            <div className="absolute -bottom-5 -left-4 sm:-left-6 glass-panel px-4 py-2.5 rounded-xl border border-amber-500/40 shadow-xl bg-[#0b0f19]/90 flex items-center gap-3 animate-float">
              <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] uppercase font-mono tracking-wider text-slate-400">Hardware Innovation</p>
                <p className="text-xs font-bold text-slate-100">Arduino & Piezo Kinetic Energy</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
