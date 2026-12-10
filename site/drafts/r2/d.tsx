import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { NameStage } from './NameStage';
import { Lower } from './Lower';
import './d.css';

// 2D. B on paper: the same composition in the light theme. Ink outline name, teal halo, and the deep
// red slash with paper text.
function Draft2D() {
  return (
    <ThemeRoot as="main" theme="paper" className="r2d">
      <NameStage />
      <Lower />
    </ThemeRoot>
  );
}

mount(Draft2D);
