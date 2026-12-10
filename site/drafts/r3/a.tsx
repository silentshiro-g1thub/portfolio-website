import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { featured, projects } from '../data';
import { NameStage } from '../r2/NameStage';
import { Lower } from '../r2/Lower';
import { TravelIndex } from './TravelIndex';
import { useTravel } from './travel';
import '../r2/b.css';

// 3A. Travels, solid name: 2E's behaviour with 2B's filled, one-line name.
function Draft3A() {
  const t = useTravel(featured.id);
  return (
    <ThemeRoot as="main" className="tr">
      <NameStage className="r2b" name="Your Name" heroRef={t.heroRef} enter={false} slashClassName={t.heroSlashOn ? '' : 'is-gone'} />
      <Lower index={<TravelIndex projects={projects} active={t.active} onHover={t.setHover} />} />
    </ThemeRoot>
  );
}

mount(Draft3A);
