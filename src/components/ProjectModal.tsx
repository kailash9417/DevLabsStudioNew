import { useEffect } from 'react';
import { ArrowUpRight, Globe, X } from 'lucide-react';
import { ProjectItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestQuote: (serviceValue: string, projectTitle: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestQuote,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#18181b]/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#fcf9f8] border border-[#e5e2e1] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Media */}
        <div className="relative h-64 sm:h-80 w-full bg-[#ebe7e7] overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={project.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/95 text-[#1c1b1b] flex items-center justify-center shadow-md hover:bg-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-white/85 font-medium mb-1">
                <span className="font-mono tabular-nums">{project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.location}</span>
              </div>
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
              >
                {project.title}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full">
              <Globe className="w-3.5 h-3.5" />
              {project.liveUrl}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="font-display text-lg sm:text-xl font-medium text-[#1c1b1b] leading-snug">
            “{project.quote}”
          </p>

          <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
            {project.description}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4 p-4 rounded-xl bg-white border border-[#e5e2e1]">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-xl sm:text-2xl font-bold text-[#0050cb] tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs text-[#424656] mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Outcome */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#727687]">
                Challenge
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#727687]">
                Engineering Outcome
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Stack */}
          <div className="pt-2 border-t border-[#e5e2e1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#424656] flex-wrap">
              <span className="font-semibold text-[#1c1b1b]">Architecture:</span>
              {project.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2">
                  <span>{tech}</span>
                  {idx < project.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-[#c2c6d8]">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onRequestQuote(project.serviceType, project.title)}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Build something similar</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
