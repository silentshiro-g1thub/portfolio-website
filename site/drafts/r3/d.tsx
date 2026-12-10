import { GridTexture, Halo, SpecTable, ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { cases, featured, projects } from '../data';
import { Subject } from '../Subjects';
import { NameStage } from '../r2/NameStage';
import { Lower } from '../r2/Lower';
import { TravelIndex } from './TravelIndex';
import { useTravel } from './travel';
import './d.css';

// 3D. With preview: 2E's travelling slash, and beside the list a sticky stage that shows whichever
// project the slash is on.
function Draft3D() {
  const t = useTravel(featured.id);
  const shownId = t.hover ?? featured.id;
  const shown = projects.find((p) => p.id === shownId)!;
  const note = cases[shownId];
  return (
    <ThemeRoot as="main" className="tr">
      <NameStage heroRef={t.heroRef} enter={false} slashClassName={t.heroSlashOn ? '' : 'is-gone'} />
      <Lower
        workClassName="td-work"
        index={
          <div className="td-grid">
            <TravelIndex projects={projects} active={t.active} onHover={t.setHover} />
            <aside className="td-stage" aria-live="polite" aria-label="Project preview">
              <GridTexture className="td-tex" />
              <Halo className="td-halo" />
              <div className="td-subject" key={shown.id}><Subject kind={note.kind} label={shown.title} /></div>
              <div className="td-facts">
                <p className="td-summary">{note.summary}</p>
                <SpecTable items={[{ label: 'Role', value: note.role }, { label: 'Result', value: note.result }]} />
              </div>
            </aside>
          </div>
        }
      />
    </ThemeRoot>
  );
}

mount(Draft3D);
