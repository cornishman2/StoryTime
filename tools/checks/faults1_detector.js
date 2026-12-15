// V4.154: faults1 detector - five classes from structured test 2 / classes 7-10 final read.
// 1 trait/home returns at the wrong anchor  2 signpost way already toured
// 3 Sam absent at the find/dance  4 Clem talking outside the magic beach (or in beach teddy)
// 5 lead-back to a vehicle never arrived by
const RETURNS = [
  ['stubborn', /got overtired and a little bit stubborn/, 'home'],
  ['cross', /felt cross, just for a minute/, 'setback'],
  ['noisy', /made a great noisy cheer/, 'celeb'],
  ['waiting', /waited, even though waiting felt/, 'search'],
  ['in-charge', /took charge, and everyone listened/, 'search'],
  ['shy', /never stopped talking, quite happily/, 'celeb'],
  ['not-listening', /not listening, looking at something wonderful/, 'tour'],
  ['dawdled', /dawdled behind, looking at everything/, 'tour'],
  ['silly', /got very silly, giggling all the way home/, 'home'],
  ['questions', /asked questions about everything, one after another/, 'tour'],
  ['clouds', /looked up, wondering if the clouds were looking down/, 'home'],
  ['carried', /carried too much at once, and it all wobbled/, 'search'],
  ['wrong-word', /sang one wrong word, very loudly/, 'celeb'],
  ['tidy', /put everything back tidy/, 'celeb'],
  ['towers', /knocked down the sandcastle tower/, 'celeb'],
  ['rainbows', /tiny rainbows sprang up behind/, 'movement'],
  ['horn', /silver horn glowed softly/, 'home'],
  ['wet-nose', /nose was cold and wet/, 'celeb'],
  ['purr', /purred and purred, like a tiny engine/, 'celeb'],
  ['bowtie', /red bow tie sat crooked/, 'celeb'],
  ['dark-eyes', /could see in the dark with her big round eyes/, 'home'],
  ['hat', /tipped her pointy red hat/, 'celeb'],
  ['star-nose', /white star shining on her nose/, 'home'],
  ['currants', /twinkled like currants/, 'celeb'],
  ['sniff', /put his nose down and sniffed/, 'search'],
  ['waggy', /waggy tail wagged and wagged/, 'celeb'],
  ['tummy', /rolled over for a tummy tickle/, 'home'],
  ['smoke', /puffed out little clouds of smoke, warm/, 'celeb'],
  ['ears', /fluffy ears twitched/, 'search'],
  ['carrots', /shared his carrots, as always/, 'celeb'],
  ['curled', /curled up into a tight, prickly ball/, 'home'],
  ['lights', /lights flashed all the colours/, 'celeb'],
  ['count-stars', /counted the stars on the way home/, 'home'],
  ['armour', /armour went clank, clank, clank/, 'movement'],
  ['polite', /was polite to everyone, as always/, 'celeb'],
  ['sparkles', /trail of golden sparkles/, 'movement'],
  ['pickle', /Pickle sat on .* shoulder/, 'celeb'],
  ['bunk', /bunk beds were waiting at home/, 'home'],
  ['red-door', /red front door would shut softly/, 'home'],
  ['charity', /charity-shop toys were waiting/, 'home'],
];
const FIND = /giving Mr Buttons a great big hug|gave (?:him|it|Mr Buttons) back|found Mr Buttons|pulled it out together|wooden chest|Mummy Duck gathered|got your mummy back|last lost note|home again, home we go|den was finished|Bertram bowed|clapped him on|Pling.*blinking home|ship.*blinks back|found the lot/i;
const HOMEWARD = /set off for home|led .* back (?:along|the way|to)|carried (?:them|him|her) (?:slowly )?home|went (?:slowly )?home|Back home\.|Home at last|climbed back (?:onto|into)|motored home|pedalled slowly home|sailed home|chugged home|sat on the magic carpet again|went back indoors|went back through|Finally, .* got home/i;
function phases(paras) {
  const find = paras.findIndex(p => FIND.test(p) && !/^🤔/.test(p));
  let home = paras.findIndex((p, i) => i > Math.max(0, find) && HOMEWARD.test(p) && !/^🤔/.test(p));
  if (home < 0) home = paras.length - 1;
  const tour = paras.findIndex(p => /(First came|showed .* around|showed them|showed .* places)/.test(p) && !/promised to show|had said .* show/.test(p));
  return { find: find < 0 ? Math.floor(paras.length / 2) : find, home, tour };
}
function detectReturns(story) {
  const paras = story.paras || [], { find, home, tour } = phases(paras), out = [];
  paras.forEach((p, i) => {
    if (tour >= 0 && i < tour) return; // the introduction itself may carry the return's words (Sparkle's rainbows); a return stands later
    if (i < 4 && /lived|was a shiny|had a mane/.test(p)) return;
    const hits = RETURNS.filter(([, re]) => re.test(p));
    const journeyHome158 = /carried (?:them|him|her) (?:slowly )?home|all the way home|chugged home|sailed home|motored home|pedalled .* home|went (?:slowly )?home|back through|back along/.test(p); // V4.158: two home returns may share the journey-home paragraph itself (silly giggling and bunk beds waiting both belong to that ride); stacking anywhere else is still the fault
    if (hits.length > 1 && !(journeyHome158 && hits.length === 2 && hits.every(h => h[2] === 'home'))) out.push({ cls: 'return-stacked', para: i + 1, detail: hits.map(h => h[0]).join('+') });
    for (const [name, , zone] of hits) {
      let ok = false;
      const ownPara = p.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/).length <= 2;
      if (/^"?Goodbye,/.test(p)) ok = false; // a goodbye inside the find/solve paragraph (Pling's) is not a goodbye paragraph
      else if (zone === 'tour') ok = i === tour || (ownPara && i === tour + 1) || (tour < 0 && i > 2 && i < find); // no-tour telling: the search carries it
      else if (zone === 'search') ok = i > tour && i < find || (['ears','sniff'].includes(name) && i >= find && i < home); // hero/friend reaction at the find
      else if (zone === 'setback') ok = (i > tour && i <= find && (/gone|empty|Oh no|missing|not there|wasn't there/.test(p) || ownPara)); // no-loss telling: own paragraph before the find, cause stated
      else if (zone === 'celeb') ok = i >= find && i < home; // the find paragraph itself may carry the celebration reaction
      else if (zone === 'home') ok = i >= home || (ownPara && i === paras.length - 2 && i >= home - 1); // V4.158: a home return may weave into the final home paragraph before the goodnight cluster
      else if (zone === 'movement') ok = i > tour && i < home && (/trotted|hurried|followed|led|walked|fluttered|flew|clip-clop/.test(p) || ownPara || i >= find); // a friend's fitted reaction at the find is the same return, honestly placed
      if (!ok) out.push({ cls: 'return-anchor', para: i + 1, detail: name + ':' + zone + ' find=' + (find + 1) + ' home=' + (home + 1) + ' tour=' + (tour + 1) });
    }
  });
  return out;
}
function detectSignpost(story) {
  const paras = story.paras || [], out = [];
  paras.forEach((p, i) => {
    const m = p.match(/One sign said ([^.]+)\. The other sign said ([^.]+)\./);
    if (!m) return;
    [m[1], m[2]].forEach((sign, j) => {
      if (/^(Mr Buttons|Mummy|Lost Note|Treasure|Home)$/.test(sign)) return;
      const low = sign.toLowerCase();
      const toured = paras.slice(0, i).some(q => /(First came|Then came|Last came|showed .* around|showed them|best place for a den)/.test(q) && q.toLowerCase().includes(low));
      if (toured) out.push({ cls: 'sign-toured', para: i + 1, detail: (j ? 'promise:' : 'tonight:') + sign });
      if (j === 1 && paras.slice(i + 1).some(q => !/^🤔/.test(q) && !/signs had swapped round/.test(q) && q.toLowerCase().includes(low))) // V4.159: the swapped-signs paragraph names the promise sign to say it now points wrong; naming is not visiting
        out.push({ cls: 'sign-promise-visited', para: i + 1, detail: sign });
    });
  });
  return out;
}
function detectSam(story) {
  if (story.adventure !== 'teddy') return [];
  const paras = story.paras || [], out = [];
  if (!paras.some(p => /\bSam\b/.test(p))) return [{ cls: 'sam-absent', para: 0, detail: 'no Sam' }];
  const find = paras.findIndex(p => /giving Mr Buttons a great big hug|gave (?:him|it|Mr Buttons) back|Sam gave/.test(p));
  if (find >= 0 && !/\bSam\b/.test(paras[find])) out.push({ cls: 'sam-find', para: find + 1, detail: paras[find].slice(0, 80) });
  const bye = paras.findIndex(p => /"Goodbye, Sam,"/.test(p));
  if (bye < 0) out.push({ cls: 'sam-goodbye', para: 0, detail: 'no goodbye' });
  paras.forEach((p, i) => {
    if (find >= 0 && i > find && (bye < 0 || i < bye) && /\b(danced|dancing)\b/.test(p) && !/\bSam\b/.test(p))
      out.push({ cls: 'sam-dance', para: i + 1, detail: p.slice(0, 80) });
  });
  return out;
}
function detectClem(story) {
  const paras = story.paras || [], text = paras.join(' '), out = [];
  const speaks = paras.some(p => /said Clem|Clem said|Clem showed|Clem led|Clem pointed|Clem counted|Clem taught|Clem fetched|Clem hummed|Clem nodded|Clem smiled|Clem picked|Clem lifted|Clem carried|Clem had (?:a|brought)|Clem took|Clem stopped|Clem looked up/.test(p));
  if (!speaks) return out;
  if (story.adventure === 'teddy' && story.opt && story.opt.place === 'beach')
    out.push({ cls: 'clem-beach-teddy-speaks', para: 0, detail: 'real crab speaks' });
  else if (!/magic beach/.test(text))
    out.push({ cls: 'clem-no-magic-beach', para: 0, detail: story.adventure + '/' + (story.opt || {}).place });
  return out;
}
const VEHICLES = [
  ['rocket', /silver rocket/], ['carpet', /magic carpet/], ['balloon', /hot-air balloon/],
  ['car', /little red car/], ['tractor', /big green tractor/], ['boat', /motor boat|the boat/],
  ['broom', /broomstick/], ['bike', /\bbikes?\b/], ['train', /little station|steam train/],
  ['horse', /Chestnut/], ['plane', /little blue plane/], ['hovercraft', /orange hovercraft/],
  ['submarine', /yellow submarine/],
];
function detectLeadBack(story) {
  const paras = story.paras || [], out = [], trans = story.plan && story.plan.transport;
  paras.forEach((p, i) => {
    if (!/led .* back/.test(p)) return;
    const dest = (p.match(/led [^.]* back [^.]*\./) || [''])[0];
    for (const [veh, re] of VEHICLES) {
      if (re.test(dest) && veh !== trans)
        out.push({ cls: 'leadback-vehicle', para: i + 1, detail: 'to ' + veh + ' came by ' + trans });
    }
  });
  return out;
}
function detect(story) {
  if (story.error) return [{ cls: 'error', para: 0, detail: String(story.error).slice(0, 120) }];
  return [...detectReturns(story), ...detectSignpost(story), ...detectSam(story), ...detectClem(story), ...detectLeadBack(story)];
}
module.exports = { detect, detectReturns, detectSignpost, detectSam, detectClem, detectLeadBack, RETURNS };
