# Draft rounds: working notes

Subject (assumed, confirm): a designer who also writes front-end code. Audience: hiring managers and
clients deciding in under a minute whether to open a case study. Primary job: get them into one case
study, then to contact.

Fixed by the brief (the Stage and Slash system): teal field `#0b2624` / panel `#133f3c` / block
`#1d6b68`, paper `#f3f0e9`, ink `#141216`, one red signal (`#ff4a3d` field, `#c41e26` paper). Big
Shoulders Display + Archivo + IBM Plex Mono, Bodoni Moda italic for one quote. One slash per view.
Free axes: what opens the page, scale, the split between grounds, reading density, the interaction.

## Round 1: five concepts

| Draft | Opens with | The one bold thing | Risk |
|---|---|---|---|
| A. The list is the hero | The project index, full height | Hovering a row moves the slash and swaps the subject on a sticky stage | Name gets less weight |
| B. Name as the stage | Your name as an outlined ghost across the full width | A full-width slash crossing in front of the name, behind the subject | Closest to the original mockup |
| C. Case file on paper | Name plus a featured "file" panel, light theme | Long-form spreads: the reading pole | Least theatrical |
| D. Scale shock | A subject 1.3x the viewport height, name tiny | Annotation tags with leader lines pinned on the subject | Needs a great real image |
| E. Two grounds | Split screen: teal stage left, paper index right | The slash and halo straddle the seam between the themes | The split may feel like two sites |

Review against the generic defaults: the system already uses an uppercase mono micro-label and
middle-dot meta strings, which read as template chrome on generated pages. The system calls for
them, so they stay, but each draft uses them only where they carry a fact (dates, roles), never as
an eyebrow over every heading. No draft uses gradients, cards with shadows or a big-number stat row.
Numbering stays because 01 to 06 is a catalogue ID shared with the résumé, not decoration.

Motion: one load moment per draft, the slash scaling in from its left edge. Nothing else moves
unless the visitor acts. Reduced motion turns it off.

Self-critique fixes in round 1: B's halo hid the name (moved right); D's giant subject covered the
slash title (narrowed, title pushed to 46vw); E's halo ran over the paper list (shrunk to 22vw).
Mobile: text on the slash must never sit under the subject; check with element rects, not screenshots.

## Feedback log

- Round 1: you picked **B, name as the stage**. No other notes, so round 2 keeps B's core (name
  across the screen, subject in front, one full-width slash) and pushes one axis per draft.

## Round 2: five takes on B

| Draft | Axis pushed | Change from B |
|---|---|---|
| 2A. B, finished | Completeness | Same hero, plus a real lower page: index, about, contact, footer |
| 2B. Solid name | Contrast | Name filled solid on one line; the subject cuts through its last letters |
| 2C. Split name | Composition | "YOUR" left, "NAME" right, the subject standing in the gap (from B1-03) |
| 2D. B on paper | Theme | The light theme: ink outline name, deep red slash |
| 2E. The slash travels | Interaction | Scroll down and the slash leaves the hero and lands on the project list |

All five share the lower page so they compare on the hero alone. Mobile: the stage becomes a block
of fixed height under the name, so the slash text and the subject can't collide.

- Round 2: you picked **2E, the slash travels**. The interaction is now the identity: one slash,
  and it moves to whatever matters as you go. Round 3 explores how it travels and what it leads to.

## Round 3: five takes on the travelling slash

| Draft | Question | Change from 2E |
|---|---|---|
| 3A. Travels, solid name | Does 2B's solid name make it stronger? | 2E's behaviour with 2B's filled one-line name |
| 3B. Continuous | Should it glide instead of retract and re-enter? | One band that holds still while the page scrolls under it, catches the first project, then follows the pointer |
| 3C. Every section | Should it travel the whole page? | It marks one thing per section: the featured project, then the project list, the availability line, the email |
| 3D. With preview | Should pointing at a project show it? | The list gets a sticky stage beside it showing the project the slash is on |
| 3E. Opens the work | Where does a click go? | Clicking the slash expands it to fill the screen and opens the case study; closing folds it back |

- Round 3: no single pick. You sent six dark-fantasy poster references (knights, a fallen angel)
  and asked for their mood in the round-3 designs, with parallax, and for **10 rounds** instead of 5.

## The poster references (round 4 on)

Black grounds with grain and scratches; blood red as the one colour, used at full strength;
towering condensed capitals stretched vertically (THE STRONGEST, IMMORTAL, KNIGHT); a Didone
serif for one contrasting word or title (WIN, ASHES OF LILIES); a script written across the big
type (Kesatria, Voidrider); the figure as a cut-out in front of the title, sometimes on torn
paper; four-point sparkles in threes; credit lines between hairlines at the foot; short
justified lore paragraphs; light that comes from inside (fire, embers, prism leaks, a red field).

Palette (proposed, checked): black #080607, bone #ece4d6 (16:1), ash #a39689 (7:1), display red
#e3141d (large type only, 4.2:1), slash red #c0131d with bone text (5.7:1), crimson #4a070b,
ember #f08a2c, gold #d9b46a, paper #e6dfd2. Faces: Big Shoulders (condensed), Bodoni Moda
(Didone), Pinyon Script (overlay), Archivo. All imagery is procedural: no downloaded files.

## Round 4: the round-3 interactions in the poster mood

| Draft | Interaction from | Mood from |
|---|---|---|
| 4A. Immortal | 3A travels | IMMORTAL: red atmosphere, red stretched name, orbit, globe |
| 4B. The strongest | 3B glide | THE STRONGEST WILL WIN: scratched black, stacked type, red outline Didone, torn paper, mist |
| 4C. Ashes | 3C every section | ASHES OF LILIES: panel grid, Didone + script, embers |
| 4D. Knight | 3D preview | KNIGHT: extruded white type, script across, prism leaks, golden grass card |
| 4E. Voidrider | 3E opens | VOIDRIDER + FALLEN: paper poster in black frame, smoke dissolve, red field |

Parallax: `data-speed` layers (name slow, figure fast) and `data-depth` pointer drift.

## Plan for rounds 5 to 10 (adjusts to your picks)

5–6 settle the direction and the slash; 7 real content and type scale; 8 case-study page;
9 mobile and motion polish; 10 final, folded back into the component library and design system.

- Round 4, first pass: drawn figures and procedural textures. You rejected that: **no drawn assets,
  this is for professional use; use real knight photos from the internet, match the references,
  put the references' elements in the negative space.** Round 4 was reworked in place.

## Round 4 rework: photography only

Sources, all licence-safe for commercial use (full list in `site/public/img/r4/CREDITS.md`):
- The Met Open Access (CC0): Henry II, Ferdinand I, Clifford armour; a sword; a mounted knight; an armet.
- Unsplash (Unsplash License, checked not Unsplash+): campfire knights, helmets, red light, sparks,
  flames, smoke, fog, torn and crumpled paper, a prism leak, golden grass, a poppy field.

Cut-outs: museum photos are on plain studio paper, so `../_tools/cutout.mjs` (outside the repo)
flood-fills the background from the border, guarded by a small neighbour-to-neighbour colour
step so it follows the backdrop's lighting gradient but stops at the armour's edges. Crop 0.6% in
first: Met photos have a 1px dark border that blocks the fill. Paper backing = mask grown, edge
roughened, filled with the crumpled-paper photo. Originals stay in `../_downloads/` (not in git).

Vector devices kept because they are the references' own graphic language: sparkles, orbit
line, globe, halo ring, credit rules. Grain is now the crumpled-paper photo, soft-light blended.

Gotchas: screenshots taken before images decode look empty (decode first); the `.mood` class
sets position: relative, so a fixed overlay with it needs a more specific rule.

- Round 4, take 2 (museum armour and campfire photos): you wanted it closer to Pinterest
  "angel edits" / "knight edits" / "greek gods edit": **it has to feel like "aura"**, stunning.

## Round 4, take 3: aura

Read of the references: a statue (angel, Greek marble, armour) in ONE tint (teal, icy blue,
gold, black and white, blood red), blown-out glowing highlights, light from above (shafts,
halos, sun rays), clouds and feathers, a giant title behind the figure (condensed caps, a heavy
or thin Didone, blackletter, or wide-spaced caps), tiny justified text and credit lines in the
empty space, heavy grain.

Pinterest is reference only: its pins are other people's edits and unlicensed art, so nothing
was downloaded from it. Photos: Unsplash (checked free licence, not Unsplash+) and The Met (CC0).
Credits: site/public/img/aura/CREDITS.md.

The aura treatment (mood/kit Glow): the cut-out plus a blurred, brightened copy screened on top,
both tinted by --aura-tint (a CSS filter chain per draft). Light photos are screened in with
edge masks so no rectangle shows. Cut-outs: statues on plain sky or fog, cutout.mjs with
t2 7 to 9; drop specks with minPiece. Bronze angel in fog and a knight statue against a wall
failed and were dropped.

Gotcha: draft desktop positions beat the shared mobile resets (same specificity, later file);
the shared mobile rules use ".ah .ah-x" to win.

- Round 4: you picked **4C, Icarus**: gold aura, Bernini's marble angel in sunbeams, a tall thin
  Didone name behind her, the slash stopping once in every section.

## Round 5: five takes on Icarus

| Draft | Question | Change from 4C |
|---|---|---|
| 5A. Icarus, finished | Does the gold hold for the whole page? | Same hero; the list, about and contact are graded gold too, with a sculpture behind the statement and a sun halo behind the email |
| 5B. Daylight | Light or dark? | Bright gold sky, ink type, your name in red Didone like the ICARUS pin |
| 5C. The fall | Can the scroll tell the story? | As you scroll the hero, the angel sinks and tilts, the light fades and the letters of your name drift apart |
| 5D. Triptych | One statue or several? | Three gold statues in tall arched panels, your name across the top |
| 5E. Sun halo | Can the light follow you? | A sun halo behind the angel's head, your name split either side, the light drifting with the pointer |

- Round 5: you picked **5B, Daylight**, and asked for **a loading transition while visitors wait**,
  with performance notes: animate transform and opacity only, requestAnimationFrame with delta
  time, throttled listeners, will-change only while animating, respect reduced motion.

## Round 6: 5B with five loading transitions

All five share one engine: real progress from preloading the hero's images (decode), a short
minimum so it never flashes, a cap so it never traps anyone, a counter eased on one rAF loop with
delta time, written straight to the DOM (no React re-render per frame). Exit and the hero's
entrance use transform and opacity only. Motion off: a plain quick fade.

| Draft | Loader | Exit |
|---|---|---|
| 6A. Sunrise | A Didone counter over cream, a gold line filling under it, the sun warming | The curtain lifts upward |
| 6B. The slash | The red slash grows across the screen as the counter climbs | The slash swells to fill the screen, then fades into the page |
| 6C. Halo | A real sun halo brightening and widening as the images arrive | The light blooms out and the page appears through it |
| 6D. Feather | A real feather drifting down the screen as progress | The screen splits open from the middle |
| 6E. The name | Your name rises letter by letter, in the exact place the hero sets it | The cream falls away and the name is already home |

- Round 6: you asked to **combine 6A, 6B and 6D**, and said **the buttons did nothing**. Cause: the
  project rows and the slash linked to anchors that did not exist (#checkout...), "Résumé" to a
  missing #resume; and a loader started in a hidden tab (rAF paused) could stay over the page and
  swallow clicks. Fixed: rows and the slash open a real case-study view; nav is Work / About /
  Contact / Email, scrolling smoothly; the loader finishes without animation if the tab is hidden
  or the counter stalls, and never catches clicks while leaving.

## Round 7: 6A + 6B + 6D combined

From 6A the red Didone counter and the warm glow; from 6B the slash growing across the screen;
from 6D the feather and the split-open exit. One loader, five arrangements:

| Draft | Counter | Feather | Exit |
|---|---|---|---|
| 7A. Dawn | Above the slash | Rides the slash's leading edge | The slash swells red, then the red splits open |
| 7B. Dawn, lifted | Above the slash | Rides the leading edge | The slash swells red, then the red lifts away |
| 7C. Feather first | Centred, with 6A's line | Drifts down the screen | The cream splits open (6D) |
| 7D. Riding the edge | Travels with the feather on the slash's edge | Rides the leading edge | Swell, then split |
| 7E. Quiet | Centred, with 6A's line | Rides a thin slash under it | The curtain lifts (6A) |

The case study now opens by growing the slash from where you clicked (transform only).

- Round 7: picked **7C** (counter centred, feather drifting, cream splits open).

## Round 8: the work section

7C is locked in on the 5B Daylight page. The work list was still in the older style; five
treatments in the daylight look. Every project opens its case study.

| Draft | Work section |
|---|---|
| 8A. Cursor | The list in Didone; a tinted photo follows the pointer (rAF, delta time, runs only while moving) |
| 8B. Plates | Staggered two-column folio with museum captions; slight scroll parallax |
| 8C. Flight | Pinned; projects travel sideways as you scroll, red line fills. Motion off / mobile: swipe row |
| 8D. Chapters | Bands with towering red numerals, italic summaries, soft-edged photos, alternating |
| 8E. The hall | Arched niches with plinth labels; the light brightens on hover |

- Round 8: you asked to **combine 8C and 8D**, to fill the site from your GitHub
  (github.com/silentshiro-g1thub), and for a scrolling tech-stack strip near the hero.

## Round 9: chapters in flight, real content, stack marquee

- **Content** now comes from GitHub (read 10/12/26): name K-balite, "AI-native engineer",
  Philippines, and five public repositories (CrewSignal, ApruBa, Oathbound, this portfolio, CPU
  scheduler) with summaries from their READMEs and stacks from their languages and packages.
  It is shared, so earlier rounds show it too. The email is still a placeholder (none is public).
- **The strip** is a *marquee* (also sold as a logo ticker or infinite logo slider; Magic UI,
  shadcn.io and react-fast-marquee have ready-made ones). Ours is r9/Marquee.tsx: the list twice,
  one CSS transform animation, pauses on hover, speed set in pixels per second; motion off it is
  a still strip you scroll by hand.

| Draft | Numerals | Stack marquee |
|---|---|---|
| 9A | Ride with each chapter | Italic, under the slash |
| 9B | Lag behind the chapter (capped so they never touch the text) | Column under the note, scrolling up |
| 9C | One held counter that rolls to the chapter in view | Dark band along the hero's foot |
| 9D | Lag behind | Two rows under the slash, opposite ways |
| 9E | Ride with each chapter | Small capitals under the note |

- Round 9: picked **9D**. Email set to kennzxtian@gmail.com. The email vanished on hover: on
  the red slash (contact section in view) hover turned the text red too. Now it stays cream there,
  turns red only off the slash, and underlines either way.

## Round 10: paper around the chapters

Torn pieces cut from the Unsplash photo r4/paper-black-torn.webp with _tools/scraps.mjs (credits
in img/paper/CREDITS.md); scraps textured with r4/paper-white.webp and clipped to a torn outline.
Language percentages from GitHub's count (this portfolio measured locally).

| Draft | Fill |
|---|---|
| 10A. Scraps | Text on torn crumpled-paper scraps; photos taped with torn slivers |
| 10B. Notes | 10A + repository and language bar above each chapter + sliver below |
| 10C. Collage | 10A + crumpled-paper wall + torn pieces drifting at half speed |
| 10D. Torn frame | Black torn paper top and bottom + repository notes + tape |
| 10E. Quiet | Repository notes + slivers only |

Also fixed: on phones, odd chapters showed photo, text, numeral instead of numeral, text, photo.

- Round 10: you liked **10B, 10C and 10D**, and asked for a résumé button in the hero.

## Final round

- **Résumé**: site/public/resume/Kennz_Balite_Resume.pdf (your file). Hero button: final/ResumeButton.tsx,
  a torn crumpled-paper scrap with tape, right column under the note (where you marked it); opens
  the PDF in a new tab. About now lists "Studying: BS Computer Science, Quezon City University" and
  links the PDF.
- Note: the résumé lists a different email from the site (the site uses kennzxtian@gmail.com).

| Draft | Paper |
|---|---|
| Final A | 10B + 10C + 10D: notes, scraps, slivers, wall, drift, frame |
| Final B | 10B + 10D: notes, scraps, slivers, frame |
| Final C | 10B + 10C: notes, scraps, slivers, wall, drift |

Where two fills meet (final/combine.css): with notes above, the drifting pieces keep to the band
below; with the frame, those pieces sit on the black.

- Final: picked **Final A**. It is now the homepage (site/main.tsx), with real screenshots for
  CrewSignal, ApruBa and this portfolio (site/public/img/projects, shown untinted as taped prints),
  an Animations switch (starts from the system setting, remembered per browser), and Vercel config.
