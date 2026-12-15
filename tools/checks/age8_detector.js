// V4.159: age re-pitch jeopardy detector. The junior jeopardy brief as the
// working brief for the main shelf (aim at least 8): want named early in the
// child's terms, personal visible cost, two failed tries each teaching the
// datum, low point shown, grown-up/guide steps back, child turn from
// fair-play clues, humour callback doing plot work at the payoff, four rich
// words repeated in different contexts, signpost-swap only with a grown-up
// after the guide's goodbye with the Home sign true, sentence cap 22 with
// short sentences at the low point, parent note pausing to predict.
const J = {
  teddy: { want: /have to find .* before bedtime/, cost: /tonight will feel all wrong/, second: /followed the footprints the wrong way|looked in every obvious place/, low: /Nobody laughed this time/, callback: /backwards first had taught|not been confusing/, words: ['hushed', 'cherished', 'forlorn', 'confusing'] },
  treasure: { want: /follow every clue properly/, cost: /stayed hidden for another hundred years/, second: /counted the ten steps backwards/, low: /looked like somebody's joke/, callback: /Counting backwards first had taught/, words: ['glimmering', 'keepsake', 'ancient', 'exactly'] },
  duckling: { want: /find her mummy before dark/, cost: /much too small for the dark/, second: /called out loudly/, low: /Complete silence/, callback: /silence after shouting had taught/, words: ['downy', 'rippling', 'trembling', 'silence'] },
  lullaby: { want: /whole song tonight/, cost: /nobody here will sleep properly/, second: /left a gap where the last one belonged/, low: /gap stayed empty/, callback: /empty gap had shown/, words: ['melody', 'drowsy', 'lingering', 'empty'] },
  trick: { want: /get past before dark/, cost: /only way home that we know/, second: /squeeze past quickly/, low: /have to turn back/, callback: /squeeze past had taught/, words: ['patient', 'gleeful', 'immovable', 'watchful'] },
  den: { want: /den we can really sit in/, cost: /pile of pieces again/, second: /biggest crooked pieces up first/, low: /It will never stand/, callback: /Sorting the crooked pieces first/, words: ['sturdy', 'shelter', 'crooked', 'sorted'] },
  alien: { want: /get Pling home tonight/, cost: /she will be stranded here/, second: /searched close by first/, low: /gone for good/, callback: /Searching close by first/, words: ['luminous', 'voyage', 'distant', 'signal'] }
};
const TRY1 = { teddy: /Tiptoe-quiet was the way/, treasure: /Too heavy for one/, duckling: /Hurrying muddles everything/, lullaby: /The last note is a sleepy note/, trick: /A bow was not enough|Counting stones was too easy/, den: /Wibble, wobble went the den/, alien: /Antennae dance/ };
function detect(story) {
  const faults = []; const P = story.paras || []; const adv = story.adventure || (story.plan && story.plan.problem);
  const j = J[adv]; if (!j) return faults;
  if (story.error) faults.push({ cls: 'error', para: 0, detail: String(story.error).slice(0, 120) });
  const idx = re => P.findIndex(p => re.test(p) && !/^🤔/.test(p));
  const wi = idx(j.want), si = idx(j.second), t1 = idx(TRY1[adv]);
  if (wi < 0) faults.push({ cls: 'no-want', para: 0, detail: '' });
  if (idx(j.cost) < 0) faults.push({ cls: 'no-cost', para: 0, detail: '' });
  if (si < 0) faults.push({ cls: 'no-second-try', para: 0, detail: '' });
  else {
    if (wi > si) faults.push({ cls: 'want-after-second-try', para: si + 1, detail: '' });
    if (t1 >= 0 && si > t1) faults.push({ cls: 'second-try-after-first', para: si + 1, detail: '' });
    if (!j.low.test(P[si])) faults.push({ cls: 'no-low-point', para: si + 1, detail: '' });
    if (!/stepped back|That is all I know|Think properly/.test(P[si])) faults.push({ cls: 'no-step-back', para: si + 1, detail: '' });
    if (!/\?$/.test(P[si].trim())) faults.push({ cls: 'second-try-no-hook', para: si + 1, detail: '' });
    const sents = P[si].split(/(?<=[.!?])["']?\s+/).map(x => (x.match(/[A-Za-z0-9'’-]+/g) || []).length);
    if (!sents.some(n => n <= 4)) faults.push({ cls: 'no-short-sentence-at-low-point', para: si + 1, detail: sents.join(',') });
    if (sents.some(n => n > 22)) faults.push({ cls: 'sentence-over-22', para: si + 1, detail: sents.join(',') });
  }
  if (adv === 'treasure' && si >= 0) { const dig = idx(/felt something hard/); if (dig >= 0 && si > dig) faults.push({ cls: 'treasure-second-try-after-dig', para: si + 1, detail: '' }); }
  if (adv === 'den' && si >= 0) { const built = idx(/began with .*for the walls|set the rocks .*in a ring/); if (built >= 0 && si > built) faults.push({ cls: 'den-second-try-after-build', para: si + 1, detail: '' }); }
  if (idx(j.callback) < 0) faults.push({ cls: 'no-callback', para: 0, detail: '' });
  for (const w of j.words) {
    const hits = P.filter(p => new RegExp('\\b' + w + '\\b', 'i').test(p)).length;
    if (hits < 2) faults.push({ cls: 'rich-word-not-repeated-' + w, para: 0, detail: hits + ' paras' });
  }
  const swap = idx(/signs had swapped round/);
  if (swap >= 0) {
    if (!(story.plan && story.plan.papa)) faults.push({ cls: 'swap-without-grown-up', para: swap + 1, detail: '' });
    if (!/Home sign still pointed home/.test(P[swap]) || !/Footprints do not swap/.test(P[swap]))
      faults.push({ cls: 'swap-safe-sign-or-child-turn-missing', para: swap + 1, detail: '' });
    const fav = P.findIndex(p => /^🤔/.test(p) && /favourite part/.test(p));
    if (fav >= 0 && swap > fav) faults.push({ cls: 'swap-after-favourite', para: swap + 1, detail: '' });
  }
  if (story.parentNote && !/predict how it will be solved/.test(story.parentNote))
    faults.push({ cls: 'parent-note-no-predict', para: 0, detail: '' });
  return faults;
}
module.exports = { detect };
