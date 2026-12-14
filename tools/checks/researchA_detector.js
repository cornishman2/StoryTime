// V4.155: research A detector - one fitted failed try before the find/solve
// in each of the seven Little Ones adventures, ending on a paragraph hook,
// plus one earlier honest search-paragraph hook. The try must use the
// adventure's own datum (established before it), must not spend a later
// thing (Sam, the wish jar, a click, a refrain, the goodnight), and the
// hooks must stand in the middle, never in the bedtime close.
const TRY = {
  teddy: /Tiptoe-quiet was the way/,
  treasure: /Too heavy for one/,
  duckling: /Hurrying muddles everything/,
  lullaby: /The last note is a sleepy note/,
  trick: /A bow was not enough|Counting stones was too easy/,
  den: /Wibble, wobble went the den/,
  alien: /Antennae dance/
};
const SOLVE = {
  teddy: /giving (?:Mr Buttons|Ellie) a great big hug/,
  treasure: /pulled it out together/,
  duckling: /had an idea\. "The footprints go this way/,
  lullaby: /cosiest place/,
  trick: /clapped and clapped|stomped and stomped|clap him on|bet you cannot count/,
  den: /fell down flat/,
  alien: /big red button shone/
};
const DATUM = {
  teddy: /tiptoe/i,
  treasure: /felt something hard/,
  duckling: /feather/,
  lullaby: /three notes/,
  trick: /teatime|counted every step home/,
  den: /roof/,
  alien: /antennae wiggled to the song/
};
const HOOK = {
  teddy: /Where had (?:Mr Buttons|Ellie) gone next\?|But who had taken (?:Mr Buttons|Ellie)\?/,
  treasure: /Where would the clue send them\?/,
  duckling: /Would the footprints still be there\?/,
  lullaby: /Where was the last note hiding\?/,
  trick: /But how\?$/,
  den: /Would it stand up tall and strong\?/,
  alien: /Where had it popped to\?/
};
function detect(story) {
  const adv = story.adventure || (story.plan && story.plan.problem);
  if (!TRY[adv]) return [];
  if (story.error) return [{ cls: 'error', para: 0, detail: String(story.error).slice(0, 120) }];
  const paras = story.paras || [], out = [];
  const ti = paras.findIndex(p => TRY[adv].test(p));
  const si = paras.findIndex(p => SOLVE[adv].test(p));
  const hi = paras.findIndex(p => HOOK[adv].test(p.trim()));
  if (ti < 0) out.push({ cls: 'no-failed-try', para: 0, detail: adv });
  else {
    if (paras.filter(p => TRY[adv].test(p)).length > 1)
      out.push({ cls: 'failed-try-twice', para: ti + 1, detail: adv });
    if (si < 0) out.push({ cls: 'no-solve-anchor', para: 0, detail: adv });
    else if (ti > si) out.push({ cls: 'failed-try-after-solve', para: ti + 1, detail: adv + ' solve=' + (si + 1) });
    if (!paras.slice(0, ti).some(p => DATUM[adv].test(p)))
      out.push({ cls: 'failed-try-before-datum', para: ti + 1, detail: adv });
    if (!/\?$/.test(paras[ti].trim()))
      out.push({ cls: 'failed-try-no-hook', para: ti + 1, detail: paras[ti].slice(-60) });
    if (/\bSam\b|wish jar|clicked (?:his|her) fingers|Goodnight|Tiptoe, tiptoe|X marks the spot|Waddle, waddle|Bit by bit, and side|Beep, boop|Croak, croak|La, laa, laaa, soft/.test(paras[ti]))
      out.push({ cls: 'failed-try-spends-later-thing', para: ti + 1, detail: paras[ti].slice(0, 80) });
    if (ti >= paras.length - 5)
      out.push({ cls: 'failed-try-in-close', para: ti + 1, detail: adv });
  }
  if (hi < 0) out.push({ cls: 'no-early-hook', para: 0, detail: adv });
  else {
    if (ti >= 0 && hi > ti) out.push({ cls: 'early-hook-after-try', para: hi + 1, detail: adv });
    if (hi >= paras.length - 5) out.push({ cls: 'early-hook-in-close', para: hi + 1, detail: adv });
    if (/^🤔/.test(paras[hi])) out.push({ cls: 'hook-on-ask', para: hi + 1, detail: adv });
  }
  return out;
}
module.exports = { detect, TRY, SOLVE, DATUM, HOOK };
