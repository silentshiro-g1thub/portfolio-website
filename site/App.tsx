import { HomeHero, ProjectIndex, ThemeRoot } from '../src';
import { profile, projects } from './content';
import { PhonePlaceholder } from './PhonePlaceholder';

export function App() {
  return (
    <ThemeRoot as="main" style={{ minHeight: '100vh' }}>
      <HomeHero
        {...profile}
        nav={[
          { label: 'Index', href: '#index', current: true },
          { label: 'About', href: '#about' },
          { label: 'Archive', href: '#archive' },
          { label: 'Contact', href: '#contact' },
        ]}
        featured={{ number: projects[0].number, title: projects[0].title, href: projects[0].href }}
        subject={<PhonePlaceholder />}
        subjectLabel="Subject: cut-out render"
        snapshots={[
          { caption: '02 · ApruBa', width: 140, height: 100 },
          { caption: '03 · Oathbound', width: 110, height: 120 },
        ]}
        footnote={`↓ ${String(projects.length).padStart(2, '0')} projects · scroll for the index`}
      />
      <section id="index" style={{ padding: 'var(--space-24) clamp(20px, 4.5vw, 64px)' }}>
        <ProjectIndex projects={projects} />
      </section>
    </ThemeRoot>
  );
}
