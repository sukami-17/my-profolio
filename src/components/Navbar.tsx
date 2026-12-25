import { Moon, Sun } from 'lucide-react';
import { PROFILE, ThemeMode } from '../data/portfolio';

interface NavbarProps {
  theme: ThemeMode;
  activeSection: string;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'dotfiles', label: 'Dotfiles' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, activeSection, onToggleTheme }: NavbarProps) {
  const isBlueprint = theme === 'blueprint';

  return (
    <div className="sticky top-0 z-50 pt-gutter-lg px-gutter-md md:px-page-margin">
      <header className="max-w-4xl mx-auto">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between gap-gutter-md rounded-full px-gutter-md sm:px-gutter-lg py-gutter-sm transition-colors duration-state-change ease-state-change ${
            isBlueprint ? 'blueprint-nav' : 'liquid-glass'
          }`}
        >
          {/* Brand Wordmark */}
          <a
            href="#about"
            className={`inline-flex items-center gap-gutter-sm font-mono text-mono-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm ${
              isBlueprint
                ? 'ink-primary hover:ink-blue'
                : 'text-on-surface hover:text-primary'
            }`}
          >
            <span
              className={`font-semibold ${isBlueprint ? 'ink-blue' : 'text-secondary'}`}
              aria-hidden="true"
            >
              ~/
            </span>
            <span>{PROFILE.handle}</span>
          </a>

          {/* Primary Navigation Links */}
          <div className="hidden sm:flex items-center gap-gutter-md md:gap-gutter-lg">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] rounded-sm py-0.5 ${
                    isBlueprint
                      ? isActive
                        ? 'ink-primary font-semibold'
                        : 'ink-muted hover:ink-primary'
                      : isActive
                        ? 'text-on-surface font-semibold'
                        : 'text-on-surface-muted hover:text-on-surface'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] rounded-full ${
                        isBlueprint ? 'bg-[#1d4ed8]' : 'bg-[#84cc16]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Controls: Theme Toggle + Status Pill */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <div
              className={`hidden md:inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 ${
                isBlueprint
                  ? 'blueprint-pill ink-green'
                  : 'liquid-glass-pill text-secondary'
              }`}
            >
              <span
                className="w-2 h-2 rounded-full bg-secondary ring-4 ring-secondary/30"
                aria-hidden="true"
              />
              <span>{PROFILE.status}</span>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isBlueprint
                  ? 'Switch to Dark Mocha theme'
                  : 'Switch to Blueprint Pencil Grid theme'
              }
              title={
                isBlueprint
                  ? 'Switch to Dark theme'
                  : 'Switch to Blueprint theme'
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-mono-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#84cc16] ${
                isBlueprint
                  ? 'blueprint-btn-ghost'
                  : 'liquid-glass-pill text-on-surface hover:text-[#bef264] hover:border-[#84cc16]/60'
              }`}
            >
              {isBlueprint ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#a3e635]" aria-hidden="true" />
                  <span className="hidden sm:inline">Blueprint</span>
                </>
              )}
            </button>
          </div>
        </nav>

        {/* Subtle Holiday Fairy Lights Garland */}
        <svg
          className="pointer-events-none block mx-auto -mt-[3px] w-[78%] max-w-2xl h-3.5 overflow-visible"
          viewBox="0 0 600 18"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0 2 Q 75 13 150 2 Q 225 13 300 2 Q 375 13 450 2 Q 525 13 600 2"
            stroke={isBlueprint ? 'rgba(17, 17, 27, 0.35)' : 'rgba(205, 214, 244, 0.32)'}
            strokeWidth={1.1}
          />
          <circle cx={42} cy={7.5} r={2.8} fill="#ef4444" className="holiday-bulb-a" />
          <circle cx={108} cy={7.5} r={2.8} fill="#eab308" className="holiday-bulb-b" />
          <circle cx={192} cy={7.5} r={2.8} fill="#22c55e" className="holiday-bulb-c" />
          <circle cx={258} cy={7.5} r={2.8} fill="#ef4444" className="holiday-bulb-a" />
          <circle cx={342} cy={7.5} r={2.8} fill="#eab308" className="holiday-bulb-b" />
          <circle cx={408} cy={7.5} r={2.8} fill="#22c55e" className="holiday-bulb-c" />
          <circle cx={492} cy={7.5} r={2.8} fill="#ef4444" className="holiday-bulb-b" />
          <circle cx={558} cy={7.5} r={2.8} fill="#eab308" className="holiday-bulb-a" />
        </svg>
      </header>
    </div>
  );
}
