// V4.158: faults2 detector - the remaining structured-42 fault classes:
// returns orphaned after the favourite-part question or standalone before
// home; the Treasure signpost way taken but never travelled; unused
// introduction traits (Bolt clumsy/mend-toys, Wolfy's nose, noisy, waiting -
// false payoffs from a noisy train or a waiting helper no longer count);
// a talking tree / voice before magic or click in the lullaby.
const RETURN_MARKERS = [
  /got overtired and a little bit stubborn/, /made a great noisy cheer/,
  /waited, even though waiting felt much too slow/, /got very silly, giggling/,
  /silver horn glowed softly/, /bunk beds were waiting at home/,
  /red front door would shut softly/, /rolled over for a tummy tickle/,
  /put everything back tidy/, /carried too much at once, and it all wobbled/,
  /counted the stars on the way home/, /mended a loose button/,
  /bumped into a low branch/, /charity-shop toys were waiting/];
const TRAITS = [
  [/could be very noisy/, /made a great noisy cheer/, 'noisy'],
  [/did not like waiting/, /waited, even though waiting/, 'waiting'],
  [/nose that could sniff out anything/, /sniffed the (?:air|pebble|trail)/, 'wolfy-nose'],
  [/mend toys/, /mended .*?(?:toy|button|wheel|strap)/, 'bolt-mend'],
  [/little bit clumsy|rather clumsy/, /bumped into|tripped over|dropped .* and laughed/, 'clumsy']];
function detect(story) {
  const faults = []; const P = story.paras || []; const adv = story.adventure || (story.plan && story.plan.problem);
  if (story.error) faults.push({ cls: 'error', para: 0, detail: String(story.error).slice(0, 120) });
  const fav = P.findIndex(p => /^🤔/.test(p) && /favourite part/.test(p));
  if (fav >= 0) P.forEach((p, i) => {
    if (i > fav && i < P.length - 1 && RETURN_MARKERS.some(re => re.test(p))) // woven into the final home paragraph is homecoming, not orphaned
      faults.push({ cls: 'return-after-favourite', para: i + 1, detail: p.slice(0, 90) });
    // standalone return paragraph between favourite question and home para
    if (i > fav && i < P.length - 1 && !/^🤔/.test(p) && p.split(/[.!?]/).filter(Boolean).length <= 2 && RETURN_MARKERS.some(re => re.test(p)))
      faults.push({ cls: 'return-orphaned', para: i + 1, detail: p.slice(0, 90) });
  });
  if (adv === 'treasure') {
    const si = P.findIndex(p => /One sign said/.test(p));
    if (si < 0) faults.push({ cls: 'treasure-no-signpost', para: 0, detail: '' });
    else if (!/One sign said Treasure\./.test(P[si]) || !/way the clues led/.test(P[si]))
      faults.push({ cls: 'treasure-sign-not-clue-way', para: si + 1, detail: P[si].slice(0, 120) });
  }
  for (const [intro, pay, name] of TRAITS) {
    const i = P.findIndex(p => intro.test(p));
    if (i >= 0 && !P.slice(i + 1).some(p => pay.test(p)))
      faults.push({ cls: 'unused-trait-' + name, para: i + 1, detail: '' });
  }
  if (adv === 'lullaby') P.forEach((p, i) => {
    if (/tree spoke in a gentle voice|It was telling the lost note/.test(p) && !/whispering tree/.test(P.slice(0, i + 1).join(' ')))
      faults.push({ cls: 'talking-tree-before-magic', para: i + 1, detail: p.slice(0, 90) });
  });
  return faults;
}
module.exports = { detect };
