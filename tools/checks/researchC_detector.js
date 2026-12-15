// V4.157: research C detector + grading pass - length watch, read-aloud
// grading, and the parent note's tomorrow prompt (child-writing research
// 2026-12-14, suggestions 3, 5 and 7, Laurence approved automatic
// implementation).
//
// This is a tool for grading, not a story-shortening machine. Quality
// before length stands: length and scene size raise FLAGS for the grader
// to judge ("does this scene do a job?"), never faults, and nothing here
// cuts a story by force. FAULTS are only the hard read-aloud breaks a
// telling must never carry: a sentence over 22 words (breath; V4.159 cap re-pitched upwards for age 8), a
// tongue-twister cluster, a stumble repeat, a duplicated (jobless) scene,
// a flat sentence-length variation, the goodnight not last, and a parent
// note that is missing its tomorrow prompt, mentions an Easy, or has
// leaked into the story paragraphs.
//
// grade(story) returns the numbers a grader reads beside CLEAN/DELIGHT:
// words, paragraphs, sentences, mean/sd sentence length, short-sentence
// share, first and last lines, closing mean against body mean (the close
// should slow), plus flags and faults. detect(story) returns faults only,
// in the shape the other detectors use. Attach story.parentNote (the
// render-computed note) to have the note checked; without it the note
// checks rest, since the note is never stored in the story.
const SEVEN = ['teddy', 'treasure', 'duckling', 'lullaby', 'trick', 'den', 'alien'];
const STOP = new Set('the and was were with then they them that this from into over under she he her his had has have been would could there their what when where which while about after before'.split(' '));
const STUMBLE = new Set(['the', 'and', 'to', 'of', 'a', 'an', 'in', 'is', 'it']);
const CLUSTER = /^(sh|ch|th|st|sp|sk|sc|sl|sm|sn|sw|tr|dr|br|cr|fr|gr|pr|cl|fl|gl|pl|bl)/;
const ACTION = /\b(went|came|said|asked|looked|ran|walked|found|saw|heard|took|gave|put|opened|climbed|jumped|laughed|smiled|called|sang|danced|pulled|pushed|carried|followed|stopped|started|turned|pointed|nodded|waved|hugged|kissed|listened|waited|watched|helped|made|built|dug|swam|flew|rode|drove|sat|stood|lay|slept|woke|ate|drank|played|searched|tiptoed|whispered|shouted|cried|grinned|bowed|clapped|stomped|counted|guessed|remembered|wondered|thought|knew|felt|loved|wanted|needed|tried|kept|held|left|arrived|reached|passed|crossed|entered|began|finished|showed|told|answered|replied|promised|thanked|welcomed|gathered|settled|curled|tucked|brushed|zoomed|sailed|trotted|cantered|waddled|hopped|skipped|marched|crept|peeked|spotted|noticed)\b/i;

const words = s => (String(s || '').match(/[A-Za-z0-9'’-]+/g) || []);
function sentences(paras) {
  const out = [];
  paras.forEach((p, pi) => {
    if (/^🤔/.test(p)) return;
    const safe = p.replace(/\b(Mr|Mrs|Ms|Dr|St)\./g, '$1\u0001');
    for (const x of (safe.match(/[^.!?]+[.!?]+["'”]?/g) || [safe])) out.push({ text: x.replace(/\u0001/g, '.').trim(), para: pi + 1 });
  });
  return out;
}

function grade(story) {
  const adv = story.adventure || (story.plan && story.plan.problem);
  const paras = (story.paras || []).filter(p => !/^🤔/.test(p));
  const sents = sentences(story.paras || []);
  const lens = sents.map(s => words(s.text).length);
  const totalWords = words(paras.join(' ')).length;
  const mean = lens.length ? lens.reduce((a, b) => a + b, 0) / lens.length : 0;
  const sd = lens.length ? Math.sqrt(lens.reduce((a, b) => a + (b - mean) ** 2, 0) / lens.length) : 0;
  const close = lens.slice(-5);
  const closeMean = close.length ? close.reduce((a, b) => a + b, 0) / close.length : 0;
  const flags = [], faults = [];
  const flag = (cls, para, detail) => flags.push({ cls, para, detail });
  const fault = (cls, para, detail) => faults.push({ cls, para, detail });
  if (story.error) fault('error', 0, String(story.error).slice(0, 120));

  // --- length watch: flags only, quality before length ---
  if (totalWords > 1900) flag('length-strong', 0, totalWords + ' words: every scene must earn its place');
  else if (totalWords > 1700) flag('length', 0, totalWords + ' words: check for a scene doing no job');
  if (paras.length > 34) flag('length-paras', 0, paras.length + ' paragraphs');
  paras.forEach((p, i) => {
    const w = words(p).length;
    if (w > 200) flag('jobless-scene?', i + 1, w + '-word paragraph: does it all do a job?');
    else if (w > 60 && !/["?]/.test(p) && !ACTION.test(p)) flag('jobless-scene?', i + 1, w + ' words, no speech and no action: does it do a job?');
  });
  // a duplicated scene is jobless by construction: fault
  const sets = paras.map(p => new Set(words(p).map(y => y.toLowerCase()).filter(y => y.length > 3 && !STOP.has(y))));
  for (let i = 0; i < paras.length; i++) for (let j = i + 1; j < paras.length; j++) {
    const a = sets[i], b = sets[j];
    if (a.size < 15 || b.size < 15) continue;
    let inter = 0; for (const y of a) if (b.has(y)) inter++;
    if (inter / (a.size + b.size - inter) > 0.55) fault('jobless-duplicate', j + 1, 'paragraph repeats paragraph ' + (i + 1));
  }

  // --- read-aloud: breath, variation, first/last, slowing close, stumbles ---
  let breathRun = 0, breathCount = 0;
  sents.forEach((s, i) => {
    const n = lens[i], ws = words(s.text).map(y => y.toLowerCase());
    if (n > 22) fault('breath-over22', s.para, n + ' words: ' + s.text.slice(0, 90));
    if (n >= 15 && !/[,;:—]/.test(s.text)) { breathCount++; breathRun++; if (breathRun === 2) flag('breath', s.para, 'two long sentences with no pause in a row'); }
    else breathRun = 0;
    for (let k = 1; k < ws.length; k++)
      if (ws[k] === ws[k - 1] && STUMBLE.has(ws[k])) fault('stumble-repeat', s.para, '"' + ws[k] + ' ' + ws[k] + '": ' + s.text.slice(0, 90));
    // distinct words only: clip, clop, clip, clop is a sound effect a
    // child joins in with, not a tongue-twister
    const cl = {};
    for (const y of new Set(ws)) { if (y.length < 4 || STOP.has(y)) continue; const m = y.match(CLUSTER); if (m) cl[m[1]] = (cl[m[1]] || 0) + 1; }
    const cmax = Math.max(0, ...Object.values(cl));
    // dense in a short window is what trips a tired reader; spread over a
    // whole sentence, four is ordinary alliteration and stays unflagged
    let dense = 0;
    for (let a = 0; a < ws.length; a++) { const wcl = {}; for (const y of new Set(ws.slice(a, a + 9))) { if (y.length < 4 || STOP.has(y)) continue; const m = y.match(CLUSTER); if (m) wcl[m[1]] = (wcl[m[1]] || 0) + 1; } dense = Math.max(dense, ...Object.values(wcl), 0); }
    if (cmax >= 5) fault('tongue-twister', s.para, cmax + ' same-cluster words: ' + s.text.slice(0, 90));
    else if (dense >= 4) flag('tongue-twister?', s.para, '4 same-cluster words close together, read it aloud: ' + s.text.slice(0, 90));
  });
  if (breathCount >= 3) flag('breath', 0, breathCount + ' long sentences with no pause punctuation');
  if (sd < 2.0) fault('flat-variation', 0, 'sentence-length sd ' + sd.toFixed(2));
  else if (sd < 2.85) flag('flat-variation?', 0, 'sentence-length sd ' + sd.toFixed(2) + ': pace may plod');
  let run = 1, maxRun = 1;
  for (let i = 1; i < lens.length; i++) { run = Math.abs(lens[i] - lens[i - 1]) <= 1 ? run + 1 : 1; maxRun = Math.max(maxRun, run); }
  if (maxRun >= 11) flag('flat-variation?', 0, maxRun + ' sentences in a row within a word of the same length');
  for (let i = 0; i + 20 <= lens.length; i++)
    if (!lens.slice(i, i + 20).some(n => n <= 5)) { flag('no-short-sentence', 0, '20 sentences with none short: no place to breathe or land'); break; }
  const first = sents[0] ? sents[0].text : '', lastPara = paras[paras.length - 1] || '';
  if (lens[0] > 15) flag('first-line', 1, lens[0] + ' words: ' + first.slice(0, 90));
  if (!/(Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?$/.test(lastPara.trim()))
    fault('goodnight-not-last', paras.length, lastPara.slice(-90));
  if (closeMean > mean + 1.5) flag('close-not-slowing', paras.length, 'closing mean ' + closeMean.toFixed(1) + ' against body ' + mean.toFixed(1));

  // --- parent note: tomorrow prompt, grown-up eyes only, Easy never ---
  if ('parentNote' in story && SEVEN.includes(adv)) {
    const note = story.parentNote || '';
    if (!note) fault('parent-note-missing', 0, 'no parent note for ' + adv);
    else {
      if (!/Save questions for tomorrow\. If you read it again then, ask: "/.test(note))
        fault('parent-note-no-tomorrow', 0, note.slice(0, 120));
      if (/\bEasy\b/.test(note)) fault('parent-note-easy', 0, 'the note mentions an Easy');
      const q = (note.match(/ask: "([^"]+)"/) || [])[1];
      if (q && paras.join(' ').includes(q)) fault('parent-note-leaked', 0, 'tomorrow prompt stands in the story paragraphs');
      if (/Save questions for tomorrow/.test(paras.join(' '))) fault('parent-note-leaked', 0, 'note wording stands in the story paragraphs');
    }
  }

  return {
    adventure: adv, words: totalWords, paras: paras.length, sentences: lens.length,
    mean: +mean.toFixed(2), sd: +sd.toFixed(2),
    shortShare: lens.length ? +(lens.filter(n => n <= 5).length / lens.length).toFixed(2) : 0,
    firstLine: first, firstWords: lens[0] || 0,
    lastLine: (lastPara.match(/[^.!?]+[.!?]+["'”]?$/g) || [lastPara]).pop().trim(),
    closeMean: +closeMean.toFixed(2), flags, faults
  };
}

function detect(story) { return grade(story).faults; }

function formatGrade(story) {
  const g = grade(story);
  const lines = [
    'LENGTH/READ-ALOUD: ' + g.words + ' words, ' + g.paras + ' paragraphs, ' + g.sentences +
    ' sentences; sentence mean ' + g.mean + ', sd ' + g.sd + ', short share ' + g.shortShare +
    '; first line ' + g.firstWords + ' words; closing mean ' + g.closeMean + ' (body ' + g.mean + '); last line "' + g.lastLine + '"'
  ];
  for (const f of g.flags) lines.push('  WATCH ' + f.cls + (f.para ? ' p' + f.para : '') + ': ' + f.detail);
  for (const f of g.faults) lines.push('  FAULT ' + f.cls + (f.para ? ' p' + f.para : '') + ': ' + f.detail);
  if (!g.flags.length && !g.faults.length) lines.push('  no length or read-aloud flags');
  return lines.join('\n');
}

module.exports = { detect, grade, formatGrade };
