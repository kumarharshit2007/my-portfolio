import React from 'react';
import { ExternalLink, Github, Youtube, ArrowRight, Cpu, Sparkles, Flame, Play, Database } from 'lucide-react';
import Button from './Button';

export default function ProjectCard({ project, onOpenDetails }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Hardware & IoT':
        return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 'Green Tech & Research':
        return <Flame className="w-4 h-4 text-amber-400" />;
      case 'Software & Teaching':
        return <Play className="w-4 h-4 text-emerald-400" />;
      case 'Database & Systems':
        return <Database className="w-4 h-4 text-purple-400" />;
      default:
        return <Sparkles className="w-4 h-4 text-cyan-400" />;
    }
  };

  const getCategoryBadgeClass = (category) => {
    switch (category) {
      case 'Hardware & IoT':
        return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30';
      case 'Green Tech & Research':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'Software & Teaching':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'Database & Systems':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/30';
      default:
        return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className={`group relative rounded-2xl glass-card p-6 md:p-7 border flex flex-col justify-between transition-all duration-300 ${project.gradientBorder}`}>
      {/* Top ambient glow on hover */}
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-indigo-500/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10 pointer-events-none" />

      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryBadgeClass(project.category)}`}>
            {getCategoryIcon(project.category)}
            {project.badge}
          </span>
          <span className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-700/50">
            {project.period}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-200 leading-snug">
          {project.title}
        </h3>
        <p className="text-xs uppercase tracking-wider text-slate-400 font-mono mt-1 font-medium">
          {project.subtitle}
        </p>

        {/* Summary text */}
        <p className="mt-3.5 text-sm text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        {/* Key Metrics / Highlights Pills */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-2 my-5">
            {project.metrics.map((metric, idx) => (
              <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-xl p-2.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 block">
                  {metric.label}
                </span>
                <span className="text-xs font-semibold text-cyan-300 font-mono">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 my-4">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/70 border border-slate-700/60 text-slate-300 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="pt-4 mt-2 border-t border-slate-800/80 flex items-center justify-between gap-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onOpenDetails(project)}
          icon={ArrowRight}
          iconPosition="right"
          className="text-xs"
        >
          View Case Study
        </Button>

        <div className="flex items-center gap-2">
          {project.links?.youtube && (
            <a
              href={project.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 transition-all hover:scale-110"
              title="Watch on YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
          )}
          {project.links?.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-all hover:scale-110"
              title="View Repository / Source"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project.links?.demo && project.links.demo !== '#' && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-all hover:scale-110"
              title="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
