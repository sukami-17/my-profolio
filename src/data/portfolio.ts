export type ThemeMode = 'blueprint' | 'dark';

export interface ProjectItem {
  id: string;
  title: string;
  isMonoTitle: boolean;
  tags: string[];
  /** Primary pill tag index (0 = highlighted blue/lime pill in Blueprint mode) */
  primaryTag: string;
  icon: 'encryption' | 'windows' | 'commit' | 'shield';
  iconAccent: 'blue' | 'green' | 'muted';
  span: 'wide' | 'narrow';
  description: string;
  command?: string;
  repoLabel: string;
  repoUrl: string;
  summary: string;
  highlights: string[];
  files: string[];
  quickStart: string[];
}

export interface StackCategory {
  id: string;
  title: string;
  description: string;
  icon: 'memory' | 'layers';
  iconAccent: 'blue' | 'green';
  primaryChip: string;
  items: string[];
}

export const PROFILE = {
  handle: 'sukami-17',
  email: 'sukami-17@proton.me',
  githubUrl: 'https://github.com/sukami-17',
  reposUrl: 'https://github.com/sukami-17?tab=repositories',
  heroTag: 'rust · infosec · wayland',
  headline: 'Building secure systems & minimal interfaces.',
  status: 'Available for projects',
  sysfetch: [
    { label: 'OS', value: 'EndeavourOS', tone: 'blue' as const },
    { label: 'Shell', value: 'Fish', tone: 'blue' as const },
    { label: 'Term', value: 'Kitty', tone: 'blue' as const },
    { label: 'Compositor', value: 'Hyprland / Niri', tone: 'blue' as const },
    { label: 'Focus', value: 'Rust / InfoSec', tone: 'green' as const },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'python-simple-encryptor',
    title: 'python_simple_encryptor',
    isMonoTitle: true,
    tags: ['Python', 'Cryptography'],
    primaryTag: 'Python',
    icon: 'encryption',
    iconAccent: 'blue',
    span: 'wide',
    description:
      'Lightweight file and text encryption utility designed for fast, auditable symmetric encryption from the command line.',
    command: 'python encryptor.py --encrypt payload.txt',
    repoLabel: 'sukami-17/python_simple_encryptor',
    repoUrl: 'https://github.com/sukami-17',
    summary:
      'A small, zero-bloat CLI tool built to study symmetric encryption workflows, salt generation, key derivation, and safe file handling without opaque abstractions.',
    highlights: [
      'Deterministic CLI flags for encrypting and decrypting both files and stdin text streams.',
      'Readable, single-purpose modules structured for straightforward auditing and study.',
      'Explicit nonce/IV separation and integrity verification before writing plaintext output.',
    ],
    files: [
      'encryptor.py',
      'crypto_core.py',
      'key_utils.py',
      'tests/test_roundtrip.py',
      'README.md',
    ],
    quickStart: [
      'git clone https://github.com/sukami-17/python_simple_encryptor',
      'cd python_simple_encryptor',
      'python encryptor.py --encrypt payload.txt',
    ],
  },
  {
    id: 'hyprland-niri-rice',
    title: 'Hyprland & Niri Rice',
    isMonoTitle: false,
    tags: ['Lua', 'Wayland', 'Fish'],
    primaryTag: 'Lua',
    icon: 'windows',
    iconAccent: 'green',
    span: 'narrow',
    description:
      'Modular compositor configs, custom keybindings, and keyboard-driven Kitty/Starship terminal setups.',
    repoLabel: '~/.config/hypr',
    repoUrl: 'https://github.com/sukami-17',
    summary:
      'A version-controlled EndeavourOS workstation setup combining Hyprland dynamic tiling and Niri scrollable tiling with cohesive Catppuccin palettes and snappy Fish shell ergonomics.',
    highlights: [
      'Split configuration files for monitors, input curves, animations, and workspace rules.',
      'Keyboard-first window switching and scratchpads tuned for terminal-heavy coding sessions.',
      'Matching Kitty terminal, Starship prompt, and Waybar status modules.',
    ],
    files: [
      'hypr/hyprland.conf',
      'hypr/keybinds.conf',
      'niri/config.kdl',
      'fish/config.fish',
      'kitty/kitty.conf',
    ],
    quickStart: [
      'stow hypr niri fish kitty',
      'hyprctl reload',
      'niri validate',
    ],
  },
  {
    id: 'git-demo-cli',
    title: 'git_demo & CLI Tools',
    isMonoTitle: true,
    tags: ['Git', 'Shell'],
    primaryTag: 'Git',
    icon: 'commit',
    iconAccent: 'muted',
    span: 'narrow',
    description:
      'Collection of workflow automation scripts, branching demos, and lightweight terminal utilities.',
    repoLabel: 'sukami-17/git_demo',
    repoUrl: 'https://github.com/sukami-17',
    summary:
      'Practical shell helpers and reproducible Git sandbox repositories created for mastering rebasing, bisecting, hooks, and day-to-day repository automation.',
    highlights: [
      'Step-by-step scripts demonstrating interactive rebase, cherry-pick, and conflict recovery.',
      'Small POSIX-friendly shell helpers for quick repo status checks and cleanup.',
      'Minimal Fish abbreviations and Git aliases for cleaner commit hygiene.',
    ],
    files: [
      'scripts/git_summary.sh',
      'scripts/branch_sandbox.sh',
      'hooks/pre-commit',
      'README.md',
    ],
    quickStart: [
      'git clone https://github.com/sukami-17/git_demo',
      'cd git_demo',
      'git log --oneline --graph --all',
    ],
  },
  {
    id: 'security-rust-labs',
    title: 'Security & Rust Labs',
    isMonoTitle: false,
    tags: ['Rust', 'Binary Analysis'],
    primaryTag: 'Rust',
    icon: 'shield',
    iconAccent: 'green',
    span: 'wide',
    description:
      'Ongoing projects exploring memory safety, ownership mechanics, ELF binary inspection, and secure code reviews.',
    command: 'cargo test --release --all-targets',
    repoLabel: 'active research',
    repoUrl: 'https://github.com/sukami-17',
    summary:
      'A structured lab notebook of small Rust crates and security exercises focused on low-level memory layouts, parsing binary formats safely, and spotting common vulnerability classes.',
    highlights: [
      'Zero-unsafe-first parser experiments for inspecting ELF headers and section tables.',
      'Property-oriented test cases validating boundary checks and integer arithmetic.',
      'Concise write-ups mapping C memory bugs directly to Rust ownership guarantees.',
    ],
    files: [
      'Cargo.toml',
      'crates/elf_peek/src/main.rs',
      'crates/mem_notes/src/lib.rs',
      'labs/README.md',
    ],
    quickStart: [
      'cargo build --release',
      'cargo test --release --all-targets',
      'cargo clippy --all-targets',
    ],
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'languages-security',
    title: 'Languages & Security',
    description:
      'Systems programming, cryptographic scripting, and binary exploitation fundamentals.',
    icon: 'memory',
    iconAccent: 'blue',
    primaryChip: 'Rust',
    items: ['Rust', 'Python', 'Git', 'Cybersecurity'],
  },
  {
    id: 'daily-driver',
    title: 'Daily Driver Environment',
    description:
      'Arch-based rolling Linux setup with tiling Wayland compositors and keyboard-first tooling.',
    icon: 'layers',
    iconAccent: 'green',
    primaryChip: 'EndeavourOS',
    items: ['EndeavourOS', 'Hyprland', 'Niri', 'Fish Shell', 'Kitty', 'VS Code'],
  },
];

/** Map environment chips to related project tags so clicking any chip filters projects cleanly */
export const CHIP_TO_PROJECT_TAG: Record<string, string[]> = {
  Rust: ['Rust'],
  Python: ['Python'],
  Git: ['Git'],
  Cybersecurity: ['Cryptography', 'Binary Analysis'],
  EndeavourOS: ['Wayland'],
  Hyprland: ['Wayland'],
  Niri: ['Wayland'],
  'Fish Shell': ['Fish', 'Shell'],
  Kitty: ['Wayland'],
  'VS Code': ['Rust', 'Python'],
  Cryptography: ['Cryptography'],
  Lua: ['Lua'],
  Wayland: ['Wayland'],
  Fish: ['Fish'],
  Shell: ['Shell'],
  'Binary Analysis': ['Binary Analysis'],
};
