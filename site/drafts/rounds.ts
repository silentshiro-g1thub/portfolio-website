export interface Draft {
  id: string;
  title: string;
  idea: string;
  bold: string;
}

export interface Round {
  n: number;
  brief: string;
  drafts: Draft[];
}

export const rounds: Round[] = [
  {
    n: 11,
    brief: 'You liked 10B, 10C and 10D, and asked for your résumé in the hero. The résumé is a torn paper scrap in the space you marked under the note; it opens your PDF in a new tab (also linked in About, now with your degree). Three ways to put the three paper treatments together.',
    drafts: [
      { id: 'final-a', title: 'Final A. All three', idea: '10B + 10C + 10D: repository notes, scraps and slivers, the crumpled-paper wall with drifting pieces, and the black torn frame.', bold: 'Everything you picked.' },
      { id: 'final-b', title: 'Final B. Notes in a torn frame', idea: '10B + 10D: notes, scraps and slivers inside the black torn frame, on plain cream.', bold: 'The frame without the busy wall.' },
      { id: 'final-c', title: 'Final C. Notes on a collage wall', idea: '10B + 10C: notes, scraps and slivers on the crumpled wall with drifting pieces, no frame.', bold: 'The lightest of the three.' },
    ],
  },
  {
    n: 10,
    brief: 'You picked 9D. Your email is now kennzxtian@gmail.com, and hovering it no longer hides it (it used to turn red on top of the red slash). Five ways to fill the space around the chapters with paper, all cut from photographs of real torn and crumpled paper.',
    drafts: [
      { id: 'r10-a', title: '10A. Scraps', idea: 'Each chapter’s text sits on a torn scrap of crumpled paper; a torn sliver tapes each photo down.', bold: 'Paper under the words.' },
      { id: 'r10-b', title: '10B. Notes', idea: 'As 10A, plus a note above each chapter (the repository and its languages, as GitHub counts them) and a torn sliver below.', bold: 'Fills both empty bands with real information.' },
      { id: 'r10-c', title: '10C. Collage', idea: 'As 10A, on a crumpled-paper wall, with torn pieces drifting above and below at half speed.', bold: 'The scrap-paper background.' },
      { id: 'r10-d', title: '10D. Torn frame', idea: 'Black torn paper closes in from the top and bottom; the repository notes sit in the cream between.', bold: 'The dark posters from round 3, returning.' },
      { id: 'r10-e', title: '10E. Quiet', idea: 'No scraps: only the repository notes above and a torn sliver under each chapter.', bold: 'The lightest touch.' },
    ],
  },
  {
    n: 9,
    brief: 'You asked to combine 8C and 8D, fill the site from your GitHub, and add a scrolling strip of your tech stack. The chapters now travel sideways as you scroll, each with its red numeral, summary and stack. The projects, name, bio and case studies come from github.com/silentshiro-g1thub. The strip (a marquee) sits in the hero’s open space; each draft tries a different spot.',
    drafts: [
      { id: 'r9-a', title: '9A. Chapters, stack under the slash', idea: 'Each chapter carries its own numeral. The stack scrolls in italic under the red slash.', bold: 'The plainest version of the combination.' },
      { id: 'r9-b', title: '9B. Drifting numerals, stack column', idea: 'The numerals lag slightly behind their chapters as they travel. The stack scrolls upward in a column under the note.', bold: 'Depth in the numerals.' },
      { id: 'r9-c', title: '9C. Held counter, stack band', idea: 'One big numeral stays on the left and rolls to the chapter in view, like the loader’s counter. The stack runs in a dark band along the foot of the hero.', bold: 'The loader’s counter comes back.' },
      { id: 'r9-d', title: '9D. Drifting numerals, two stack rows', idea: 'As 9B, with the stack in two rows under the slash running opposite ways.', bold: 'Two rows, opposite directions.' },
      { id: 'r9-e', title: '9E. Chapters, quiet stack', idea: 'As 9A, with the stack in small capitals under the note on the right.', bold: 'The quietest strip.' },
    ],
  },
  {
    n: 8,
    brief: '7C is locked in: the feather-first loader on the 5B Daylight page, with the case studies. The work section was still in the older style, so this round gives it five treatments in the daylight look. Every project opens its case study.',
    drafts: [
      { id: 'r8-a', title: '8A. Cursor', idea: 'The list stays, set in Didone with red numerals; the slash still marks the row you’re on.', bold: 'A tinted photograph follows your pointer over the list.' },
      { id: 'r8-b', title: '8B. Plates', idea: 'A staggered two-column folio, each photograph framed with a museum caption (Plate I, II...).', bold: 'The photographs drift slightly as you scroll.' },
      { id: 'r8-c', title: '8C. Flight', idea: 'The work section holds still and the projects travel sideways as you scroll down, a red line filling under them.', bold: 'Scrolling down moves you sideways.' },
      { id: 'r8-d', title: '8D. Chapters', idea: 'Each project is a band: a towering red numeral, its summary in italic, a soft-edged photograph, alternating sides.', bold: 'Numbers as big as the name in the hero.' },
      { id: 'r8-e', title: '8E. The hall', idea: 'Each project stands in an arched niche with a plinth label, like statues in a gallery.', bold: 'The light in the niche brightens when you hover.' },
    ],
  },
  {
    n: 7,
    brief: 'You asked to combine 6A, 6B and 6D: the red counter and warm glow, the slash growing across, the feather and the split exit. Five arrangements of that one loader. Links now work: the slash and every project open a case study, and the nav scrolls to real sections. Reload a draft to replay its loader.',
    drafts: [
      { id: 'r7-a', title: '7A. Dawn', idea: 'Counter above, the slash growing across, a feather riding its leading edge.', bold: 'The slash swells red, then the red splits open.' },
      { id: 'r7-b', title: '7B. Dawn, lifted', idea: 'The same loader as 7A.', bold: 'The slash swells red, then the red lifts away like a curtain.' },
      { id: 'r7-c', title: '7C. Feather first', idea: 'Counter centred with a thin line, the feather drifting down the screen, the slash growing behind.', bold: 'The cream splits open from the middle.' },
      { id: 'r7-d', title: '7D. Riding the edge', idea: 'The counter and the feather travel together on the slash’s leading edge.', bold: 'Swell, then split.' },
      { id: 'r7-e', title: '7E. Quiet', idea: 'Counter centred, a thin red slash under it with the feather riding it.', bold: 'The curtain lifts.' },
    ],
  },
  {
    n: 6,
    brief: 'You picked 5B, Daylight, with a loading transition. Same page five times, five loaders. Each waits for the real images (never less than a moment, never more than 7 seconds), then the hero makes its entrance as the loader leaves. Reload a draft to watch it again.',
    drafts: [
      { id: 'r6-a', title: '6A. Sunrise', idea: 'A tall red Didone counter over cream, a thin red line filling, the sun warming behind it.', bold: 'The curtain lifts upward to reveal the page.' },
      { id: 'r6-b', title: '6B. The slash', idea: 'Your red slash grows across the screen as the counter climbs.', bold: 'The slash swells to fill the screen, then fades into the page.' },
      { id: 'r6-c', title: '6C. Halo', idea: 'A real sun halo brightening and widening as the images arrive, your name spaced wide inside it.', bold: 'The light blooms out and the page appears through it.' },
      { id: 'r6-d', title: '6D. Feather', idea: 'A real feather drifting down the screen as the progress bar.', bold: 'The screen splits open from the middle.' },
      { id: 'r6-e', title: '6E. The name', idea: 'Your name rises letter by letter as the page loads, exactly where the hero sets it.', bold: 'The cream falls away and the name is already home.' },
    ],
  },
  {
    n: 5,
    brief: 'You picked 4C, Icarus. Five takes on it: the gold through the whole page, daylight, a scroll that tells the fall, a triptych, and light that follows you. All keep the slash that stops once in every section.',
    drafts: [
      { id: 'r5-a', title: '5A. Icarus, finished', idea: '4C’s hero as it was, with the gold carried down the page: a sculpture behind the statement, a sun halo behind your email.', bold: 'One continuous gold page.' },
      { id: 'r5-b', title: '5B. Daylight', idea: 'Full sun: a bright gold sky, ink type, your name in a tall red Didone like the ICARUS pin, an angel reaching up.', bold: 'The light version.' },
      { id: 'r5-c', title: '5C. The fall', idea: 'The hero holds while you scroll: the angel sinks and tilts, the sun fades, the letters of your name drift apart.', bold: 'Scrolling tells the story.' },
      { id: 'r5-d', title: '5D. Triptych', idea: 'Three gold arches, reach, ascend, prevail, each with its own statue, your name set wide across the top.', bold: 'Three statues instead of one.' },
      { id: 'r5-e', title: '5E. Sun halo', idea: 'A sun halo behind the angel’s head, your name split either side, golden light drifting after your pointer.', bold: 'The light follows you.' },
    ],
  },
  {
    n: 4,
    brief: '"Aura" edits, after your Pinterest angel, knight and Greek-god references: statues glowing in one tint, giant titles behind them, light, halos and feathers in the empty space. Licence-safe photography (Unsplash, The Met), each draft keeping its round 3 slash behaviour, with parallax.',
    drafts: [
      { id: 'r4-a', title: '4A. Fallen', idea: 'Teal. A bronze angel with spread wings blooming in a teal haze, in front of your name in towering capitals.', bold: 'The slash travels from the hero to the list.' },
      { id: 'r4-b', title: '4B. Divine', idea: 'Icy blue. A winged Victory rising through a shaft of light, your name in a heavy Didone above, feathers drifting past.', bold: 'One band glides from the hero onto the list.' },
      { id: 'r4-c', title: '4C. Icarus', idea: 'Gold. A marble angel lit gold in sunbeams, your name in a tall thin serif behind her.', bold: 'The slash stops once in every section.' },
      { id: 'r4-d', title: '4D. Knight', idea: 'Black and white with blood red. Silver armour under storm light, your name in red blackletter, a sword beside him.', bold: 'Point at a project and a statue poster appears under a halo.' },
      { id: 'r4-e', title: '4E. Angel', idea: 'Pure black and white. An angel with a lance in a pillar of light, a halo over her head, rising from cloud.', bold: 'Click the slash and it floods the screen white to open the case study.' },
    ],
  },
  {
    n: 3,
    brief: 'You picked 2E. Five takes on the travelling slash: how it moves and where it leads.',
    drafts: [
      { id: 'r3-a', title: '3A. Travels, solid name', idea: '2E with 2B’s filled one-line name, the phone cutting through it.', bold: 'The two strongest ideas from round 2 together.' },
      { id: 'r3-b', title: '3B. Continuous', idea: 'One band that holds still while the page scrolls under it, catches the first project, then follows your pointer.', bold: 'The slash never disappears; it glides.' },
      { id: 'r3-c', title: '3C. Every section', idea: 'The slash marks one thing per section: the featured project, the project you point at, when you’re free, your email.', bold: 'A route through the whole page.' },
      { id: 'r3-d', title: '3D. With preview', idea: 'Beside the list, a sticky stage shows whichever project the slash is on.', bold: 'Point at a project and see it.' },
      { id: 'r3-e', title: '3E. Opens the work', idea: 'Click the slash and it fills the screen, then the case study opens; closing folds it back into the row.', bold: 'The slash becomes the page transition.' },
    ],
  },
  {
    n: 2,
    brief: 'You picked B. Five takes on it, each pushing one idea further. All share the same lower page.',
    drafts: [
      { id: 'r2-a', title: '2A. B, finished', idea: 'The round 1 hero as it was, with the whole page built out: work, about, contact.', bold: 'Your email set huge as the last thing on the page.' },
      { id: 'r2-b', title: '2B. Solid name', idea: 'Your name filled in and on one line. The project image stands in front and cuts through it.', bold: 'The work physically overlapping your name.' },
      { id: 'r2-c', title: '2C. Split name', idea: '"Your" on the left, "Name" on the right, the project standing in the gap between them.', bold: 'The work sits inside your name.' },
      { id: 'r2-d', title: '2D. B on paper', idea: 'The same composition in the light theme: ink outline, teal circle, deep red slash.', bold: 'Calmer and more print-like.' },
      { id: 'r2-e', title: '2E. The slash travels', idea: 'Scroll down and the slash leaves the hero and lands on the project list, then follows your pointer.', bold: 'Only ever one slash on screen, and it moves with you.' },
    ],
  },
  {
    n: 1,
    brief: 'Five different ways to open the same portfolio, all in Stage and Slash.',
    drafts: [
      { id: 'r1-a', title: 'A. The list is the hero', idea: 'Opens on the work itself. Point at a project and the stage beside it shows that project.', bold: 'The slash follows your pointer down the list.' },
      { id: 'r1-b', title: 'B. Name as the stage', idea: 'Your name in outline across the whole screen, the featured project crossing in front of it.', bold: 'A full-width slash between your name and the work.' },
      { id: 'r1-c', title: 'C. Case file on paper', idea: 'The light theme, built for reading. The featured project opens as a file you can skim in ten seconds.', bold: 'The result, 38%, is the only thing on the slash.' },
      { id: 'r1-d', title: 'D. Scale shock', idea: 'The project image is taller than the screen and your name is small. Notes are pinned onto the work.', bold: 'Annotations with leader lines, straight onto the image.' },
      { id: 'r1-e', title: 'E. Two grounds', idea: 'You on the teal stage, the work on paper. The image and the slash sit across the seam.', bold: 'One slash bridging two themes.' },
    ],
  },
];
