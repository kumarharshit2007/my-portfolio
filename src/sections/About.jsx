import React from 'react';
import { GraduationCap, Award, CheckCircle2, MapPin, Sparkles, BookOpen, Layers, Lightbulb, HeartHandshake } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { educationData } from '../data/experience';

export default function About() {
  const pillars = [
    {
      icon: Layers,
      title: "Systems & Low-Level Foundations",
      desc: "Proficient in C, C++, and Python with an emphasis on data structures, algorithmic efficiency, and memory management.",
      color: "text-cyan-400",
      bg: "bg-cyan-500/10 border-cyan-500/20"
    },
    {
      icon: Lightbulb,
      title: "Hands-on Hardware & Green Tech",
      desc: "Creating tangible solutions from Arduino UNO piezoelectric kinetic energy harvesting to research on thermal solar geysers.",
      color: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20"
    },
    {
      icon: BookOpen,
      title: "Technical Pedagogy & Content",
      desc: "Believer in 'learning by teaching' — authored and recorded a complete 10-hour Python masterclass on YouTube.",
      color: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20"
    },
    {
      icon: HeartHandshake,
      title: "Relational Data & DBMS",
      desc: "Skilled in database architecture, 3NF/BCNF normalization, transaction ACID integrity, and query optimization.",
      color: "text-purple-400",
      bg: "bg-purple-500/10 border-purple-500/20"
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#080b11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="ABOUT ME & BACKGROUND"
          title="Bridging Theoretical Foundations with"
          highlight="Practical Innovation"
          subtitle="From Bhagalpur, Bihar to Lovely Professional University — my journey as a computer science engineer, educator, and hardware builder."
        />

        {/* Bio Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Main Story Card */}
          <div className="lg:col-span-7 glass-card rounded-2xl p-7 sm:p-9 border border-slate-800 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                <span>Roots in Bhagalpur, Bihar • Academic Focus at LPU</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Crafting software with low-level precision and engineering sustainable hardware.
              </h3>

              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  I'm <strong className="text-white">Harshit Kumar</strong>, an engineering student currently pursuing my <span className="text-cyan-300 font-medium">B.Tech in Computer Science & Engineering at Lovely Professional University (Batch of 2029)</span>. 
                </p>
                <p>
                  My educational foundation was built in <span className="text-white font-medium">Bhagalpur, Bihar</span>, where I achieved <span className="text-emerald-400 font-bold">90% at DAV Public School</span> for 10th standard and <span className="text-purple-400 font-bold">77% at SKP Vidya Vihar</span> for 12th standard.
                </p>
                <p>
                  I enjoy solving real-world challenges at the intersection of bits and atoms: whether developing kinetic energy harvesting prototypes using <span className="text-amber-300 font-medium">Arduino UNO and piezoelectric sensors</span>, investigating thermal dynamics for <span className="text-emerald-300 font-medium">zero-emission solar geysers</span>, or publishing a <span className="text-red-400 font-medium">10-hour Python masterclass</span> on YouTube to make programming accessible to thousands.
                </p>
              </div>
            </div>

            {/* Quick Badges */}
            <div className="pt-6 mt-6 border-t border-slate-800/80 flex flex-wrap gap-2.5">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                🎓 B.Tech CSE (2025-2029)
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                ⭐ 10th DAV Public: 90%
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/30">
                ⭐ 12th SKP Vidya Vihar: 77%
              </span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
                📍 Bhagalpur & LPU
              </span>
            </div>
          </div>

          {/* Core Pillars 2x2 Grid */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="glass-card rounded-xl p-5 border border-slate-800 hover:border-slate-700 transition-all flex items-start gap-4"
                >
                  <div className={`p-2.5 rounded-xl border ${pillar.bg} ${pillar.color} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white mb-1">
                      {pillar.title}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Education Timeline Cards */}
        <div id="education" className="pt-8">
          <div className="text-center mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-3.5 py-1 rounded-full border border-cyan-500/30">
              ACADEMIC MILESTONES
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-3">
              Education & Academic Excellence
            </h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xl mx-auto">
              A track record of academic rigor and continuous learning across institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {educationData.map((edu, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-6 sm:p-7 border border-slate-800/90 relative flex flex-col justify-between group hover:border-cyan-500/40"
              >
                {/* Accent top gradient line */}
                <div className={`h-1.5 w-full rounded-t-xl bg-gradient-to-r ${edu.accentColor} absolute top-0 left-0 right-0`} />

                <div>
                  {/* Badge & Period */}
                  <div className="flex items-center justify-between gap-2 mb-4 mt-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      {edu.badge}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {edu.period}
                    </span>
                  </div>

                  {/* Institution Name */}
                  <h4 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.institution}
                  </h4>

                  {/* Degree & Location */}
                  <p className="text-xs text-slate-300 font-medium mt-1">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    {edu.location}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mt-4">
                    {edu.description}
                  </p>

                  {/* Highlights list */}
                  <ul className="mt-4 space-y-2">
                    {edu.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="text-xs text-slate-300 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Score Pill at Bottom */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">Academic Score</span>
                  <span className="text-sm font-black font-mono px-3 py-1 rounded-lg bg-slate-800 text-cyan-300 border border-slate-700">
                    {edu.grade}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
