import React, { useState } from 'react';
import { Code2, Database, Cpu, Wrench, Sparkles, CheckCircle, Terminal, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillsData } from '../data/skills';

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4" />;
      case 'Database':
        return <Database className="w-4 h-4" />;
      case 'Cpu':
        return <Cpu className="w-4 h-4" />;
      case 'Wrench':
        return <Wrench className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const allSkills = skillsData.categories.flatMap((cat) =>
    cat.skills.map((skill) => ({ ...skill, categoryId: cat.id, categoryName: cat.name }))
  );

  const displayedSkills = selectedCategory === 'all'
    ? allSkills
    : allSkills.filter((s) => s.categoryId === selectedCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#07090f]">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="TECHNICAL ARSENAL"
          title="Skills & Technical"
          highlight="Proficiencies"
          subtitle="A comprehensive toolkit across programming, low-level architecture, relational databases, hardware prototyping, and pedagogical content creation."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border flex items-center gap-2 ${
              selectedCategory === 'all'
                ? 'bg-cyan-500 text-black font-semibold border-cyan-400 shadow-lg shadow-cyan-500/25'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>All Categories ({allSkills.length})</span>
          </button>

          {skillsData.categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-black font-semibold border-cyan-400 shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {getIcon(cat.icon)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedSkills.map((skill, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-6 border border-slate-800/90 relative flex flex-col justify-between group hover:border-cyan-500/40"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </h4>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-slate-800 text-cyan-300 border border-slate-700">
                    {skill.experience}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-slate-400 leading-relaxed mb-4">
                  {skill.description}
                </p>

                {/* Proficiency Meter */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Proficiency</span>
                    <span className="text-cyan-300 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-700 group-hover:from-cyan-400 group-hover:to-emerald-400"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="pt-3 border-t border-slate-800/60 flex flex-wrap gap-1.5">
                {skill.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 font-mono border border-slate-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-12 glass-panel rounded-2xl p-6 sm:p-8 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/30 via-slate-900/60 to-blue-950/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Terminal className="w-5 h-5 text-cyan-400" />
              <span>Looking for a versatile developer & hardware builder?</span>
            </h4>
            <p className="text-sm text-slate-300 max-w-2xl">
              From writing high-performance C/C++ algorithms to designing normalized relational schemas and teaching 10-hour Python masterclasses, I bring a well-rounded engineering mindset.
            </p>
          </div>
          <a
            href="#contact"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs uppercase tracking-wider transition-all shadow-lg shadow-cyan-500/20"
          >
            Initiate Contact
          </a>
        </div>

      </div>
    </section>
  );
}
