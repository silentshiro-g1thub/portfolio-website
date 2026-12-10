import { mount } from '../mount';
import { DawnPage } from '../r7/Page';
import { CursorWork } from './Works';

// 8A. 7C (5B Daylight with the feather-first loader), with the work section below (see work.css).
mount(() => <DawnPage opts={{ counter: 'center', feather: 'drift', band: 'wide', exit: 'split' }} work={(k) => <CursorWork {...k} />} />);
