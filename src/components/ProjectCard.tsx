import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  GitCommitHorizontal,
  Lock,
  Monitor,
  ShieldCheck,
} from 'lucide-react';
import { ProjectItem, ThemeMode } from '../data/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  theme: ThemeMode;
  activeTag: string | null;
  onSelectTag: (tag: string) => void;
  onInspect: (project: ProjectItem) => void;
}

function ProjectIcon({
  icon,
  className,
}: {
  icon: ProjectItem['icon'];
  className: string;
}) {
  switch (icon) {
    case 'encryption':
      return <Lock className={className} aria-hidden="true" />;
    case 'windows':
      return <Monitor className={className} aria-hidden="true" />;
    case 'commit':
      return <GitCommitHorizontal className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}

export function ProjectCard({
  project,
  theme,
  activeTag,
  onSelectTag,
  onInspect,
}: ProjectCardProps) {
  const [copied, setCopied] = useState(false);
  const isBlueprint = theme === 'blueprint';

  const handleCopyCommand = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!project.command) return;
    try {
      await navigator.clipboard.writeText(project.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const getIconColor = () => {
    if (isBlueprint) {
      if (project.iconAccent === 'blue') return 'text-[#1d4ed8]';
      if (project.iconAccent === 'green') return 'text-[#15803d]';
      return 'text-[#1e293b]';
    }
    if (project.iconAccent === 'blue') return 'text-primary';
    if (project.iconAccent === 'green') return 'text-secondary';
    return 'text-on-surface-muted';
  };

  const spanClass = project.span === 'wide' ? 'md:col-span-7' : 'md:col-span-5';

  return (
    <article
      onClick={() => onInspect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onInspect(project);
        }
      }}
      className={`${spanClass} h-full rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg cursor-pointer text-left transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
        isBlueprint
          ? 'blueprint-card'
          : 'liquid-glass liquid-glass-card liquid-glass-interactive'
      }`}
    >
      <div className="flex flex-col gap-gutter-md">
        <header className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h3
              className={`font-title text-title-lg ${
                project.isMonoTitle ? 'font-mono' : ''
              } ${isBlueprint ? 'ink-primary' : 'text-on-surface'}`}
            >
              {project.title}
            </h3>

            <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs">
              {project.tags.map((tag) => {
                const isPrimaryTag = tag === project.primaryTag;
                const isSelected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectTag(tag);
                    }}
                    className={`px-gutter-sm py-gutter-xs rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                      isBlueprint
                        ? isSelected
                          ? 'bg-[#11111b] text-[#a3e635] border border-[#11111b]'
                          : isPrimaryTag
                            ? 'glass-pill-blue'
                            : 'glass-pill'
                        : isSelected
                          ? 'bg-[#a3e635] text-[#091202] border border-[#bef264] font-semibold'
                          : 'border border-[#84cc16]/50 bg-[#65a30d] text-[#091202] font-medium hover:bg-[#84cc16]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
          <ProjectIcon
            icon={project.icon}
            className={`w-6 h-6 shrink-0 mt-0.5 ${getIconColor()}`}
          />
        </header>

        <p
          className={`font-body text-body-md max-w-prose ${
            isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
          }`}
        >
          {project.description}
        </p>

        {project.command && (
          <button
            type="button"
            onClick={handleCopyCommand}
            title="Copy command"
            className={`w-full rounded px-gutter-md py-gutter-sm font-mono text-mono-sm flex items-center justify-between gap-gutter-sm text-left cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
              isBlueprint
                ? 'glass-code-strip'
                : 'liquid-glass-pill text-on-surface-muted'
            }`}
          >
            <span className="flex items-center gap-gutter-sm min-w-0">
              <span
                className={isBlueprint ? 'ink-green' : 'text-secondary'}
                aria-hidden="true"
              >
                $
              </span>
              <span className="truncate">{project.command}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1 shrink-0 text-[11px] ${
                copied
                  ? isBlueprint
                    ? 'ink-green'
                    : 'text-[#a3e635]'
                  : isBlueprint
                    ? 'text-[#1e293b]/70'
                    : 'text-on-surface-muted/80'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
          </button>
        )}
      </div>

      <footer
        className={`flex items-center justify-between gap-gutter-md pt-gutter-md border-t ${
          isBlueprint ? 'glass-divider' : 'border-outline'
        }`}
      >
        <span
          className={`font-mono text-mono-sm truncate ${
            isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
          }`}
        >
          {project.repoLabel}
        </span>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center gap-gutter-xs font-label text-label-lg whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm ${
            isBlueprint ? 'ink-blue' : 'text-primary'
          }`}
        >
          <span>View on GitHub</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}
