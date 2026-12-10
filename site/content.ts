import type { ProjectIndexItem } from '../src';

// From the public GitHub profile github.com/silentshiro-g1thub (read 10/12/26).
export const github = 'https://github.com/silentshiro-g1thub';

export const profile = {
  name: 'K-\nbalite',
  identity: 'K-balite — AI-native engineer',
  status: 'Philippines · github.com/silentshiro-g1thub',
  kicker: 'Portfolio · 2025—2026',
  intro: 'I build across the stack: offline-first apps for Windows and Android, databases that refuse a double booking, and a multiplayer game in Godot.',
  tags: ['AI-native engineering', 'Apps', 'Games'],
  spec: [
    { label: 'Based', value: 'Philippines' },
    { label: 'Now', value: 'AI-native engineer' },
    { label: 'GitHub', value: '@silentshiro-g1thub' },
  ],
};

export const projects: ProjectIndexItem[] = [
  { id: 'crewsignal', number: '01', title: 'CrewSignal', discipline: 'Native apps', year: '2026', href: `${github}/crewsignal-spaceapps` },
  { id: 'apruba', number: '02', title: 'ApruBa', discipline: 'Database + web app', year: '2026', href: `${github}/ApruBa` },
  { id: 'oathbound', number: '03', title: 'Oathbound', discipline: 'Game · Godot', year: '2026', href: `${github}/oathbound-game` },
  { id: 'portfolio', number: '04', title: 'This portfolio', discipline: 'Design system + front-end', year: '2026', href: `${github}/portfolio-website` },
  { id: 'cpu-scheduler', number: '05', title: 'CPU scheduler', discipline: 'Java · algorithms', year: '2026', href: `${github}/cpu-scheduler-fop` },
];

/** Languages and tools across the repositories, for the scrolling stack strip. */
export const stack = [
  'TypeScript', 'React', 'React Native', 'Expo', 'Tauri', 'Rust', 'Three.js', 'PostgreSQL', 'PL/pgSQL', 'Supabase',
  'SQLite', 'Node.js', 'Vite', 'Vitest', 'Playwright', 'Zod', 'Godot', 'GDScript', 'C', 'Java', 'JavaScript', 'HTML', 'CSS',
];
