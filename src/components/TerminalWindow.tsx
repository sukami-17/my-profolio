import React, { useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { PROFILE, PROJECTS, STACK_CATEGORIES, ThemeMode } from '../data/portfolio';

interface TerminalWindowProps {
  theme: ThemeMode;
  snowEnabled: boolean;
  onSetTheme: (mode: ThemeMode) => void;
  onToggleSnow: () => void;
  onJumpToSection: (sectionId: string) => void;
}

interface HistoryEntry {
  command: string;
  lines: { text: string; tone?: 'muted' | 'blue' | 'green' | 'accent' }[];
}

export function TerminalWindow({
  theme,
  snowEnabled,
  onSetTheme,
  onToggleSnow,
  onJumpToSection,
}: TerminalWindowProps) {
  const isBlueprint = theme === 'blueprint';
  // In Blueprint mode the terminal is DARK (#11111b); in Dark mode it is Catppuccin Latte LIGHT (#eff1f5)
  const isDarkTerm = isBlueprint;

  const [input, setInput] = useState('');
  const [commandLog, setCommandLog] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const [outputHistory, setOutputHistory] = useState<HistoryEntry[]>([]);
  const [isSysfetchVisible, setIsSysfetchVisible] = useState(true);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
      }
    });
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [cmd, ...rest] = trimmed.split(/\s+/);
    const lowerCmd = cmd.toLowerCase();
    const arg = rest.join(' ');

    setCommandLog((prev) => [trimmed, ...prev].slice(0, 20));
    setHistoryIndex(null);

    if (lowerCmd === 'clear') {
      setOutputHistory([]);
      setIsSysfetchVisible(false);
      setInput('');
      return;
    }

    if (lowerCmd === 'sysfetch' || lowerCmd === 'neofetch') {
      setOutputHistory([]);
      setIsSysfetchVisible(true);
      setInput('');
      return;
    }

    let lines: HistoryEntry['lines'] = [];

    switch (lowerCmd) {
      case 'help':
        lines = [
          { text: 'available commands:', tone: 'muted' },
          { text: '  sysfetch       show system summary', tone: 'blue' },
          { text: '  ls             list sections & repos', tone: 'blue' },
          { text: '  projects       jump to Featured Projects', tone: 'blue' },
          { text: '  skills         show languages & environment', tone: 'blue' },
          { text: '  cat about.md   short bio', tone: 'blue' },
          { text: '  theme [mode]   toggle blueprint | dark', tone: 'green' },
          { text: '  xmas           holiday greeting & tree', tone: 'accent' },
          { text: '  snow           toggle falling snow', tone: 'blue' },
          { text: '  contact        email & github handle', tone: 'blue' },
          { text: '  whoami         print active handle', tone: 'blue' },
          { text: '  clear          clear output', tone: 'muted' },
        ];
        break;
      case 'ls':
        lines = [
          { text: 'about.md  projects/  dotfiles/  contact.txt', tone: 'green' },
          ...PROJECTS.map((p) => ({
            text: `  - ${p.repoLabel}`,
            tone: 'muted' as const,
          })),
        ];
        break;
      case 'projects':
        lines = [
          { text: `navigating to #projects (${PROJECTS.length} featured repos)...`, tone: 'green' },
        ];
        onJumpToSection('projects');
        break;
      case 'skills':
      case 'dotfiles':
        lines = STACK_CATEGORIES.map((cat) => ({
          text: `${cat.title}: ${cat.items.join(', ')}`,
          tone: 'blue' as const,
        }));
        break;
      case 'cat':
        if (arg === 'about.md' || arg === '') {
          lines = [
            {
              text: `${PROFILE.handle} — student and systems developer exploring Rust, binary exploitation, and Wayland compositors.`,
            },
          ];
        } else if (arg === 'contact.txt') {
          lines = [
            { text: `email:  ${PROFILE.email}`, tone: 'blue' },
            { text: `github: ${PROFILE.githubUrl}`, tone: 'green' },
          ];
        } else {
          lines = [{ text: `cat: ${arg}: no such file`, tone: 'muted' }];
        }
        break;
      case 'contact':
        lines = [
          { text: `email:  ${PROFILE.email}`, tone: 'blue' },
          { text: `github: github.com/${PROFILE.handle}`, tone: 'green' },
        ];
        break;
      case 'whoami':
        lines = [{ text: PROFILE.handle, tone: 'accent' }];
        break;
      case 'uname':
        lines = [
          { text: 'Linux endeavouros 6.12.x-arch1-1 x86_64 GNU/Linux', tone: 'muted' },
        ];
        break;
      case 'echo':
        lines = [{ text: arg.replace(/^["']|["']$/g, '') }];
        break;
      case 'theme': {
        const nextMode: ThemeMode =
          arg === 'dark' || arg === 'mocha'
            ? 'dark'
            : arg === 'blueprint' || arg === 'light'
              ? 'blueprint'
              : theme === 'blueprint'
                ? 'dark'
                : 'blueprint';
        onSetTheme(nextMode);
        lines = [
          {
            text: `theme switched to ${nextMode === 'blueprint' ? 'blueprint-pencil-grid' : 'catppuccin-mocha-dark'}`,
            tone: 'green',
          },
        ];
        break;
      }
      case 'xmas':
      case 'holiday':
        lines = [
          { text: '      *', tone: 'accent' },
          { text: '     ***', tone: 'green' },
          { text: '    *o***', tone: 'green' },
          { text: '   ****o**', tone: 'green' },
          { text: '  **o***o**', tone: 'green' },
          { text: '     |||', tone: 'muted' },
          { text: 'Happy Holidays from sukami-17!', tone: 'blue' },
        ];
        break;
      case 'snow': {
        const nextSnow = !snowEnabled;
        onToggleSnow();
        lines = [
          {
            text: `snowfall ${nextSnow ? 'enabled' : 'paused'}`,
            tone: nextSnow ? 'green' : 'muted',
          },
        ];
        break;
      }
      default:
        lines = [
          { text: `fish: unknown command '${lowerCmd}'. try 'help'.`, tone: 'muted' },
        ];
    }

    setOutputHistory((prev) => [...prev, { command: trimmed, lines }]);
    setInput('');
    scrollToBottom();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandLog.length === 0) return;
      const nextIdx =
        historyIndex === null
          ? 0
          : Math.min(historyIndex + 1, commandLog.length - 1);
      setHistoryIndex(nextIdx);
      setInput(commandLog[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === null) return;
      const nextIdx = historyIndex - 1;
      if (nextIdx < 0) {
        setHistoryIndex(null);
        setInput('');
      } else {
        setHistoryIndex(nextIdx);
        setInput(commandLog[nextIdx]);
      }
    }
  };

  const getToneClass = (tone?: HistoryEntry['lines'][number]['tone']) => {
    if (isDarkTerm) {
      if (tone === 'blue') return 'text-[#7287fd]';
      if (tone === 'green') return 'text-[#a6e3a1]';
      if (tone === 'accent') return 'text-[#ea76cb]';
      if (tone === 'muted') return 'text-[#9ca0b0]';
      return 'text-[#eff1f5]';
    }
    if (tone === 'blue') return 'text-[#1e66f5]';
    if (tone === 'green') return 'text-[#40a02b]';
    if (tone === 'accent') return 'text-[#8839ef]';
    if (tone === 'muted') return 'text-[#6c6f85]';
    return 'text-[#4c4f69]';
  };

  return (
    <div className="lg:col-span-5 relative">
      {/* Lime Radial Starburst Behind Terminal */}
      <div
        className={`terminal-starburst ${isBlueprint ? '' : 'terminal-starburst-dark'}`}
        aria-hidden="true"
      />

      {/* Subtle Perched Santa Hat Accent */}
      <svg
        className="pointer-events-none absolute -top-7 -right-4 z-20 w-14 h-12 rotate-[16deg] drop-shadow-md"
        viewBox="0 0 64 56"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 8 36 C 14 14, 34 6, 48 16 C 54 20, 56 26, 56 30 C 48 26, 40 24, 34 26 L 8 36 Z"
          fill="#dc2626"
          stroke={isBlueprint ? '#11111b' : '#7f1d1d'}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        <rect
          x={5}
          y={33}
          width={38}
          height={11}
          rx={5.5}
          transform="rotate(-8 5 33)"
          fill="#f8fafc"
          stroke={isBlueprint ? '#11111b' : '#cbd5e1'}
          strokeWidth={1.5}
        />
        <circle
          cx={56}
          cy={31}
          r={5.5}
          fill="#f8fafc"
          stroke={isBlueprint ? '#11111b' : '#cbd5e1'}
          strokeWidth={1.5}
        />
      </svg>

      <div
        onClick={() => inputRef.current?.focus()}
        className={`relative z-10 rounded-lg overflow-hidden cursor-text ${
          isDarkTerm
            ? 'border border-[#84cc16]/60 bg-surface text-on-surface shadow-[0_0_32px_4px_rgba(101,163,13,0.48),0_0_72px_14px_rgba(132,204,22,0.34),0_20px_40px_-12px_rgba(17,17,27,0.38)]'
            : 'border border-[#84cc16]/55 bg-[#eff1f5] text-[#4c4f69] shadow-[0_0_32px_4px_rgba(101,163,13,0.55),0_0_72px_14px_rgba(101,163,13,0.40),0_20px_40px_-12px_rgba(0,0,0,0.60)]'
        }`}
      >
        {/* Terminal Chrome */}
        <div
          className={`flex items-center justify-between px-gutter-md py-gutter-sm border-b ${
            isDarkTerm
              ? 'border-outline bg-surface-card'
              : 'border-[#ccd0da] bg-[#e6e9ef]'
          }`}
        >
          <div className="flex items-center gap-gutter-sm" aria-hidden="true">
            <span
              className={`w-3 h-3 rounded-full ${isDarkTerm ? 'bg-error' : 'bg-[#d20f39]'}`}
            />
            <span
              className={`w-3 h-3 rounded-full ${isDarkTerm ? 'bg-primary' : 'bg-[#1e66f5]'}`}
            />
            <span
              className={`w-3 h-3 rounded-full ${isDarkTerm ? 'bg-secondary' : 'bg-[#40a02b]'}`}
            />
          </div>
          <span
            className={`font-mono text-mono-sm ${
              isDarkTerm ? 'text-[#9ca0b0]' : 'text-[#6c6f85]'
            }`}
          >
            kitty — sysfetch
          </span>
          <Terminal
            className={`w-4 h-4 ${
              isDarkTerm ? 'text-[#9ca0b0]' : 'text-[#6c6f85]'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Terminal Body */}
        <div
          ref={scrollAreaRef}
          className="p-gutter-lg font-mono text-mono-md flex flex-col gap-gutter-md max-h-[380px] overflow-y-auto"
        >
          {isSysfetchVisible && (
            <>
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={isDarkTerm ? 'text-[#ea76cb]' : 'text-[#8839ef]'}
                  aria-hidden="true"
                >
                  ❯
                </span>
                <span className={isDarkTerm ? 'text-[#eff1f5]' : 'text-[#4c4f69]'}>
                  sysfetch --user sukami-17
                </span>
              </div>

              <div
                className={`border-t pt-gutter-md flex flex-col gap-gutter-sm ${
                  isDarkTerm ? 'border-outline' : 'border-[#ccd0da]'
                }`}
              >
                {PROFILE.sysfetch.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-gutter-md"
                  >
                    <span
                      className={`text-mono-sm ${
                        isDarkTerm ? 'text-[#7287fd]' : 'text-[#1e66f5]'
                      }`}
                    >
                      {row.label}
                    </span>
                    <span
                      className={`text-mono-sm ${
                        row.tone === 'green'
                          ? isDarkTerm
                            ? 'text-[#40a02b]'
                            : 'text-[#40a02b]'
                          : isDarkTerm
                            ? 'text-[#eff1f5]'
                            : 'text-[#4c4f69]'
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Interactive Command Output History */}
          {outputHistory.length > 0 && (
            <div
              className={`flex flex-col gap-3 ${
                isSysfetchVisible
                  ? `border-t pt-gutter-sm ${
                      isDarkTerm ? 'border-outline' : 'border-[#ccd0da]'
                    }`
                  : ''
              }`}
            >
              {outputHistory.map((entry, idx) => (
                <div key={`${entry.command}-${idx}`} className="flex flex-col gap-1">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className={isDarkTerm ? 'text-[#ea76cb]' : 'text-[#8839ef]'}
                      aria-hidden="true"
                    >
                      ❯
                    </span>
                    <span
                      className={
                        isDarkTerm
                          ? 'text-[#eff1f5] text-mono-sm'
                          : 'text-[#4c4f69] text-mono-sm'
                      }
                    >
                      {entry.command}
                    </span>
                  </div>
                  <div className="pl-4 flex flex-col gap-0.5 text-mono-sm">
                    {entry.lines.map((line, lIdx) => (
                      <div key={lIdx} className={`whitespace-pre-wrap ${getToneClass(line.tone)}`}>
                        {line.text}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Interactive Prompt Input */}
          <div className="flex items-center gap-gutter-sm">
            <span
              className={isDarkTerm ? 'text-[#ea76cb]' : 'text-[#8839ef]'}
              aria-hidden="true"
            >
              ❯
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Interactive terminal input. Type help for available commands."
              placeholder="type 'help' or 'theme'..."
              spellCheck={false}
              autoComplete="off"
              className={`w-full bg-transparent border-0 p-0 font-mono text-mono-sm focus:outline-none focus:ring-0 ${
                isDarkTerm
                  ? 'text-[#eff1f5] placeholder:text-[#6c7086]'
                  : 'text-[#4c4f69] placeholder:text-[#8c8fa1]'
              }`}
            />
          </div>

          {/* Palette Swatch Bar */}
          <div
            className={`pt-gutter-sm border-t flex items-center justify-between ${
              isDarkTerm ? 'border-outline' : 'border-[#ccd0da]'
            }`}
          >
            <span
              className={`text-mono-sm ${
                isDarkTerm ? 'text-[#9ca0b0]' : 'text-[#6c6f85]'
              }`}
            >
              theme: catppuccin-latte
            </span>
            <div className="flex items-center gap-gutter-xs" aria-hidden="true">
              <span
                className={`w-3 h-3 rounded-sm ${
                  isDarkTerm ? 'bg-[#eff1f5]' : 'bg-[#4c4f69]'
                }`}
              />
              <span
                className={`w-3 h-3 rounded-sm ${
                  isDarkTerm ? 'bg-[#7287fd]' : 'bg-[#1e66f5]'
                }`}
              />
              <span className="w-3 h-3 rounded-sm bg-[#40a02b]" />
              <span
                className={`w-3 h-3 rounded-sm ${
                  isDarkTerm ? 'bg-[#ea76cb]' : 'bg-[#8839ef]'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
