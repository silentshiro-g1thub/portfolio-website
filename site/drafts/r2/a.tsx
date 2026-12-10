import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { NameStage } from './NameStage';
import { Lower } from './Lower';

// 2A. B, finished: the round-1 hero kept as it was, with the rest of the page built out.
function Draft2A() {
  return (
    <ThemeRoot as="main">
      <NameStage />
      <Lower />
    </ThemeRoot>
  );
}

mount(Draft2A);
