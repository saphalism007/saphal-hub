// PowerPoint animation effects and slide transitions, by the groups PowerPoint uses (checked against the
// Animations and Transitions galleries of PowerPoint for Microsoft 365, 11 Dec 2026). Text is written for this app.
// Line: Name | what it does | effect options | when to use it | preview key (drawn in the browser, an approximation)

const RAW = `
# Entrance
Appear|The object shows at once, with no movement.|None. Can be By Paragraph for text.|Bullet points revealed one by one while you speak. The most professional choice.|appear
Fade|The object fades in.|As one object, by paragraph.|Almost everything: text, charts, pictures.|fade
Fly In|The object slides in from outside the slide.|From bottom, left, right, top or the corners.|A single item that should feel like it arrives, such as a final total.|fly
Float In|The object drifts in a short distance while fading in.|Float Up, Float Down.|A softer alternative to Fly In for text.|float
Split|The object opens out from the centre or closes in from the edges.|Horizontal or Vertical, In or Out.|Revealing a banner or a wide table.|split
Wipe|The object is revealed as if wiped on.|From bottom, left, right or top.|Bars of a chart growing up, or a line being drawn across.|wipe
Shape|The object is revealed through a growing circle, box, diamond or plus.|In or Out, Circle, Box, Diamond, Plus.|A picture revealed from its centre.|shape
Wheel|The object is revealed like a clock hand sweeping round.|1, 2, 3, 4 or 8 spokes.|Pie charts.|wheel
Random Bars|The object appears through random horizontal or vertical strips.|Horizontal, Vertical.|Rarely in business presentations.|bars
Grow & Turn|The object grows from small while turning.|None.|A logo on a closing slide.|growturn
Zoom|The object grows from the centre of itself or the slide.|Object Center, Slide Center.|A key number that should pop out.|zoom
Swivel|The object spins on its axis as it appears.|Horizontal, Vertical.|Informal decks only.|swivel
Bounce|The object drops in and bounces.|None.|Training decks for a light touch; avoid in board meetings.|bounce
# Emphasis
Pulse|Briefly scales up and back, drawing the eye.|None.|Pointing out the figure you are talking about.|pulse
Color Pulse|Flashes a colour and returns.|Colour.|Highlighting a row or a figure.|colorpulse
Teeter|Rocks slightly left and right.|None.|A gentle nudge to look at an item.|teeter
Spin|Rotates the object.|Clockwise or anticlockwise, amount.|A dial or arrow pointing to a value.|spin
Grow/Shrink|Makes the object bigger or smaller and keeps it so.|Direction, amount (smaller, larger, custom percent).|Enlarging one figure in a table for focus.|grow
Desaturate|Removes colour, leaving grey.|None.|Greying out points already covered.|desat
Darken|Makes the object darker.|None.|Dimming points already covered.|darken
Lighten|Makes the object lighter.|None.|Dimming background items.|lighten
Transparency|Makes the object see through.|Amount.|Fading out earlier points while keeping them readable.|transp
Object Color|Changes the fill colour.|Colour.|Turning a red risk box green when resolved.|objcolor
Underline|Draws an underline under text.|None.|Pointing to a word or a figure in text.|underline
Bold Flash|Text turns bold briefly.|None.|Quick emphasis on a word.|boldflash
Wave|Letters ripple up in turn.|None.|Informal titles only.|wave
# Exit
Disappear|The object vanishes at once.|By paragraph for text.|Removing a callout before the next point.|out-appear
Fade Out|The object fades away.|As one object, by paragraph.|Clearing a slide in stages.|out-fade
Fly Out|The object slides off the slide.|To bottom, left, right or top.|Sending away an item that has been dealt with.|out-fly
Float Out|The object drifts and fades away.|Float Up, Float Down.|Softer than Fly Out.|out-float
Split Out|The object closes to the centre line.|Horizontal, Vertical.|Closing a banner.|out-split
Wipe Out|The object is wiped away.|Direction.|Removing a line or bar.|out-wipe
Shrink & Turn|The object shrinks while turning.|None.|Informal decks.|out-growturn
Zoom Out|The object shrinks into its centre.|Object Center, Slide Center.|Ending a section.|out-zoom
# Motion Paths
Lines|The object moves along a straight line.|Down, Left, Right, Up; Path locked to the slide or moving with the object; Reverse Path Direction.|Moving a marker along a timeline.|path-line
Arcs|The object moves along a curve.|Down, Left, Right, Up.|A ball arcing to a target in a training slide.|path-arc
Turns|The object moves then turns a corner.|Down, Down Right, Up, Up Right.|Showing a flow that changes direction.|path-turn
Shapes|The object moves around a circle, square, triangle or other shape.|Shape, Reverse.|Showing a cycle, such as the monthly close.|path-loop
Loops|The object makes a loop.|None.|Rare.|path-loop
Custom Path|The object follows a path you draw.|Edit Points.|Moving a marker exactly along a process diagram.|path-turn
# Subtle transitions
Morph|Objects move, resize and recolour smoothly from one slide to the next.|Objects, Words, Characters.|Zooming into part of a chart, moving a highlight, building a diagram in steps. Needs PowerPoint 2019 or Microsoft 365.|t-morph
Fade|The slide fades in, or through black.|Smoothly, Through Black.|The safe default for business presentations.|t-fade
Push|The new slide pushes the old one off.|From bottom, left, right, top.|Moving through a sequence such as quarter by quarter.|t-push
Wipe|The new slide wipes over the old one.|Eight directions.|Section changes.|t-wipe
Split|The new slide opens from the centre or closes in.|Vertical or Horizontal, In or Out.|Opening a new section.|t-split
Reveal|The old slide slides away, revealing the new one.|Smoothly or Through Black, Left or Right.|A gentle move between related slides.|t-reveal
Cut|Instant change, optionally through black.|Through Black.|Same as no transition but can add a black frame.|t-cut
Random Bars|The new slide appears through strips.|Horizontal, Vertical.|Rare.|t-bars
Shape|The new slide is revealed through a growing shape.|Circle, Diamond, Plus, In, Out.|A title slide.|t-shape
Uncover|The old slide slides off to uncover the new one.|Eight directions.|Similar to Reveal.|t-reveal
Cover|The new slide slides on top of the old one.|Eight directions.|Moving to detail slides.|t-push
Flash|A white flash between slides.|None.|Rare, can feel like a camera.|t-flash
# Exciting transitions
Fall Over|The old slide falls away like a card tipping over.|Left, Right.|Informal decks.|t-fall
Drape, Curtains, Wind, Prestige|Theatrical movements of the old slide.|Varies.|Event and awards decks only.|t-split
Fracture, Crush, Peel Off, Page Curl, Airplane, Origami|The old slide breaks, crumples, peels or folds away.|Varies.|Avoid in professional meetings.|t-fall
Dissolve, Checkerboard, Blinds, Clock, Ripple, Honeycomb, Glitter, Vortex, Shred|Pattern based changes.|Varies.|Rarely suitable for client work.|t-fade
Switch, Flip, Gallery, Cube, Doors, Box, Comb|The slide turns, flips or slides like a 3D object.|Left, Right, and others.|A gallery of photos.|t-flip
Zoom|The new slide zooms in from the centre.|In, Out, Zoom and Rotate.|Ending on a key message.|t-zoom
Random|Picks a different transition each time.|None.|Avoid: it looks careless.|t-fade
# Dynamic content transitions
Pan, Ferris Wheel, Conveyor, Rotate, Window, Orbit, Fly Through|The background stays still while the slide content moves.|Direction.|Slides that share the same background, such as a photo series.|t-push
`;

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let LIST;
export function pptEffects() {
  if (LIST) return LIST;
  LIST = [];
  let grp = '';
  for (const line of RAW.split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('# ')) { grp = line.slice(2).trim(); continue; }
    const [name, what, options, when, fx] = line.split('|');
    const kind = /transition/i.test(grp) ? 'Transition' : 'Animation';
    LIST.push({ id: slug(`${kind === 'Transition' ? 't ' : ''}${grp === 'Exit' ? 'exit ' : grp === 'Emphasis' ? 'emph ' : ''}${name}`), name, grp, kind, what, options, when, fx: (fx || '').trim() });
  }
  return LIST;
}
export const EFFECT_GROUPS = () => [...new Set(pptEffects().map((e) => e.grp))];
