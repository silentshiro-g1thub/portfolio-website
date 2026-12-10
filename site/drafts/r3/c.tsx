import { useEffect, useState } from 'react';
import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { featured, projects } from '../data';
import { NameStage } from '../r2/NameStage';
import { Lower } from '../r2/Lower';
import { TravelIndex } from './TravelIndex';
import './c.css';

// 3C. Every section: the slash travels the whole page and marks one thing in each section, the
// featured project, then the project you point at, then when you're free, then the email.
type Section = 'top' | 'work' | 'about' | 'contact';
const order: Section[] = ['top', 'work', 'about', 'contact'];

function useSection() {
  const [section, setSection] = useState<Section | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = innerHeight * 0.5;
      let current: Section | null = null;
      for (const id of order) {
        const r = document.getElementById(id)?.getBoundingClientRect();
        if (r && r.top <= mid && r.bottom > mid) current = id;
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'contact';
      setSection(current);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const t = setTimeout(update, 250);
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { clearTimeout(t); removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);
  return section;
}

function Draft3C() {
  const section = useSection();
  const [hover, setHover] = useState<string | null>(null);
  const on = (s: Section) => (section === s ? ' is-active' : '');
  return (
    <ThemeRoot as="main" className="tr tc">
      <NameStage id="top" enter={false} slashClassName={section === 'top' ? '' : 'is-gone'} />
      <Lower
        index={<TravelIndex projects={projects} active={section === 'work' ? hover ?? featured.id : null} onHover={setHover} />}
        aboutLead={<p className={`tc-target tc-lead${on('about')}`}>Free from January 2027</p>}
        mailClassName={`tc-target${on('contact')}`}
      />
    </ThemeRoot>
  );
}

mount(Draft3C);
