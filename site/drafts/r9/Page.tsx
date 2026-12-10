import type { ReactNode } from 'react';
import { stack } from '../data';
import { DawnPage } from '../r7/Page';
import { ChapterFlight, type Fill, type Numerals } from './ChapterFlight';
import { Marquee } from './Marquee';

export type Placement = 'left' | 'left2' | 'right' | 'rightv' | 'foot';

/** 7C with your GitHub projects, 8C + 8D chapters and the stack marquee in the hero's open space. */
export function Round9({ numerals, marquee, fill, extra }: { numerals: Numerals; marquee: Placement; fill?: Fill; extra?: ReactNode }) {
  const half = Math.ceil(stack.length / 2);
  return (
    <DawnPage
      opts={{ counter: 'center', feather: 'drift', band: 'wide', exit: 'split' }}
      work={() => <ChapterFlight numerals={numerals} fill={fill} />}
      heroExtra={<>{
        marquee === 'left2' ? (
          <>
            <Marquee className="mq-left" items={stack.slice(0, half)} speed={34} />
            <Marquee className="mq-left2" items={stack.slice(half)} speed={34} reverse label="Built with (continued)" />
          </>
        ) : (
          <Marquee className={`mq-${marquee}`} items={stack} vertical={marquee === 'rightv'} speed={marquee === 'foot' ? 46 : 36} />
        )
      }{extra}</>}
    />
  );
}
