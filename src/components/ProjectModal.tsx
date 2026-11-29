import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  X,
} from 'lucide-react';
import { ProjectItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestQuote: (serviceValue: string, projectTitle: string) => void;
  onStepProject?: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestQuote,
  onStepProject,
}: ProjectModalProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setCopiedUrl(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onStepProject) onStepProject('prev');
      if (e.key === 'ArrowRight' && onStepProject) onStepProject('next');
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onStepProject]);

  if (!project) return null;

  const handleCopyDomain = () => {
    navigator.clipboard
      ?.writeText(`https://${project.liveUrl}`)
      .catch(() => {});
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#18181b]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#fcf9f8] border border-[#e5e2e1] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Media */}
        <div className="relative h-60 sm:h-80 w-full bg-[#18181b] overflow-hidden">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/15" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/95 text-[#1c1b1b] flex items-center justify-center shadow-md hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0050cb]"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
            <div>
              <div className="flex items-center gap-2 text-xs text-white/90 font-medium mb-1">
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

            <button
              type="button"
              onClick={handleCopyDomain}
              aria-label={`Copy ${project.liveUrl}`}
              className="min-h-[36px] inline-flex items-center gap-1.5 text-xs font-mono text-white/95 hover:text-white bg-black/55 hover:bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#cbe3f5]" />
                  <span>Copied URL</span>
                </>
              ) : (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>{project.liveUrl}</span>
                  <Copy className="w-3 h-3 opacity-80" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <p className="font-display text-lg sm:text-xl font-semibold text-[#1c1b1b] leading-snug">
            “{project.quote}”
          </p>

          <p className="text-sm sm:text-base text-[#424656] leading-relaxed">
            {project.description}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-4 p-4 sm:p-5 rounded-xl bg-white border border-[#e5e2e1]">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <div className="font-display text-lg sm:text-2xl font-bold text-[#0050cb] tabular-nums">
                  {m.value}
                </div>
                <div className="text-xs text-[#424656] mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>

          {/* Challenge & Outcome */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wider text-[#595d6d]">
                Challenge
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wider text-[#595d6d]">
                Engineering Outcome
              </h3>
              <p className="text-sm text-[#424656] leading-relaxed">
                {project.outcome}
              </p>
            </div>
          </div>

          {/* Architecture & Actions */}
          <div className="pt-4 border-t border-[#e5e2e1] flex flex-col gap-5">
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

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {onStepProject && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onStepProject('prev')}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f0edec] hover:bg-[#e5e2e1] text-xs font-semibold text-[#1c1b1b] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onStepProject('next')}
                    className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f0edec] hover:bg-[#e5e2e1] text-xs font-semibold text-[#1c1b1b] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => onRequestQuote(project.serviceType, project.title)}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#18181b] hover:bg-[#313030] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Build something similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
