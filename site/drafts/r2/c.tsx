import { ThemeRoot } from '../../../src';
import { mount } from '../mount';
import { NameStage } from './NameStage';
import { Lower } from './Lower';
import './c.css';

// 2C. Split name: "Your" on the left, "Name" on the right, and the subject standing in the gap
// between them, so the work literally sits inside your name.
function Draft2C() {
  return (
    <ThemeRoot as="main">
      <NameStage
        className="r2c"
        slashLayout="split"
        name={<><span className="r2c-w">Your</span> <span className="r2c-w">Name</span></>}
      />
      <Lower />
    </ThemeRoot>
  );
}

mount(Draft2C);
