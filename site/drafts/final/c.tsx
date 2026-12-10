import { mount } from '../mount';
import { Round9 } from '../r9/Page';
import { ResumeButton } from './ResumeButton';
import '../r10/paper.css';
import './combine.css';

// Final C. Notes on a collage wall: 10B + 10C, with the résumé button in the hero.
mount(() => <Round9 numerals="parallax" marquee="left2" fill={{ scrap: true, tape: true, note: true, sliver: true, drift: true, wall: true }} extra={<ResumeButton />} />);
