// V4.153: class 10 detector - subject-verb agreement in a made story.
// The verb fits its subject: she was / they were (clouds trait), plural step
// phrases were (was armfuls, was the best pieces), the palm trees are, one
// bike was locked/leaning, two named children were. False alarms separated:
// Mr Buttons is one bear; "by the monkey trees was an old map" is a sound
// inversion whose subject is the map; "was always/as/downstairs/years old"
// and "are a child's footprints" are not faults. Listener questions skipped.
const PATTERNS = [
  /\{[A-Za-z]+\}/,   // an unresolved token is never story text
  /\b(he|she|it|I) were\b/i,
  /\b(they|we|you) was\b/i,
  /\b(he|she|it) are\b/i,
  /\b(they|we|you) is\b/i,
  /\b(he|she|it) have\b/i,
  /\b(they|we|I) has\b/i,
  /\b(he|she|it) don'?t\b/i,
  /\b(they|we|I) doesn'?t\b/i,
  /\b(everyone|nobody|someone|everybody|somebody|everything|nothing|something) (were|are|have)\b/i,
  /\bwas (armfuls|the best pieces|some (more|pretty) [a-z]+s)\b/i,
  /\bis (armfuls|the best pieces|some (more|pretty) [a-z]+s)\b/i,
  /\b(clouds|stars|notes|steps|signs|trees|birds|ducks|children|friends|things|rocks|sticks|shells|flowers|leaves|waves|lamps|toys|books|bikes|feet|eyes|ears|hands|arms|legs|wings|teeth|gates|doors|keys|footprints|pieces|armfuls|reeds) (is|has)\b/i,
  /\bbike were\b/i,
  /\b[A-Z][a-z]+(?:, [A-Z][a-z]+)* and [A-Z][a-z]+ (was|is|has|does)\b/,
  /\bthere (was|is) (some (more|pretty|big|tiny) [a-z]+s|armfuls|the best pieces)\b/i,
];
function detect(story) {
  const out = [];
  (story.paras || []).forEach((p, pi) => {
    if (/^🤔/.test(p)) return;
    for (const re of PATTERNS) {
      const m = String(p).match(re);
      if (m) out.push({ para: pi + 1, text: m[0], context: p.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60) });
    }
  });
  return out;
}
module.exports = { detect, PATTERNS };
