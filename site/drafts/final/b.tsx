import { mount } from '../mount';
import { Round9 } from '../r9/Page';
import { ResumeButton } from './ResumeButton';
import '../r10/paper.css';
import './combine.css';

// Final B. Notes in a torn frame: 10B + 10D, with the résumé button in the hero.
mount(() => <Round9 numerals="parallax" marquee="left2" fill={{ scrap: true, tape: true, note: true, sliver: true, frame: true }} extra={<ResumeButton />} />);
