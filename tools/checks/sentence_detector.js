// V4.152: class 9 detector - sentences over 22 words (V4.159 age re-pitch: cap upwards, one idea to a sentence, short at tension) in a made story.
// One idea to a sentence. Refrain/chant words stand as written; their carrier
// clauses are separate sentences at source, so no whole-sentence exemption is
// needed in the seven finished adventures. Listener-question paragraphs are
// not story sentences and are skipped.
function sentencesOf(paras) {
  const out = [];
  (paras || []).forEach((p, pi) => {
    if (/^🤔/.test(p)) return;
    String(p).split(/(?<=[.!?])["”']?\s+/).forEach(x => { x = x.trim(); if (x) out.push({ para: pi + 1, text: x, words: (x.match(/[A-Za-z0-9'’-]+/g) || []).length }); });
  });
  return out;
}
function detect(story) { return sentencesOf(story.paras).filter(s => s.words > 22); }
module.exports = { sentencesOf, detect };
