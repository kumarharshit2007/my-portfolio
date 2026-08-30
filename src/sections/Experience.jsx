import React from 'react';
import { Youtube, Cpu, Flame, GraduationCap, Play, CheckCircle2, Award, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { experienceData } from '../data/experience';

export default function Experience() {
  const courseSyllabus = [
    { title: "Module 1: Python Fundamentals & Setup", duration: "1.5 Hrs", topics: "Syntax, Data Types, Control Flow, Memory Model" },
    { title: "Module 2: Data Structures Deep Dive", duration: "2.5 Hrs", topics: "Lists, Tuples, Dictionaries, Sets, Slicing & Matrix ops" },
    { title: "Module 3: Functional & Object-Oriented Python", duration: "2.5 Hrs", topics: "Functions, Lambdas, Classes, Inheritance, Polymorphism" },
    { title: "Module 4: File I/O & Exception Handling", duration: "1.5 Hrs", topics: "File streams, Error boundaries, Custom exceptions" },
    { title: "Module 5: Real-World Hands-on Mini Projects", duration: "2.0 Hrs", topics: "4 End-to-end applications built live on screen" }
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#07090f]">
      {/* Ambient glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="JOURNEY & LEADERSHIP"
          title="Experience, Milestones &"
          highlight="Teaching Legacy"
          subtitle="A track record of sharing knowledge through extensive video courses, leading green tech research, and prototyping embedded electronics."
        />

        {/* Featured YouTube Course Spotlight Card */}
        <div className="mb-16 glass-card rounded-3xl p-6 sm:p-10 border border-red-500/30 bg-gradient-to-br from-red-950/20 via-slate-900/80 to-slate-950 relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-red-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Course Details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-semibold">
                <Youtube className="w-4 h-4" />
                <span>YOUTUBE MASTERCLASS • 10 HOURS</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Complete 10-Hour Python Programming Masterclass
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Created and delivered a comprehensive 10-hour Python masterclass for aspiring software engineers. Covered everything from basic syntax to object-oriented programming, data structures, and production-ready mini projects.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Total Duration</span>
                  <span className="text-sm font-bold text-red-400 font-mono">10+ Hours</span>
                </div>
                <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Projects Built</span>
                  <span className="text-sm font-bold text-cyan-300 font-mono">4 Complete Apps</span>
                </div>
                <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-mono text-slate-400 block">Resources</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">Open Source GitHub</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button
                  variant="gradientAmber"
                  size="md"
                  href="https://youtube.com/"
                  target="_blank"
                  icon={Play}
                >
                  Watch Course on YouTube
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  href="https://github.com/"
                  target="_blank"
                  icon={BookOpen}
                >
                  View Code & Notes
                </Button>
              </div>
            </div>

            {/* Right: Course Curriculum Breakdown */}
            <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-bold flex items-center justify-between border-b border-slate-800 pb-3">
                <span>Curriculum Modules</span>
                <span className="text-red-400">10-Hr Track</span>
              </h4>

              <div className="space-y-2.5">
                {courseSyllabus.map((mod, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-white">{mod.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5">{mod.topics}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-red-500/10 text-red-300 shrink-0 border border-red-500/20">
                      {mod.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Experience Timeline Grid */}
        <div className="space-y-6">
          <div className="text-center mb-8">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3.5 py-1 rounded-full border border-cyan-500/30">
              MILESTONES & CONTRIBUTIONS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experienceData.map((exp, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-800 relative flex flex-col justify-between group hover:border-cyan-500/40"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {exp.type}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {exp.role}
                  </h4>
                  <p className="text-xs font-mono text-slate-400 mt-1">
                    {exp.organization} • {exp.location}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed mt-4">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {exp.achievements.map((ach, aIdx) => (
                      <li key={aIdx} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono border border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
