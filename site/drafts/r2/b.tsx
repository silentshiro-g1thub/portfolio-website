import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { NameStage } from './NameStage';
import { Lower } from './Lower';
import './b.css';

// 2B. Solid name: your name filled and on one line, in front of the halo. The subject stands in
// front of it and cuts through its last letters.
function Draft2B() {
  return (
    <ThemeRoot as="main">
      <NameStage className="r2b" name="Your Name" />
      <Lower />
    </ThemeRoot>
  );
}

mount(Draft2B);
