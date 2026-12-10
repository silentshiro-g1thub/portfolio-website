import { mount } from '../mount';
import { DawnPage } from './Page';

// 7C. 5B Daylight with the combined 6A + 6B + 6D loader, arranged as below (see dawn.css).
mount(() => <DawnPage opts={{ counter: 'center', feather: 'drift', band: 'wide', exit: 'split' }} />);
