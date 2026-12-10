import { mount } from '../mount';
import { Round9 } from '../r9/Page';
import './paper.css';

// 10D. Torn frame: 9D (drifting numerals, two stack rows) with paper around the chapters (see paper.css).
mount(() => <Round9 numerals="parallax" marquee="left2" fill={{ frame: true, note: true, tape: true }} />);
