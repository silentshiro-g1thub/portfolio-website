import { github, profile, projects, stack } from '../content';
import type { SubjectKind } from './Subjects';

export { github, profile, projects, stack };

/** The name shown across the drafts (the GitHub display name). */
export const owner = 'K-balite';

/** Each repository's languages, in percent, as GitHub counts them (this portfolio: measured locally). */
export const languages: Record<string, [string, number][]> = {
  crewsignal: [['TypeScript', 90.2], ['Rust', 6.1], ['CSS', 2.2], ['JavaScript', 1.5]],
  apruba: [['PL/pgSQL', 69.6], ['JavaScript', 20.1], ['CSS', 8.6], ['Shell', 1.4], ['HTML', 0.3]],
  oathbound: [['C', 77.7], ['GDScript', 19.4], ['C++', 1.5], ['GDShader', 1.3], ['Objective-C', 0.2]],
  portfolio: [['TypeScript', 56.4], ['CSS', 38.8], ['HTML', 4.8]],
  'cpu-scheduler': [['Java', 100]],
};

/** The résumé PDF (site/public/resume). */
export const resume = '/resume/Kennz_Balite_Resume.pdf';

/** Where the contact links go. */
export const email = 'kennzxtian@gmail.com';

export interface CaseNote {
  summary: string;
  role: string;
  result: string;
  /** Languages and tools, from the repository. */
  stack: string;
  kind: SubjectKind;
}

// From each repository's README on GitHub (read 10/12/26).
export const cases: Record<string, CaseNote> = {
  crewsignal: {
    summary: 'An offline-first wellness logbook for crews, made for NASA Space Apps Manila 2026. One shared TypeScript core feeds a Windows app (Tauri and Rust) and an Android app (Expo and React Native), and readings never leave the device.',
    role: 'NASA Space Apps Manila 2026, Team POP N’ SEB',
    result: 'Windows and Android, fully offline',
    stack: 'TypeScript, Rust, Tauri, Expo, React Native, SQLite, Three.js',
    kind: 'phone',
  },
  apruba: {
    summary: 'Room availability and requests for Quezon City University. Professors see each room’s live status and ask for space; if two department heads approve the same slot at the same moment, PostgreSQL lets only one booking stand.',
    role: 'CCS Hackathon',
    result: '41 rooms, 99 test assertions',
    stack: 'PostgreSQL 16, PL/pgSQL, JavaScript, Supabase',
    kind: 'phone-alt',
  },
  oathbound: {
    summary: 'A multiplayer ritual-combat game built in Godot: a revolver with recoil and muzzle flash, a movement practice course, and online lobbies you join with a six-character code.',
    role: 'Game development',
    result: 'Online play through EOS lobbies',
    stack: 'Godot, GDScript, C, Epic Online Services',
    kind: 'poster',
  },
  portfolio: {
    summary: 'This site: a design system turned into a React and TypeScript component library, then ten rounds of homepage drafts to find its look.',
    role: 'Design and front-end',
    result: 'A component library and this page',
    stack: 'React, TypeScript, Vite',
    kind: 'swatches',
  },
  'cpu-scheduler': {
    summary: 'A Java program that runs four classic CPU scheduling algorithms (first come first served, shortest job first, shortest remaining time and round robin) and prints how each one did. Coursework for CC102, Fundamentals of Programming.',
    role: 'Coursework, CC102',
    result: 'Four scheduling algorithms',
    stack: 'Java',
    kind: 'box',
  },
};

export const featured = projects[0];
export const nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'GitHub', href: github },
];
