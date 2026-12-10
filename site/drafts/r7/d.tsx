import { mount } from '../mount';
import { DawnPage } from './Page';

// 7D. 5B Daylight with the combined 6A + 6B + 6D loader, arranged as below (see dawn.css).
mount(() => <DawnPage opts={{ counter: 'edge', feather: 'edge', band: 'wide', exit: 'swell-split' }} />);
