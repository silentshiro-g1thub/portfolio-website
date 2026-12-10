import { resume } from '../data';
import { img } from '../mood/kit';
import { torn } from '../r9/ChapterFlight';
import './resume.css';

/**
 * The résumé link in the hero: a torn scrap of crumpled paper taped into the open space under the
 * note, matching the paper around the chapters. Opens the PDF in a new tab.
 */
export function ResumeButton() {
  return (
    <a className="hr-resume" href={resume} target="_blank" rel="noreferrer" aria-label="Résumé (PDF, opens in a new tab)">
      <span className="hr-resume-paper" aria-hidden="true"><span style={{ clipPath: torn(11) }} /></span>
      <img className="hr-resume-tape" src={img('paper/strip-2')} alt="" />
      <span className="hr-resume-k m-didone">Résumé</span>
      <span className="hr-resume-s">PDF · 1 page</span>
      <span className="hr-resume-arrow" aria-hidden="true">↗</span>
    </a>
  );
}
