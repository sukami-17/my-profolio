import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, FileCode, X } from 'lucide-react';
import { ProjectItem, ThemeMode } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  theme: ThemeMode;
  onClose: () => void;
}

export function ProjectModal({ project, theme, onClose }: ProjectModalProps) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const isBlueprint = theme === 'blueprint';

  useEffect(() => {
    setCopiedCmd(false);
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const quickStartText = project.quickStart.join('\n');

  const handleCopyQuickStart = async () => {
    try {
      await navigator.clipboard.writeText(quickStartText);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 ${
        isBlueprint
          ? 'bg-[#11111b]/45 backdrop-blur-sm'
          : 'bg-black/70 backdrop-blur-sm'
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`animate-modal-enter relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-lg p-6 sm:p-8 flex flex-col gap-6 ${
          isBlueprint
            ? 'bg-white text-[#11111b] border-[1.5px] border-[#11111b] shadow-[6px_6px_0px_#11111b]'
            : 'bg-[#181825] text-on-surface border border-white/20 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.75)]'
        }`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <span
              className={`font-mono text-mono-sm ${
                isBlueprint ? 'ink-blue' : 'text-secondary'
              }`}
            >
              {project.repoLabel}
            </span>
            <h2
              id="project-modal-title"
              className={`font-title text-headline-md ${
                project.isMonoTitle ? 'font-mono' : ''
              } ${isBlueprint ? 'ink-primary' : 'text-on-surface'}`}
            >
              {project.title}
            </h2>
            <div className="flex flex-wrap items-center gap-gutter-xs pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm ${
                    isBlueprint
                      ? tag === project.primaryTag
                        ? 'glass-pill-blue'
                        : 'glass-pill'
                      : 'border border-[#84cc16]/50 bg-[#65a30d] text-[#091202] font-medium'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className={`p-2 rounded-lg cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
              isBlueprint
                ? 'border border-[#11111b]/20 text-[#11111b] hover:border-[#1d4ed8] hover:text-[#1d4ed8]'
                : 'border border-outline text-on-surface-muted hover:text-on-surface hover:border-primary'
            }`}
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Summary */}
        <p
          className={`font-body text-body-md leading-relaxed ${
            isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
          }`}
        >
          {project.summary}
        </p>

        {/* Architecture Highlights */}
        <div
          className={`border-t pt-5 flex flex-col gap-3 ${
            isBlueprint ? 'border-[#11111b]/14' : 'border-outline'
          }`}
        >
          <h3
            className={`font-title text-title-md ${
              isBlueprint ? 'ink-primary' : 'text-on-surface'
            }`}
          >
            Key Highlights
          </h3>
          <ul className="flex flex-col gap-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className={`font-body text-body-sm flex items-start gap-2.5 ${
                  isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
                }`}
              >
                <span
                  className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                    isBlueprint ? 'bg-[#15803d]' : 'bg-[#a3e635]'
                  }`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Repository Layout + Quick Start */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            className={`rounded-lg p-4 flex flex-col gap-2.5 ${
              isBlueprint
                ? 'bg-[#f8fafc] border border-[#11111b]/14'
                : 'bg-[#11111b] border border-outline'
            }`}
          >
            <span
              className={`font-mono text-mono-sm ${
                isBlueprint ? 'ink-primary' : 'text-on-surface'
              }`}
            >
              repository layout
            </span>
            <ul className="flex flex-col gap-1.5 font-mono text-mono-sm">
              {project.files.map((file) => (
                <li
                  key={file}
                  className={`flex items-center gap-2 ${
                    isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
                  }`}
                >
                  <FileCode
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isBlueprint ? 'ink-blue' : 'text-primary'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{file}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`rounded-lg p-4 flex flex-col gap-2.5 ${
              isBlueprint
                ? 'bg-[#11111b] text-[#cdd6f4] border border-[#11111b]'
                : 'bg-[#11111b] text-[#cdd6f4] border border-outline'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-[#9ca0b0]">
                quick start
              </span>
              <button
                type="button"
                onClick={handleCopyQuickStart}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#a3e635] hover:text-[#bef264] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm"
              >
                {copiedCmd ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <pre className="font-mono text-mono-sm overflow-x-auto leading-relaxed">
              {project.quickStart.map((line, i) => (
                <div key={i} className="whitespace-pre">
                  <span className="text-[#a6e3a1] select-none">$ </span>
                  <span className="text-[#eff1f5]">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>

        {/* Modal Footer */}
        <div
          className={`flex flex-wrap items-center justify-between gap-4 border-t pt-5 ${
            isBlueprint ? 'border-[#11111b]/14' : 'border-outline'
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-2 rounded font-label text-label-lg cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
              isBlueprint
                ? 'blueprint-btn-ghost'
                : 'liquid-glass-pill text-on-surface hover:text-white'
            }`}
          >
            Close
          </button>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
              isBlueprint
                ? 'blueprint-btn-primary'
                : 'bg-[#65a30d] text-[#091202] border border-[#84cc16]/40 hover:bg-[#84cc16] font-medium'
            }`}
          >
            <span>Open on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
