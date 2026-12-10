import { mount } from '../mount';
import { Round9 } from '../r9/Page';
import './paper.css';

// 10C. Collage: 9D (drifting numerals, two stack rows) with paper around the chapters (see paper.css).
mount(() => <Round9 numerals="parallax" marquee="left2" fill={{ scrap: true, tape: true, drift: true, wall: true }} />);
