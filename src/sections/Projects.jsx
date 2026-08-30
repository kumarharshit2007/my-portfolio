import React, { useState } from 'react';
import { ExternalLink, Github, Youtube, X, CheckCircle, Cpu, Flame, Play, Database, Sparkles, Layers, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import { projectsData, projectCategories } from '../data/projects';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#080b11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="PROJECTS & INNOVATIONS"
          title="Featured Inventions &"
          highlight="Software Projects"
          subtitle="Explore physical prototypes in renewable energy and embedded IoT alongside comprehensive software courses and relational systems."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {projectCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
                activeCategory === category
                  ? 'bg-cyan-500 text-black font-semibold border-cyan-400 shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Detailed Project Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
            <div
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/40 shadow-2xl bg-[#0b0f17]/95"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-700 border border-slate-700 transition-all"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Header */}
              <div className="space-y-2 pr-10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                    {selectedProject.badge}
                  </span>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-800 text-slate-400 border border-slate-700">
                    {selectedProject.period}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedProject.title}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-cyan-400 uppercase tracking-wider font-semibold">
                  {selectedProject.subtitle}
                </p>
              </div>

              {/* Modal Body */}
              <div className="mt-6 space-y-6 text-slate-300 text-sm leading-relaxed border-t border-slate-800/80 pt-6">
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2 font-bold">
                    Project Overview & Architecture
                  </h4>
                  <p>{selectedProject.description}</p>
                </div>

                {/* Key Technical Highlights */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3 font-bold">
                    Engineering Highlights & Implementation
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Performance Metrics */}
                {selectedProject.metrics && (
                  <div>
                    <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-3 font-bold">
                      Key Metrics & Specifications
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {selectedProject.metrics.map((m, idx) => (
                        <div key={idx} className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-center">
                          <span className="text-[10px] uppercase font-mono text-slate-400 block">{m.label}</span>
                          <span className="text-sm font-bold text-cyan-300 font-mono">{m.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400 mb-2 font-bold">
                    Technologies & Tools Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs px-3 py-1 rounded-lg bg-slate-800/90 text-cyan-300 font-mono border border-slate-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Links */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                  {selectedProject.links?.youtube && (
                    <Button
                      variant="gradientAmber"
                      size="sm"
                      href={selectedProject.links.youtube}
                      target="_blank"
                      icon={Youtube}
                    >
                      Watch Masterclass on YouTube
                    </Button>
                  )}
                  {selectedProject.links?.github && (
                    <Button
                      variant="secondary"
                      size="sm"
                      href={selectedProject.links.github}
                      target="_blank"
                      icon={Github}
                    >
                      View GitHub Repo
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close Case Study
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
