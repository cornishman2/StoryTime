// V4.156: research B detector - two planted rich words per telling in each
// of the seven Little Ones adventures, each introduced in a fitted scene
// (exemplified, never dictionary-defined or bolted on as a word list) and
// repeated in a different context/paragraph, plus one echo line at the
// close mirroring the opening and changed by the adventure. The echo
// stands before the goodnight cluster (cuddle, sleep, whisper frame,
// happily-ever-after, Easy question), the goodnight stays last, and the
// Easy leaving is never explained.
const WORDS = {
  teddy: [
    { word: 'hushed', intro: /Everything was hushed/, repeat: /breathing was hushed/ },
    { word: 'cherished', intro: /was cherished\. Cherished things get cuddled/, repeat: /cherished (?:Mr Buttons|Ellie) was safe again/ }
  ],
  treasure: [
    { word: 'shimmering', intro: /They were shimmering, on and off/, repeat: /golden key was shimmering/ },
  ],
  duckling: [
    { word: 'downy', intro: /downy feathers stood up, soft and fluffy/, repeat: /downy feathers settled flat/ },
    { word: 'rippling', intro: /Behind her, the water was rippling softly/, repeat: /water was still rippling softly/ }
  ],
  lullaby: [
    { word: 'melody', intro: /not a melody yet\. A melody needs its last note/, repeat: /melody was whole, all four notes/ },
    { word: 'drowsy', intro: /Lullaby Bird was drowsy, head nodding/, repeat: /(?:was|were) drowsy too/ }
  ],
  trick: [
    { word: 'patient', intro: /Being patient meant watching, and waiting/, repeat: /exploring had meant being patient/ },
    { word: 'gleeful', intro: /felt gleeful, and grinned and grinned/, repeat: /gleeful feeling stayed with/ }
  ],
  den: [
    { word: 'sturdy', intro: /not sturdy yet\. Sturdy things do not wibble/, repeat: /den was sturdy\. It did not wibble/ },
    { word: 'shelter', intro: /It was a shelter, snug and safe inside/, repeat: /Home was a shelter too/ }
  ],
  alien: [
    { word: 'luminous', intro: /It was luminous, shining all by itself/, repeat: /ship was luminous now/ },
    { word: 'voyage', intro: /voyage home had begun, all the way to her mummy/, repeat: /voyage home had ended safely/ }
  ]
};
const CHANGED = {
  teddy: /exploring had meant tiptoeing and listening/,
  treasure: /exploring had meant pulling together/,
  duckling: /exploring had meant going slowly/,
  lullaby: /exploring had meant listening for the last note/,
  trick: /exploring had meant being patient, then clever/,
  den: /exploring had meant building bit by bit/,
  alien: /exploring had meant catching starlight in a jar/
};
function detect(story) {
  const adv = story.adventure || (story.plan && story.plan.problem);
  if (!WORDS[adv]) return [];
  if (story.error) return [{ cls: 'error', para: 0, detail: String(story.error).slice(0, 120) }];
  const paras = story.paras || [], out = [];
  let li = paras.length - 1;
  while (li > 0 && /^🤔/.test(paras[li])) li--;
  const last = paras[li] || '', opening = paras[0] || '';
  for (const w of WORDS[adv]) {
    const stem = new RegExp('\\b' + w.word + '\\b', 'i');
    const hits = paras.map((p, i) => stem.test(p) ? i : -1).filter(i => i >= 0);
    const ii = paras.findIndex(p => w.intro.test(p));
    const ri = paras.findIndex(p => w.repeat.test(p));
    if (ii < 0) out.push({ cls: 'rich-word-no-intro', para: 0, detail: adv + ' ' + w.word });
    if (ri < 0) out.push({ cls: 'rich-word-no-repeat', para: 0, detail: adv + ' ' + w.word });
    if (ii >= 0 && ri >= 0 && ri <= ii) out.push({ cls: 'rich-word-repeat-not-after-intro', para: ri + 1, detail: adv + ' ' + w.word });
    if (hits.length < 2) out.push({ cls: 'rich-word-not-repeated-in-contexts', para: 0, detail: adv + ' ' + w.word + ' paras=' + hits.length });
    if (ii >= li) out.push({ cls: 'rich-word-intro-in-close', para: ii + 1, detail: adv + ' ' + w.word });
  }
  if (adv === 'treasure') { /* V4.170: Laurence cut the treasure echo and keepsake */ }
  else {
  // Echo: mirrors this telling's opening, changed by this adventure.
  const explore = /loved to explore/.test(opening);
  const echoFirst = explore ? /still loved to explore\./ : /(?:was just the same\.|Home was just the same\.)/;
  const ei = last.search(echoFirst);
  if (ei < 0) out.push({ cls: 'no-echo', para: li + 1, detail: adv + (explore ? ' explore-opening' : ' home-opening') + ' :: ' + last.slice(0, 120) });
  if (!CHANGED[adv].test(last)) out.push({ cls: 'echo-not-changed-by-adventure', para: li + 1, detail: adv });
  if (ei >= 0) {
    const cluster = last.slice(ei).search(/had a warm drink|brushed (?:their|his|her) teeth|goodnight cuddle|goodnight pat|tucked up|snuggled (?:down|into)|jumped into bed|eyes were closed|eyes grew heavy|gave a big yawn|mumbled|murmured|Where did the magic come|fast asleep|fell asleep|almost asleep|Sweet dreams|happily ever after|called an Easy|finger to (?:his|her) lips/);
    const changedAt = last.slice(ei).search(CHANGED[adv]);
    if (cluster >= 0 && changedAt > cluster) out.push({ cls: 'echo-inside-goodnight-cluster', para: li + 1, detail: adv });
    if (/called an Easy/.test(last) && last.indexOf('called an Easy') < ei) out.push({ cls: 'echo-after-easy', para: li + 1, detail: adv });
  }
  }
  if (/Easy (?:means|meant|is called)|called an Easy because/.test(paras.join(' ')))
    out.push({ cls: 'easy-explained', para: li + 1, detail: adv });
  if (!/(Goodnight|Good night|Night night)[^.!]*[.!]?$/.test(last.trim()))
    out.push({ cls: 'goodnight-not-last', para: li + 1, detail: last.slice(-80) });
  const clicks = (paras.join(' ').match(/clicked (?:his|her) fingers/g) || []).length;
  if (story.plan && story.plan.papa && clicks > 1) out.push({ cls: 'click-twice', para: 0, detail: adv });
  if (!story.plan || !story.plan.papa) { /* no grown-up along: no whisper frame owed */ }
  else if (!/Where did the magic come from/.test(paras.join(' ')) && !/called an Easy/.test(paras.join(' ')))
    out.push({ cls: 'whisper-frame-gone', para: li + 1, detail: adv });
  return out;
}
module.exports = { detect, WORDS, CHANGED };
