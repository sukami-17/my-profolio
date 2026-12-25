import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Cpu,
  Layers,
  Mail,
  Snowflake,
  Terminal,
  X,
} from 'lucide-react';
import { BlueprintBackground } from './components/BlueprintBackground';
import { HolidaySnow } from './components/HolidaySnow';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { TerminalWindow } from './components/TerminalWindow';
import {
  CHIP_TO_PROJECT_TAG,
  PROFILE,
  PROJECTS,
  ProjectItem,
  STACK_CATEGORIES,
  ThemeMode,
} from './data/portfolio';

const STORAGE_KEY = 'sukami-17-theme';
const SNOW_STORAGE_KEY = 'sukami-17-snow';

function getInitialSnow(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(SNOW_STORAGE_KEY);
    if (saved === 'false') return false;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'blueprint';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'blueprint' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'blueprint';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState<boolean>(getInitialSnow);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const isBlueprint = theme === 'blueprint';

  // Sync Tailwind .dark class and persist choice
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Track active section while scrolling inside the dedicated scroll container
  useEffect(() => {
    const rootEl = scrollContainerRef.current;
    if (!rootEl) return;
    const sectionIds = ['about', 'projects', 'dotfiles', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { root: rootEl, rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    if (!selectedTag) return PROJECTS;
    const mappedTags = CHIP_TO_PROJECT_TAG[selectedTag] ?? [selectedTag];
    return PROJECTS.filter((project) =>
      project.tags.some((t) => mappedTags.includes(t))
    );
  }, [selectedTag]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'blueprint' ? 'dark' : 'blueprint'));
  };

  const handleToggleSnow = () => {
    setSnowEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SNOW_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTag((prev) => (prev === tag ? null : tag));
  };

  const handleChipClick = (chip: string) => {
    const nextTag = selectedTag === chip ? null : chip;
    setSelectedTag(nextTag);
    if (nextTag) {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Stationary Background Layer — completely decoupled from the scroll container */}
      <BlueprintBackground theme={theme} />

      {/* Gentle Holiday Snowfall Overlay */}
      <HolidaySnow theme={theme} enabled={snowEnabled} />

      {/* Dedicated Scroll Container — prevents document overscroll/rubber-banding at top & bottom */}
      <div
        ref={scrollContainerRef}
        className={`fixed inset-0 z-10 overflow-y-auto overflow-x-hidden overscroll-none scroll-smooth flex flex-col ${
          isBlueprint ? 'text-[#11111b]' : 'text-on-surface'
        }`}
      >
        {/* 1. Floating Pill Navbar */}
        <Navbar
          theme={theme}
          activeSection={activeSection}
          onToggleTheme={handleToggleTheme}
        />

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-gutter-md md:px-page-margin pt-section pb-section-lg flex flex-col gap-section-lg">
        {/* 2. Hero Section */}
        <section
          id="about"
          className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pt-gutter-md scroll-mt-28"
        >
          {/* Hero Copy */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div
              className={`inline-flex items-center gap-gutter-sm self-start px-gutter-md py-gutter-xs rounded-full font-mono text-mono-sm ${
                isBlueprint
                  ? 'clash-pill'
                  : 'border border-[#84cc16]/50 bg-[#65a30d] text-[#091202] font-semibold'
              }`}
            >
              <Terminal className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.heroTag}</span>
            </div>

            <h1
              className={`font-display text-display-lg-mobile md:text-display-lg text-balance ${
                isBlueprint ? 'ink-primary' : 'text-on-surface'
              }`}
            >
              {PROFILE.headline}
            </h1>

            <p
              className={`font-body text-body-lg max-w-prose text-pretty ${
                isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
              }`}
            >
              I&apos;m{' '}
              <span
                className={
                  isBlueprint
                    ? 'ink-primary font-semibold'
                    : 'text-on-surface font-medium'
                }
              >
                {PROFILE.handle}
              </span>
              , a student and systems developer exploring Rust, binary
              exploitation, and custom Wayland compositors like Hyprland and
              Niri.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              {/* Primary CTA */}
              <a
                href="#projects"
                className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-all duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                  isBlueprint
                    ? 'blueprint-btn-primary'
                    : 'bg-[#65a30d] text-[#091202] border border-[#84cc16]/40 shadow-[0_8px_20px_-6px_rgba(101,163,13,0.45)] hover:bg-[#84cc16]'
                }`}
              >
                <span>View Projects</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              {/* Secondary Ghost CTA */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                  isBlueprint
                    ? 'blueprint-btn-ghost'
                    : 'liquid-glass bg-[#65a30d]/15 border-[#65a30d]/60 text-[#bef264] hover:bg-[#65a30d]/25 hover:border-[#84cc16] hover:text-[#d9f99d]'
                }`}
              >
                <Code2
                  className={`w-4 h-4 ${
                    isBlueprint ? 'ink-blue' : 'text-[#84cc16]'
                  }`}
                  aria-hidden="true"
                />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          {/* Interactive Mock Terminal Window */}
          <TerminalWindow
            theme={theme}
            snowEnabled={snowEnabled}
            onSetTheme={setTheme}
            onToggleSnow={handleToggleSnow}
            onJumpToSection={handleJumpToSection}
          />
        </section>

        {/* 3. Featured Projects (Bento Grid) */}
        <section
          id="projects"
          className="flex flex-col gap-gutter-xl scroll-mt-28"
        >
          <div
            className={`flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b pb-gutter-md ${
              isBlueprint ? 'border-surface' : 'border-outline'
            }`}
          >
            <div className="flex flex-col gap-gutter-xs">
              <h2
                className={`font-headline text-headline-lg-mobile md:text-headline-lg ${
                  isBlueprint ? 'ink-primary' : 'text-on-surface'
                }`}
              >
                Featured Projects
              </h2>
              <p
                className={`font-body text-body-md ${
                  isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
                }`}
              >
                Selected repositories spanning cryptography, Wayland rice, CLI
                utilities, and Rust security labs.
              </p>
            </div>

            <div className="flex items-center gap-gutter-md self-start sm:self-auto">
              {selectedTag && (
                <button
                  type="button"
                  onClick={() => setSelectedTag(null)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-mono-sm cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                    isBlueprint
                      ? 'bg-[#11111b] text-[#a3e635] border border-[#11111b]'
                      : 'bg-[#a3e635] text-[#091202] font-medium'
                  }`}
                >
                  <span>filter: {selectedTag}</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              <a
                href={PROFILE.reposUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-gutter-xs font-mono text-mono-sm whitespace-nowrap shrink-0 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm ${
                  isBlueprint ? 'ink-blue' : 'text-primary'
                }`}
              >
                <span>all_repos()</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-stretch">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                theme={theme}
                activeTag={selectedTag}
                onSelectTag={handleSelectTag}
                onInspect={setActiveProject}
              />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div
              className={`rounded-lg p-8 text-center flex flex-col items-center gap-3 ${
                isBlueprint
                  ? 'blueprint-card'
                  : 'liquid-glass liquid-glass-card'
              }`}
            >
              <p
                className={`font-mono text-mono-md ${
                  isBlueprint ? 'ink-primary' : 'text-on-surface'
                }`}
              >
                No repositories match filter &ldquo;{selectedTag}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSelectedTag(null)}
                className={`px-4 py-2 rounded font-label text-label-lg cursor-pointer ${
                  isBlueprint
                    ? 'blueprint-btn-primary'
                    : 'bg-[#65a30d] text-[#091202] hover:bg-[#84cc16]'
                }`}
              >
                Show all projects
              </button>
            </div>
          )}
        </section>

        {/* 4. Tech Stack & Environment Section */}
        <section
          id="dotfiles"
          className="flex flex-col gap-gutter-xl scroll-mt-28"
        >
          <div
            className={`flex flex-col gap-gutter-xs border-b pb-gutter-md ${
              isBlueprint ? 'border-surface' : 'border-outline'
            }`}
          >
            <h2
              className={`font-headline text-headline-lg-mobile md:text-headline-lg ${
                isBlueprint ? 'ink-primary' : 'text-on-surface'
              }`}
            >
              Tech Stack &amp; Environment
            </h2>
            <p
              className={`font-body text-body-md ${
                isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
              }`}
            >
              Core languages, security tooling, and the daily driver Linux
              workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {STACK_CATEGORIES.map((category) => {
              const Icon = category.icon === 'memory' ? Cpu : Layers;
              const iconColor = isBlueprint
                ? category.iconAccent === 'blue'
                  ? 'ink-blue'
                  : 'ink-green'
                : category.iconAccent === 'blue'
                  ? 'text-primary'
                  : 'text-secondary';

              return (
                <div
                  key={category.id}
                  className={`h-full rounded-lg p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change ease-state-change ${
                    isBlueprint
                      ? 'blueprint-card'
                      : 'liquid-glass liquid-glass-card liquid-glass-interactive'
                  }`}
                >
                  <div className="flex items-center justify-between gap-gutter-md">
                    <h3
                      className={`font-title text-title-lg ${
                        isBlueprint ? 'ink-primary' : 'text-on-surface'
                      }`}
                    >
                      {category.title}
                    </h3>
                    <Icon
                      className={`w-5 h-5 shrink-0 ${iconColor}`}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={`font-body text-body-sm ${
                      isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
                    }`}
                  >
                    {category.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                    {category.items.map((item) => {
                      const isPrimary = item === category.primaryChip;
                      const isActive = selectedTag === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => handleChipClick(item)}
                          title={`Filter projects by ${item}`}
                          className={`inline-flex items-center px-gutter-md py-gutter-xs rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                            isBlueprint
                              ? isActive
                                ? 'bg-[#11111b] text-[#a3e635] border border-[#11111b]'
                                : isPrimary
                                  ? 'glass-pill-blue hover:bg-[#a3e635]'
                                  : 'glass-pill hover:bg-[#bef264]/70'
                              : isActive
                                ? 'bg-[#a3e635] text-[#091202] border border-[#bef264] font-semibold'
                                : 'border border-[#84cc16]/50 bg-[#65a30d] text-[#091202] font-medium hover:bg-[#84cc16]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* 5. Footer / Contact */}
      <footer
        id="contact"
        className={`relative z-10 border-t ${
          isBlueprint
            ? 'border-white/80 bg-white/15 backdrop-blur-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_-1px_0_rgba(17,17,27,0.12)]'
            : 'border-outline liquid-glass'
        }`}
      >
        <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <p
              className={`font-title text-title-md ${
                isBlueprint ? 'ink-primary' : 'text-on-surface'
              }`}
            >
              Get in touch
            </p>
            <p
              className={`font-body text-body-sm ${
                isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
              }`}
            >
              Open to systems programming collaborations, security research, and
              open-source projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="inline-flex items-center">
              <a
                href={`mailto:${PROFILE.email}`}
                className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-l font-mono text-mono-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                  isBlueprint
                    ? 'blueprint-btn-ghost rounded-r-none border-r-0'
                    : 'liquid-glass-pill rounded-r-none border-r-0 border-[#65a30d]/55 bg-[#65a30d]/15 text-[#bef264] hover:bg-[#65a30d]/25 hover:border-[#84cc16] hover:text-[#d9f99d]'
                }`}
              >
                <Mail
                  className={`w-4 h-4 ${
                    isBlueprint ? 'ink-blue' : 'text-[#84cc16]'
                  }`}
                  aria-hidden="true"
                />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title={emailCopied ? 'Copied!' : 'Copy email'}
                className={`inline-flex items-center justify-center px-2.5 py-gutter-sm rounded-r font-mono text-mono-sm cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                  isBlueprint
                    ? 'blueprint-btn-ghost rounded-l-none'
                    : 'liquid-glass-pill rounded-l-none border-[#65a30d]/55 bg-[#65a30d]/15 text-[#bef264] hover:bg-[#65a30d]/25 hover:border-[#84cc16] hover:text-[#d9f99d]'
                }`}
              >
                {emailCopied ? (
                  <Check
                    className={`w-4 h-4 ${
                      isBlueprint ? 'ink-green' : 'text-[#a3e635]'
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded font-mono text-mono-sm whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                isBlueprint
                  ? 'blueprint-btn-ghost'
                  : 'liquid-glass-pill border-[#65a30d]/55 bg-[#65a30d]/15 text-[#bef264] hover:bg-[#65a30d]/25 hover:border-[#84cc16] hover:text-[#d9f99d]'
              }`}
            >
              <Code2
                className={`w-4 h-4 ${
                  isBlueprint ? 'ink-green' : 'text-[#84cc16]'
                }`}
                aria-hidden="true"
              />
              <span>github.com/{PROFILE.handle}</span>
            </a>
          </div>
        </div>

        <div
          className={`border-t ${
            isBlueprint ? 'border-surface/20' : 'border-outline'
          }`}
        >
          <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
            <span
              className={`font-mono text-mono-sm ${
                isBlueprint ? 'ink-muted' : 'text-on-surface-muted'
              }`}
            >
              ~ echo &quot;Happy Holidays — Built with precision&quot;
            </span>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={handleToggleSnow}
                className={`inline-flex items-center gap-1.5 font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm ${
                  isBlueprint
                    ? snowEnabled
                      ? 'ink-blue'
                      : 'ink-muted hover:ink-primary'
                    : snowEnabled
                      ? 'text-[#bef264]'
                      : 'text-on-surface-muted hover:text-on-surface'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{snowEnabled ? 'Snow on' : 'Snow off'}</span>
              </button>
              <span
                className={`font-mono text-mono-sm ${
                  isBlueprint ? 'ink-blue' : 'text-on-surface-muted'
                }`}
              >
                {isBlueprint ? `${PROFILE.handle} // REV 02` : PROFILE.handle}
              </span>
            </div>
          </div>
        </div>
      </footer>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={activeProject}
        theme={theme}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
