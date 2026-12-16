'use strict';
const APP_VERSION = '4.182';
// ---------------------------------------------------------------------
// Story modes. Only the main shelf is switched on (V4.160 age re-pitch: aim at least 8, younger bright readers welcome; the label says so plainly). Each mode has its own kit,
// its own classic shelf and its own rules, so a later mode can never make
// the main shelf stories any less gentle.
// ---------------------------------------------------------------------
const MODES = {
    little: { label: 'Bedtime Adventures', ages: '6 to 8 and up', emoji: '🧭', on: true, kit: KIT_LITTLE, classics: CLASSICS_LITTLE },   // V4.160: the main shelf re-pitched to aim at least 8 (Laurence, 2026-12-14); internal key stays 'little' so saved families, stories and settings carry over untouched
    junior: { label: 'Juniors', ages: '9 to 12', emoji: '🗺️', on: false },
    teen:   { label: 'Teens & Adults', ages: '13+', emoji: '📚', on: false }
};
const LENGTHS = { tiny: { label: 'Very short', emoji: '⭐', n: 1 }, short: { label: 'Short', emoji: '🌙', n: 1 }, medium: { label: 'Medium', emoji: '🌙🌙', n: 2 }, long: { label: 'Long', emoji: '🌙🌙🌙', n: 3 } };
const CHILD_COLOURS = ['#ff9db3', '#8ee0c1', '#9fc2ff', '#ffd27a', '#d3a6ff', '#ffb38a'];

// ---------------------------------------------------------------------
// Storage: everything stays on this phone, unless a grown-up chooses to
// send a story to someone.
// ---------------------------------------------------------------------
const LS = {
    get(k, d) { try { const v = localStorage.getItem('st_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('st_' + k, JSON.stringify(v)); if (['saved', 'settings', 'folders', 'tonight'].includes(k)) localStorage.setItem('st_mirror_' + k, JSON.stringify(v)); } catch (e) { toast('The phone is out of space'); } }
};
// V4.108: small data carries a second copy in localStorage (as Detekta's digs do). If the
// first copy is ever cleared or damaged, the mirror puts the family back before anything reads it.
try { ['settings', 'saved', 'folders', 'tonight'].forEach(k => { let ok = false; try { ok = localStorage.getItem('st_' + k) != null && JSON.parse(localStorage.getItem('st_' + k)) != null; } catch (e) {} if (!ok && localStorage.getItem('st_mirror_' + k) != null) localStorage.setItem('st_' + k, localStorage.getItem('st_mirror_' + k)); }); } catch (e) {}
const DEFAULTS = { mode: 'little', children: [], useName: true, voice: '', rate: 0.85, fontSize: 21, reader: '', papa: { name: '', pron: 'he' } };
let S = Object.assign({}, DEFAULTS, LS.get('settings', {}));
delete S.papaJoke; (S.children || []).forEach(c => delete c.joke);   // V4.84: the bit fat joke is retired everywhere (Laurence's ruling, 2026-12-09) - a family's saved joke switch is dropped on load and never read again; their World is otherwise untouched
const newId = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
// Settings from V0.1 to V0.3 had one child: turn that into the first child.
if (S.childName != null) {
    if (S.childName.trim()) S.children = [{ id: newId('k'), name: S.childName.trim(), pron: S.childPron || 'she', pet: S.pet || { name: '', kind: 'puppy', pron: 'he' }, limit: S.limit || 0 }];
    delete S.childName; delete S.childPron; delete S.pet; delete S.limit;
}
let _setHash = ''; function saveSettings() { syncPapa(); LS.set('settings', S); try { const h = bkHash(JSON.stringify(S)); if (_setHash && h !== _setHash) { bkLog('Settings', '', '', (S.children || []).length + ' people', '', 'changed'); bkCopySoon(); } _setHash = h; } catch (e) {} }
/** V3.25: the grown-up who comes along on the children's adventures is one of the People (a grown-up, ticked "comes along").
    S.papa is that person (the same object), so the story engine reads them as before. */
const kidsList = () => S.children.filter(c => !(c.along && c.adult));   // the people who can listen and be heroes: everyone except the grown-up who comes along
const papaPerson = () => S.children.find(c => c.along && c.adult && String(c.name || '').trim()) || null;
function syncPapa() { if (!S.papaMerged) return; const g = papaPerson(); S.papa = g || { name: '', pron: 'he' }; }
/** V4.117: a grown-up may carry their own magic kind on their person record (magic: 'witch' |
 * 'wizard' | 'fairy') - Laurence's direction for Gina, who is suspected of being a witch. The
 * general rule stands untouched: with no kind recorded, a grown-up who is she is a Fairy (his
 * ruling, not a white witch) and one who is he is a Wizard. The introduction, the whispered
 * ending and the den hat letter all read this one fitting, so the three can never disagree. */
const papaMagicKind = papa => { const m = papa && String(papa.magic || '').trim().toLowerCase();
    return m === 'witch' ? 'Witch' : m === 'wizard' ? 'Wizard' : m === 'fairy' ? 'Fairy' : (papa && papa.pron === 'she' ? 'Fairy' : 'Wizard'); };
function newGrownUp(name, pron) { return { id: newId('k'), name, pron: pron || 'he', age: 'adult', adult: true, picture: { ageBand: 'grownup', height: 'middle', clothesStyle: 'casual', colours: '', hairColour: '', hairStyle: 'wavy', hairLength: 'middle' }, pet: { name: '', kind: 'puppy', pron: 'he' }, limit: 0, powers: [], friends: [], pics: [] }; }
/** V3.25: once, the old separate grown-up (S.papa, from the More card) becomes a person in World. Nothing is lost: name, he/she, looks and traits all move. */
function migratePapa() {
    if (S.papaMerged) return;
    const P = S.papa || {}, nm = String(P.name || '').trim();
    if (nm) {
        let g = S.children.find(c => c.adult && String(c.name || '').trim().toLowerCase() === nm.toLowerCase());
        if (!g) { g = newGrownUp(cap(nm), P.pron); S.children.push(g); }
        Object.keys(P).forEach(k => { if (!['name', 'id', 'joke'].includes(k) && P[k] != null && P[k] !== '' && !(Array.isArray(P[k]) && !P[k].length)) g[k] = P[k]; });   // the More card's settings win
        S.children.forEach(c => { c.along = c === g; });
    }
    S.papaMerged = true;
}
let saved = LS.get('saved', []);           // [{id,title,emoji,paras,kind,child,time,voice?}]
let recent = LS.get('recent', []);         // last stories told, for "don't tell again"
let hidden = LS.get('hidden', { segs: [], classics: [] });
let usedSegs = LS.get('used', []);         // recently used kit pieces, so stories vary
let tonight = LS.get('tonight', {});       // childId -> id of a story a grown-up has got ready
let activeIds = [];                        // who's listening right now (one or more children)
let starId = null;                         // which of them the story is about
let whoPicks = [];                         // ticks on the "Who's listening?" screen
const childById = id => S.children.find(c => c.id === id) || null;
const listeners = () => activeIds.map(childById).filter(Boolean);
const child = () => (activeIds.includes(starId) && childById(starId)) || listeners()[0] || null;   // the star of the story
const andList = a => a.length < 2 ? (a[0] || '') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const listenerNames = () => andList(listeners().map(c => c.name));

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const cleanName = v => v.replace(/[^\p{L} '\-]/gu, '');
function toast(msg) { const t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2400); }

// ---------------------------------------------------------------------
// Voice recordings live in the phone's own database (IndexedDB), one
// short recording per paragraph. Key: storyId|paragraph (-1 = title).
// ---------------------------------------------------------------------
let _db = null;
function db() {
    if (_db) return Promise.resolve(_db);
    return new Promise((res, rej) => { const r = indexedDB.open('storytime', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('audio');
        r.onsuccess = () => { _db = r.result; res(_db); }; r.onerror = () => rej(r.error); });
}
async function audioPut(key, blob) { const d = await db(); return new Promise((res, rej) => { const t = d.transaction('audio', 'readwrite'); t.objectStore('audio').put(blob, key); t.oncomplete = res; t.onerror = () => rej(t.error); }); }
async function audioGet(key) { const d = await db(); return new Promise(res => { const r = d.transaction('audio').objectStore('audio').get(key); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); }
async function audioDeleteStory(id) {
    const d = await db(); return new Promise(res => { const t = d.transaction('audio', 'readwrite'), s = t.objectStore('audio');
        s.openCursor(IDBKeyRange.bound(id + '|', id + '|￿')).onsuccess = e => { const c = e.target.result; if (c) { c.delete(); c.continue(); } };
        t.oncomplete = res; t.onerror = res; });
}
async function audioCopyStory(fromId, toId) {
    const d = await db(); const keys = await new Promise(res => { const out = []; const r = d.transaction('audio').objectStore('audio').openCursor(IDBKeyRange.bound(fromId + '|', fromId + '|￿'));
        r.onsuccess = e => { const c = e.target.result; if (c) { out.push([c.key, c.value]); c.continue(); } else res(out); }; r.onerror = () => res(out); });
    for (const [k, v] of keys) await audioPut(toId + '|' + k.split('|')[1], v);
}

// ---------------------------------------------------------------------
// Stories per night, per child. A "night" runs from midday to midday,
// so a story at 7pm and one at 6am count as the same night.
// ---------------------------------------------------------------------
function nightKey() { const d = new Date(Date.now() - 12 * 3600000); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function toldTonight(id) { const t = LS.get('told', {}); return t.night === nightKey() ? ((t.counts || {})[id || 'x'] || 0) : 0; }
function countStory() { const t = LS.get('told', {}); const counts = t.night === nightKey() ? (t.counts || {}) : {}; (activeIds.length ? activeIds : ['x']).forEach(k => { counts[k] = (counts[k] || 0) + 1; }); LS.set('told', { night: nightKey(), counts }); }
function limitReached() { return listeners().some(c => c.limit > 0 && toldTonight(c.id) >= c.limit); }

// ---------------------------------------------------------------------
// The story builder: picks pieces from the kit and joins them.
// ---------------------------------------------------------------------
// =====================================================================
// V0.11: WHO the story is about. People (children, and their real friends) can be
// joint heroes, up to three, and are treated equally. The six storybook characters
// are heroes on their own.
// =====================================================================
const MAX_HEROES = 4;
/* V4.87 — Laurence's cast rules, one source of truth for the picker, Surprise and the engine:
   at most THREE people in a story (children + real friends + the grown-up);
   ONE companion (a magical friend, or one storybook character who comes along) and the grown-up trade off —
   if a companion comes, the grown-up stays home; ONE helper (the guide who lives in the place, chosen by the
   engine, never by the family); ONE baddy, and only where the place allows one. Characters that cannot be
   chosen are greyed out in Make with the reason in plain words — never silently removed. */
const MAX_PEOPLE = 3;
function charKindOf(id) {   // the kind of a storybook-character hero id (kit hero, char:, or a family's own character)
    const k = MODES[S.mode].kit;
    if (k.heroKind && k.heroKind[id]) return k.heroKind[id];
    const H = heroesAll()[id]; if (H && H.heroKind) return H.heroKind;
    if (id.startsWith('char:')) { const c = charsAll().find(x => 'char:' + x.id === id); if (c) return (ctype(c) || {}).heroKind || ''; }
    return '';
}
function castInfo(c) {   // what a choice's cast actually is, under the story rules (mirrors storyHeroes/friendList)
    const fl = friendList(), pl = peopleList(), HA = heroesAll();
    const heroes = (c.heroes || []).filter(id => pl[id] || HA[id]);   // people live in peopleList, storybook heroes in heroesAll
    const people = heroes.filter(id => pl[id]);
    const chars = heroes.filter(id => !pl[id]);
    const friend = (c.friend && fl[c.friend]) ? c.friend : null;
    const travelling = friend && !friend.startsWith('char:') ? friend : null;   // V3.98: a char: friend does not travel
    const palFriend = travelling && travelling.startsWith('pal:') ? travelling : null;   // a real friend is a person
    const magicFriend = travelling && !palFriend ? travelling : null;
    const hasPeople = people.length > 0;
    const joining = hasPeople ? chars.filter(id => charKindOf(id) !== 'animal') : [];   // V3.97: animal characters never join a child
    const companion = magicFriend || (joining.length ? joining[0] : null);
    const humans = people.length + (palFriend ? 1 : 0) + (c.papa ? 1 : 0);
    return { heroes, people, chars, friend, palFriend, magicFriend, joining, companion, humans };
}
function legalCast(c) {   // the nearest legal version of a choice: what Make shows, and all the engine will build
    const out = Object.assign({}, c);
    const info = castInfo(out);
    out.heroes = info.heroes.slice();
    if (info.friend !== out.friend) out.friend = info.friend;
    if (info.magicFriend && info.joining.length) out.heroes = out.heroes.filter(id => !info.chars.includes(id));   // one companion only: the friend wins
    else if (info.joining.length > 1) { const keep = info.joining[0]; out.heroes = out.heroes.filter(id => !info.chars.includes(id) || id === keep); }
    if (castInfo(out).companion) out.papa = false;   // a companion comes: the grown-up stays home
    let ci = castInfo(out);
    while (ci.humans > MAX_PEOPLE && out.papa) { out.papa = false; ci = castInfo(out); }   // the grown-up steps back first
    while (ci.humans > MAX_PEOPLE && ci.people.length) { const drop = ci.people[ci.people.length - 1]; out.heroes = out.heroes.filter(id => id !== drop); ci = castInfo(out); }
    if (out.place && out.naughty && out.naughty !== 'none' && !baddyFits(out.naughty, out.place)) out.naughty = 'none';   // a baddy only where such a creature is native (V4.88: the positive list, one rule for all)
    if (out.keeper && !keepersFor(out.place).some(k => k.key === out.keeper)) out.keeper = null;   // V4.88: a chosen gatekeeper must belong to the place
    if (out.problem && out.problem !== 'treasure' && out.object) out.object = null;   // V4.88: a saved magic object for any other adventure migrates to None (the object is the Treasure Hunt's alone)
    if (out.place && out.transport && !vehicleFits(out.transport, out.place)) out.transport = null;   // a vehicle only where it can go
    return out;
}
const GROUND_VEHICLES = ['car', 'bike', 'train', 'horse', 'tractor', 'boat', 'hovercraft', 'submarine'];
function vehicleFits(k, place) {   // mirrors the engine: would this vehicle be kept for this place?
    if (!place || !k) return true;
    const T = MODES[S.mode].kit.transport[k]; if (!T) return true;
    if (T.gate) return !!keeperFor(place);
    if (k === 'rocket') return (T.natural || []).includes(place);
    if (GROUND_VEHICLES.includes(k)) return place === 'sea' || (T.natural || []).includes(place);
    return true;
}
// ---------------------------------------------------------------------
// V0.12: your own characters (set in Grown-ups). Kind ones can be heroes, friends, and the helper where they live.
// Spellbound ones are the Naughty one, until kindness breaks the spell.
// ---------------------------------------------------------------------
function charsAll() {
    const kit = MODES[S.mode].kit;
    if (!Array.isArray(S.chars)) { S.chars = JSON.parse(JSON.stringify(kit.startChars || [])); S.migr13 = S.migr15 = S.migr20 = true; saveSettings(); }
    if (!S.migr13) {   // V0.13: the giant is Rumble (Grumble is his brother), and Mr Spider lives in the tunnel to Fairyland
        const g = S.chars.find(c => c.id === 'c_grumble'); if (g && g.name === 'Grumble') { g.name = 'Rumble'; g.quirk = String(g.quirk || '').replace('grumbles', 'rumbles'); }
        if (!S.chars.some(c => c.id === 'c_grumble2')) S.chars.splice(1, 0, JSON.parse(JSON.stringify(kit.startChars[1])));
        const sp = S.chars.find(c => c.id === 'c_spider'); if (sp && sp.place === 'forest') { sp.place = 'fairyland'; sp.house = kit.startChars[2].house; }
        S.migr13 = true; saveSettings();
    }
    if (!S.migr20) { kit.startChars.forEach(d => { const c = S.chars.find(x => x.id === d.id); if (c && !c.look) c.look = d.look; }); S.migr20 = true; saveSettings(); }
    if (!S.migr15) { const sp = S.chars.find(c => c.id === 'c_spider'); if (sp && sp.place === 'fairyland') sp.gate = true; S.migr15 = true; saveSettings(); }
    return S.chars.filter(c => c.name && c.name.trim() && kit.charTypes && kit.charTypes[c.type] && kit.places[c.place]);
}
const ROLE_TOK = { hero: ['Name', 'he', 'him', 'his', 'He', 'His'], friend: ['friend', 'fhe', 'fhim', 'fhis', 'FHe', 'FHis'], naughty: ['naughty', 'nhe', 'nhim', 'nhis', 'NHe', 'NHis'] };
function asRole(t, role) { const r = ROLE_TOK[role]; return t.replace(/\{X\}/g, '{' + r[0] + '}').replace(/\{xhe\}/g, '{' + r[1] + '}').replace(/\{xhim\}/g, '{' + r[2] + '}').replace(/\{xhis\}/g, '{' + r[3] + '}').replace(/\{XHe\}/g, '{' + r[4] + '}').replace(/\{XHis\}/g, '{' + r[5] + '}'); }
function ctype(c) {
    const T = MODES[S.mode].kit.charTypes[c.type] || MODES[S.mode].kit.charTypes.giant;
    if (c.type !== 'animal') return T;
    const sp = String(c.species || '').replace(/[{}<>]/g, '').trim().toLowerCase() || 'badger', fix = v => typeof v === 'string' ? v.replace(/\{species\}/g, sp) : Array.isArray(v) ? v.map(fix) : v;
    return Object.fromEntries(Object.entries(T).map(([k, v]) => [k, fix(v)]));
}
/** A character's Character (mood), Appearance and Best thing: what a grown-up chose, or the defaults. */
function traitsFor(kind, key, obj) {
    const D = MODES[S.mode].kit.traitDefaults || {}, m = kind === 'char' ? obj : ((S.charMods || {})[kind + ':' + key] || {});
    const d = kind === 'char' ? (D.type || {})[obj.type] || {} : (D[kind] || {})[key] || {};
    return { mood: m.mood || d.mood || '', best: m.best || d.best || '', looks: (m.looks && m.looks.length ? m.looks : d.looks || []), chosenLooks: m.looks || [] };
}
function looksWords(looks) {
    const O = MODES[S.mode].kit.looksOpts || {}, L = (looks || []).map(k => O[k]).filter(Boolean);
    return { adj: L.filter(o => o.adj).map(o => o.adj), withs: L.filter(o => o.with).map(o => o.with), colour: (L.find(o => o.colour) || {}).colour };
}
function looksLine(name, looks) {
    const w = looksWords(looks); if (!w.adj.length && !w.withs.length && !w.colour) return '';
    if (w.adj.length) return `${name} was ${andList(w.adj)}${w.withs.length ? ', with ' + andList(w.withs) : ''}${w.colour ? ', and always wore ' + w.colour : ''}.`;
    if (w.withs.length) return `${name} had ${andList(w.withs)}${w.colour ? ', and always wore ' + w.colour : ''}.`;
    return `${name} always wore ${w.colour}.`;
}
function looksPhrase(looks) { const w = looksWords(looks); return [...w.adj, ...w.withs.map(x => 'with ' + x), w.colour ? 'wearing ' + w.colour : ''].filter(Boolean).join(', '); }
/** A line about one character: {X} is them, {xhe} {xhim} {xhis} {XHe} their pronouns. */
function charLine(t, name, pron) { const he = pron === 'he'; return t.replace(/\{X\}/g, name).replace(/\{xhe\}/g, he ? 'he' : 'she').replace(/\{xhim\}/g, he ? 'him' : 'her').replace(/\{xhis\}/g, he ? 'his' : 'her').replace(/\{XHe\}/g, he ? 'He' : 'She'); }
const charHome = c => { const kit = MODES[S.mode].kit, T = ctype(c); return (String(c.house || '').trim() || T.house) + ' ' + kit.places[c.place].inPlace; };
// V1.08: a character's special thing, told in the past tense like the rest of the story ("rumbles when he is hungry" becomes "rumbled when he was hungry")
const PAST = { shakes: 'shook', makes: 'made', takes: 'took', gives: 'gave', goes: 'went', comes: 'came', knows: 'knew', sings: 'sang', flies: 'flew', eats: 'ate', is: 'was', are: 'were', has: 'had', have: 'had', can: 'could', will: 'would', does: 'did', "isn't": "wasn't", "aren't": "weren't", "can't": "couldn't", "doesn't": "didn't", "won't": "wouldn't", "don't": "didn't",
    goes: 'went', says: 'said', makes: 'made', gets: 'got', sings: 'sang', eats: 'ate', runs: 'ran', knows: 'knew', sleeps: 'slept', keeps: 'kept', thinks: 'thought', gives: 'gave', finds: 'found', tells: 'told', sees: 'saw', comes: 'came', swims: 'swam', flies: 'flew', wears: 'wore', brings: 'brought', hides: 'hid', feels: 'felt', holds: 'held', forgets: 'forgot', falls: 'fell', buys: 'bought', builds: 'built', sits: 'sat', stands: 'stood', wins: 'won', loses: 'lost', drinks: 'drank', draws: 'drew', writes: 'wrote', reads: 'read', rides: 'rode', hears: 'heard', speaks: 'spoke', laughs: 'laughed', puts: 'put', lets: 'let' };
const ADV = /^(always|never|often|sometimes|still|really|usually|just)$/i;
const pastTense = s => String(s).replace(/(?<=\b(?:he|she|it|they|and|tummy|nose|tail|ears|eyes|voice|always|never|often|sometimes|still|really|usually|just)\s)([a-z']+)\b/gi, w => {
        const lw = w.toLowerCase(); if (ADV.test(lw)) return w; if (PAST[lw]) return PAST[lw];
        if (/(ss|us|is)$/.test(lw) || lw.length < 4 || !/s$/.test(lw)) return w;
        return lw.replace(/ies$/, 'ied').replace(/(sh|ch|x|z|ss)es$/, '$1ed').replace(/([^e])s$/, '$1ed').replace(/es$/, 'ed'); })
    .replace(/\b(is|are|has|can|does|isn't|doesn't|can't|won't)\b/gi, w => PAST[w.toLowerCase()] || w);
const quirkOf = c => pastTense(String(c.quirk || '').replace(/[{}]/g, '').trim().replace(/[.!\s]+$/, ''));
function charHero(c) {
    const T = ctype(c), q = quirkOf(c);
    return { tr: traitsFor('char', null, c), label: c.name, emoji: T.emoji, a_hero: T.a_hero, name: c.name, pron: c.pron === 'he' ? 'he' : 'she', home: charHome(c), bed: T.bed,
             traits: T.traits.map(t => asRole(t, 'hero')), quirkLine: q ? `Everyone knew one special thing about {Name}: ${q}.` : '' };
}
function charFriend(c) {
    const T = ctype(c), q = quirkOf(c);
    return { tr: traitsFor('char', null, c), label: c.name, emoji: T.emoji, name: c.name, pron: c.pron === 'he' ? 'he' : 'she', kind: T.kind, full: '{a_friend} called {friendName}, who lived in ' + charHome(c),
             hello: asRole(T.hello, 'friend'), skill: T.skill.map(t => asRole(t, 'friend')), bed: asRole(T.friendBed, 'friend'),
             quirkLine: q ? `Everyone knew one special thing about {friend}: ${q}.` : '', charType: c.type };
}
function spellbound(typeK, name, pron, placeK, label, emoji, species) {
    const kit = MODES[S.mode].kit, T = ctype({ type: typeK, species });
    return { label, emoji, name: typeK === 'witch' ? 'the wicked witch' : 'the cross ' + T.noun, pron: pron === 'he' ? 'he' : 'she', full: T.cross,
             meet: ['Suddenly, along came {naughtyFull}. ' + T.bad, kit.spell.meet2], won: kit.spell.won, join: kit.spell.join,
             spell: { name, full: `${name}, ${T.kind} from ${kit.places[placeK].place}` } };
}
/** V3.36: what kind of being the story's heroes are, when they're all storybook characters of one kind (animal, machine, person, fairy); '' otherwise. */
function heroKindOf(sh) {
    if (!sh || (sh.people && sh.people.length)) return '';
    const kit = MODES[S.mode].kit, one = f => { if (String(f).startsWith('char:')) { const c = charsAll().find(x => 'char:' + x.id === f); return c ? (ctype(c).heroKind || '') : ''; } return (kit.heroKind || {})[f] || ''; };
    if (sh.fiction) return one(sh.fiction);
    const ks = (sh.chars || []).map(c => one(c.id));
    return ks.length && ks.every(k => k && k === ks[0]) ? ks[0] : '';   // a group of storybook heroes, all of one kind
}
function heroesAll() {
    const o = Object.assign({}, MODES[S.mode].kit.heroes);
    charsAll().filter(c => !c.spell).forEach(c => { o['char:' + c.id] = charHero(c); });
    return o;
}
function naughtyAll() {
    const kit = MODES[S.mode].kit, o = {};
    charsAll().filter(c => c.spell).forEach(c => { o['char:' + c.id] = spellbound(c.type, c.name, c.pron, c.place, c.name + ' (spell)', ctype(c).emoji, c.species); });
    Object.keys(kit.naughty).forEach(k => { const n = kit.naughty[k]; if (n.spellType) { const sb = spellbound(n.spellType, n.spellName, n.pron, n.place, n.label, n.emoji); if (n.onlyIn) sb.onlyIn = n.onlyIn; o[k] = sb; } else o[k] = n; });   // V4.88: the built witch carries her native places through the spellbound rebuild
    return o;
}
/** V4.88: a baddy fits a place where such a creature is native (Laurence's ruling). The kit's lists are positive (onlyIn); a baddy with no list - a family's own spellbound character - is the family's, and fits where they say. */
function baddyFits(k, place) { if (!k || k === 'none' || !place) return true; const nn = naughtyAll()[k]; if (!nn) return true; if (nn.onlyIn) return nn.onlyIn.includes(place); return !((nn.notIn || []).includes(place)); }
/** Every child's real friends, once each, and never someone with the same name as a child. */
function palsAll() {
    const seen = new Set(S.children.map(c => c.name.trim().toLowerCase())), out = [];
    S.children.forEach(c => (c.friends || []).forEach(f => {
        const n = String(f.name || '').trim(), k = n.toLowerCase();
        if (n && !seen.has(k)) { seen.add(k); out.push({ name: cap(n), pron: f.pron === 'he' ? 'he' : 'she' }); }
    }));
    return out;
}
function peopleList() {
    const o = {};
    kidsList().forEach(c => { if (c.name.trim()) o['kid:' + c.id] = { name: cap(c.name.trim()), pron: c.pron, powers: c.powers || [], worry: c.worry || null, strength: c.strength || null, kid: c }; });   // V4.88: the person's strength rides with their worry - both are World facts the engine reads (the strength was missing here, so a lead hero's strength never reached the story until this build)
    palsAll().forEach(f => { o['pal:' + f.name.toLowerCase()] = { name: f.name, pron: f.pron, powers: [], worry: null }; });
    return o;
}
/** The heroes shown as chosen: the ones ticked, otherwise whoever is listening. */
function uiHeroIds() {
    const p = peopleList(), kit = MODES[S.mode].kit;
    const h = (choice.heroes || []).filter(id => p[id] || heroesAll()[id]);
    return h.length ? h : listeners().map(c => 'kid:' + c.id).filter(id => p[id]);
}
const uiHeroPeople = () => { const p = peopleList(); return uiHeroIds().filter(id => p[id]).map(id => Object.assign({ id }, p[id])); };
function storyHeroes(o) {
    const kit = MODES[S.mode].kit, p = peopleList();
    let ids = (o.heroes || []).filter(id => p[id] || heroesAll()[id]);
    if (!ids.length) ids = listeners().map(c => 'kid:' + c.id).filter(id => p[id]);
    if (!ids.length) ids = [rnd(Object.keys(kit.heroes))];
    ids = ids.slice(0, MAX_HEROES);
    const HA = heroesAll(), chars = ids.filter(id => !p[id] && HA[id]);
    if (ids.length === 1 && chars.length === 1) return { fiction: ids[0], people: [], chars: [] };   // one storybook character on their own
    if (!ids.some(id => p[id]) && chars.length > 1) return { fiction: chars[0], people: [], chars: [] };   // V3.97: storybook heroes one at a time (Muse: pronoun/cast faults)
    if (ids.some(id => p[id]) && chars.some(id => (MODES[S.mode].kit.heroKind || {})[id] === 'animal' || ((HA[id] || {}).heroKind === 'animal'))) { const keep = ids.filter(id => !(chars.includes(id) && ((MODES[S.mode].kit.heroKind || {})[id] === 'animal' || (HA[id] || {}).heroKind === 'animal'))); ids = keep; chars.splice(0, chars.length, ...chars.filter(id => keep.includes(id))); }   // V3.97: an animal storybook hero does not join a child (Muse)
    return { fiction: null, people: ids.filter(id => p[id]).map(id => Object.assign({ id }, p[id])), chars: chars.map(id => Object.assign({ id }, HA[id])) };
}
function chooseHero(id) {
    const kit = MODES[S.mode].kit; let h = (choice.heroes || []).slice();
    // V0.74: nobody starts ticked; tap who you want, and that's exactly who is in it
    if (h.includes(id)) h = h.filter(x => x !== id);   // children, friends and characters can share a story
    else {
        if (h.length >= MAX_HEROES) { toast(`Up to ${MAX_HEROES} heroes at once`); return; }
        const before = castInfo(choice), isPerson = !!peopleList()[id];   // V4.87: the cast rules, in the picker too
        if (isPerson && before.humans >= MAX_PEOPLE) { toast('Three people is the most for one story. Take someone off to choose another.'); return; }
        if (!isPerson && charKindOf(id) !== 'animal' && before.people.length && before.companion) { toast('One companion is the most. Take the companion off to choose another.'); return; }
        h.push(id);
        if (!isPerson && charKindOf(id) !== 'animal' && before.people.length && choice.papa) { choice.papa = false; setTimeout(() => toast('A companion is coming, so the grown-up stays home.'), 60); }   // V4.87: the trade-off, said out loud
    }
    choice.heroes = h; choice.power = null; choice.worry = null;   // V0.74: once you've tapped, what's ticked is exactly who's in
    if (choice.friend && !friendList()[choice.friend]) choice.friend = null;   // the friend can't also be a hero
    render();
}
/** The Friend row: the heroes' own pets and toys, real friends who aren't heroes, then the storybook friends. No duplicates. */
function friendList() {
    const kit = MODES[S.mode].kit, out = {}, p = peopleList(), heroes = uiHeroIds();
    charsAll().filter(c => !c.spell).forEach(c => { const id = 'char:' + c.id; if (!heroes.includes(id)) out[id] = charFriend(c); });
    const taken = new Set(heroes.map(id => (p[id] ? p[id].name : (heroesAll()[id] || {}).name || '').toLowerCase()));
    Object.values(out).forEach(f => taken.add(f.name.toLowerCase()));
    heroes.filter(id => id.startsWith('kid:') && p[id]).forEach(id => {
        const c = p[id].kid, pet = c.pet;
        if (pet && pet.name.trim() && kit.friends[pet.kind] && !taken.has(pet.name.trim().toLowerCase()) && !out['char:' + pet.name]) {
            taken.add(pet.name.trim().toLowerCase());
            out['pet:' + c.id] = Object.assign({}, kit.friends[pet.kind], { label: cap(pet.name.trim()), name: cap(pet.name.trim()), pron: pet.pron, petKind: pet.kind });
        }
    });
    palsAll().forEach(f => {
        const id = 'pal:' + f.name.toLowerCase();
        if (!heroes.includes(id) && !taken.has(f.name.toLowerCase())) { taken.add(f.name.toLowerCase()); out[id] = Object.assign({}, kit.pal, { pal: true, label: f.name, name: f.name, pron: f.pron, kind: '' }); }
    });
    Object.keys(kit.friends).forEach(k => { if (!taken.has(kit.friends[k].name.toLowerCase())) out[k] = kit.friends[k]; });
    return out;
}
function naughtyList() { return Object.assign({ none: { label: 'Nobody', emoji: '😊' } }, naughtyAll()); }

// ---------------------------------------------------------------------
// One hero or several: the same story text, with the grammar adjusted.
// ---------------------------------------------------------------------
const SPEECH = 'said|asked|whispered|called out|cried|yawned|promised|laughed|grinned|replied|read out|wondered|worried|sighed|shouted';
const SPEAK_AFTER = new RegExp(`\\b(${SPEECH}) \\{Name\\}`, 'g'), SPEAK_BEFORE = new RegExp(`\\{(Name|he|He)\\} (${SPEECH})\\b`, 'g');
function pluralText(t) {
    return t.replace(/\{(Name|he|He)\} was\b/g, '{$1} were').replace(/\{(Name|he|He)\} wasn't/g, "{$1} weren't")
        .replace(/\{(Name|he|He)\} has\b/g, '{$1} have').replace(/\{(Name|he|He)\} hasn't/g, "{$1} haven't")
        .replace(/\{(Name|he|He)\} is\b/g, '{$1} are').replace(/\{(Name|he|He)\} isn't/g, "{$1} aren't")
        .replace(/\{(Name|he|He)\} does\b/g, '{$1} do').replace(/\{(Name|he|He)\} doesn't/g, "{$1} don't")
        .replace(/\{him\}self\b/g, '{him}selves')
        // When the heroes speak, they take turns: "said Frankie", then "said Flora".
        .replace(SPEAK_AFTER, '$1 {Speaker}').replace(SPEAK_BEFORE, '{Speaker} $2');
}
const PRONOUNS = { he: ['he', 'him', 'his', 'He', 'His'], she: ['she', 'her', 'her', 'She', 'Her'], they: ['they', 'them', 'their', 'They', 'Their'] };
/** The same text, about one particular hero (for their own power or worry). */
function aboutOne(t, person) {
    const [a, b, c, d, e] = PRONOUNS[person.pron === 'he' ? 'he' : 'she'];
    return t.replace(/\{Name\}/g, person.name).replace(/\{he\}/g, a).replace(/\{him\}/g, b).replace(/\{his\}/g, c).replace(/\{He\}/g, d).replace(/\{His\}/g, e);
}

// ---------------------------------------------------------------------
// The story builder: one plan from all the choices, so the story stays consistent:
// nothing happens twice, you go home the way you came, everything is resolved
// before the ending, and everyone who came is there at the end.
// ---------------------------------------------------------------------
let pickAvoid = null, pickKO = null, pickKeys = {}, learnAvoid = new Set();   // V0.68: lines the AI keeps cutting are left out
const lineKey = (key, text) => { let x = 5381; const s = String(text); for (let i = 0; i < s.length; i++) x = (x * 33 + s.charCodeAt(i)) >>> 0; return key + '~' + x.toString(36); };   // V0.66: in a story with nobody along as a friend, prefer the lines that don't need one
function pick(list, key) {
    const ids = list.map((_, i) => key + '#' + i);
    let ok = ids.filter(id => !hidden.segs.includes(id)); if (!ok.length) ok = ids;
    if (pickAvoid) { const free = ok.filter(id => !pickAvoid.test(String(list[+id.split('#')[1]]))); if (free.length) ok = free; }
    if (pickKO) { const free = ok.filter(id => !pickKO(String(list[+id.split('#')[1]]), key)); if (free.length) ok = free; }   // V1.36: the keep-out list, for every piece
    if (learnAvoid.size) { const keep = ok.filter(id => !learnAvoid.has(lineKey(key, list[+id.split('#')[1]]))); if (keep.length) ok = keep; }
    ok.forEach(id => { pickKeys[id] = lineKey(key, list[+id.split('#')[1]]); });
    const fresh = ok.filter(id => !usedSegs.includes(id));
    const id = rnd(fresh.length ? fresh : ok);
    return { id, text: list[+id.split('#')[1]] };
}
function pickN(list, key, count) {
    let idx = list.map((t, i) => i).filter(i => !hidden.segs.includes(key + '#' + i));
    if (idx.length < count) idx = list.map((t, i) => i);
    if (pickAvoid) { const free = idx.filter(i => !pickAvoid.test(String(list[i]))); if (free.length >= count) idx = free; }
    if (learnAvoid.size) { const keep = idx.filter(i => !learnAvoid.has(lineKey(key, list[i]))); if (keep.length >= count) idx = keep; }
    idx.forEach(i => { pickKeys[key + '#' + i] = lineKey(key, list[i]); });
    return idx.sort(() => Math.random() - .5).slice(0, count);
}
/** V0.66: a story with nobody along as a friend. Take the friend out of each sentence ("Frankie and Sparkle ran" → "Frankie ran"),
 *  and leave out any sentence that still needs them (and a line of speech that only they answered). */
/** V0.86: what one child looks like after the magic change: "a big bushy tail", not "big bushy tails". */
function lookOne(look, P) {
    return [[/shimmering wings on their backs/, 'shimmering wings on ' + P + ' back'], [/little silver keys in their backs/, 'a little silver key in ' + P + ' back'], [/chocolate buttons down their fronts/, 'chocolate buttons down ' + P + ' front'],
        [/their own little broomsticks/, P + ' own little broomstick'], [/red pointy hats/, 'a red pointy hat'], [/pointy hats/, 'a pointy hat'], [/no bigger than ladybirds/, 'no bigger than a ladybird'], [/patchy coats and the friendliest smiles/, 'a patchy coat and the friendliest smile'],
        [/jelly-bouncy bodies/, 'a jelly-bouncy body'], [/warm, fluffy hats with bobbles on top/, 'a warm, fluffy hat with a bobble on top'], [/little green hats/, 'a little green hat'], [/long, curly tails/, 'a long, curly tail'],
        [/tall white hats/, 'a tall white hat'], [/big hats and shiny boots/, 'a big hat and shiny boots'],   // V4.82: the last two gate looks the fitting missed (France's chefs, America's cowhands) - a lone changer wears one hat, however many boots
        [/big bushy tails/, 'a big bushy tail'], [/shimmering tails/, 'a shimmering tail'], [/spiky backs and swishy tails/, 'a spiky back and a swishy tail'], [/fluffy manes/, 'a fluffy mane'], [/swishy tails/, 'a swishy tail'],
        [/smart red coats and tall, furry black hats/, 'a smart red coat and a tall, furry black hat'], [/three twinkly eyes each/, 'three twinkly eyes'], [/velvet cloaks/, 'a velvet cloak'], [/whiskery noses/, 'a whiskery nose'], [/\btheir\b/g, P]]
        .reduce((s, [a, b]) => s.replace(a, b), look);
}
/** V0.89: the same adventure, with some words swapped (a toy elephant instead of a second teddy). */
function swapWords(Q, pairs) {
    if (!pairs) return Q;
    if (Q.keep) pairs = pairs.filter(([a]) => !new RegExp('\\b' + Q.keep + '\\b', 'i').test(String(a)));
    if (Q.keep === 'giant') pairs = pairs.filter(([a]) => !/tiptoe/i.test(String(a)));   // V2.63: the Giant keeps the whole tiptoe family, even under the sea   // V1.99: the adventure's own goal word is never swapped
    const fix = v => typeof v === 'string' ? pairs.reduce((s, [a, b]) => s.replace(a, b), v) : Array.isArray(v) ? v.map(fix) : v;
    const out = {}; Object.keys(Q).forEach(k => { out[k] = k === 'at' ? Q[k] : fix(Q[k]); }); return out;
}
function noFriend(s, group) {
    const verb = (m, v) => group ? m : ({ were: ' was', are: ' is', have: ' has', "weren't": " wasn't", "aren't": " isn't", "haven't": " hasn't" }[v] || m);
    s = s.replace(/,? with §F (close behind|right behind|beside \w+|by \w+ side|at \w+ side)(?=[.,!?]|\{| and)/g, '')
         .replace(/,? with §F [a-z][a-z ,]*?(?=[.!?]|, and |\{)/g, '')   // V0.86: with the friend holding on tight behind
         .replace(/ and §F(?!'s)( (were|are|have|weren't|aren't|haven't)\b)?/g, (m, a, v) => v ? verb(' ' + v, v) : '')
         .replace(/(^|[.!?]"? )§F and ([A-Z][\w ]*?)( (were|are|have)\b)?/g, (m, a, b, c, v) => a + b + (v ? verb(' ' + v, v) : ''));
    const bits = s.split(/(?<=[.!?…]["”]?)\s+(?=["“A-Z])/);
    const keep = [];
    bits.forEach(b => {
        if (!b.includes('§') && !(!group && /§/.test(b))) return keep.push(b);
        if (keep.length && /^["“][^"”]*["”]$/.test(keep[keep.length - 1].trim())) keep.pop();   // a question only they were asked
    });
    return keep.join(' ').trim();
}
/** V1.98: age groups. A story is pitched at its youngest hero. */
const AGES = ['little', 'junior', 'older', 'adult'], AGE_LABEL = { little: '🧒 Young reader (6–7)', junior: '🧑‍🎓 Junior (8–10)', older: '🧑 Older child (11+)', adult: '🧑‍🦳 Grown-up' };   // V4.160: age labels re-pitched with the shelf - aim at least 8, bright sixes included, nobody labelled a little one
const ageOf = c => (c && AGES.includes(c.age)) ? c.age : (c && c.adult ? 'adult' : 'little');
/** V4.142: picture fields (Laurence, 2026-12-14). A person record may carry
 * picture: {ageBand,height,clothesStyle,colours,hairColour,hairStyle,hairLength}.
 * These feed picture stock later; no story reads them, so an existing family's
 * stories are unchanged. A child's age band is the one exception: it is the
 * age setting itself, and the youngest child's band pitches the shelf exactly
 * as the old age group did (5-6 is the young-reader band, 7-8 is Junior, 9+ is Older; an
 * existing Older child keeps 'older' until a younger band is chosen). Clothes
 * base style and own colours are who they are - identical twins are told apart
 * by their clothes, never swapped. Clean, dirty and wet are story state, never
 * a setting. Defaults are shown, never written, until a grown-up chooses. */
const CHILD_AGE_BANDS = [['5-6', '5–6'], ['7-8', '7–8'], ['9+', '9 and up']];   // V4.160: bands re-pitched (was 3-4/5-6/7+); pictureOf maps a saved old band forward so no family loses their setting
const ADULT_AGE_BANDS = [['younger', 'Younger grown-up'], ['grownup', 'Grown-up'], ['grandparent', 'Grandparent age']];
const PICTURE_HEIGHTS = [['shorter', 'Shorter than most'], ['middle', 'About the middle'], ['taller', 'Taller than most']];
const PICTURE_CLOTHES = [['casual', 'Casual'], ['smart', 'Smart'], ['scruffy', 'Scruffy']];
const PICTURE_HAIR_COLOURS = [['', 'Not chosen'], ['black', 'Black'], ['brown', 'Brown'], ['blond', 'Blond'], ['red', 'Red'], ['grey', 'Grey'], ['white', 'White']];
const PICTURE_HAIR_STYLES = [['straight', 'Straight'], ['wavy', 'Wavy'], ['curly', 'Curly']];
const PICTURE_HAIR_LENGTHS = [['short', 'Short'], ['middle', 'Middle'], ['long', 'Long']];
const pictureOf = c => {
    const p = (c && c.picture && typeof c.picture === 'object') ? c.picture : {};
    const pick = (v, list, d) => list.some(x => x[0] === v) ? v : d;
    return {
        ageBand: c && c.adult ? pick(p.ageBand, ADULT_AGE_BANDS, 'grownup')
            : pick({ '3-4': '5-6', '7+': '7-8' }[p.ageBand] || p.ageBand, CHILD_AGE_BANDS, ageOf(c) === 'older' ? '9+' : ageOf(c) === 'junior' ? '7-8' : '5-6'),
        height: pick(p.height, PICTURE_HEIGHTS, 'middle'),
        clothesStyle: pick(p.clothesStyle, PICTURE_CLOTHES, 'casual'),
        colours: String(p.colours || '').slice(0, 80),
        hairColour: pick(p.hairColour, PICTURE_HAIR_COLOURS, ''),
        hairStyle: pick(p.hairStyle, PICTURE_HAIR_STYLES, 'wavy'),
        hairLength: pick(p.hairLength, PICTURE_HAIR_LENGTHS, 'middle')
    };
};
const audienceOf = o => { const ks = ((storyHeroes(o) || {}).people || []).map(p => p.kid).filter(Boolean); return ks.length ? AGES[Math.min(...ks.map(k => AGES.indexOf(ageOf(k))))] : 'little'; };
const PROBLEMS_OFF = ['bean', 'crown', 'tries', 'christmas', 'birthday', 'easter', 'race', 'egg', 'star', 'door', 'poorly', 'rainbow', 'oops', 'storm', 'elves', 'wishes', 'staircase', 'compass', 'bell', 'postbox', 'shrinkgiant', 'shadow', 'recipe', 'echo', 'upsidedown', 'clockwork', 'comet'];   // V4.09: elves and wishes join the list - in the Step 3 sweep each carried its fault in every sample (elves: the mending swap and the unseeded cloth; wishes: the star solves itself, no child idea) (Muse takeover)   // V4.73: the eleven junior adventures join the list - parked by Laurence's decision (2026-12-08): the launch book is the Little Ones shelf, and a junior adventure is released only one at a time, after it has passed his reader-pass programme (state check class 84 guards the parking). Their pieces stay in the kit, as the other parked adventures' do; the seven little adventures carry no age bar that can empty a draw (teddy's ages run little/junior/older, the other six carry none), so a hero of any age still draws the seven, and a saved junior story is stored text and still reads
{ const K = KIT_LITTLE; [['worries', 'sorry'], ['quirks', 'nosy'], ['strengths', 'patient'], ['seasons', 'birthday'], ['worries', 'losing'], ['worries', 'forgetful'], ['strengths', 'honest'], ['themes', 'honesty'], ['objects', 'cloak'], ['worries', 'fibs'], ['worries', 'untidy'], ['objects', 'beans'], ['objects', 'map'], ['quirks', 'stubborn'], ['quirks', 'chatterbox'], ['objects', 'boots'], ['quirks', 'loud'], ['quirks', 'slowcoach'], ['worries', 'stubborn'], ['worries', 'turns'], ['worries', 'missing'], ['quirks', 'daydreamer'], ['quirks', 'bossy'], ['quirks', 'pockets']].forEach(([g, k]) => { if (K[g]) delete K[g][k]; }); K.papaHero = []; }   // V3.78: extinct extras (Muse): sorry arc, nosy peek, patient beats, birthday season; and Grandad's hand through an unnamed tricky part   // V3.77: extinct after repeated faults (Muse; Laurence's rule)
const probOk = (k, aud) => { if (PROBLEMS_OFF.includes(k)) return false; const a = (MODES[S.mode].kit.problems[k] || {}).ages; return !a || a.includes(aud); };
function buildStory(o) {
    if (o && PROBLEMS_OFF.includes(o.problem)) o = Object.assign({}, o, { problem: null });
    { let n = 0; o = Object.assign({}, o); EXTRA_KEYS.forEach(k => { if (k === 'themes') { o.themes = (o.themes || []).filter(() => n < MAX_EXTRAS ? (n++, true) : false); return; } if (o[k] && o[k] !== 'none' && o[k] !== 'own') { if (n < MAX_EXTRAS) n++; else o[k] = k === 'naughty' || k === 'conflict' ? 'none' : null; } }); }   // V3.62: two extras at most, in Make's order
    o = legalCast(o);   // V4.87: Laurence's cast rules hold for every route into the engine
    // V4.179: Laurence's Hazel telling (2026-12-16) - an adult person chosen among the heroes, with children in the story, is the grown-up who came along, never a third child: she is introduced as the adult (possibly a witch, magic seeming to follow her), clicks beside the magic, whispers at the close, puts the children to bed, and the goodnight names the children only. Before this she stood in the cast as a child - three little girls, comfy beds for all, goodnight to all three, no introduction at all. A companion friend still replaces the grown-up (the cast rule), and a grown-up hero alone keeps her own story.
    const promoted179 = (() => { const pl179 = peopleList(), hs179 = (o.heroes || []).filter(id => pl179[id]);
        const ad179 = hs179.find(id => pl179[id].kid && pl179[id].kid.adult);
        const kid179 = hs179.some(id => !(pl179[id].kid && pl179[id].kid.adult));
        if (!ad179 || !kid179 || castInfo(o).companion) return null;
        o.heroes = o.heroes.filter(id => id !== ad179); o.papa = true;
        return pl179[ad179].kid; })();
    const kit = MODES[S.mode].kit, friends = friendList();
    const sh = storyHeroes(o), ppl = sh.people, chs = sh.chars || [];
    const chosenN = ['worry', 'quirk', 'object', 'season'].filter(k => o[k] && o[k] !== 'none').length + (o.naughty && o.naughty !== 'none' ? 1 : 0), busyChosen = chosenN >= 2;   // V3.59: two (Muse)   // V3.53: the grown-up's choices count, and the engine adds nothing of its own on top (Muse)
    let group = ppl.length + chs.length > 1;
    const H = sh.fiction ? heroesAll()[sh.fiction] : kit.person;
    const OBJ = kit.objects || {}, objK = o.problem === 'treasure' && o.object && OBJ[o.object] && !((OBJ[o.object].clash || []).includes(o.problem)) && !(o.object === 'boots' && (o.heroes || []).length > 1) ? o.object : null,   /* V3.74: one pair of boots, one hero (Muse) */ OB = objK ? OBJ[objK] : null;   // V3.37: not an object the adventure already has (Make says so)   // the magic object   // V4.88: the magic object belongs to the Treasure Hunt alone (Laurence) - in every other adventure no object is drawn at all: the child solves the problem, and an object that solves it from outside is the killed sudden-helper in another form. In the Treasure Hunt the object is found in the story (below, at the solve), never brought and never used. (The gate names the requested adventure: the built adventure is the requested one wherever a problem is named, and an unnamed draw carries no object.)
    const hasProb = p => !!o.problem || Object.keys(kit.problems).some(k => probOk(k, audienceOf(o)) && k !== 'shrinkgiant' && fitsPlace(k, p, o.naughty)); const placeK = o.problem === 'shrinkgiant' ? 'fairyland' : o.place && fitsPlace(o.problem, o.place, o.naughty) && hasProb(o.place) ? o.place : rnd(Object.keys(kit.places).filter(p => fitsPlace(o.problem, p, o.naughty) && hasProb(p) && !placeOff(p) && !(o.problem && (kit.skyProblems || []).includes(o.problem) && (kit.indoorPlaces || []).includes(p)))), probK = o.problem || rnd(Object.keys(kit.problems).filter(p => fitsPlace(p, placeK, o.naughty)).filter(p => p !== 'shrinkgiant' || placeK === 'fairyland').filter(k => probOk(k, audienceOf(o)) && !(k === 'christmas' && !(o.season === 'christmas' || isSeasonNow('christmas'))) && !(k === 'easter' && !isSeasonNow('easter')) && !(k === 'storm' && placeK === 'fairyland') && !(k === 'bean' && objK === 'beans') && !((kit.skyProblems || []).includes(k) && (kit.indoorPlaces || []).includes(placeK)))), len = 'medium';   // V2.12: no length choice: the parent's choices decide how long it is, and the Make screen shows the time
    // V0.66: only the friend who was chosen comes along; nobody chosen, nobody comes
    const noF = !(o.friend && friends[o.friend]) || String(o.friend).startsWith('char:'), friendK = noF ? null : o.friend;   /* V3.98: a character from another place is not a travelling friend (Muse) */
    pickKeys = {}; learnAvoid = learnedAvoid();
    pickAvoid = noF ? /\{(friend|friendName|friendFull|friendHello|friendBed|a_friend|fhe|fhim|fhis|FHe|FHis)\}/ : null;
    const NAUGHTY = naughtyAll(), naughtyK = o.naughty && NAUGHTY[o.naughty] && baddyFits(o.naughty, placeK) ? o.naughty : null;   // V3.37: only where they can live (Make says so)   // V4.88: where such a creature is native
    // The Tunnel only goes to Fairyland; in Fairyland stories it's the usual way there
    // Most stories go by the Secret Way; some by another way of travelling; a few start there with no journey
    const TR = kit.transport, noDriver = !o.papa, others = Object.keys(TR).filter(k => !TR[k].gate && !(noDriver && ['car', 'tractor', 'plane', 'submarine', 'hovercraft'].includes(k)) && !(k === 'rocket' && !(TR.rocket.natural || []).includes(placeK)));   // V3.74: a rocket only goes to the sky (Muse)   // V3.73: nobody small drives (Muse: extinct)
    const tiny = len === 'tiny';   // a very short story: no journey unless one is chosen, and it ends asleep
    // Every story has a journey, unless "No journey" is chosen: mostly the Secret Way, otherwise a way of travelling that suits the place
    const suits = others.filter(k => (TR[k].natural || []).includes(placeK));
    // V0.66: the Secret Way (and its gatekeeper) only when chosen; otherwise a way of travelling that suits the place
    let transK = placeK === 'garden' || probK === 'door' ? (o.transport === 'secret' && TR.secret ? 'secret' : null) : o.transport === 'none' && NEAR_PLACES.includes(placeK) ? null : NEAR_PLACES.includes(placeK) && !(o.transport && TR[o.transport]) ? (suits.length ? rnd(suits) : null) : o.transport === 'none' ? rnd(suits.length ? suits : others) : (o.transport && TR[o.transport]) ? o.transport : rnd(suits.length && Math.random() < 0.8 ? suits : others);
    if ((probK === 'trick' && transK === 'horse') || (noDriver && ['car', 'tractor', 'plane', 'submarine', 'hovercraft'].includes(transK)) || (transK === 'rocket' && !(TR.rocket.natural || []).includes(placeK))) transK = rnd(suits.length ? suits : others);
    if (transK === 'bike' && (['animal', 'fairy'].includes(heroKindOf(sh)) || (o.friend && !String(o.friend).startsWith('pal:') && friends[o.friend] && !['puppy', 'kitten', 'hedgehog', 'teddy'].includes(friends[o.friend].petKind || o.friend)))) { const ok = (suits.length ? suits : others).filter(k => k !== 'bike'); transK = ok.length ? rnd(ok) : null; }   // V3.98: no pedalling paws (Muse)
    { const GROUND = ['car', 'bike', 'train', 'horse', 'tractor', 'boat', 'hovercraft', 'submarine']; if (transK && GROUND.includes(transK) && TR[transK] && !(TR[transK].natural || []).includes(placeK) && placeK !== 'sea') { const ok = suits.length ? suits : others.filter(k => !GROUND.includes(k) && k !== 'rocket'); transK = rnd(ok.length ? ok : others); } }   // V3.76: no rainbow roads; things that go along the ground only go where they can (Muse: extinct)
    { const pw = String((kit.places[placeK] || {}).place || '').replace(/^the /i, '').toLowerCase(); if (sh.fiction && !ppl.length && pw && String(H.home || '').toLowerCase().includes(pw)) transK = null; }   // V3.31: a storybook hero who lives there already doesn't fly there (Wolfy's kennel is in the garden)
    let conflictK = null;   // V4.88: there is no free conflict pick any more (Laurence) - each adventure keeps the conflict built into its own frame (the baddy, the trick, the telling's own squabbles), and the free-floating conflict arc (kit.conflicts: disagree, fallingout, struggle - beats that announce their own premise, the held sorry/squabble shapes among them) is never spent. conflictK stands null so every reader of it - the pair checks, the giveup gate, the plan record - reads none.
    // A season or special day, and its favourite ending (now and then, if no ending is chosen)
    const SEAS = kit.seasons || {}, seasonK = o.season && SEAS[o.season] && !['christmas', 'easter'].includes(probK) && !(o.season === 'bonfire' && ['northpole', 'sea', 'moon', 'space', 'planet'].includes(placeK)) ? o.season : null,   /* V3.81: no Bonfire Night at the North Pole (Muse) */ SE = seasonK ? SEAS[seasonK] : null;
    const deferredFestiveK = probK === 'lullaby' && o.ending && kit.endingsList[o.ending] && kit.endingsList[o.ending].festive ? o.ending : null;   // V4.120 (Laurence, 2026-12-12): a festive ending chosen for the Lost Lullaby still becomes sleep - nothing lively lands after the sleep song - but the choice is honoured by naming it as the children fall asleep and deferring it to another day (the closing pass below). A season's preference is not a family choice and earns no naming.
    const endK = deferredFestiveK ? 'sleep' : o.ending && kit.endingsList[o.ending] ? o.ending : len === 'tiny' || len === 'short' ? 'sleep'
        : SE && SE.endPref && probK !== 'duckling' && !(probK === 'lullaby' && kit.endingsList[SE.endPref] && kit.endingsList[SE.endPref].festive) && kit.endingsList[SE.endPref] && Math.random() < 0.6 ? SE.endPref : 'sleep';   // V4.27: a season's preferred ending is not a family's choice - for the duckling, unchosen ending scenes are extinct (V4.07), so an endPref may not name an ending whose scene will not land (state check class 25)   // V3.76: no party, picnic or sing-song unless a grown-up or a season asks (Muse: detachable)   // V1.71: fireworks need open sky
    // The join-in line: one of the kit's, or the family's own words
    const JN = kit.joins || {}, joinK = o.join && JN[o.join] ? o.join : null;
    const TL = o.tell && kit.tellings && kit.tellings[o.tell] && !kit.tellings[o.tell].ai ? kit.tellings[o.tell] : null;   // funny, cosy or spooky moments
    const tellList = kk => TL ? (TL[kk] || []).filter(t => !F.none || !/\{(friend|fhe|fhis|fhim)\}/.test(t)) : [];   // V4.13: a telling piece built on the friend presupposes her presence - with no friend, fill silently drops her sentences and leaves a rump (a denial answering no question, laughter with no cause) (Muse takeover, Step 4 loop 2)
    const tellK = o.tell && kit.tellings && kit.tellings[o.tell] ? o.tell : null, asks = !!o.asks && !!kit.asks;
    const joinLine = !joinK ? '' : joinK === 'own' ? (cleanJoin(o.joinOwn) || JN.hooray.line) : JN[joinK].line;
    let P = kit.places[placeK]; if (P.make) P = Object.assign({}, P, P.make());   // A Faraway Land: new every time
    // V4.49: a place with its own telling of plot 2 (plot2.at[place]) always tells it - the plot alternation may not fall back to plot 1 there. At the museum the fallback gave a seed with Walter merely living nearby (no tour asked for, nobody waiting to meet them) and a start in which the friends "had brought their favourite teddy along" and he vanished when they turned round: no handover, no cupboard, in the one place where the telling has him given to Walter for safe keeping (Laurence stopped reading the V4.48 story on exactly this draw)
    // V4.73: a plot 2 marked "always" in the kit is forced at every place, the same forcing widened from the place to the adventure - the teddy's plot 1 is extinct (Laurence's frame principle, 2026-12-08: one proven frame per adventure, the inferior variants killed), so the alternation never reaches it, and an old choice naming plot 1 draws the proven frame too
    const Q0 = kit.problems[probK], PL = Q0.plot2 && !(Q0.plot2.places && !Q0.plot2.places.includes(placeK) && o.plot !== 2) && (Q0.plot2.always || (Q0.plot2.at && Q0.plot2.at[placeK]) || pickPlot(probK, o.plot)) ? Q0.plot2 : null, pid = probK + (PL ? '2' : ''), Q = swapWords(Object.assign({}, Q0, Q0.at && Q0.at[placeK] || {}, PL || {}, PL && PL.at && PL.at[placeK] || {}, probK === 'trick' && naughtyK && Q0.withNaughty || {}, (noF || (probK === 'tries' && /fairy|pixie|hedgehog|owl|kitten|teddy/i.test(String(o.friend || '') + ' ' + String(((friendList() || {})[o.friend] || {}).kind || '')))) && (PL ? PL.alone : (Q0.at && Q0.at[placeK] && Q0.at[placeK].alone) || Q0.alone) || {}), [].concat(Q0.notTeddy && !noF && /teddy/i.test(String(friendK) + ' ' + String((friends[friendK] || {}).kind || '')) ? Q0.notTeddy : [], (kit.placeSwap || {})[placeK] || [], probK === 'trick' && naughtyK ? kit.trickNaughty || [] : [])), F =   // V0.71: and its no-friend version, if it has one
        noF ? { name: '', pron: 'she', kind: '', full: '', hello: '', bed: '', skill: [], intros: [], none: true } : friends[friendK], N = naughtyK ? NAUGHTY[naughtyK] : null;
    const T0 = transK ? kit.transport[transK] : null, T = T0 && T0.river && T0.river.places.includes(placeK) ? Object.assign({}, T0, { journey: T0.river.journey, onway: T0.river.onway }) : T0, E = kit.endingsList[endK];   // V3.21: the boat on a river
    // V1.01: who's riding with them: a pony trots, a small friend rides in the bike's basket, and Papa comes along too
    const setoffFor = s => { const fk = String(friendK) + ' ' + (F.kind || '') + ' ' + (F.petKind || ''), trot = /pony|unicorn|horse/i.test(fk), basket = transK === 'bike' && /kitten|puppy|owl|hedgehog|teddy|fairy|pixie|cat|dog/i.test(fk);
        if (/giant/i.test(fk)) s = s.replace(/with \{friend\} [a-z ]+?(?=[.!,])/, ['broom', 'carpet', 'balloon', 'rocket', 'plane'].includes(transK) ? (['rocket', 'plane'].includes(transK) ? 'with {friend} squeezed in the back, knees up to {fhis} chin' : (transK === 'balloon' ? 'with {friend} squeezed into the basket, knees up to {fhis} chin' : 'with {friend} holding on tight behind, {fhis} big feet dangling over the rooftops')) : ['boat', 'submarine', 'hovercraft'].includes(transK) ? (transK === 'submarine' ? 'with {friend} too big to fit inside, holding on to the back and swimming along like a great big friendly whale' : 'with {friend} wading alongside') : 'with {friend} striding alongside');
        s = s.replace(/\{friend\} riding along(side| too)/, /giant/i.test(fk) ? (transK === 'train' ? '{friend} squeezed into the last carriage, knees up to {fhis} chin' : transK === 'tractor' ? '{friend} sitting in the big trailer behind' : '{friend} striding alongside') : trot ? '{friend} trotting alongside' : basket ? '{friend} in the front basket' : '{friend} riding along$1');
        if (allNames.length > 1) s = s.replace('got on a bike with a shiny bell', 'got on their shiny bikes').replace('Ring, ring went the bell', 'Ring, ring went the bells');   // V4.132: one hop only (Laurence, 2026-12-13) - the children got on, the grown-up hopped
        if (papa && transK === 'bike') { const fc103 = noF ? '' : /in the front basket/.test(s) ? ', with {friend} in the front basket' : /trotting alongside/.test(s) ? ', with {friend} trotting alongside' : /striding alongside/.test(s) ? ', with {friend} striding alongside' : ', with {friend} riding alongside'; return '{Name} got on ' + (allNames.length > 1 ? 'their shiny bikes' : 'a bike with a shiny bell') + '. {papa} hopped onto {papaHis} bike too. It was a bit old and rusty. But it still went fine. Ring, ring went the ' + (allNames.length > 1 ? 'bells' : 'bell') + '. And off they pedalled, {papa} in front and {Name} following {papaHim}' + fc103 + '.'; }   // V4.132: Laurence's shaping (2026-12-13) - one hop, his bike old and rusty but still going fine, ring ring before off they went, and only then his place in front   // V4.103: the grown-up rides in front from the journey's start (Laurence's duckling reader note - the leading was there but far too late, and riding alongside is not looking after); the friend keeps her own place beside the children. V4.105 (his second duckling read): "Papa rode in front is too early. They all get on their bikes first, then Papa rode in front." - the party mounts first, the grown-up too, and only then is his place in front stated; the home ride already ran in that order (climbed back on, then rode in front)
        if (papa && transK === 'horse') return (noF ? s.replace(/, with \{friend\} [a-z ]+?(?=[.!,])/, '') : s).replace(/^([^.!?]*[.!?])/, '$1 {papa} led the way.');   // V4.103: on the horse the grown-up leads the way from the start, in the same ruling. V4.105: mounted first, as on the bikes - his place is stated only once the party is aboard
        if (!papa) return s; if (noF && transK === 'car' && /^\{Name\} climbed into the little red car/.test(s)) return s.replace(/^\{Name\} climbed into the little red car, with \{friend\} in the seat alongside\./, `{papa} climbed into the driver's seat of the little red car. {Name} climbed into the back seat.`);   /* V4.131: children ride in the back, never both beside the driver */ if (noF) return s.replace(/, with \{friend\} close behind/, ', with {papa} beside {tThem}').replace(/, with \{friend\} close by/, ', with {papa} beside {tThem}').replace(/, with \{friend\}/, ', with {papa}');   // V4.91 (class A): the carpet's seating fitted to the grown-up alone - ", with {friend} close by" may not become ", with Papa close by"; he sits beside them, the V4.89 beside-fitting   // V4.89: the grown-up never trails the party (Laurence's fourth Treasure Hunt pass: "If he is following, he is not looking after") - a setoff's "with {friend} close behind" fitted to the grown-up alone puts him beside the party, where the looking after is done; a friend's own close-behind is untouched, and the beach telling's train departure carries Laurence's own boarding besides (boardPapa, below)
        if (transK === 'car' && /^\{Name\} climbed into the little red car, with \{friend\} in the seat alongside\./.test(s)) return s.replace(/^\{Name\} climbed into the little red car, with \{friend\} in the seat alongside\./, `{papa} climbed into the driver's seat of the little red car. {Name} and {friend} climbed into the back seat.`);   // V1.21: Papa drives
        return /trotting alongside|front basket|striding alongside|dangling over the rooftops|wading alongside|up to \{fhis\} chin/.test(s) ? s.replace(/(trotting alongside|in the front basket|striding alongside|dangling over the rooftops|wading alongside|knees up to \{fhis\} chin|up to \{fhis\} chin)/, '$1') : s.replace(/, with \{friend\}/, ', with {papa} and {friend}'); };   // V4.91: no ", and {papa} close behind" is appended here any more (class A: the grown-up presence clause is killed engine-wide - he is beside the party in the no-friend fitting above, does his beats, or is simply not mentioned in this sentence)
    const soloTr = t => t;   // V1.76: the journey pieces now adjust themselves for one child ({tThey}, {tThem}...)
    let palIsPapa = false;   // V3.39: the grown-up who comes along is never the one left out (Muse)
    pickKO = (t, key) => (key && needsFail(t, key) !== '') || (kit.keepOut || []).some(r => r.re.test(t) && ((r.problems || []).includes(probK) || (r.places || []).includes(placeK))) || (palIsPapa && /\{pal\} was watching from the side/.test(t)) || (tok.pal === '\u0001' && /\{pal(Poss|His|Him|He)?\}/.test(t) && !segs.some(x => /^helper\./.test(x))) || (tok.thanker === '\u0001' && /\{thanker\}/.test(t) && !segs.some(x => /^helper\./.test(x))) || (transK === 'bike' && /shoes had been hidden away/.test(t));   // V3.44: prefer pieces that need no stand-in   // V4.12: journey state - the shoes of children who pedalled here are on their feet, so nobody can have hidden them (Muse takeover)
    // V3.46: piece eligibility (Muse's generic pass). Each rule reads the piece's own words, so new pieces get their needs for free.
    // A piece is first offered its kind and place swaps; only what still fails is set aside. Extras that fit nowhere are left out, never patched.
    const GATED = /^(qtrouble|qsave|wwob|wover|wbrave|smoment|theme|stouch|feel|puse|techo|skill|nhelp|ouse)\./;
    const INDOOR = (kit.indoorPlaces || []), heroKind = heroKindOf(sh);
    const preview = t => { let x = String(t).replace(/\{Name\}'s/g, 'Hero\'s').replace(/\{Name\}/g, 'Hero').replace(/\{his\}/g, 'his').replace(/\{His\}/g, 'His').replace(/\{he\}/g, 'he').replace(/\{He\}/g, 'He').replace(/\{him\}/g, 'him');
        x = x.replace(/\{(others|pal|thanker)\}/g, (m, k) => typeof tok[k] === 'string' ? tok[k] : m);   // V3.47: the cast words as the story will have them
        ((kit.kindSwap || {})[heroKind] || []).concat((kit.placeSwap || {})[placeK] || [], partySize() === 1 ? (kit.soloSwap || []) : []).forEach(([a, b]) => { x = x.replace(a, String(b).replace(/\{he\}/g, 'he').replace(/\{was\}/g, 'was')); }); return x; };
    const partySize = () => names.length + (F.none ? 0 : 1) + (papa ? 1 : 0);
    const marked = t => String(t).replace(/\{Name\}'s/g, 'HERO_S').replace(/\{Name\}/g, 'HERO_').replace(/\{(his|His)\}/g, 'HIS_').replace(/\{(he|He)\}/g, 'HE_');
    const NEEDS = [   // [reason, when it applies, test on the piece]
        ['body: the hero\'s kind has no such thing', () => !!BODY[heroKind], t => { const m = marked(t).match(new RegExp('\\b(HERO_S|HIS_) (' + BODY[heroKind] + ')\\b')); return !!m && new RegExp('\\b' + m[2] + '\\b').test(preview(t)); }],
        ['body: a machine gets no stitch', () => heroKind === 'machine', t => /HERO_ got a stitch/.test(marked(t)) && /got a stitch/.test(preview(t))],
        ['body: a fairy wears no winter clothes', () => heroKind === 'fairy', t => /hats and scarves and mittens|\bmittens?\b/.test(preview(t))],
        ['cast: "everyone else" needs a party of three or more', () => partySize() < 3 && probK !== 'race', t => /\b(everyone|everybody) else\b|\ball of you\b/i.test(preview(t))],
        ['cast: one hero alone is not "everyone"', () => partySize() === 1, t => /\b[Ee]veryone (squeezed|huddled|crowded|hid|piled|snuggled)\b/.test(preview(t))],
        ['scene: indoors there are no puddles, nests or meadows', () => INDOOR.includes(placeK), t => /\b(puddles?|a nest|its nest|meadows?|bushes)\b/.test(preview(t))],
        ['scale: someone ladybird-sized cannot use big things', () => { const T = parts.join(' '), a = T.search(/as small as (a )?ladybirds?|\bshrank\b|began to shrink|turned into a mouse/), b = T.search(/back to (their|his|her) (usual|own|proper) size|grew (back|bigger and bigger)|turned back into/); return a >= 0 && !(b > a); }, t => /\b(jars?|wheelbarrows?|buckets?|marshmallows?|mugs?|flasks?|sledges?|ladders?|spades?|bonfires?|wellies)\b/.test(preview(t))],   // V3.52: how big we are (Muse)
        ['detachable: no snack, sticker or passing rabbit in an extra (the extinct rule)', () => true, t => /\b(snack|sticker)\b|\brabbit\b/.test(preview(t))],
        ['history: nobody trips twice', () => /\btripped\b/.test(parts.join(' ')), t => { const m = String(t).match(/\{(Name|pal|papa)\} tripped\b/); if (!m) return false; const who = m[1] === 'Name' ? tok.Name : m[1] === 'pal' ? tok.pal : papa ? cap(String(papa.name).trim()) : ''; return !!who && parts.join(' ').includes(who + ' tripped'); }],
        ['history: a feeling cannot come back before it has been', () => true, t => /prickly feeling was back/.test(preview(t)) && !/prickly feeling/.test(parts.join(' '))]   // V4.12: presupposition is a state fault - the ledger must show the first coming (Muse takeover)
    ];
    const needsFail = (t, key) => { if (!GATED.test(String(key || '')) || !/[a-z]/.test(String(t))) return ''; const r = NEEDS.find(([, when, test]) => when() && test(t)); return r ? r[0] : ''; };
    if (Q.avoid) pickAvoid = pickAvoid ? new RegExp(pickAvoid.source + '|' + Q.avoid, 'i') : new RegExp(Q.avoid, 'i');   // V0.91: nobody's going anywhere

    // The heroes' names, and how to talk about them
    let names = sh.fiction ? [H.name] : ppl.map(x => x.name).concat(chs.map(c => c.name));
    const pplNames = ppl.map(x => x.name);   // V2.45: the children speak the big ideas, not a character who has come along
    const allNames = names.slice();
    // The helper is whoever lives here (one of your characters), unless they're already in the story
    const inStory = new Set(names.concat(F.name || [], N ? (N.spell ? N.spell.name : N.name) : []).map(s => String(s).toLowerCase()));
    const residents = charsAll().filter(c => !c.spell && c.place === placeK && !inStory.has(c.name.trim().toLowerCase()));
    if (residents.length) { const c = rnd(residents), CT = ctype(c), nm = c.name.toLowerCase().includes(CT.noun) ? c.name : c.name + ' the ' + cap(CT.noun);
        P = Object.assign({}, P, { helper: ((hs) => { if (hs.length <= 45) return (nm + ', who lived in ' + hs + ' ' + P.inPlace).split(/\s+/).length > 16 ? `${nm}, who lived in ${hs}` : `${nm}, who lived in ${hs} ${P.inPlace}`; const cut = hs.search(/,| that | and /), head = cut > 10 ? hs.slice(0, cut) : ''; return head ? `${nm}, who lived in ${head} ${P.inPlace}` : `${nm}, who lived in ${hs}`; })(String(c.house || '').trim() || CT.house), helperShort: c.name, hshe: c.pron === 'he' ? 'he' : 'she' }); }   // V4.56: global pass J1 - a long house is trimmed at its first clause joint or carried whole; the seed may not fall back to the bare place (class 72)
    else if (P.helperAlt && inStory.has(P.helperShort.toLowerCase())) P = Object.assign({}, P, { helper: P.helperAlt, helperShort: P.helperAltShort, hshe: P.hsheAlt });
    let themes = [];   // V4.88: the theme is no longer picked (Laurence) - it is selected below from the lead child's growth theme, once worryPlan is final
    const pron = sh.fiction ? H.pron : group ? 'they' : (ppl[0].pron === 'he' ? 'he' : 'she');
    const [he, him, his, He, His] = PRONOUNS[pron];
    // Who the story is about: people (children, friends) and characters, each as a 'member'
    const onePerson = m => m.adult ? (m.pron === 'he' ? 'a man' : 'a woman') : (m.pron === 'he' ? 'a boy' : 'a girl');   // V4.36: a grown-up hero is a man or a woman, never a little boy or girl (Laurence's third Report to Muse)
    const peoplePhrase = list => { if (list.length === 1) return onePerson(list[0]);
        if (list.every(m => !!m.adult === !!list[0].adult)) return ['', '', 'two', 'three', 'four'][list.length] + ' ' + (list[0].adult ? (list.every(x => x.pron !== 'he') ? 'women' : list.every(x => x.pron === 'he') ? 'men' : 'grown-ups') : (list.every(x => x.pron !== 'he') ? 'girls' : list.every(x => x.pron === 'he') ? 'boys' : 'children'));
        const runs = []; list.forEach(m => { const d = onePerson(m); if (runs.length && runs[runs.length - 1].d === d) runs[runs.length - 1].n++; else runs.push({ d, n: 1 }); });
        const PLUR = { 'a girl': 'girls', 'a boy': 'boys', 'a man': 'men', 'a woman': 'women' }, NUM = ['', '', 'two', 'three', 'four', 'five', 'six'];
        return andList(runs.map(r => r.n > 1 ? NUM[r.n] + ' ' + PLUR[r.d] : r.d)); };   // V4.36: a mixed party is named person by person, so a grown-up is never flattened into a group of little children   // V4.76: but identical neighbours are grouped, not counted off (Laurence's lullaby reader pass: "there lived a little girl, a little girl and a man called Frankie, Flora and Papa") - a run of the same descriptor takes its numeral and plural ("two little girls and a man"); the runs stay in the members' order, parallel to the names that follow, and a descriptor repeated non-adjacently is still counted off, as the names are
    const members = sh.fiction ? [{ name: H.name, pron: H.pron, a_hero: H.a_hero, home: H.home, bed: H.bed, char: true }]
        : ppl.map(x => ({ name: x.name, pron: x.pron === 'he' ? 'he' : 'she', adult: !!(x.kid && x.kid.adult) })).concat(chs.map(c => ({ name: c.name, pron: c.pron, a_hero: c.a_hero, home: c.home, bed: c.bed, char: true, quirkLine: c.quirkLine, tr: c.tr || (MODES[S.mode].kit.heroes[c.id] ? traitsFor('hero', c.id) : null) })));
    const castPhrase = list => { const pp = list.filter(m => !m.char), cc = list.filter(m => m.char); return andList((pp.length ? [peoplePhrase(pp)] : []).concat(cc.map(m => m.a_hero))); };
    // V4.83: the NAMED cast phrase (Laurence's beach Treasure Hunt reader pass) - the openings' single "called {Name}" served every descriptor group at once, so a mixed party opened "two little girls and a man called Frankie, Flora and Papa", one "called" for two kinds of people. Here each descriptor group carries its OWN "called" and its own names: "two little girls called Frankie and Flora, and a man called Papa". A single-group party reads exactly as the old openings read.
    const castNamed = list => { const pp = list.filter(m => !m.char), cc = list.filter(m => m.char), outN = [];
        if (pp.length === 1) outN.push(onePerson(pp[0]) + ' called ' + pp[0].name);
        else if (pp.length > 1) { if (pp.every(m => !!m.adult === !!pp[0].adult)) { const allShe = pp.every(x => x.pron !== 'he'), allHe = pp.every(x => x.pron === 'he');
            outN.push((['', '', 'two', 'three', 'four'][pp.length] || String(pp.length)) + ' ' + (pp[0].adult ? (allShe ? 'women' : allHe ? 'men' : 'grown-ups') : (allShe ? 'girls' : allHe ? 'boys' : 'children')) + ' called ' + andList(pp.map(m => m.name))); }
          else { const runs = []; pp.forEach(m => { const d = onePerson(m); if (runs.length && runs[runs.length - 1].d === d) runs[runs.length - 1].names.push(m.name); else runs.push({ d, names: [m.name] }); });
            const PLUR = { 'a girl': 'girls', 'a boy': 'boys', 'a man': 'men', 'a woman': 'women' }, NUM = ['', '', 'two', 'three', 'four', 'five', 'six'];
            runs.forEach(r => outN.push((r.names.length > 1 ? NUM[r.names.length] + ' ' + PLUR[r.d] : r.d) + ' called ' + andList(r.names))); } }
        cc.forEach(m => outN.push(m.a_hero + ' called ' + m.name));
        return outN.join(', and '); };
    const aHero = sh.fiction ? H.a_hero : castPhrase(members);

    // V4.88: the special power is KILLED (Laurence) - there is no chosen-power dimension in a story any more: no power is planned, introduced or used, whether it was picked in Make or set in a hero's profile. The plan stands empty, here at the one place it was ever filled, so everything that read it - the moments order, Papa's hero filters, the unused-introduction cleanup, the plan record - reads nothing. The kit's power pieces and the tellings' power fields stand unspent. Adventure-native changes of form are NOT the chosen power and are untouched: the Secret Way's place-fitted change, and any adventure whose own premise is a transformation.
    const powerPlan = [];
    const busy = busyChosen || chosenN >= 2;   // (before V4.88 a chosen power counted toward this too; there are none now)
    // Something to grow through: chosen, or one a grown-up set for a hero, or (for the storybook characters) one at random.
    let worryPlan = null;
    // V4.88: "Something to grow through" is a fact about the child, set once in their World entry (Laurence) - it is no longer picked per story in Make, and o.worry names nothing now. A story draws on at most one growth theme: the LEAD hero's, when they carry one (before, a hero was picked at random, and a Make pick outranked every profile).
    if (ppl.length && kit.worries[ppl[0].worry]) worryPlan = { key: ppl[0].worry, who: group ? 0 : null };
    // V3.37: a storybook hero no longer gets a worry nobody chose (Muse: honour choices, add nothing unseen)
    // A worry for them all: one of them shows it during the story, and the same one grows through it at the end
    // V0.81: a little quirk that helps: chosen for one child (or one is picked)
    let quirkPlan = null;
    if (o.quirk && kit.quirks && kit.quirks[o.quirk] && !quirkClash(o) && (ppl.length || sh.fiction || chs.length)) {   // V3.37: storybook heroes too
        const nm = o.quirkWho && peopleList()[o.quirkWho] ? peopleList()[o.quirkWho].name : null;
        let qi = nm ? ppl.findIndex(x => x.name === nm) : -1; if (qi < 0 && ppl.length) qi = Math.floor(Math.random() * ppl.length);
        quirkPlan = { key: o.quirk, who: group && qi >= 0 ? qi : !ppl.length && chs.length > 1 ? chs[Math.floor(Math.random() * chs.length)] : null, Q: kit.quirks[o.quirk] };   // V3.37: in a group of storybook heroes, one of them has it
    }
    // V1.06: a strength to celebrate: something good they already are, and a moment where it matters
    let strengthPlan = null;
    // V4.88: the strength mirrors the growth theme exactly (Laurence) - a fact about the child, set once in their World entry, at most one per child, and a story draws on at most one: the LEAD hero's, celebrated at the adventure's natural moment (the smoment machinery below). o.strength names nothing now.
    if (ppl.length && kit.strengths && kit.strengths[ppl[0].strength]) { strengthPlan = { key: ppl[0].strength, who: group ? 0 : null, S: kit.strengths[ppl[0].strength] }; strengthPlan.mWho = strengthPlan.who != null ? strengthPlan.who : 0; }
    { const cap2 = (kit.traitCap || {})[len] || (len === 'tiny' ? 1 : len === 'short' ? 2 : 3); let k = [worryPlan, strengthPlan, quirkPlan].filter(Boolean).length + (len === 'short' ? (naughtyK ? 1 : 0) + (conflictK ? 1 : 0) : 0);
      if (k > cap2 && quirkPlan) { quirkPlan = null; k--; } if (k > cap2 && strengthPlan) { strengthPlan = null; k--; } if (k > cap2 && len === 'short' && conflictK) { conflictK = null; k--; } }   // V1.10: a short story has room for two extras   // V1.07: two or three traits at most, so nobody sounds like a list
    if (worryPlan && strengthPlan && ({ patient: ['turns', 'waiting', 'cross'], honest: ['fibs'], kind: ['unkind'], goodfriend: ['unkind', 'sharing'], generous: ['sharing', 'greedy', 'jealous'], forgiving: ['cross'], peacemaker: ['cross'], countonme: ['forgetful'] }[strengthPlan.key] || []).includes(worryPlan.key)) strengthPlan = null;   // V1.31: not "wonderfully patient" and "finds taking turns hard" at once
    if (worryPlan) worryPlan.wWho = worryPlan.who;
    // V4.88: the story's theme follows what the lead child is growing through (Laurence): the growth theme's own virtue - bravery for the frightened and the giving-up, generosity for the sharing and the greedy, patience for the cross and the waiting, kindness for the unkind and the jealous, including for the show-off. Where the growth theme maps to none (newfood, bedtime, screens), or the lead child has none, the story carries no imposed theme. o.themes names nothing now.
    { const THEME_FROM_GROWTH = { shy: 'bravery', dark: 'bravery', worries: 'bravery', giveup: 'bravery', sharing: 'generosity', greedy: 'generosity', cross: 'patience', waiting: 'patience', unkind: 'kindness', jealous: 'kindness', showoff: 'including' }; if (worryPlan && THEME_FROM_GROWTH[worryPlan.key] && kit.themes[THEME_FROM_GROWTH[worryPlan.key]]) themes = [THEME_FROM_GROWTH[worryPlan.key]]; }
    if (worryPlan && worryPlan.who == null && allNames.length > 1 && ['unkind', 'fibs', 'turns', 'showoff', 'sorry', 'jealous'].includes(worryPlan.key) && ppl.length > 1) worryPlan.wWho = Math.floor(Math.random() * ppl.length);   // V1.24: one child says it, and the same child says sorry   // V0.98: a worry for them all is shown, and outgrown, by them all

    // Who disagrees: two of the heroes, or the hero and the friend
    const papa = promoted179 ? (/^mama$/i.test(String(promoted179.name).trim()) ? Object.assign({}, promoted179, { name: 'Mum' }) : promoted179) : o.papa && S.papa && String(S.papa.name || '').trim() ? (/^mama$/i.test(String(S.papa.name).trim()) ? Object.assign({}, S.papa, { name: 'Mum' }) : S.papa) : null;
    // V4.171: MR CLAWS (Laurence, 2026-12-15) replaces most tour givers. A very old friend of the grown-up since they were children, met on holiday, on a day off, or visiting an old friend; big tummy, huge white beard, Ho ho ho, long nails the children never notice; he takes lots of holidays and is always very busy in December, and nobody ever explains December or confirms who he is. V4.172: the treasure beach is his too (Clem a real crab in the rock pool there, as in the teddy); bespoke guides stand: Mum in the beach teddy, Walter at the museum teddy, the deaf/wax duckling guides, Old Owl in the forest den, Grandpa Vole and Old Owl in the lullaby. Magical/native places keep their own guides.
    const clawsPlaces171 = { beach: 'on his summer holiday', france: 'on holiday', australia: 'on holiday', kenya: 'on holiday', japan: 'on holiday', usa: 'on holiday', mountain: 'on holiday', desert: 'on holiday', jungle: 'on holiday', park: 'having a day off', garden: 'having a day off', farm: 'having a day off', zoo: 'having a day off', castle: 'having a day off', palace: 'having a day off', museum: 'having a day off', toyshop: 'having a day off' };
    const clawsBespoke171 = probK === 'duckling' || (probK === 'teddy' && ['beach', 'museum'].includes(placeK)) || (probK === 'den' && placeK === 'forest') || (probK === 'lullaby' && ['river', 'forest'].includes(placeK));
    const claws171 = !!(papa && /^(papa|gina)$/i.test(String(papa.name||'').trim()) && clawsPlaces171[placeK] && !clawsBespoke171 && ['teddy', 'treasure', 'lullaby', 'trick', 'den', 'alien'].includes(probK) && P.helperShort === (kit.places[placeK] || {}).helperShort && !inStory.has('mr claws'));
    if (claws171) {
      P = Object.assign({}, P, { helper: 'Mr Claws', helperShort: 'Mr Claws', hshe: 'he' });
      Q.seed = ['Mr Claws was waiting to meet {tThem}. He was {papa}\'s very old friend. His beard was huge and white, and it reached halfway down his big tummy. He was ' + clawsPlaces171[placeK] + '. "Ho ho ho!" he laughed, and he shook hands all round. {Name} looked to see if Mr Claws had long nails. But there were none to see, only ordinary nails, and quite short ones at that. Mr Claws took lots of holidays, but he was always busy in December. "How long have you known him?" asked {oneName}. "He seems very old." "Oh, for ages," said {papa}. "Right back to when I was a maybe." ' + (names.length > 1 ? '{Name} looked at each other, confused.' : '{Name} looked confused.') + ' Nobody explained. "Welcome to {place}!" said Mr Claws. "Let me show you round. ' + (placeK === 'beach' ? 'A beach' : 'A place') + ' keeps its best things where you would not think to look. I have had a great many holidays to find them." He led the way.'];
    }   // V4.169: Laurence - do not write Mum, it is not used in the UK; Mum is better, and a named grown-up keeps her name (Gina stands). V0.66: Papa comes when he's chosen, however they travel
    // V4.122: OPENING VARIANTS FROM LIFE (Laurence's direction, 2026-12-12: "I am getting fed up with the red door"). One home plan is drawn per story for a party of people-children, and everything that names home or bed reads it, so tonight's bedroom and tonight's bed agree from the first line to the goodnight: the little house at the end of a country lane; the front or back bedroom with bunk or single beds and the grown-up in the other bedroom; a camp on the bedroom floor tonight, just for fun; the big white van slept in instead, tonight a van night; staying-with-the-grown-up days and the Animal Hospital charity shop (two toys each, ages to choose, the grown-up waiting on a sofa for sale, once gently snoring in public - all true); and the red front door as one rare variant, kept for continuity, no longer every night's house. Fitting is honest or rests: van and charity need the grown-up along (the van is his, the toys are bought by him), van and camp rest where a friend travels (her bed line belongs to a bed), a solo child has a single bed, never bunk beds, and storybook, animal and machine heroes keep their own homes and beds exactly as before. A family's own home text outranks the drawn house phrase; the furniture still stands.
    const homePlan122 = (() => { if (sh.fiction || !ppl.length || chs.length || ppl.some(x => x.kid && x.kid.adult)) return null;
        const kinds122 = ['lane', 'lane', 'lane', 'lane', 'lane', 'lane', 'lane', 'lane', 'bedrooms', 'bedrooms', 'bedrooms', 'reddoor']   /* V4.137: rare means rare (Laurence, 2026-12-13) - the lane house is the standard, the red door about one telling in twenty */.concat(F.none ? ['camp', 'camp'] : []).concat(papa && /^papa$/i.test(String(papa.name || '').trim()) ? ['charity', 'charity'] : []).concat(papa && /^papa$/i.test(String(papa.name || '').trim()) && F.none ? ['van', 'van'] : []);   // V4.148: the charity shop and the big white van are Papa's, in Cornwall (Laurence, 2026-12-14) - children live with their mum, they do not come to stay with her
        const kind122 = kinds122[Math.floor(Math.random() * kinds122.length)], kids122 = ppl.length, front122 = Math.random() < .5 ? 'front' : 'back', other122 = front122 === 'front' ? 'back' : 'front', bunk122 = kids122 > 1 && Math.random() < .5;
        const custom122 = homeText(), lane122 = kind122 !== 'reddoor', seaside122 = transK === 'boat' && !custom122;   // V4.145: the setting earns the boat (Laurence, 2026-12-14) - a harbour departure belongs to a street in a seaside town, not the end of a country lane; a family's own home text still outranks the drawn house
        const home122 = custom122 || (seaside122 ? (lane122 ? 'the small house in the picturesque town close to the sea' : 'the small house with the red front door') : lane122 ? 'the little house at the end of the country lane' : kit.person.home), homeFirst122 = custom122 ? homeFirstOf(custom122) : seaside122 ? (lane122 ? 'a small house in a picturesque town that was close to the sea' : 'a small house with a red front door. It stood in a picturesque town that was close to the sea') : lane122 ? 'a little house at the end of a country lane' : kit.person.homeA;   // V4.182: Laurence's opening shape - a small house in a picturesque town that was close to the sea, who and where in separate sentences, no stacked street/seaside-town phrase and no harbour sentence after it
        const beds122 = bunk122 ? 'bunk beds' : kids122 > 1 ? 'single beds' : 'a single bed';
        const bed122 = kind122 === 'camp' ? (kids122 > 1 ? 'their camp on the ' + front122 + ' bedroom floor' : '{his} camp on the ' + front122 + ' bedroom floor')
            : kind122 === 'van' ? (kids122 > 1 ? 'their beds in the big white van' : '{his} bed in the big white van')
            : kind122 === 'bedrooms' ? (kids122 > 1 ? 'their ' + beds122 + '. Each bed had a soft, squashy pillow' : '{his} own single bed. It had a soft, squashy pillow')
            : kids122 > 1 ? 'their ' + beds122 + '. Each bed had a soft, squashy pillow' : '{his} own single bed. It had a soft, squashy pillow';  // V4.152: class 9   // V4.131: every home plan names tonight's beds, so the close lands in the beds the opening set, never generic comfy beds
        const bedShort122 = kind122 === 'camp' ? (kids122 > 1 ? 'their camp on the ' + front122 + ' bedroom floor' : '{his} camp on the ' + front122 + ' bedroom floor') : kind122 === 'van' ? (kids122 > 1 ? 'their beds in the big white van' : '{his} bed in the big white van') : kind122 === 'bedrooms' ? (kids122 > 1 ? 'their ' + beds122 : '{his} single bed') : 'bed';   // V4.122: the short bed form names tonight's actual bed, so a telling with its own close (the alien's teeth-and-bed) lands in the same bedroom, camp or van
        const room122 = (kids122 > 1 ? 'The children slept in the ' + front122 + ' bedroom in their ' + beds122 + '.' : '{Name} slept in the ' + front122 + ' bedroom in {his} single bed.') + (papa && !/^gina$/i.test(String(papa.name || '').trim()) ? ' {papa} slept in the ' + other122 + ' bedroom.' : '');   // V4.173: Gina is a friend looking after the children today, not their mum and not living there (Laurence, 2026-12-15) - no bedroom of hers in their house
        const open122 = kind122 === 'bedrooms' ? room122
            : kind122 === 'camp' ? room122   /* V4.133: the camp is decided when they get home, not opening furniture (Laurence, 2026-12-13) */
            : kind122 === 'van' ? '{papa} had a big white van. Sometimes, just for fun, ' + (kids122 > 1 ? 'they all' : '{Name} and {papa}') + ' slept in the van instead.'
            : kind122 === 'charity' ? room122 + ' Sometimes {Name} came to stay with {papa} in Cornwall. Nearby was a big Animal Hospital charity shop. Every day they went there. {papa} bought {Name} two toys' + (kids122 > 1 ? ' each' : '') + '. Choosing took ages. {papa} sat and waited on a sofa that was for sale. Once, {papaHe} fell asleep there. {PapaHe} was gently snoring in public. Then {Name} woke {papaHim} up, very gently.'
            : room122;
        return { kind: kind122, seaside: seaside122, home: home122, homeFirst: homeFirst122, bed: bed122, bedShort: bedShort122, open: open122, room: front122, kids: kids122 }; })();
    const deferredFestive120 = () => { if (!deferredFestiveK) return null;
        const words120 = { party: ['Oh, we didn\'t have the party?', 'it'], dance: ['Oh, we didn\'t have the dance?', 'it'], gifts: ['Oh, we didn\'t swap our presents?', 'them'], picnic: ['Oh, we didn\'t have the picnic?', 'it'], fireworks: ['Oh, we didn\'t have the fireworks?', 'them'], singsong: ['Oh, we didn\'t have the sing-song?', 'it'] }[deferredFestiveK];
        const childSpeakers120 = ppl.filter(x => !(x.kid && x.kid.adult)).map(x => x.name), speakers120 = childSpeakers120.length ? childSpeakers120 : names.slice(0, 1);
        const verb120 = !childSpeakers120.length && heroKindOf(sh) === 'machine' ? 'beeped, very softly,' : !childSpeakers120.length && heroKindOf(sh) === 'animal' ? 'murmured' : 'mumbled';
        const second120 = speakers120.length > 1 || papa || !F.none || chs.length ? ' "Can we have ' + words120[1] + ' another day?"' + (speakers120.length > 1 ? ' murmured ' + speakers120[1] + '.' : '') : '';
        return { first: speakers120[0], text: '"' + words120[0] + '" ' + verb120 + ' ' + speakers120[0] + '.' + second120 }; };   // V4.120: the deferred celebration is named by whoever is falling asleep - the children where there are children, the animal or machine hero fitted in kind where there are none; the second line rests only for a truly solo sleeper with nobody to ask
    const partner = !F.none && probK !== 'birthday' ? F.name : papa ? cap(String(papa.name).trim()) : probK === 'birthday' ? P.helperShort || '' : '';
    const pair = group ? names.slice().sort(() => Math.random() - .5).slice(0, 2) : partner ? [names[0], partner].sort(() => Math.random() - .5) : null;
    if (pair && !group && !F.none && !F.pal && /dog|kitten|cat|hedgehog/.test(String(F.kind || F.petKind || '')) && pair.includes(F.name)) { if (papa) pair[pair.indexOf(F.name)] = cap(String(papa.name).trim()); else conflictK = null; }   // V4.15: a puppy, kitten or hedgehog friend cannot be a falling-out partner - the conflict pieces are spoken (Step 6 loop 2)
    if (!pair) conflictK = null;   // a disagreement needs two people
    const spots = probK === 'alien' ? (placeK === 'river' ? [P.spots[1], P.spots[0], P.spots[2]] : P.spots.slice()) : P.spots.slice().sort(() => Math.random() - .5);   // alien corners: the spots stand in tour order, so Pling lands by the last tour stop and the button is found by the middle one - one geography, shown then paid off
    if (probK === 'storm' || probK === 'lullaby' || probK === 'upsidedown') { const sn = String(P.snug || '').toLowerCase(), clash = x => String(x).toLowerCase().split(/\W+/).some(w => w.length > 3 && !['with', 'that', 'little', 'great', 'very'].includes(w) && sn.includes(w)) ? 1 : 0; spots.sort((a, b) => clash(a) - clash(b)); }   // V2.13: the shelter that works is never the one already tried   // V4.65: upsidedown joins them (launch-gate round 4, class BB) - the turned map's X lands on the snug, so the snug's own spot may not be spot1, where the unturned map sends them to pat all around and find nothing
    if (probK === 'lullaby' && placeK === 'faraway') { const others129 = spots.filter(x => x !== 'a whispering tree'); spots.length = 0; spots.push(others129[0], others129[1], 'a whispering tree'); P.snug = 'a hollow in the whispering tree'; P.snugShort = 'the hollow'; }   // V4.129: in a faraway land the lullaby's geography is Laurence's telling (2026-12-12) - the whispering tree is always a tour stop, the Bird sits in it, and her home is its hollow; no sparkly branch from nowhere
    const fhe = F.pron === 'he', nhe = N && N.pron === 'he';
    // The gatekeeper (one of your characters, if they guard this land; otherwise the land's own), and Papa
    const G = kit.gates[placeK] || null, gateOn = !!(T && G && (T.gate || (!G.onlyGate && placeK === 'sea')));   // V3.66: changes of form only come by the Secret Way (the extinct rule), except under the sea, where the merfolk change is how anyone gets there   // Albert only comes by the magic globe
    const ownKeepers = charsAll().filter(c => !c.spell && c.gate && c.place === placeK);   // V4.88: the place's keeper pool on the engine side - the family's pick (o.keeper) names one of them, the land's second keeper ('kit2', where the land carries one), or the land's own ('kit'); unpicked, your own gatekeeper stands first, as before
    const ownKeeper = o.keeper && String(o.keeper).startsWith('char:') ? (ownKeepers.find(c => 'char:' + c.id === o.keeper) || ownKeepers[0]) : o.keeper ? null : ownKeepers[0];
    const keeper = !G || !(T && T.gate) ? null :   // V0.66: the gatekeeper only comes with the Secret Way
         ownKeeper ? { name: ownKeeper.name, kind: kit.charTypes[ownKeeper.type].kind, pron: ownKeeper.pron, chant: String(ownKeeper.chant || '').replace(/[{}]/g, '').trim() || G.keeper.chant } : (o.keeper === 'kit2' && G.keeper2 ? G.keeper2 : G.keeper);
    const C = conflictK ? kit.conflicts[conflictK] : null;
    const keeperIn = keeper && (names.includes(keeper.name) || F.name === keeper.name);
    const khe = keeper && keeper.pron === 'he';
    let speaker = 0;
    const palF = !F.none && probK !== 'birthday', palP = !palF && papa; palIsPapa = !!palP;
    const mutePal = palF && /dog|kitten|cat|hedgehog/.test(String(F.kind || F.petKind || ''));   // V4.15: the pal is a friend who does not talk (Step 6 loop 2)
    const tokPal = palF ? F.name : palP ? cap(String(papa.name).trim()) : 'a little mouse';
    // V4.123: NO PEDALLING STRAIGHT INTO A MAGICAL LAND (Laurence, 2026-12-12, Nicola's den). An ordinary vehicle stops at the land's edge; the party is seen going through its door or gate, whole party named, and seen coming back through to the vehicle waiting outside. The Secret Way and the magical rides (carpet, broomstick) keep their own arrivals. In the den the arranged guide waits at the door, before the party is inside the guide's land, and leads them in
    const threshold123 = !!T && !T.gate && !['carpet', 'broom'].includes(transK) && ['fairyland', 'giantland', 'witchland', 'pudding', 'faraway', 'dino'].includes(placeK);
    const door123 = { pudding: ['In the hedge stood a chocolate door.', 'the chocolate door'], fairyland: ['In the hillside stood a big, heavy door.', 'the big, heavy door'], giantland: ['In the high hedge stood a giant gate.', 'the giant gate'], witchland: ['In the stone wall stood a creaky iron gate.', 'the creaky iron gate'], faraway: ['In the hedge stood a little golden door.', 'the little golden door'], dino: ['Between two great flat stones stood a gate.', 'the stone gate'] }[placeK] || ['', 'the door'];
    const party123 = members.map(m => m.name); if (papa && !party123.includes(cap(String(papa.name).trim()))) party123.push(cap(String(papa.name).trim())); if (!F.none && F.name && !party123.includes(F.name)) party123.push(F.name);
    const guideAtDoor123 = threshold123 && probK === 'den' && !!P.helperShort && !party123.includes(P.helperShort);
    const giftPair123 = (() => { const pair = ((kit.gifts || {})[placeK] || (kit.gifts || {}).default || ['a big hug', 'a big hug']).slice(); if (seasonK === 'snow' && /daisy|flowers|posy|garland/.test(pair[0])) pair[0] = 'a little snowman, no bigger than a thumb'; return pair; })();   // V4.123: no daisy chain on a snow morning - the gift fits the season as well as the place
    const wonder131 = sp => { const w = String(sp || '').toLowerCase();   // V4.131: wonder told at every tour stop - a spot tour names what is seen there, never a bare list
        if (/tree|willow|oak|acacia|gum/.test(w)) return 'Its leaves whispered overhead.';
        if (/pond|lake|stream|river|water|pool/.test(w)) return 'The water sparkled in the light.';
        if (/hill|mountain|dune|cliff/.test(w)) return 'From there, they could see for miles.';
        if (/house|hut|barn|shed|castle|palace|tower/.test(w)) return 'Its windows shone in the light.';
        if (/flower|garden|fern|leaf|grass|heather/.test(w)) return 'Bees hummed busily round it.';
        if (/bridge|gate|door|path/.test(w)) return 'It creaked softly as they passed.';
        if (/cave|hollow|log|roots/.test(w)) return 'Inside, it was dark and secret.';
        return 'It was a wonderful sight, up close.'; };

    // V4.151: CLASS 8 - friend furniture / body capability. Every friend does real work fitted to her body, and no friend gathers, crawls, claps or holds without the means: hooves stamp and shoulders lean, paws pat and noses push, wings flutter and talons carry, tiny hands and soft arms do what hands and arms can. The tables below are the one place each body's means are stated; den, trick, alien and sing-song tokens spend them, and the closing pass guards the rest.
    const fk151 = F.none ? '' : String(F.petKind || F.charType || friendK || '');
    const applause151 = { unicorn: 'stamped {fhis} hooves, clip-clop, clip-clop', pony: 'stamped {fhis} hooves, clip-clop, clip-clop', puppy: 'bounced and wagged {fhis} tail, thump, thump, thump', kitten: 'patted {fhis} little paws together, pat, pat, pat', teddy: 'clapped {fhis} soft paws together', owl: 'flapped {fhis} wings and hooted, twit-twoo, twit-twoo', fairy: 'clapped {fhis} tiny hands', hedgehog: 'bounced up and down, twitching {fhis} little nose' }[fk151] || 'clapped';
    const count151 = { unicorn: 'stamped one hoof for every number, very quietly', pony: 'stamped one hoof for every number, very quietly', puppy: 'thumped {fhis} tail for every number, very quietly', kitten: 'patted one little paw for every number, very quietly', teddy: 'counted on {fhis} soft paws, very quietly', owl: 'nodded {fhis} head for every number, very quietly', fairy: 'counted on {fhis} tiny fingers, very quietly', hedgehog: 'twitched {fhis} nose for every number, very quietly' }[fk151] || 'counted along too, very quietly';
    const gather151 = { unicorn: '{friend} dragged the longest pieces along with {fhis} teeth. {FHe} carried the leafy ones across {fhis} back.', pony: '{friend} dragged the longest pieces along with {fhis} teeth. {FHe} carried the leafy ones across {fhis} back.', puppy: '{friend} carried the sticks in {fhis} mouth, one by one. {FHe} dragged the leafy branches behind {fhim}.', kitten: '{friend} dragged the smallest sticks with {fhis} little paws. {FHe} patted the leafy branches into a pile.', teddy: '{friend} gathered armfuls in {fhis} soft arms, one armful at a time.', owl: '{friend} carried sticks in {fhis} talons, one by one. {FHe} dropped the leafy branches from above.', fairy: '{friend} dragged the smallest sticks with {fhis} tiny hands. {FHe} sprinkled pixie dust, and the leafy branches floated down.', hedgehog: '{friend} pushed the smallest sticks along with {fhis} nose. {FHe} snuffled the leafy branches into a pile.' }[fk151] || '';
    const hold151 = { unicorn: '{friend} leaned {fhis} shoulder against the walls, holding them steady.', pony: '{friend} leaned {fhis} shoulder against the walls, holding them steady.', puppy: '{friend} put {fhis} paws against the bottom sticks, holding them steady.', kitten: '{friend} put {fhis} little paws against the bottom sticks, holding them steady.', teddy: '{friend} held the walls steady in {fhis} soft arms.', owl: '{friend} perched on top, holding a branch steady in {fhis} talons.', fairy: '{friend} held one leafy branch steady with {fhis} tiny hands.', hedgehog: '{friend} sat with {fhis} nose against the bottom stick, holding it steady.' }[fk151] || '{friend} held the walls steady.';
    const alienHold151 = { unicorn: '{friend} steadied the little spaceship with {fhis} nose. It did not wobble.', pony: '{friend} steadied the little spaceship with {fhis} nose. It did not wobble.', puppy: '{friend} put {fhis} paws on the little spaceship, holding it steady.', kitten: '{friend} put {fhis} little paws on the little spaceship, holding it steady.', teddy: '{friend} held the little spaceship steady in {fhis} soft arms.', owl: '{friend} held the little spaceship steady in {fhis} talons.', fairy: '{friend} held the little spaceship steady with {fhis} tiny hands.', hedgehog: '{friend} sat with {fhis} nose against the little spaceship, holding it steady.' }[fk151] || '{friend} held the little spaceship very steady.';
    const alienCarry151 = { unicorn: '{friend} carried the little spaceship slowly across {fhis} back.', pony: '{friend} carried the little spaceship slowly across {fhis} back.', puppy: '{friend} carried the little spaceship very gently in {fhis} mouth.', kitten: '{friend} pushed the little spaceship along very slowly with {fhis} little paws.', teddy: '{friend} carried the little spaceship carefully in {fhis} soft arms.', owl: '{friend} carried the little spaceship carefully in {fhis} talons.', fairy: '{friend} picked the little spaceship up carefully with {fhis} tiny hands.', hedgehog: '{friend} pushed the little spaceship along very slowly with {fhis} nose.' }[fk151] || '{friend} picked the little spaceship up very carefully.';
    const rock151 = { unicorn: '{friend} nudged the smaller rocks along with {fhis} nose.', pony: '{friend} nudged the smaller rocks along with {fhis} nose.', puppy: '{friend} pushed the smaller rocks along with {fhis} paws.', kitten: '{friend} pushed the smaller rocks along with {fhis} little paws.', teddy: '{friend} gathered smaller rocks in {fhis} soft arms.', owl: '{friend} carried smaller rocks in {fhis} talons, one by one.', fairy: '{friend} rolled the tiny pebbles along with {fhis} tiny hands.', hedgehog: '{friend} pushed the smaller rocks along with {fhis} nose.' }[fk151] || '';
    const entry151 = { unicorn: 'ducked {fhis} head and stepped carefully inside', pony: 'ducked {fhis} head and stepped carefully inside', puppy: 'squeezed in through the doorway', kitten: 'squeezed in through the doorway', teddy: 'crawled in on {fhis} soft paws', owl: 'fluttered in under the roof', fairy: 'fluttered in through the doorway', hedgehog: 'squeezed in through the doorway' }[fk151] || 'came inside too';
    const reaction151 = { unicorn: '{friend} tossed {fhis} rainbow mane, and tiny rainbows sprang up.', pony: '{friend} swished {fhis} tail and went clip-clop, clip-clop.', puppy: '{friend} wagged {fhis} tail so hard that {fhis} whole body wiggled.', kitten: '{friend} purred and purred, like a tiny engine.', teddy: '{friend} opened {fhis} soft arms for a hug.', owl: '{friend} hooted softly, twit-twoo, twit-twoo.', fairy: '{friend} tipped {fhis} pointy red hat, and sparkles danced.', hedgehog: '{friend} twitched {fhis} little pointy nose, very pleased.' }[fk151] || '{friend} was right there too.';
    const tok = { lullClick: '', teddyClick: '', togetherWord: names.length > 1 ? ' together' : '', partyInside: andList(party123), thanker: N ? N.name : '\u0001', waitFor: Q.waitFor || 'everything to be sorted out', oneName: names[0], oneName2: names.length > 1 ? names[1] : names[0], oneNameHe: (() => { const m133 = members.find(m => m.name === names[0]) || {}; return m133.pron === 'he' ? 'He' : 'She'; })(), oneNamehe: (() => { const m143 = members.find(m => m.name === names[0]) || {}; return m143.pron === 'he' ? 'he' : 'she'; })(), oneName2He: (() => { const m89 = members.find(m => m.name === (names.length > 1 ? names[1] : names[0])) || {}; return m89.pron === 'he' ? 'He' : 'She'; })(), oneName2he: (() => { const m89 = members.find(m => m.name === (names.length > 1 ? names[1] : names[0])) || {}; return m89.pron === 'he' ? 'he' : 'she'; })(), oneName2his: (() => { const m89 = members.find(m => m.name === (names.length > 1 ? names[1] : names[0])) || {}; return m89.pron === 'he' ? 'his' : 'her'; })(), oneNameHis: (() => { const m103 = members.find(m => m.name === names[0]) || {}; return m103.pron === 'he' ? 'his' : 'her'; })(), duckHide: (Q.hideByPlace || {})[placeK] || 'the tall reeds', duckLook: (Q.lookByPlace || {})[placeK] || '{oneName} peeped in.', pal: palF ? F.name : palP ? cap(String(papa.name).trim()) : '\u0001', palPoss: palF ? F.name + "'s" : palP ? cap(String(papa.name).trim()) + "'s" : "\u0001's",   // V4.89: {oneName2} - the second hero (the lead hero where there is only one), for the beats a telling casts by role rather than by turn: in the beach Treasure Hunt the hero who has been looking closest cries what the bottle holds, remembers the map and points out the cave (Laurence's fourth pass names Flora, the second hero of his configuration); {oneName2He} is her pronoun, capitalised
        palHis: palF ? (F.pron === 'he' ? 'his' : 'her') : palP ? (papa.pron === 'she' ? 'her' : 'his') : '\u0002', palHim: palF ? (F.pron === 'he' ? 'him' : 'her') : palP ? (papa.pron === 'she' ? 'her' : 'him') : '\u0003',
        tripper: palF ? F.name : palP ? cap(String(papa.name).trim()) : names[0], hard: Q.hard || 'It was long, and tricky, and very tiring.', others: noF ? (papa ? cap(String(papa.name).trim()) : 'everyone else') : papa ? 'everyone else' : F.name,
        nsaid: N && (N.said || (N.spell ? 'cackled' : 'boomed')) || 'boomed', tripOver: Q.tripOver || (G && G.trip && (T && T.gate || !/\bboat\b/.test(G.trip)) ? G.trip : 'a little stone'), We: allNames.length > 1 ? 'We' : 'I', Were: allNames.length > 1 ? "We're" : "I'm", meUs: allNames.length > 1 ? 'us' : 'me', wasW: group ? 'were' : 'was', tidyChild: group ? 'tidy children' : 'a tidy child', theBikes: ppl.length + (papa ? 1 : 0) > 1 ? 'the bikes' : 'the bike', bikeLights: ppl.length + (papa ? 1 : 0) > 1 ? 'the bikes\' little lights' : 'the bike\'s little light', weI: allNames.length > 1 ? 'we' : 'I', highUp: 'towards ' + P.high, aClearHeart: group ? 'clear, happy hearts' : 'a clear, happy heart', guestS: allNames.length > 1 ? 'guests' : 'guest', hisTheirs: group ? 'theirs' : his === 'his' ? 'his' : 'hers', leadPoss: members.length ? members[0].name + "'s" : "'s",   // V4.42: the carrier NAMED - the lead hero's name in the possessive (the first-named member, the engine's oneName; the possessive is formed the app's one way, name + "'s", as in {palPoss} and {NameS} - "Mr Buttons's eye" too), for the places where a single hero's arm or finger does the thing while the party acts around them (the teddy tucked at the boardings and the find, the finger on the globe). V4.40/V4.41 used the lead hero's his/her, but a pronoun still does not say WHOSE when two heroes share a gender: "tucked under his arm" with Papa and Rumble aboard ("Whose arm?" - Laurence), "her finger" for Frankie and Flora
        giftGive: giftPair123[0], giftGet: giftPair123[1], giftTo: probK === 'bean' ? 'the Cloud Giant' : '{helper}',
        tThey: (allNames.length > 1 || !F.none || papa) ? 'they' : he, heroThem: names.length > 1 ? 'them' : him, tThem: (allNames.length > 1 || !F.none || papa) ? 'them' : him, tTheir: (allNames.length > 1 || !F.none || papa) ? 'their' : his, TTheir: (allNames.length > 1 || !F.none || papa) ? 'Their' : (he === 'she' ? 'Her' : 'His'), TThey: (allNames.length > 1 || !F.none || papa) ? 'They' : He, tWere: (allNames.length > 1 || !F.none || papa || group) ? 'were' : 'was', tEvery: (allNames.length > 1 || !F.none || papa) ? 'everyone' : he, TEvery: (allNames.length > 1 || !F.none || papa) ? 'Everyone' : He, tEveryObj: (allNames.length > 1 || !F.none || papa) ? 'everyone' : him, tSelf: (allNames.length > 1 || !F.none || papa) ? 'themselves' : (he === 'she' ? 'herself' : 'himself'), tNoses: (allNames.length > 1 || !F.none || papa) ? 'noses' : 'nose', tAreWe: (allNames.length > 1 || !F.none || papa) ? 'Are we' : 'Am I', tWeve: (allNames.length > 1 || !F.none || papa) ? "we've" : "I've", tUs: (allNames.length > 1 || !F.none || papa) ? 'us' : 'me', tWe: (allNames.length > 1 || !F.none || papa) ? 'we' : 'I', TWe: (allNames.length > 1 || !F.none || papa) ? 'We' : 'I', tAmAre: (allNames.length > 1 || !F.none || papa) ? 'are' : 'am', tOffBikes: (ppl.length + chs.length + (papa ? 1 : 0) + (F.pal ? 1 : 0)) > 1 ? 'their bikes' : 'the bike', palHe: palF ? (F.pron === 'he' ? 'he' : 'she') : palP ? (papa.pron === 'she' ? 'she' : 'he') : '\u0004', tEverybody: (allNames.length > 1 || !F.none || papa) ? 'everybody' : he, tEverybodys: (allNames.length > 1 || !F.none || papa) ? "Everybody's" : PRONOUNS[he === 'he' ? 'he' : 'she'][4], tAllSaid: (() => { const c = allNames.length + (F.none ? 0 : 1) + (papa ? 1 : 0); return c === 1 ? he + ' said' : c === 2 ? 'they both said' : 'they all said'; })(), keepGoer: palF ? F.name : palP ? cap(String(papa.name).trim()) : allNames.length > 1 ? allNames[allNames.length - 1] : (P.helperShort || 'a little mouse'), tCleverLook: (allNames.length > 1 || !F.none || papa) ? 'If we all look together, very carefully..." And they did' : 'I\'ll look very carefully, low and high..." And ' + he + ' did', raceLine: !F.none ? `They had a race, just for fun, and ${F.name} won. {Name} felt {his} cheeks go hot and cross. But then {he} took a deep breath, and said, "Well done, ${F.name}! That was a good race."` : `{Name} had a race, just for fun, with a little rabbit who was hopping by, and the rabbit won. {Name} felt {his} cheeks go hot and cross. But then {he} took a deep breath, and said, "Well done, little rabbit! That was a good race."`, jealFind: (palF || palP) ? tokPal + ' found the shiniest pebble of all' : 'A little mouse called Crumb came scurrying by with the shiniest pebble of all', jealPebble: (palF || palP) ? tokPal + ' found a shiny pebble, just the right size for a pocket' : 'A little mouse called Crumb found a shiny pebble, just the right size for a pocket', jealWho: (palF || palP) ? tokPal : 'Crumb', tPocketsHold: (allNames.length > 1 || !F.none || papa) ? 'everyone held on to the string as they looked, so nobody could wander off and no bit could be missed' : 'looped the other end from bush to bush as ' + he + ' went, so no bit could be missed, and no bit searched twice', tPocketsLaugh: (allNames.length > 1 || !F.none || papa) ? 'Everybody laughed. "Your messy pockets have saved the day!"' : '{Name} laughed. "My messy pockets have saved the day!"', tShareBerries: (allNames.length > 1 || !F.none || papa) ? 'shared them with everyone' : 'ate three, one by one, saving the rest for later', tGasped: (allNames.length > 1 || !F.none || papa) ? 'Everyone gasped.' : '{Name} gasped.', tEggCosy: (allNames.length === 2 && F.none && !papa) ? 'they both gathered round to keep it cosy' : (allNames.length > 1 || !F.none || papa) ? 'everyone gathered round to keep it cosy' : 'curled up round it to keep it cosy', tHelpedChange: (allNames.length > 1 || !F.none || papa) ? 'helped to change' : 'changed', tSaidTogether: (allNames.length > 1 || !F.none || papa) ? 'everyone said it together' : he + ' said it, all by ' + (he === 'she' ? 'herself' : 'himself'),   // V1.76: one version of each piece, for one child or company
        Name: andList(names), party: (() => { const list = names.slice(); if (papa) list.push(cap(String(papa.name).trim())); if (!F.none && F.name && !list.includes(F.name)) list.push(F.name); if (P.helperShort && (Q.helper || Q.helperFound || (Q.plot2 && Q.plot2.helper)) && !list.includes(P.helperShort)) list.push(P.helperShort); return andList(list.filter((x, i, a) => a.indexOf(x) === i)); })(), each: group ? ' each' : '', itThem: group ? 'them' : 'it', pocket: group ? 'pockets' : 'pocket', a_hero: aHero, a_heroNamed: sh.fiction ? H.a_hero + ' called ' + H.name : castNamed(members), a_heroNamedWas: sh.fiction ? 'was' : (members.length > 1 ? 'were' : 'was'), he, him, his, He, His, place: P.place, Place: P.Place, inPlace: P.inPlace, trainStop: P.trainStop || P.inPlace,
        readyFrame: (papa || members.some(m => m.adult)) ? ((placeK === 'beach' || Q.dayTrip) ? "The family was getting ready for today's adventure. " : "The family was getting ready for tonight's adventure. ") : ((placeK === 'beach' || Q.dayTrip) ? "The friends were getting ready for today's adventure. " : "The friends were getting ready for tonight's adventure. "),   // V4.86: the frame that precedes the Ready exchange where it is drawn (Laurence's second Treasure Hunt pass) - the noun follows the party (the family where their grown-up is along, the friends otherwise) and the register follows the story's clock (today at the beach, tonight elsewhere, as V4.85 ruled)   // V4.79: {party} - the whole party a story has brought on (Laurence's fourth lullaby reader pass): the heroes and companion, the grown-up who came along, the friend, and the helper where the adventure has helper beats (she is seeded on arrival, or travels as the gatekeeper), each once, in one list - for the beats that must account for everyone at once (the lullaby's search), so nobody the story has named is left standing nowhere
        hshe: P.hshe, HShe: cap(P.hshe), hher: P.hshe === 'he' ? 'him' : 'her', hhis: P.hshe === 'he' ? 'his' : 'her',
        spot1: spots[0], spot2: spots[1], spot3: spots[2], spot1The: String(spots[0]).replace(/^an? /, 'the '), spot2The: String(spots[1]).replace(/^an? /, 'the '), spot3The: String(spots[2]).replace(/^an? /, 'the '), tourWonder1: (Q.tourWonderBySpot || {})[spots[0]] || wonder131(spots[0]), tourWonder2: (Q.tourWonderBySpot || {})[spots[1]] || wonder131(spots[1]), tourWonder3: (Q.tourWonderBySpot || {})[spots[2]] || wonder131(spots[2]), homeWonder: (Q.homeWonderByPlace || {})[placeK] || '', birdComfort: (Q.comfortByPlace || {})[placeK] || '', snug: P.snug, snugThe: String(P.snug).replace(/^an? /, 'the '), snugShort: P.snugShort || P.snug, snugShortCap: cap(String(P.snugShort || P.snug || '')), snugIs: (() => { const w153 = String(P.snugShort || P.snug || '').replace(/^the /, '').split(' of ')[0].trim().split(' '); const head153 = w153[w153.length - 1] || ''; return /s$/.test(head153) && !/(ss|us)$/.test(head153) ? 'are' : 'is'; })(), dest: P.dest || P.place, signJunction: (kit.signposts[placeK] || {}).junction || 'path', birdPerch: (Q.perchByPlace || {})[placeK] || 'her branch', treeNeighbours: (Q.neighboursByPlace || {})[placeK] || '', store: (Q.storeByPlace || {})[placeK] || 'where it was kept', sound: P.sound, storm: P.storm,
        high: P.high, groundIn: P.groundIn, home: homePlan122 ? homePlan122.home : sh.fiction ? H.home : (homeText() || H.home), homeFirst: homePlan122 ? homePlan122.homeFirst : homeFirstOf(sh.fiction ? H.home : (homeText() || H.home)), helperName: P.helperShort || '', bed: homePlan122 ? homePlan122.bed : group ? kit.person.bedMany : H.bed, bedShort: homePlan122 ? homePlan122.bedShort : 'bed', bridge: P.bridge,
        friend: F.none ? '§F' : F.name, friendName: F.none ? '§F' : F.name, a_friend: F.kind, friendFull: F.full, friendHello: F.hello, friendBed: F.bed,
        fhe: F.none ? '§F' : fhe ? 'he' : 'she', fhim: F.none ? '§F' : fhe ? 'him' : 'her', fhis: F.none ? '§F' : fhe ? 'his' : 'her', FHe: F.none ? '§F' : fhe ? 'He' : 'She', FHis: F.none ? '§F' : fhe ? 'His' : 'Her',
        naughty: N ? N.name : '', naughtyFull: N ? N.full : '', naughtyJoin: N && probK !== 'trick' ? N.join : '', naughtyJoinFarewell: N && probK !== 'trick' && !(Q.endingScenes && Q.endingScenes[endK]) ? N.join : '', signDest: (kit.signposts[placeK] || {}).tonight || 'Ancient Forest', signPromise: (kit.signposts[placeK] || {}).promise || 'Fairy Land',   // V4.111: the signpost's arms as tokens, so a telling's premise, tour and arrival can name tonight's destination before the signpost itself is met; and a chosen baddy who IS the blocker (the trick) never materialises at the ending scene - he stays at his bridge, thanked there
        naughtyBye: N && probK !== 'trick' ? '{naughty} waved goodbye too, smiling a big, new, friendly smile.' : '',   // V4.111: the trick's blocker is thanked at his bridge and waves the party through on the lead-back; no second goodbye materialises at the way out or after the keeper's
        nhe: nhe ? 'he' : 'she', nhim: nhe ? 'him' : 'her', nhis: nhe ? 'his' : 'her', NHe: nhe ? 'He' : 'She', NHis: nhe ? 'His' : 'Her', spellFull: N && N.spell ? N.spell.full : '',
        papaClimb: papa ? `, with ${papa.name || 'Papa'} puffing along behind` : '', heavy: transK === 'secret' && /boulder/.test(P.heavy || 'boulder') ? 'a fallen tree trunk' : P.heavy || 'a great big boulder', sticks: P.sticks || 'long sticks', leafy: P.leafy || 'big leafy branches', mended: '', cA: pair ? pair[0] : '', cB: pair ? pair[1] : '', magic: T && !T.natural.includes(placeK) && placeK !== 'sea' ? soloTr(T.magic) : '', water: P.water || 'the deep, cool water',
        keeper: keeper ? keeper.name : '', keeperKind: keeper ? keeper.kind : '', khe: khe ? 'he' : 'she', Khe: khe ? 'He' : 'She', khis: khe ? 'his' : 'her', chant: keeper ? keeper.chant : '',
        keeperFull: keeper ? keeper.name + (() => { const kd = keeper.kind || '', w = String(keeper.name).split(' ').pop().toLowerCase();
            const rest = kd.toLowerCase().includes(w) ? kd.replace(new RegExp('^an? [^,]*?\\b' + w + 's?\\b', 'i'), '').replace(/^[ ,]+/, '') : kd; return rest ? ', ' + (/^(an?|the|who|with|in|on|from|and|as|so|one|two|three|four|five|six|seven|eight|nine|ten|hundreds?)\b/i.test(rest) ? rest : (/^[aeiou]/i.test(rest) ? 'an ' : 'a ') + rest) : ''; })() : '',
        papa: papa ? cap(String(papa.name).trim()) : '', papaHis: papa && papa.pron === 'she' ? 'her' : 'his',
        gnPals: (() => { const who = []; if (papa) who.push(cap(String(papa.name).trim())); if (!F.none && !F.pal && F.bed && !/(waved|said|whispered) goodnight/.test(F.bed)) who.push(F.name); return who.length ? '"' + who.map(n => 'Goodnight, ' + n).join('. ') + '," said ' + andList(names) + '. ' : ''; })(),   // V4.44: P2 (the polish study) - the heroes' spoken goodnight to whoever came home with them, for the end pieces that carry it: the grown-up who came along, and the friend when she beds down with them ({friendBed} is in those same pieces, so she is in the room). A pal is left out - her bed line is already a whispered goodnight between the two of them - and so is a friend whose own bed line already waves or says her goodnight, so nobody is goodnighted twice (the V3.52 lint counts them)
        papaWith: '', papaHe: papa && papa.pron === 'she' ? 'she' : 'he', papaHim: papa && papa.pron === 'she' ? 'her' : 'him', PapaHe: papa && papa.pron === 'she' ? 'She' : 'He', PapaHis: papa && papa.pron === 'she' ? 'Her' : 'His', papaGesture: papa ? cap(String(papa.name).trim()) + (papa.pron === 'she' ? ' clicked her fingers.' : ' clicked his fingers.') : '',   // V4.93: the grown-up's signature gesture, the mark of the magic's start (Laurence's ruling, 2026-12-10, revised the same day) - the click is for EVERY magic starting, both genders: he clicks his fingers, she clicks hers (the nose touch was NOT taken up - Laurence is keeping the nose rub and the blink free for other uses). ONE gesture per grown-up, the same in every story, fitted by the same person-fitting as {papaMagic}. The gesture and the magic arrive together; the story never says the one caused the other, and the grown-up never explains it - children learn to watch for it, as they watch for the book in his pocket. It stands exactly once in a story with a grown-up along, at the magic's first moment (the assembly seats below), and never in a story with none. And it is never undone: the magic always wears off naturally at the story's end, never by a counter-gesture, a counter-spell or an un-clicking (class 140 guards it)
        papaMagic: papaMagicKind(papa), papaMagicWas: papaMagicKind(papa) === 'Witch' ? 'might be a witch' : papaMagicKind(papa) === 'Fairy' ? 'might be a Fairy' : 'used to be a ' + papaMagicKind(papa),   // V4.117: the introduction's verb fitted to the kind - a Wizard or a Fairy is what they USED to be; a witch is what Gina MIGHT be, suspected and never confirmed, and she would not say either way   // V4.90: the grown-up's magic hint, fitted to the person - a Fairy for a grown-up who is she (Laurence's ruling: a fairy, not a white witch), the Wizard for one who is he; a record whose pron is neither falls to the Wizard, as every pronoun token in this table falls to its he-form   // V4.84: the capitalised possessive stands with PapaHe - the rewritten transformation pieces open on it ("{PapaHis} roar was the loudest of all"), and without the token it stood unfilled in the story
        gateBack: G ? G.back : '', gateArrive: G ? G.arrive || '' : '', teddyHome: '',
        keeperHomeBye: keeper && !keeperIn && !(papa && keeper.name === cap(String(papa.name).trim())) && !(P.helperShort === keeper.name && (Q.helper || Q.helperFound || (Q.plot2 && Q.plot2.helper))) ? '{keeper} was waiting at the entrance, as always. "Goodbye, {keeper}," said {oneName}. "Thank you for looking after the Secret Way." ' + (placeK === 'forest' && keeper.name === 'Old Toad' ? '{keeper} blinked {khis} big round eyes. "Mind the roots," {khe} said.' : '{keeper} nodded. "Come again soon," {khe} said.') : '',   // V4.100: the keeper's goodbye stands AFTER the return journey and the magic fading (Laurence, 2026-12-10, proceeding on the V4.99 comparison's finding) - the old {keeperBye} clause waved goodbye mid-return, before the tunnel, though the keeper waits at the home-side entrance. The party is seen arriving ({gateArrive}, each gate's own home-side sentence) and the goodbye is said to the keeper in person, fitted to him: Old Toad blinks his big round eyes and repeats his warning; every other keeper nods and asks them back. It stands down where the keeper travelled with the party (a hero or friend, the grown-up, or the helper whose beats he carries) - nobody waits at an entrance they never left
        changeWhen: T && T.gate ? (G && G.when || 'as they went') : (allNames.length > 1 || !F.none || papa) ? 'as they arrived' : 'as ' + he + ' arrived',   // V0.79: the change happens when they get there changeMany: '', changeOne: '', changeLook: '', changePapa: '', changeCan: '', changeGo: '',
        changeLine: '', changeBack: '', changePeople: '', changeAnimal: '', changeAnimalHe: '', join: joinLine, thankUs: 'us', friendListen: F.none ? '' : ' {friend} listened as they went.', friendLook: F.none ? '' : ' {friend} looked as they went.', oneNamehe: (members.find(m => m.name === names[0]) || {}).pron === 'he' ? 'he' : 'she', duckNear: 'Nearby', papaHimself: papa && papa.pron === 'she' ? 'herself' : 'himself', step: Q.step || 'the way', stepNo: 0, feel: group ? 'feel' : 'feels'
    };
    { const clappers151 = names.concat(papa ? [cap(String(papa.name).trim())] : [], P.helperShort ? [P.helperShort] : []).filter((x, i, arr) => x && arr.indexOf(x) === i && (F.none || x !== F.name));
      tok.clapAlong = F.none ? 'They clapped along, soft and sleepy.' : andList(clappers151) + ' clapped along, soft and sleepy. {friend} ' + applause151 + ' along too.';
      tok.clapAlongShort = F.none ? 'Everyone clapped along.' : andList(clappers151) + ' clapped along. {friend} ' + applause151 + ' along too.';
      tok.clapParty = F.none ? 'They laughed and clapped.' : andList(clappers151) + ' laughed and clapped. {friend} ' + applause151 + ' too.';
      tok.denFriendGather = ''; tok.denFriendBuild = ''; tok.denInsideLine = ''; }
    const rideMagic93 = !!tok.magic;   // V4.93: whether the ride itself is magical, read before any gesture is loaded into the {magic} token - the opening's promise (magicTonight) and the near line's air/ground choice below keep reading THIS, so a rhythm click loaded into a natural ride never makes the ride count as magical
    let rhythmPlaced93 = false, clickPlaced103 = false;   // V4.103: the click stands only at the magic's start (Laurence's duckling reader note: no finger-snap for no reason) - a rhythm ride, a magical ride, the gate change and a friend's first talking claim it where they stand; otherwise it waits for the found-words/refrain seat beside the song's magic, and never lands bare on an arrival   // V4.93: a rhythm journey's click stands in the ride itself, so no later seat (the change line, the arrival) may stand it again
    if (papa && (transK === 'train' || transK === 'horse')) { const rhythm93 = transK === 'train' ? 'the wheels' : 'the hooves', click93 = ' And ' + cap(String(papa.name).trim()) + ' clicked ' + (papa.pron === 'she' ? 'her' : 'his') + ' fingers to the rhythm of ' + rhythm93 + '.'; tok.magic = click93 + tok.magic; rhythmPlaced93 = true; clickPlaced103 = true; }   // V4.93 RHYTHM FORM (Laurence's placement ruling, 2026-12-10): where the journey has a rhythm of its own, the click rides it - on the train, whose journey text already sounds the clickety-clack, and on the horse, whose hooves beat under the trotting, the grown-up clicks in time with it, stated as its own plain fact beside the rhythm ("And Papa clicked his fingers to the rhythm of the wheels"), never connected to the magic that follows. The click stands in the {magic} slot of the ride whether or not the ride is itself magical (a train's places are all natural to it, so its slot otherwise stands empty), and the magic - the gate's change, a friend's first talking, the place's own - follows after, unconnected
    else if (papa && tok.magic) { tok.magic = ' ' + tok.papaGesture + tok.magic; clickPlaced103 = true; }   // V4.93: a magical ride is the magic's start where it lands (the {magic} token only ever stands in the journey that is actually put, so the gesture lands exactly when the ride's magic does) - the grown-up does his gesture, and then the track curls, or the rainbow road appears; without a grown-up the effect stands alone, a visible beat with no announcement (Laurence's ruling)
    if (mutePal && !gateOn) tok.keepGoer = papa ? cap(String(papa.name).trim()) : allNames.length > 1 ? allNames[allNames.length - 1] : (P.helperShort || 'a little mouse');   // V4.15: the struggle's encourager must be someone who can talk (Step 6 loop 2)
    // The magic of the land: people change (into fairies, Martians...), and animals learn to talk
    let animal = null, shrinkWho = [];   // V3.31: whoever isn't changed by the land's magic (Muse: every member changes or shrinks exactly once)
    if (gateOn) {
        const ANIMALS = ['unicorn', 'puppy', 'kitten', 'owl', 'teddy', 'pony', 'hedgehog'], GT = kit.gateText, CH = G.change;
        const people = ppl.map(x => x.name).concat(F.pal ? [F.name] : []);   // only people change
        animal = !F.none && !F.pal && !F.charType && ANIMALS.includes(F.petKind || friendK) ? { name: F.name, pron: F.pron } : null;
        const ch = [];
        if (CH) {
            Object.assign(tok, { changeMany: people.length === 1 && CH.one ? (ppl[0] && ppl[0].pron === 'she' && CH.oneShe ? CH.oneShe : CH.one) : ppl.length && ppl.every(x => x.pron === 'she') && CH.manyShe ? CH.manyShe : CH.many,
                changeLook: people.length === 1 && CH.look ? lookOne(CH.look, ppl[0] && ppl[0].pron === 'he' ? 'his' : 'her') : people.length === 0 && papa && CH.look ? lookOne(CH.look, papa.pron === 'she' ? 'her' : 'his') : CH.look, changeOne: papa && papa.pron === 'she' && CH.oneShe ? CH.oneShe : CH.one, changePapa: CH.papa, changeCan: CH.can || '', changeGo: CH.go || '' });   // V4.82: a LONE changer takes the singular look, Papa included (the Fairyland corner of the lullaby matrix sweep: with nobody else changing, the gateText.papaOnly sentence spent {changeLook} raw - "Slowly, Papa turned into a fairy, with shimmering wings on their backs" - the group's phrase on one pair of shoulders; the people.length===1 branch has fitted the look since V0.86, and the papa-only branch now takes the same fitting with Papa's own possessive). Class 96 guards it
            if (probK === 'tries' && people.length && CH.can && Q.magicSolve) { Q.solve = [Q.magicSolve]; Q.helper = [Q.magicHelper]; }   // V0.89: the magic helps with the third try
            if (people.length) { ch.push(GT.people); if (papa) ch.push(GT.papa); } else if (papa) ch.push(GT.papaOnly);
            const gardenFolk = /garden folk/.test(String(CH.many) + String(CH.one)), storyHeroes = names.filter(nm => !people.includes(nm)); const shC = (chs || []).find(c => c.name === storyHeroes[0]) || H, shP = shC.pron === 'she' ? 'she' : shC.pron === 'they' ? 'they' : 'he';   // storybook heroes, like Wolfy, don't change
            shrinkWho = (people.length || papa) ? storyHeroes.concat(!F.none && !F.pal ? [F.name] : []) : []; tok.gardenChanged = gardenFolk && !!(people.length || papa);
            const friendStays = !F.none && !F.pal && !(!F.charType && ['unicorn', 'puppy', 'kitten', 'owl', 'teddy', 'pony', 'hedgehog'].includes(F.petKind || friendK));   // V4.82: the friend who does not change - an animal friend changes her own way (she learns to talk, GT.animal below) and a pal changes with the people, so neither is "unchanged"
            if (!gardenFolk && (people.length || papa) && storyHeroes.length && friendStays) ch.push(`But ${andList(storyHeroes.concat([F.name]).filter((x, i2, a) => a.indexOf(x) === i2))} stayed just the same, because they were perfect just as they were.`);   // V4.82: the unchanged are named TOGETHER and the sentence is said ONCE (the lullaby matrix sweep found the heroes and the friend each told it in one paragraph - "But Rumble stayed just the same... But Rose stayed just the same..." - one beat spent twice). Class 96 guards it
            else if (!gardenFolk && (people.length || papa) && storyHeroes.length) ch.push(`But ${andList(storyHeroes)} stayed just the same, because ${storyHeroes.length > 1 ? 'they were' : shP + ' was'} perfect just as ${storyHeroes.length > 1 ? 'they were' : shP + ' was'}.`);
            else if (!gardenFolk && (people.length || papa) && friendStays) ch.push('But {friend} stayed just the same, because {fhe} was perfect just as {fhe} was.');   // V1.27 (V3.31: in the garden, they shrink instead)
        }
        if (animal) ch.push(GT.animal);
        if (papa && ch.length && !rhythmPlaced93 && !rideMagic93) { ch[0] = '{papaGesture} ' + ch[0]; clickPlaced103 = true; }   // V4.93: the transformation is the magic's start by the Secret Way, so the grown-up's gesture stands immediately before its first line - before the people's change, before his own, or before the animal's talking where that is the only change; the magic then happens in the open, and no sentence announces it (Laurence's ruling). It stands down where the gesture already stands earlier in the story - in a rhythm ride's click, or in a magical ride's own start - so it never stands twice
        tok.changeLine = ch.join(' '); tok.changePeople = andList(people);
        { const subj152 = people.length > 1 ? 'They' : people.length === 1 ? ((ppl[0] && ppl[0].pron === 'she') ? 'She' : 'He') : (papa && papa.pron === 'she' ? 'She' : 'He'), was152 = subj152 === 'They' ? 'were' : 'was', look152 = String(tok.changeLook || '');
          const who152 = look152.split(/, who /), head152 = who152[0], tail152 = who152.slice(1).join(', who ');
          tok.changeLookSentence = !look152 ? '' : (/^who /.test(look152) ? subj152 + ' ' + look152.replace(/^who /, '') + '.' :
            (/^with /.test(head152) ? subj152 + ' had ' + head152.replace(/^with /, '') + '.' :
             /^in /.test(head152) ? subj152 + ' wore ' + head152.replace(/^in /, '') + '.' :
             subj152 + ' ' + was152 + ' ' + head152 + '.') + (tail152 ? ' ' + subj152 + ' ' + tail152 + '.' : '')); }   // V4.152: class 9 - the changed look is its own sentence or two, fitted to who changed; the who-clause (what they could do now) stands alone
        tok.changeAnimal = animal ? animal.name : ''; tok.changeAnimalHe = animal && animal.pron === 'he' ? 'he' : 'she';
        tok.changeBack = [CH && (people.length || papa) ? GT.back : '', animal ? GT.backAnimal : ''].filter(Boolean).join(' ');
    } else if (T) {   // V1.21: no change here, but an animal or toy friend still learns to talk on arrival
        const ANIMALS = ['unicorn', 'puppy', 'kitten', 'owl', 'teddy', 'pony', 'hedgehog'], GT = kit.gateText;
        animal = !F.none && !F.pal && !F.charType && ANIMALS.includes(F.petKind || friendK) ? { name: F.name, pron: F.pron } : null;
        if (animal) { const talk93 = GT.animal.replace(/^And /, ''); tok.changeLine = papa && !tok.magic ? (clickPlaced103 = true, tok.papaGesture + ' ' + talk93) : 'Just as {tThey} arrived, ' + talk93; tok.talkOnly = true;   // V4.45: the magic hangs on the arrival, not on a bare "then" (Laurence's reader redesign)   // V4.93: the announcement that hung here ("something magical happened") is dead (Laurence's ruling) - where a grown-up came along and the ride itself was not magical, his gesture stands at the arrival and the friend begins to talk; where the ride's own magic already began the story (the {magic} token carried his gesture), or no grown-up came, the talking hangs on the arrival itself, a visible beat with nothing announced
            tok.changeAnimal = animal.name; tok.changeAnimalHe = animal.pron === 'he' ? 'he' : 'she'; tok.changeBack = 'On the way, ' + GT.backAnimal; }
    }
    let helperNamed = !!(gateOn && keeper && P.helperShort && keeper.name === P.helperShort);   // V4.14: the gatekeeper-helper was introduced at the gate, so {helper} takes the short name (Step 5 loop 2: a stray comma where the descriptor was stripped)
    const collective = (papa || members.some(m => m.adult)) ? 'the little family' : 'the friends', collectiveS = (papa || members.some(m => m.adult)) ? "the little family's" : "the friends'";   // V4.86: the collective noun follows the party (Laurence's second Treasure Hunt pass) - where the party is the heroes plus Papa, their grown-up (along, or among the heroes), the party is "the little family"; other parties stay "the friends". The noun is the party's, as the getting-ready frame's is, so the two never disagree in one paragraph
    const once = t => t.replace(/\{(\w+)\}/g, (m, k, off, str) => {
        if ((k === 'Name' || k === 'NameS') && group && names.length >= 3) {   // so a long list of names isn't read out again and again
            const first = nameSeen++ === 0, poss = k === 'NameS';
            if (first) { const friendsWord = bigNamed++ % 2 === 1; return friendsWord ? (poss ? collectiveS : collective) : tok.Name + (poss ? "'s" : ''); }
            if (poss) return 'their';
            const before = str.slice(Math.max(0, off - 14), off).toLowerCase();
            return /\b(to|with|for|at|of|from|by|about|beside|behind|against|towards|past|after|around|round|near|like|than|into|onto|gave|give|told|showed|helped|hugged|thanked|asked|let|made|met|joined|followed|saw|watched|called|invited|carried|squeezed|nuzzled|welcomed|greeted|taught|tucked|cheered|led|took|kept|reminded)\s+$/.test(before) ? 'them' : 'they';   // V4.81: 'against' joins the object contexts (the matrix sweep's kitten: Mittens rubbed her head "against they" whenever three heroes rode along - the word was missing from the list, so the subject form filled an object slot; class 93 guards it)
        }
        if (k === 'NameS') return tok.Name + "'s";
        if (k === 'step' && Q.steps) return Q.steps[tok.stepNo++ % Q.steps.length];   // two moments, two different finds
        if (k === 'helperS') { helperNamed = true; return P.helperShort || P.helper; }   // V1.21: just the name, mid-scene
        if (k === 'helper') { const v = helperNamed ? P.helperShort : P.helper; helperNamed = true;
            return v.includes(', ') && /^ \w/.test(str.slice(off + m.length, off + m.length + 2)) ? v + ',' : v; }
        if (k === 'Speaker') { const sp = names.filter(x => pplNames.includes(x)); const L = sp.length ? sp : names; return L[speaker++ % L.length]; }
        return tok[k] != null ? tok[k] : m;
    });
    if (Q.steps && Q.steps.length > 1) { tok.stepNo = Math.floor(Math.random() * Q.steps.length); tok.step = Q.steps[tok.stepNo]; }   // V1.45: either clue can be the one found, so each one's ending gets used
    const palFix = s => { if (!/[\u0001-\u0004]/.test(s)) return s; const hn = P.helperShort || P.helper, hm = P.hshe === 'he';   // V3.44: no invented mouse: the helper stands in once met, otherwise the beat is left out (Muse)
        if (!hn || !segs.some(x => /^helper\./.test(x))) return '';
        return s.replace(/(^|[.!?] |")\u0001/g, (m, a) => a + cap(hn)).replace(/\u0001/g, hn).replace(/\u0002/g, hm ? 'his' : 'her').replace(/\u0003/g, hm ? 'him' : 'her').replace(/\u0004/g, hm ? 'he' : 'she').replace(/is my best friend/g, 'is my friend'); };
    const fill = t => palFix(fill0(t));
    const fill0 = t => { let s = String(t).replace(/, \{Name\}\./g, ', {NameAll}.').replace(/\{NameAll\}/g, tok.Name); s = group ? pluralText(s) : s; nameSeen = 0; s = s.replace(/\{Name\}'s/g, '{NameS}'); for (let i = 0; i < 4 && /\{\w+\}/.test(s); i++) s = once(s);
        if (F.none && s.includes('§')) s = noFriend(s, group);
        if (group) s = s.replace(/\btheir (chin|back|nose|head|hand|paw|foot)\b(?!s)/g, 'their $1s');   // V0.86: three chins, not one; V4.14: hands, paws and feet too (Step 5 loop 1)
        s = s.replace(/landed on the river/g, 'landed beside the river');
        s = s.replace(/\b([Tt]here was|[Tt]here's) (?=(some (big|more|tiny|pretty)|more of the|tiny footprints|the best sticks)\b)/g, (m, w) => /'s$/.test(w) ? w[0] + 'here are ' : w[0] + 'here were ');   // V1.78: there were some footprints
        s = s.replace(/\bwas (?=(?:armfuls|the best pieces|some (?:more|pretty) [a-z]+s)\b)/g, 'were ').replace(/\bis (?=(?:armfuls|the best pieces|some (?:more|pretty) [a-z]+s)\b)/g, 'are ');   // V4.153: class 10 - a plural step phrase fits a plural verb, wherever it lands (was armfuls, was the best pieces)
        s = s.replace(/(, as (big|tall|heavy) as an? [\w ]+?) (out of the way|to one side)/g, '$1, $3');   // V1.78: close the comma
        return s.replace(/\s{2,}/g, ' ').replace(/\s+([.,!?])/g, '$1').trim().replace(/(^|(?<!\.)[.!?]\s+|\.["”]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase()).replace(/(: [a-z]+!) It went\b/g, '$1 it went').replace(/(^|[.!?]["”]?\s+)"([a-z])/g, (m, a, b) => a + '"' + b.toUpperCase()); };   // V2.72: speech opening a sentence starts with a capital, even when a role ("the wicked witch") stands where a name was   // V2.60: a sound mid-sentence ("ting! it went") keeps its sentence going
    const parts = [], segs = [];
    let nameSeen = 0, bigNamed = 0;
    const dryFill = t => { const k = [helperNamed, speaker, tok.stepNo, nameSeen, bigNamed]; const r = fill(t); [helperNamed, speaker, tok.stepNo, nameSeen, bigNamed] = k; return r; };   // what a line would say, without using it up
    const segInfo = [];   // V0.68: what each chosen line said, so the app can see later which ones an AI cut
    const note = (id, f) => { if (pickKeys[id]) segInfo.push({ k: pickKeys[id], t: f.slice(0, 400) }); };
    let sec = 'start'; const secWords = {};   // how many words each part of the story gets
    const tally = f => { secWords[sec] = (secWords[sec] || 0) + f.split(/\s+/).length; };
    const seenIn = x => { const core = fill(String(x)).toLowerCase().replace(/^(the top of |the )/, '').replace(/^(a |an |the )/, '').split(' ').slice(-2).join(' '); return core.length > 3 && parts.join(' ').toLowerCase().includes(core); };   // V1.44: already mentioned, however it was worded
    let deferWob = null; const waitHelper = [];   // V3.44: a worry about someone else waits until the helper is there to be that someone
    const castAll = (f, id) => { const hn = P.helper && segs.some(x => /^helper\./.test(x)) ? String(P.helperShort || P.helper) : '', cast = names.concat(F.none || F.pal ? [] : [F.name], F.pal ? [F.name] : [], papa ? [cap(String(papa.name).trim())] : [], hn ? [hn] : []).filter((x, i, a) => x && a.indexOf(x) === i);   // V3.58: "everyone" in a shared extra is the cast who are there (Muse)
        if (cast.length < 2 || cast.length > 5 || /\n/.test(f)) return f; /* V3.63: twins too, and up to five; a question with its answers keeps its lines */ const aboutHero = /^(qtrouble|qsave|wwob|wover|wbrave|smoment)\./.test(String(id));   // in a beat about the hero's own trait, "everyone" are the others
        const full = GATED.test(String(id)) || /^(end|gnight|gback|thome|farewell|denlead)\b/.test(String(id)) || /^solve\./.test(String(id)) || /^refrain\.treasure#2$/.test(String(id));   // V4.88: the treasure cheer too - its reply verb is "shouted", which only the full verb list carries, so without this the spend-time expansion never happened and a later pass named a crowd with no helper in it and the caller left in (found by reading the V4.88 demonstration, not by any guard)   // V4.88: the solve is the adventure's climax, and its crowds are the party too ("So everyone had a chocolate coin each" names the party, as the endings' crowds do) - before, the sharing sentence kept its bare "everyone" while the note in the lid said the best treasure is the treasure you share (Laurence's concurrence item, from the V4.86 demonstration)
        const replyEx = /^refrain\.treasure#2$/.test(String(id)) ? [tok.oneName] : [];   // V4.88: in the treasure cheer, the caller of the call does not also shout the reply - the exclusion is the paragraph's, not the sentence's, so the second sentence's crowd leaves {oneName} out (the same concurrence item: the fixed list named the caller among the shouters, and left out the helper who dug)
        f = f.split(/("[^"]*")/).map((seg, qi) => qi % 2 ? seg : seg.split(/(?<=[.!?])\s+/).map(x => { const who = cast.filter(c => !x.includes(c) && !replyEx.includes(c) && !(aboutHero && names.includes(c))); if (!who.length) return x; const L = andList(who), pl = who.length > 1;   // never inside speech: "everyone makes mistakes" is meant
            const VB = full ? '\\w+ed|was|were|had|came|went|sat|ran|felt|saw|could|would|knew|stood|held|took|gave|got|began|fell|grew|made|found|said|wondered|listened|cheered|watched|clapped|stopped|turned' : 'laughed|giggled|gasped|cheered|clapped|sat|watched|listened|stopped|helped|smiled|waved|hugged|sang|danced|joined'; /* V3.63: in an adventure's own pieces, only the party's own reactions; a place's folk may be meant otherwise */
            return x.replace(/\b(everyone|everybody) turned back into themselves\b/gi, () => { const ch = who.filter(c => c !== hn && (names.includes(c) || (papa && c === cap(String(papa.name).trim())) || (!F.none && F.pal && c === F.name))); if (!ch.length) return 'everyone turned back into themselves'; if (ch.length === 1) { const cp = (ppl.find(y => y.name === ch[0]) || (chs || []).find(y => y.name === ch[0]) || (papa && cap(String(papa.name).trim()) === ch[0] ? papa : null) || (F.pal && F.name === ch[0] ? F : null)); return ch[0] + ' turned back into ' + (cp && cp.pron === 'she' ? 'herself' : cp && cp.pron === 'they' ? 'themselves' : 'himself'); } return andList(ch) + ' turned back into themselves'; }).replace(new RegExp("\\b(Everyone|everyone|Everybody|everybody)\\b(?! else)(?!'s)(?= (" + VB + ")\\b)( was\\b)?", 'g'), (m, e, v, w) => { const sp = /^(said|cheered|sang|whispered|asked|called|shouted|cried)$/.test(v), muteF = !F.none && !F.pal && !gateOn && /dog|kitten|cat|hedgehog/.test(String(F.kind || F.petKind || '')) && !parts.some(q => /began to talk/.test(q)); return (sp && muteF && who.length > 1 && who.includes(F.name) ? andList(who.filter(c => c !== F.name)) : L) + (w ? (pl ? ' were' : ' was') : ''); }); /* V3.65: only those who changed turn back, never the helper (Muse) */ /* V4.15: a speech verb's named crowd never includes a friend who does not talk (Step 6 loop 3) */ }).join(' ')).join('');
        if (!full && PLACE_FOLK[placeK] && !/^hello\b/.test(String(id))) { const fk = PLACE_FOLK[placeK]; f = f.split(/("[^"]*")/).map((seg, qi) => qi % 2 ? seg : seg.replace(/(^|[.!?] )(Everyone|Everybody) (was|were)\b/g, (m, a, e, v) => a + cap(fk) + ' were').replace(/\b(everyone|everybody) (was|were)\b(?! (going|coming|ready|safely))/g, fk + ' were')).join(''); }   /* V3.64: the place's own folk (Muse) */
        return f; };   // only in the telling (past tense); "everyone finds things hard" is a truth, not a crowd
    const orphan = (f, id) => GATED.test(String(id)) && /^"[^"]*" (it|he|she|they) (cawed|said|called|squeaked|laughed|squawked)\b|^[a-z]|^\W*(felt|was|were) /.test(f);   // V3.47: a beat whose opening was lost (Muse)
    const toPal = (text, id) => F.none && GATED.test(String(id)) && /\{(friend|fhe|fhis|fhim)\}/.test(text) && !/\{(FHe|FHis|friendS)\}/.test(text) ? String(text).replace(/\{friend\}/g, '{pal}').replace(/\{fhe\}/g, '{palHe}').replace(/\{fhis\}/g, '{palHis}').replace(/\{fhim\}/g, '{palHim}') : text;   // V3.47: with no friend, someone who is there stands in (Muse: atomic beats)
    const helperMet = () => segs.some(x => /^helper\./.test(x)), needsHelper = (t, id) => GATED.test(String(id)) && /\{(helper|hshe|hhis|hhim)\}/.test(String(t)) && !helperMet();   // V3.59: an extra that uses the helper waits until the helper has been met (Muse)
    const put = (text, id) => { text = toPal(text, id); if (needsHelper(text, id)) { waitHelper.push([text, id]); return false; } const nf = needsFail(text, id); if (nf) { (tok.setAside = tok.setAside || []).push(id + ': ' + nf); return false; } let f = fill(text); if (f && probK !== 'race') f = castAll(f, id); /* V3.63: in the adventures' own pieces too (Muse); a race has its runners */ if (!f) { if (GATED.test(String(id)) && /\{pal|\{thanker\}/.test(text) && tok.pal === '\u0001' && !segs.some(x => /^helper\./.test(x))) waitHelper.push([text, id]); return false; } if (orphan(f, id)) { (tok.setAside = tok.setAside || []).push(id + ': its opening was lost'); return false; } parts.push(f); segs.push(id); note(id, f); tally(f); if (/^helper\./.test(id)) { if (deferWob) { const d = deferWob; deferWob = null; d(); } waitHelper.splice(0).forEach(([t, i]) => put(t, i)); } };   // V3.47: a beat that needs someone waits for the helper
    const glue = (text, id) => { if (!parts.length) return put(text, id); text = toPal(text, id); if (needsHelper(text, id)) { waitHelper.push([text, id]); return false; } const nf = needsFail(text, id); if (nf) { (tok.setAside = tok.setAside || []).push(id + ': ' + nf); return false; } let f = fill(text); if (f && probK !== 'race') f = castAll(f, id); /* V3.63: in the adventures' own pieces too (Muse); a race has its runners */ if (!f) return false; if (orphan(f, id)) { (tok.setAside = tok.setAside || []).push(id + ': its opening was lost'); return false; } parts[parts.length - 1] += ' ' + f; segs.push(id); note(id, f); tally(f); };   // joins the paragraph before (the opening reads as a story, not a list)
    const glueAdd = (list, key) => { const p = pick(list, key); glue(p.text, p.id); };
    /** A question for the listener, with three possible answers (from the story, where it can), then "something else". */
    const ask = (key) => {
        const list = kit.asks[key].filter(a => !(key === 'start' && a.opts === 'cast' && ['poorly', 'oops', 'race'].includes(probK)));   // there, the helper isn't the one who helps
        const p = pick(list.map(a => a.q), 'ask.' + key), A = list[p.id.split('#')[1] | 0];
        let opts, other = 'Or something else?';
        if (A.opts === 'cast') {   // the real helper, and two others from the story
            const others = [F.name || '', papa ? tok.papa : '', gateOn && keeper && !keeperIn ? keeper.name : '', N ? tok.naughty : ''].filter(x => x && x !== P.helperShort);
            opts = [P.helperShort].concat(others.sort(() => Math.random() - .5), ['A friendly bird', 'A wise old tortoise'].filter(x => x !== P.helperShort)).slice(0, 3).map(x => x + '?'); other = 'Or someone else?';
        } else if (A.opts === 'parts') {   // the best bits of this story
            const told165 = parts.join(' '), met165 = nm => !!nm && told165.includes(nm);   // global template pass: favourite-part options offer only what this story contains
            const kitP = [T && T.gate && segs.some(x => /^gate\./.test(x)) ? 'Going through the Secret Way?' : '', animal && told165.includes(F.name + ' began to talk') ? `When ${F.name} began to talk?` : '',
                gateOn && (ppl.length || papa) && /turned into/.test(String(tok.changeLine || '')) && tok.changeMany ? `Turning into ${tok.changeMany}?` : '', E.scene && segs.some(x => x === 'end.' + endK) ? `The ${endK === 'gifts' ? 'presents' : E.label.replace(/^A /, '').toLowerCase()} at the end?` : '', OB && segs.some(x => /^(ofind|ouse)\./.test(x)) ? `The ${OB.label.toLowerCase()}?` : '',
                met165(P.helperShort) ? `Meeting ${P.helperShort}?` : '', N && met165(tok.naughty) ? `Meeting ${tok.naughty}?` : '', `Exploring ${P.place}?`, T && !T.gate && T.label && segs.some(x => x === 'tset.' + transK || x === 'tjour.' + transK || x === 'thome.' + transK) ? `Going by ${T.label.toLowerCase()}?` : '', Q.part || `The ${Q.label.toLowerCase().replace(/^the /, '')}?`, F.none || probK === 'birthday' || !segs.some(x => /^(skill|fhelp)\./.test(x)) ? '' : `When ${F.name} helped?`].filter(Boolean);   // V4.17: the recap may only offer things that happened - the Papa-trip option is extinct (its beat was killed in V4.07, so it always lied), and the friend-helped option now waits for the friend's skill/help beat to be in the story (Phase 3, random round 1)
            opts = (Q.part ? [Q.part] : []).concat(kitP.filter(x => x !== Q.part).sort(() => Math.random() - .5)).slice(0, 3);   // V1.01: the main event is always a choice
        } else opts = A.opts.filter(x => !(F.none && pickAvoid.test(x)) && !(probK === 'birthday' && /\{friend\} will/.test(x)) && !(/\{helperName\}/.test(x) && !P.helperShort)).sort(() => Math.random() - .5).slice(0, 3);
        opts = opts.sort(() => Math.random() - .5).concat(other);
        put(A.q + '\n' + opts.map(o => '• ' + o).join('\n'), p.id);
    };
    /** One line from a list, made about someone; with no friend, one that still says something. */
    const putOne = (list, key, xf) => { let p = pick(list, key);
        if (F.none && !dryFill(xf(p.text))) { const alt = list.map((t, i) => ({ text: t, id: key + '#' + i })).find(x => dryFill(xf(x.text))); if (alt) p = alt; }
        if (put(xf(p.text), p.id) === false && needsFail(xf(p.text), p.id)) { const alt = list.map((t, i) => ({ text: t, id: key + '#' + i })).find(x => x.id !== p.id && !needsFail(xf(x.text), x.id)); if (alt) put(xf(alt.text), alt.id); } };
    let advStartAt = 0;
    const addStart = () => { advStartAt = parts.length; const p = add(Q.start, 'start.' + pid); const i = +String(p.id).split('#')[1] || 0; Object.entries(Q.startTok || {}).forEach(([k, arr]) => { tok[k] = arr[i] || arr[0]; }); return p; };
    // V4.94: THE SIGNPOST IN EVERY ADVENTURE (Laurence's ruling, 2026-12-10, agreed after discussion, with his two fittings the same day). Every story carries ONE signpost moment, light-touch - a junction fitted to the place, a signpost with named arms fitted to that world, tonight's way taken and the other left standing as a promise; a child may note it for another day (varied, and not every time). The arms are fitted per story within the rules: tonight's way, the road not taken, Home, and the grown-up's name, in the combination the moment needs, never explained - an arm's text is simply its name. THE HOME RULE: if anyone is lost, one arm points Home, and where a grown-up came along the grown-up's name stands beside it as a second safe arm ("It costs nothing and it opens opportunities" - the safe destination may be the person as well as the place); if it is getting late and the story is turning homeward, the Home arm is the way taken, the promise arm left standing. Seats, adventure by adventure: the den's forest signpost is Laurence's own text inside his tour (the start), and this machinery stands down there; the Clever Trick and the den away from the forest meet theirs on the path in, before the start (Bertram blocks tonight's way; the den site lies along it); the beach Treasure Hunt meets its on Clem's tour path, before the bottle; the Lost Teddy, the Lost Duckling and the Lost Lullaby meet theirs mid-search, once the loss is known, with the safe arms standing; the Treasure Hunt elsewhere meets its mid-search, tonight's way and the promise; the Little Lost Alien, whose party stays by the spaceship mending, meets its turning homeward after Pling has gone, the Home arm taken. Any story no seat has claimed takes the homeward form before the farewell, so no story is without one. Class 141 guards it.
    let signDone94 = probK === 'den' && placeK === 'forest';
    const signpost94 = mode => { if (signDone94) return; signDone94 = true;
        const SP = (kit.signposts || {})[placeK] || { junction: 'path', tonight: 'Ancient Forest', promise: 'Fairy Land' };
        let tonight = SP.tonight;
        if (probK === 'treasure') tonight = 'Treasure';   // V4.158: tonight's sign is the way the clues go - the hunt itself, as Mr Buttons, Mummy and Lost Note name theirs; a place sign (Sandy Cove, Summit) was taken and then never travelled in 6/6 structured treasure tellings
        if (probK === 'teddy' && placeK === 'river') tonight = 'Humpbacked Bridge';   // the river telling: the footprints lead on past the bridge, and the willow hollow is never pointed at before it is found
        if (probK === 'duckling') tonight = { garden: 'Lily Pond', park: 'Duck Pond', river: 'Reeds', farm: 'Duck Pond' }[placeK] || tonight;
        if (probK === 'alien') tonight = (Q.signTonightByPlace || {})[placeK] || String(tok.spot2 || tonight).replace(/^(a|an|the) /, '').replace(/\b\w/g, c => c.toUpperCase()).replace(/ Of /g, ' of ');   // alien corners: tonight's arm names the middle tour stop, where the button will be found   // the duckling search keeps to the water, where Mummy Duck will be
        const grown = papa ? cap(String(papa.name).trim()) : '';
        const lull129 = probK === 'lullaby' && mode === 'route';   // V4.129: the lullaby signpost in Laurence's shape (2026-12-12) - one arm names the search (Lost Note), the other the promise place fitted to this place (Giggling Stream in a faraway land), so the children know which way to go; the path is looked for, seen and decided on, never a sparkly path appearing
        let promise137 = SP.promise;   // V4.143: the promise sign is reserved against the whole telling - never a place already toured, and never a place the tour or search will visit later
        const seen137 = parts.join(' ').toLowerCase(), visited137 = nm => seen137.includes(String(nm).toLowerCase());
        const future143 = (JSON.stringify(Q || {}) + ' ' + JSON.stringify(P || {})).toLowerCase() + ' ' + [tok.spot1, tok.spot2, tok.spot3, tok.denSite].join(' ').toLowerCase();
        const fitted143 = { garden: ['Greenhouse', 'Potting Shed', 'Sunflower Patch', 'Lily Pond'], park: ['Bandstand', 'Duck Pond', 'Rose Garden', 'Tall Trees'], forest: ['Fairy Land', 'Tall Trees', 'Mossy Hollow'], river: ['Waterfall', 'Tall Trees', 'Kingfisher Bend'], beach: ['Lighthouse', 'Sandy Cove', 'Seaweed Rocks', 'Cliff Path'], farm: ['Orchard', 'Duck Pond', 'Hay Field', 'Big Red Barn'], zoo: ['Penguin Pool', 'Monkey Trees', 'Elephant House', 'Lion Rock', 'Giraffe House', 'Butterfly House'], mountain: ['Waterfall', 'Pine Forest', 'Eagle Rock'], space: ['Purple Space Rock', 'Shooting Star', 'Milky Way', 'Moon'], planet: ['Rainbow Rocks', 'Bubble Hill', 'Pink Pond', 'Jelly-Tree'], moon: ['Moon-Rock Hill', 'Silver Crater', 'Star Hill'], pudding: ['Jelly Hill', 'Marshmallow Heap', 'Custard River'], desert: ['Dunes', 'Oasis', 'Palm Trees'], northpole: ['Northern Lights', 'Igloo Village', 'Snow Hill'], castle: ['Towers', 'Great Hall', 'Castle Garden', 'Old Stables'], palace: ['Rose Garden', 'Ballroom', 'Fountain Court', 'Orchard Walk'], jungle: ['Tall Trees', 'Waterfall', 'Parrot Trees', 'Vine Bridge'], sea: ['Shipwreck', 'Coral Reef', 'Turtle Bay', 'Pearl Cave'], france: ['Eiffel Tower', 'Little Bakery', 'River Bridge', 'Market Square'], australia: ['Bush', 'Golden Beach', 'Red Rocks', 'Billabong'], kenya: ['Acacia Tree', 'Watering Hole', 'Grassland Hill', 'River Crossing'], japan: ['Cherry Blossom Trees', 'Little Red Bridge', 'Tea Garden', 'Lantern Path'], usa: ['Statue of Liberty', 'Diner', 'Big River', 'Main Street'], faraway: ['Sparkly Hill', 'Giggling Stream', 'Rainbow Bridge', 'Singing Trees'], dino: ['Giant Ferns', 'Warm Springs', 'Fossil Rocks', 'Fern Hollow'], toyshop: ['Toy Train Set', "Dolls' House", 'Teddy Shelf', 'Clockwork Corner'], museum: ['Rocket Gallery', 'Dinosaur Hall', 'Whale Hall', 'Old Maps'], fairyland: ['Chocolate Stream', 'Toadstool Ring', 'Dewdrop Bridge', 'Mushroom Lane'], giantland: ['Pebble House', "Giant's Welly Boot", 'Big Footprints', 'Tall Gate'], witchland: ['Crooked Chimney', 'Pumpkin Patch', 'Broom Shed', 'Moonlit Lane'], river2: [] }[placeK] || [SP.promise, SP.tonight];
        const extra154 = { garden: ['Wiggle Gate', 'Daisy Corner'], park: ['Puddle Bridge', 'Conker Corner'], forest: ['Whispering Pines', 'Fern Hollow'], river: ['Reed Corner', 'Stone Steps'], beach: ['Shell Corner', 'Pebble Path'], farm: ['Hayloft Steps', 'Apple Corner'], zoo: ['Tortoise Corner', 'Flamingo Pool'], mountain: ['Echo Rocks', 'Cloud Steps'], space: ['Comet Corner', 'Star Steps'], planet: ['Wobble Corner', 'Jelly Steps'], moon: ['Dust Corner', 'Crater Steps'], pudding: ['Waffle Bridge', 'Honeycomb Arch'], desert: ['Shade Rocks', 'Sand Steps'], northpole: ['Icicle Arch', 'Snow Steps'], castle: ['Clock Tower', 'Moat Bridge'], palace: ['Mirror Hall', 'Fountain Steps'], jungle: ['Monkey Bridge', 'Fern Corner'], sea: ['Shell Arch', 'Starfish Corner'], france: ['Clock Corner', 'Market Steps'], australia: ['Dust Corner', 'Gum Steps'], kenya: ['Shade Tree', 'Dust Steps'], japan: ['Lantern Corner', 'Stone Lanterns'], usa: ['Corner Diner', 'Main Steps'], faraway: ['Sparkle Corner', 'Rainbow Steps'], dino: ['Fern Corner', 'Egg Rocks'], toyshop: ['Wooden Corner', 'Doll Steps'], museum: ['Map Corner', 'Whale Steps'], fairyland: ['Toadstool Corner', 'Dew Steps'], giantland: ['Boot Corner', 'Giant Steps'], witchland: ['Broom Corner', 'Moon Steps'] }[placeK] || ['Wiggle Gate', 'Daisy Corner'];
        const toured154 = nm => { const n = String(nm).toLowerCase(); return parts.some(q => /(First came|Then came|Last came|showed .* around|showed them|best place for a den)/.test(q) && q.toLowerCase().includes(n)); };   // V4.154: faults1 - a sign may not name a place the tour has already shown (treasure rock pools, trick bridge places); the den site and the alien button stop are kept un-toured at source instead, so their tonight sign is reached, not repeated
        if (!['den', 'alien'].includes(probK) && toured154(tonight)) { const altT154 = fitted143.concat(extra154).find(x => x && x !== promise137 && !visited137(x) && !future143.includes(x.toLowerCase())); if (altT154) tonight = altT154; }
        if (visited137(promise137) || promise137 === tonight || future143.includes(String(promise137).toLowerCase())) { const alt137 = fitted143.concat(extra154, [SP.promise, SP.tonight]).find(x => x && x !== tonight && !visited137(x) && !future143.includes(x.toLowerCase())); if (alt137) promise137 = alt137; }
        const duck133 = probK === 'duckling' && mode === 'lost'; const teddy144 = probK === 'teddy' && mode === 'lost'; const arms = lull129 ? ['Lost Note', promise137] : teddy144 ? ['Mr Buttons', promise137] : duck133 ? ['Mummy', promise137] : mode === 'homeward' ? ['Home', promise137] : [tonight, promise137];   // V4.133: one sign says Mummy (Laurence, 2026-12-13) - the choice at the junction is the story itself   // V4.131: safe arms Home and the grown-up's name stand only where a person is lost or it is getting late and the party turns homeward - never beside the grown-up himself while nobody is lost (Laurence read A, 2026-12-12); a lost duckling, teddy or button is searched for along tonight's arm, the promise left standing
        const armText = 'One sign said ' + arms[0] + '. The other sign said ' + arms[1] + '.';   // V4.133: signs, not arms, everywhere - a four-year-old knows a sign (Laurence, 2026-12-13)   // V4.103: the arms read as a signpost reads (Laurence's duckling reader note: the 'One arm said...' list was nonsense)
    const take = mode === 'homeward' ? '{TThey} took the Home way.' : probK === 'trick' ? '{TThey} took the ' + tonight + ' way. The bridge lay along it.' :   /* V4.131: tonight's arm is taken honestly - the bridge stands along the way to the destination beyond it */ teddy144 ? '"Mr Buttons!" said {oneName2}. "That is our way." And that was the way ' + (beachTeddy147 ? guide147 : '{helperName}') + ' led {tThem}.' : probK === 'duckling' ? '"Mummy!" said {oneName2}. "That is our way." And that was the way {helperName} led {tThem}.' : probK === 'treasure' ? '"Treasure!" said {oneName2}. "That is our way." And that was the way the clues led {tThem}.' : lull129 ? '"Lost Note!" said {oneName2}. "That is our way." And that was the way {helperName} led {tThem}.' : '{TThey} took the ' + tonight + ' way.';   // V4.121 mill: the lullaby signpost names tonight's arm as the way taken (the Customise stand-in exposed "that way" pointing at neither arm; name it, don't gesture). V4.103: Laurence's shaping for the duckling - she is lost and her mummy is searching too, so the homeward way IS the search; the grown-up (or the keeper where none came along) says the rule and leads them that way
        const wander124 = mode === 'route' && names.length > 1 && Math.random() < .25;   // V4.124: signpost wander (Laurence, 2026-12-12) - occasionally one child drifts down the promise arm, head full of curiosity, not listening; noticed at once and called back, never truly lost, no fright; the grown-up's looking-after is proved by noticing, the guide calls where no grown-up came, a solo child rests. The baddy signpost-swap seed is NOT built; held for juniors
        const wanderText124 = wander124 ? (() => { const w124 = names[1], wm124 = members.find(m => cap(String(m.name).trim()) === w124) || {}, she124 = wm124.pron === 'he' ? 'He' : 'She', caller124 = papa ? cap(String(papa.name).trim()) : '{helperName}'; const wanderArm124 = promise137; return ' But ' + w124 + "'s head was full of " + wanderArm124 + '. ' + she124 + ' was not listening. ' + she124 + ' wandered off down the ' + wanderArm124 + ' way. ' + caller124 + ' noticed at once. \"' + w124 + '!\" called ' + caller124 + '. \"This way!\" ' + w124 + ' turned and ran back, smiling. ' + she124 + ' had not gone far.'; })() : '';
        const note = duck133 ? ' {oneName} looked back at the ' + promise137 + ' sign. {oneNameHe} would love to see ' + (promise137 === 'Waterfall' ? 'a real waterfall' : 'the ' + promise137.toLowerCase()) + ' one day.' : !wander124 && Math.random() < .45 ? ' ' + ['{oneName} made a note to come back for the ' + promise137 + ' way another day.', '{oneName} looked back once at the ' + promise137 + ' sign.', '{oneName} smiled at the ' + promise137 + ' sign. Another day would do.'][Math.floor(Math.random() * 3)] : '';   // V4.133: the promise sign with a child's longing in it
        put(duck133 ? 'A signpost stood there. ' + armText + ' ' + take + wanderText124 + note : lull129 ? '{Name} looked all around. {oneName} saw the ' + (placeK === 'faraway' ? 'little path' : SP.junction) + ' ahead. "Let\'s follow that path," {oneName} said. {TThey} followed it to a junction. A signpost stood there. ' + armText + ' ' + take + wanderText124 + note : 'The ' + SP.junction + ' came to a junction. A signpost stood there. ' + armText + ' ' + take + wanderText124 + note, 'signpost.' + pid); };
    const add = (list, key) => { if (!list || (Array.isArray(list) && !list.length)) return; let p = pick(list, key);
        if (F.none && !dryFill(Array.isArray(p.text) ? p.text.join(' ') : p.text)) { const alt = list.map((t, i) => ({ text: t, id: key + '#' + i })).find(x => dryFill(Array.isArray(x.text) ? x.text.join(' ') : x.text)); if (alt) p = alt; }
        if (Array.isArray(p.text)) { p.text.forEach((t, j) => put(t, j ? p.id + '+' + j : p.id)); return p; }   // V4.68: a variant may be a list of paragraphs, put one by one (the teddy helper's datum and the hero's deduction are two beats, not one paragraph)
        put(p.text, p.id); return p; };
    // V4.35: the refrain is introduced before its first appearance, and every appearance stands in a paragraph of its own (Laurence). One fixed intro per hero: a fitted little action where the hero has an obvious one (Wolfy wags his tail), a plain line otherwise. Two adventures introduce themselves and get no intro: the race's refrain opens by singing "a little song to get ready", and the egg's refrain is the hero's whispered answer to the egg's tap. The trick's refrain is not the hero's song at all - it is Bertram's boast, so Bertram introduces it.
    // V4.83: THE FOUND-WORDS PATTERN (Laurence's general design, beach Treasure Hunt reader pass, 2026-12-09) - the refrain's words are a physical thing discovered in the story, in every adventure that takes the generic introduction, and the introduction names the undertaking (Q.songFor: a treasure hunt, a search, a mystery), never the blanket "journey". Two routes, one frame: (a) where the adventure already has a found object carrying words (the Treasure Hunt's map, Q.foundObject), the words are on it, read out and then sung inside the first appearance itself, so there is no separate introduction; (b) the POCKET route - on the journey out, Papa reads (a piece of paper, or a book called Spell Book), smiling; as the vehicle slows he is surprised how quickly the time went, and stuffs it carelessly into pocket, jacket pocket or bag (the draw is made before the journey section, fwPlan, and the reading beat is planted in each journey branch, so the reading and the fall are the same object in the same place); on arrival it falls out - the book falls open at a songs page - a child picks it up and reads, and the party learns and sings the words. Nobody ever explains why Papa had them. Where Papa is absent, a found-rubbish variant carries the words: a crumpled piece of paper among the rubbish, picked up and read. Adventures with their own introduction (Q.refrainIntro: the museum and river teddy tellings, the lullaby) and the trick (Bertram's boast) are untouched, as before.
    let fwRead = null;   // V4.83: the pocket route's draw (paper or Spell Book; pocket, jacket pocket or bag), made by fwPlan before the journey section, so the reading beat planted on the journey and the fall in the introduction are the same object in the same place
    const refrainIntro = () => { if (!Q.refrain) return ''; if (Q.refrainIntroAlone && !papa) return Q.refrainIntroAlone; if (papa && Q.refrainIntroPapa) return Q.refrainIntroPapa; if (!papa && names.length === 1 && Q.refrainIntroSolo) return Q.refrainIntroSolo; if (Q.refrainIntro) return Q.refrainIntro;   // cluster B: a telling may cast the reading of the found words to the grown-up, or to the one child alone   // V4.103: where no earlier magic claimed the click, it stands here, beside the song's words arriving (Laurence's duckling reader note) - the caller seats it   // V4.45: an adventure telling may bring its own introduction - the museum Lost Teddy's refrain is a finding-spell, not a song (Laurence's reader redesign)
        if (probK === 'race' || probK === 'egg') return '';
        const songFor = Q.songFor || 'a search';
        if (Q.foundObject) return '';   // V4.83: route (a) - the map carries the words, and its first appearance reads them out and sings them; a separate discovery would find them twice
        if (papa) { if (!fwRead) fwRead = probK === 'duckling' ? { item: 'book', spot: 'pocket' } : { item: Math.random() < .5 ? 'paper' : 'book', spot: ['pocket', 'jacket pocket', 'bag'][Math.floor(Math.random() * 3)] };   // V4.103: the duckling's words always arrive as the Spell Book from the grown-up's pocket (Laurence's shaping)   // the draw is normally made before the journey (fwPlan below), so the reading beat planted there and the fall here are the same object in the same place; this fallback only covers a path that reached the introduction without one
            const item = fwRead.item, spot = fwRead.spot;
            if (probK === 'alien' && heroKind === 'animal') { const clickA = !clickPlaced103; if (clickA) clickPlaced103 = true; return (clickA ? 'Just then, {papa} clicked {papaHis} fingers. ' : 'Just then, ') + (item === 'paper' ? 'A piece of paper slipped out of {papaHis} ' + spot + '. It fluttered to the ground. {papa} picked it up. On the paper were written the words of a little song for ' + songFor + '. {papa} read them out, so that they all learned them.' : 'A book fell from {papaHis} ' + spot + '. It was called Spell Book. It had fallen open at a songs page. The page held the words of a little song for ' + songFor + '. {papa} read them out, so that they all learned them.'); }   // alien corners: hands jobs go to hands - where an animal hero travels with a grown-up, the grown-up picks up and reads the found words
            const click103 = !clickPlaced103; if (click103) clickPlaced103 = true;
            if (item === 'paper') return (click103 ? 'Just then, {papa} clicked {papaHis} fingers. A piece of paper slipped out of {papaHis} ' + spot + '. It fluttered to the ground.' : 'Just then, a piece of paper slipped out of {papa}\'s ' + spot + ', and fluttered to the ground.') + ' {oneName} picked it up. On the paper were written the words of a little song for ' + songFor + '. {oneName} read them out, so that they all learned them.';   // V4.103: the click stands with the words arriving, never bare on an arrival; one child picks up and reads (no unison hands)   // V4.102: the pocket's owner is named, and the singing is not announced before the refrain sings it
            if (item === 'diary') return (click103 ? 'Just then, {papa} clicked {papaHis} fingers and a book fell from {papaHis} ' + spot + '.' : 'Just then, a book fell from {papa}\'s ' + spot + '.') + ' {oneName} picked it up. On the cover, in gold letters, it said My Magic Diary. {oneName} read it out loud. "My Magic Dairy," {oneName} read. "{papa}, I didn\'t know you had cows." {papa} smiled. "Diary," {papaHe} said. "It says Diary." It had fallen open at a songs page. The page held the words of a little song for ' + songFor + '. {oneName2} read them out. {party} learned them together.';   // V4.127: the Magic Diary (Laurence, 2026-12-12) - the cover is read as Dairy, the cows are the joke, Papa corrects it once and no more is said; the songs page carries the words as the Spell Book's does
            return (click103 ? 'Just then, {papa} clicked {papaHis} fingers and a book fell from {papaHis} ' + spot + '.' : 'Just then, a book fell from {papa}\'s ' + spot + '.') + ' It was called Spell Book. {Name} had seen it before. {He} had thought {papa} used it as a dictionary. {He} had thought it was for looking up how to spell big words. It had fallen open at a songs page. The page held the words of a little song for ' + songFor + '. {oneName} read them out. {party} learned them together.'; }   // V4.103: Laurence's shaping, one idea to a sentence - the girls' innocent explanation stands: a dictionary for looking up how to spell big words
        if (probK === 'alien') return 'Pling hummed a little tune. It was a song for getting Pling home. {Name} listened, and learned the words.';   // alien corners: with no grown-up along, Pling herself teaches her song - no crumpled paper among rubbish on the Moon or Planet Wobble, and no dog reading it aloud with paws
        return 'Just then, {Name} spotted a crumpled piece of paper among the rubbish on the ground. {He} picked it up, and smoothed it out. On it were written the words of a little song for ' + songFor + '. {Name} read them out, so that they all learned them.'; };   // V4.83: the rubbish route (no grown-up along) - the words are found among the rubbish, picked up and read, as Laurence designed the pattern's other carrier
    const forWho = (text, who) => who == null ? text : aboutOne(text, typeof who === 'object' ? who : ppl[who]);
    // V1.41: a peacemaker settles a squabble between people already in the story, never a stranger
    const squabFix = text => { if (!/\{pal\} and a little (creature|rabbit)/.test(text)) return text;
        const mw = strengthPlan ? strengthPlan.mWho : null, two = [];
        if (!F.none && probK !== 'birthday') two.push(F.name);
        if (papa) two.push(cap(String(papa.name).trim()));
        ppl.forEach((x, i) => { if (mw != null && i !== mw && two.length < 2) two.push(x.name); });
        if (two.length >= 2) return text.replace(/\{pal\} and a little (creature|rabbit)/, two[0] + ' and ' + two[1]);
        if (two.length === 1) return `${two[0]} was getting crosser and crosser, because nothing was going right. {Name} sat down, as calm as anything. "Let's take a big breath together," {he} said, "and then work it out." And it worked, and soon they were smiling again.`;
        return text.replace(/\{pal\} and a little (creature|rabbit)/, 'A little mouse called Crumb and a little rabbit called Hop'); };   // who: everyone, a child by number, or one of the cast
    const n = LENGTHS[len].n;
    /** Switch who {Name}, {he} and so on mean: the whole cast, or just some of them. */
    const setCast = list => {
        group = list.length > 1; names = list.map(m => m.name);
        const pr = group ? 'they' : list[0].pron === 'he' ? 'he' : 'she', [a, b, c, d, e] = PRONOUNS[pr];
        const single = !group && list[0].char ? list[0] : null;
        Object.assign(tok, { Name: andList(names), he: a, him: b, his: c, He: d, His: e, a_hero: castPhrase(list), a_heroNamed: castNamed(list), a_heroNamedWas: list.length > 1 ? 'were' : 'was',
            home: homePlan122 ? homePlan122.home : single ? single.home : (homeText() || kit.person.home), homeFirst: homePlan122 ? homePlan122.homeFirst : single ? homeFirstOf(single.home) : homeFirstOf(homeText() || kit.person.home), bed: homePlan122 ? homePlan122.bed : single ? single.bed : group ? kit.person.bedMany : kit.person.bed, bedShort: homePlan122 ? homePlan122.bedShort : 'bed' });   // V4.122: narrowing the cast for the bedtime never redraws home or bed - the plan drawn at the start is the one the close lands in
    };

    // --- Beginning ---
    const dayTrip = (!!(T && !T.gate) || !!Q.dayTrip) && !Q.eveningTrip;   // V4.114 (mill): a telling whose premise fixes an evening trip keeps the evening clock on any vehicle - the day-trip opening forms stand down there   // V4.91 (class D): a vehicle journey is a DAY trip - its own boarding lead says so ("That day, they had planned a trip...") - so the opening must keep the same honest clock: night-framed home variants ("where the stars come out early", the pink evening sky) may not pair with it, here or anywhere
    let openList = kit.openings;
    if (!(Q.eveningTrip && probK !== 'lullaby')) openList = openList.filter(t => !/evening sky was turning pink|stars came out early|quiet corner of the world/.test(t)); if (homePlan122 && homePlan122.seaside) openList = openList.filter(t => !/land of green hills/.test(t));   // V4.145: no green-hills opening over a seaside street   // V4.135: opening hour fits premise hour (Laurence, 2026-12-13) - evening openings only where the premise fixes an evening trip; the lullaby's premise is today planned, evening later, so it opens in the day register too. The old stars filter said "come" where the opening says "came", so it never matched and early stars opened a day trip
    let exploreOpen122 = false;
    if (!sh.fiction && chs.length) {   // children and characters together: the opening is about the children, then the characters join in
        const opening = ppl.length ? members.filter(m => !m.char) : [members[0]];
        setCast(opening); exploreOpen122 = /loved to explore/.test(String((add(openList, 'open') || {}).text || ''));
        members.filter(m => !opening.includes(m)).forEach(m => {
            put(`This story is about ${m.name} too: ${m.a_hero} who lived in ${m.home}, and who always joined in the fun.` + (m.tr && m.tr.chosenLooks.length ? ' ' + looksLine(m.name, m.tr.chosenLooks) : ''), 'join');
            if (m.quirkLine) glue(m.quirkLine.replace(/\{Name\}/g, m.name), 'quirk');
        });
        setCast(members);
    } else exploreOpen122 = /loved to explore/.test(String((add(openList, 'open') || {}).text || ''));
    if (papa) put((/^gina$/i.test(String(papa.name || '').trim()) ? '{papa} was a friend of the family. Today {papaHe} was looking after {Name}. {PapaHe} had promised to come along on any adventure they went on. Some people thought that {papaHe} {papaMagicWas}. {PapaHe} would not say, but magic seemed to follow {papaHim}.' : homePlan122 && homePlan122.kind === 'charity' ? (T ? kit.papaCame : kit.papaThere).replace('was the grown-up who lived with {Name}', 'was the grown-up {Name} was staying with') : (T ? kit.papaCame : kit.papaThere)) + (/^gina$/i.test(String(papa.name || '').trim()) && papa.magic === 'witch' ? ' {PapaHe} was pretty and slim. {papa} had curly brown hair. {papa} was very clever, especially when counting. {PapaHe} always spotted mistakes in children\'s homework. And {papaHe} loved children, even when they were as old as thirty.' : ''), T ? 'papacame' : 'papathere');   // V4.139: Gina's gentle introduction, witch-kind only, said once, no fawning (Laurence, 2026-12-13: pretty, slim, curly brown hair; very clever especially when counting, always spots mistakes in children's homework; loves children even when they are as old as thirty)   // V4.132: the grown-up is introduced before the home furniture names him (Laurence, 2026-12-13) - nobody named before introduced
    if (homePlan122 && homePlan122.open) put(homePlan122.open, 'home.' + homePlan122.kind);   // V4.122: the home furniture stands in its own paragraph after the opening - the bedroom, the camp, the van, the charity shop - introduced before the premise and the journey, and the close lands where it put them
    if (SE) add(SE.intro, 'sintro.' + seasonK);   // Christmas Eve, a snowy day...
    if (n >= 2 || !sh.fiction) { const tr = sh.fiction ? H.traits : kit.person.traits, key = 'trait.' + (sh.fiction || 'person');   // V1.65: short stories describe the child too
        const anyExtra = chosenN >= 1 || powerPlan.length > 0;   // V3.69: with any extra, the profile line is the stack (Muse): a child gets only the love of adventures, a storybook hero none
        if (!anyExtra) { const trPool = tr.filter(t => !(probK === 'treasure' && placeK === 'beach' && /walked into things/.test(t)) && !(placeK !== 'beach' && /towers down/.test(t)) && !(dayTrip && /especially at bedtime/.test(t)) && !(exploreOpen122 && /loved adventures/.test(t)) && !(probK === 'teddy' && placeK === 'beach' && !sh.fiction && !/tidyChild/.test(t)));   if (trPool.length) pickN(trPool, key, n === 3 && sh.fiction ? 2 : 1).sort().forEach(i => glue(trPool[i], key + '#' + i)); } else if (!sh.fiction && !dayTrip && !exploreOpen122) glue(tr[0], key + '#0'); }   // V4.103 (mill): a day trip does not open at bedtime, and the profile line still stands down where an extra rides   // V4.122: an opening that already says they loved to explore and go out on adventures does not also say they loved adventures - say it once
    const magicTonight = !!(animal || gateOn || powerPlan.length || OB || (N && N.spell) || tok.changeLine || (T && rideMagic93));   // V4.47: magic really is coming tonight - a talking friend, the Secret Way, a power, a magic object, a spell, a transformation, or a magical ride (Laurence's second reader pass)   // V4.93: the magical-ride term reads rideMagic93, the ride's magic before any rhythm click was loaded into the {magic} token, so a natural train or horse ride never promises magic on the ride's account
    // V4.131: the announced-specialness bridge is killed (Laurence read A and B, 2026-12-12) - no feeling that an adventure was waiting, no very special day; the premise says what today holds, or nothing does
    if (H.quirkLine) glue(H.quirkLine, 'quirk');
    const heroTr = sh.fiction ? (H.tr || traitsFor('hero', sh.fiction)) : null;
    const friendTr = F.pal || F.none ? null : (F.tr || traitsFor('friend', F.petKind || friendK));
    const MO = kit.moods || {}, BE = kit.bests || {};
    const lateP = !!(powerPlan.length && (worryPlan || quirkPlan || strengthPlan));   // V3.66: one trait in the opening; a power is introduced when it is first used (the extinct rule)
    if (heroTr && !tiny) { const ln = [n >= 2 && MO[heroTr.mood] && !busy && !(powerPlan.length && !lateP) ?   /* V3.67: a power in the opening is the one trait (Muse) */ charLine(MO[heroTr.mood].intro, H.name, H.pron) : '',   // V3.51: no stack of traits (Muse)
        looksLine(H.name, heroTr.chosenLooks)].filter(Boolean).join(' '); if (ln) glue(ln, 'htraits'); }
    // global template pass: no magic announcement stands here; the openbridge above carries the clock and the wonder, and the click beside the visible magic is the settled start.   // V4.47: the heroes' introduction closes with the promise, when magic is truly coming (Laurence's second reader pass); the friend intro then opens "This evening," - no back-to-back "Tonight"   // V4.85: at the beach the promise is today's (Laurence's ruling: the V4.83 demonstration promised tonight's magic over a trip its own boarding paragraph called today's)   // V4.91 (class D): the promise follows the clock too - a day trip's magic is today's, not tonight's
    if (F.none) { /* nobody along as a friend */ } else if (F.pal) add(F.intros, 'pintro'); else add((placeK === 'beach' && !Q.eveningTrip) || dayTrip ? (animal ? kit.friendIntros.slice(0, 2) : kit.friendIntros).filter(t => !/^This evening,/.test(t)) : (animal ? kit.friendIntros.slice(0, 2) : kit.friendIntros), 'fintro');   // V4.85: at the beach the "This evening" friend introduction is not drawn - it framed the trip as an evening trip against the boarding paragraph's "Today they had planned a trip to the beach" (Laurence's clash)   // V4.91 (class D): the same clash, everywhere - a day trip's friend is not introduced by "This evening," at any place
    if (F.about && !F.petKind && !F.pal && !F.charType) glue(F.about, 'fabout.' + friendK);   // who the friend is: what they look like
    if (F.quirkLine) glue(F.quirkLine, 'fquirk');
    if (friendTr && !tiny) { const ln = [looksLine(F.name, friendTr.chosenLooks)].filter(Boolean).join(' '); if (ln) glue(ln, 'ftraits'); }
    // Then the children: what each is good at, and anything they're growing through, in one paragraph
    if (worryPlan) (n >= 2 && powerPlan.length ? glue : put)(forWho(kit.worries[worryPlan.key].intro, worryPlan.who), 'wintro.' + worryPlan.key);
    const lateQ = !!(quirkPlan && worryPlan && !tiny && n >= 2 && quirkPlan.key !== 'clumsy' && !(quirkPlan.key === 'stubborn' && conflictK));   // V3.55: the worry opens; the quirk is introduced at its first trouble (Muse: one trait in the opening)
    if (quirkPlan && !lateQ) (strengthPlan && /^(pintro|fintro|fabout|papathere|papahero)/.test(segs[segs.length - 1] || '') ? put : glue)(forWho(quirkPlan.Q.intro, quirkPlan.who), 'qintro.' + quirkPlan.key);   // V3.51: two chosen traits get their own paragraph, not stacked on the friend's arrival (Muse)
    const lateS = !!(strengthPlan && (quirkPlan || worryPlan) && strengthPlan.key !== 'thankful');   // V3.66: with a worry too   // V3.53: one trait in the opening; the strength is introduced where it matters (Muse)
    const sIn = t => lateS ? forWho(strengthPlan.S.intro, strengthPlan.who) + ' ' + t : t;
    if (strengthPlan && !lateS) glue(forWho(strengthPlan.S.intro, strengthPlan.who), 'sintro.' + strengthPlan.key);   // V0.81: the quirk, mentioned at the start
    const JT = kit.joinText, jc = joinLine ? pickN(JT.cue, 'jcue', 2) : [];
    if (joinLine) add(JT.intro, 'jintro');   // the special words, so the children can join in
    if (OB && probK !== 'treasure') put(OB.have, 'ohave.' + objK);   // V4.88: the brought-along introduction stands for no adventure now (the object is the Treasure Hunt's alone, and there it is found) - the line is kept, gated, so the shape of the old machinery stays readable
    const ou = OB ? pickN(OB.use, 'ouse.' + objK, 2).sort() : []; let ouLate = false, objFinder = false;
    const stepKnown = () => { const st = String(fill(String(tok.step || ''))).toLowerCase().replace(/^(a|an|the|some) /, '').slice(0, 24); return !st || parts.join(' ').toLowerCase().includes(st); };
    // V4.127: LIFE STOCK (Laurence's direction, 2026-12-12, all true) - one beat drawn occasionally, never every telling, and only where it fits honestly: a small danger on the way (the grown-up along earning the looking-after), a lost thing travelling into the future at the rushed leaving, or Friday-swimming ears shouting rhymes between floors. One beat at most, so no telling crowds; the guide's tour and the child's solve are never touched. It rests for storybook and animal heroes, grown-up heroes, a friend along, and a solo child where the beat needs two.
    const life127 = (() => { const LS127 = kit.lifeStock; if ((claws171 && probK === 'treasure' && placeK === 'beach') || (probK === 'teddy' && placeK === 'beach') || !LS127 || !papa || sh.fiction || chs.length || !F.none || !ppl.length || ppl.length > 2 || ppl.some(x => x.kid && x.kid.adult)) return null;
        const kids127 = ppl.map(x => ({ name: x.name, pron: x.pron === 'he' ? 'he' : 'she' })), ai127 = kids127.length > 1 && Math.random() < .5 ? 1 : 0, A127 = kids127[ai127], B127 = kids127[1 - ai127] || A127;
        const papaName127 = cap(String(papa.name).trim()), kidsWord127 = kids127.length > 1 ? (kids127.every(x => x.pron !== 'he') ? 'Girls' : kids127.every(x => x.pron === 'he') ? 'Boys' : 'Children') : '';
        const fill127 = t => String(t).replace(/\{A\}/g, A127.name).replace(/\{B\}/g, B127.name)
            .replace(/\{Ahe\}/g, A127.pron).replace(/\{Ahis\}/g, A127.pron === 'he' ? 'his' : 'her').replace(/\{Ahim\}/g, A127.pron === 'he' ? 'him' : 'her')
            .replace(/\{Bhe\}/g, B127.pron).replace(/\{Bhis\}/g, B127.pron === 'he' ? 'his' : 'her').replace(/\{Bhim\}/g, B127.pron === 'he' ? 'him' : 'her')
            .replace(/\{pointer\}/g, B127.name).replace(/\{pointerHe\}/g, B127.pron).replace(/\{kidsWord\}/g, kidsWord127)
            .replace(/\{walletWord\}/g, papa.pron === 'she' ? 'purse' : 'wallet').replace(/\{papaHimself\}/g, papa.pron === 'she' ? 'herself' : 'himself');
        const dangers127 = (transK === 'bike' || !transK) && !gateOn ? LS127.dangers.filter(d => d.places.includes(placeK) && (!d.bikeOnly || transK === 'bike') && !(d.noSnow && seasonK === 'snow')) : [];
        const lost127 = placeK !== 'garden' ? LS127.lost.filter(d => (!d.twoKids || kids127.length > 1) && (!d.wandOnly || papaName127 === 'Gina' || papa.magic === 'witch') && (!d.bikeOnly || transK === 'bike') && (!d.carOnly || transK === 'car')) : [];
        const swim127 = kids127.length > 1 && probK !== 'duckling' && placeK !== 'garden' ? LS127.swim : [];
        const bag127 = [['none', 55]]; if (dangers127.length) bag127.push(['danger', 15]); if (lost127.length) bag127.push(['lost', 18]); if (swim127.length) bag127.push(['swim', 12]);
        let roll127 = Math.random() * bag127.reduce((a, x) => a + x[1], 0), kind127 = 'none';
        for (const [k127, w127] of bag127) { if (roll127 < w127) { kind127 = k127; break; } roll127 -= w127; }
        if (kind127 === 'none') return null;
        if (kind127 === 'danger') { const d127 = dangers127[Math.floor(Math.random() * dangers127.length)];
            if (d127.cutKnee) { const ck127 = LS127.cutKnee, shop127 = ['park', 'forest', 'river', 'beach', 'farm', 'garden', 'zoo'].includes(placeK) && Math.random() < .5, envy127 = kids127.length > 1 && Math.random() < .6;
                return { kind: 'danger', key: 'cutknee' + (shop127 ? '+shop' : '') + (envy127 ? '+envy' : ''), text: fill127([ck127.fall, shop127 ? ck127.shop : '', ck127.mend, envy127 ? ck127.envy : '', ck127.pride].filter(Boolean).join(' ')) }; }
            return { kind: 'danger', key: d127.key, text: fill127(d127.text) }; }
        if (kind127 === 'lost') { const pool127 = lost127.flatMap(d => d.rare ? [d] : [d, d, d]), d127 = pool127[Math.floor(Math.random() * pool127.length)];
            return { kind: 'lost', key: d127.key, easy: papaName127 === 'Papa' && d127.key !== 'wand', text: fill127(d127.text) }; }
        const s127 = swim127[Math.floor(Math.random() * swim127.length)]; return { kind: 'swim', key: s127.key, text: fill127(s127.text) }; })();
    let lifeDone127 = false;
    const putLife127 = seat127 => { if (!life127 || lifeDone127 || life127.kind !== seat127 && !(seat127 === 'leaving' && (life127.kind === 'lost' || life127.kind === 'swim'))) return; lifeDone127 = true;
        let text127 = life127.text;
        if (life127.kind === 'lost') { let cause127 = '';
            if (N && N.spell && Math.random() < .5) cause127 = ' Far away, somebody was practising a spell. Nobody at home knew that.';
            else if (papa && text127.includes('{cause}') && !clickPlaced103 && !(T && T.gate) && !(probK === 'treasure' && placeK === 'beach') && Math.random() < .5)   /* V4.179: in the beach Treasure Hunt the click stands at the singing and the dots (Laurence), so the lost-things beat does not claim it first */ { cause127 = ' {papa} clicked {papaHis} fingers.'; clickPlaced103 = true; }   // V4.143: the click is claimed only where the beat actually shows it - a lost-wand beat with no {cause} seat must not swallow the story's one click
            text127 = text127.replace('{cause}', cause127).replace('{easy}', life127.easy ? ' \"An Easy,\" said {papa}.' : ''); }
        put(text127, 'life.' + life127.kind + '.' + life127.key); };   // V4.127: the cause stands beside the return and is never stated as the cause - Papa's click (the story's one click, claimed here so no later seat stands it again; it rests by the Secret Way, where the tunnel click is settled) or a baddy's spell practised far away; the listener holds it. The Easy is named only where Papa is along
    // V4.128: LIFE STOCK PART 3b (Laurence's direction, 2026-12-12) - children's worries shown at their cause and handled kindly; parents are people (mistakes mended, small sacrifice shown never announced, plans failing kindly, limited money); close variants (overtired and settled at last, the night visitor, the grown-up's hidden regret after the children are asleep). Each drawn occasionally, one of each kind at most, fitted honestly to cast, place and transport or resting, and capped against the V4.127 beat so no telling crowds. The guide's tour and the child's solve are never touched; the goodnight stays last and nobody is asleep and then answering without being woken first.
    const life128 = (() => { const LS128 = kit.lifeStock; if (!LS128 || !LS128.worries128 || !papa || sh.fiction || chs.length || !F.none || !ppl.length || ppl.length > 2 || ppl.some(x => x.kid && x.kid.adult)) return null;
        const kids128 = ppl.map(x => ({ name: x.name, pron: x.pron === 'he' ? 'he' : 'she' })), beachTeddy128 = probK === 'teddy' && placeK === 'beach', ai128 = beachTeddy128 ? (kids128.length > 1 ? 1 : 0) : kids128.length > 1 && Math.random() < .5 ? 1 : 0, A128 = kids128[ai128], B128 = kids128[1 - ai128] || A128;
        const fill128 = t => String(t).replace(/\{A\}/g, A128.name).replace(/\{B\}/g, B128.name)
            .replace(/\{Ahe\}/g, A128.pron).replace(/\{Ahis\}/g, A128.pron === 'he' ? 'his' : 'her').replace(/\{Ahim\}/g, A128.pron === 'he' ? 'him' : 'her')
            .replace(/\{Bhe\}/g, B128.pron).replace(/\{Bhis\}/g, B128.pron === 'he' ? 'his' : 'her').replace(/\{Bhim\}/g, B128.pron === 'he' ? 'him' : 'her')
            .replace(/\{papaHimself\}/g, papa.pron === 'she' ? 'herself' : 'himself');
        const trans128 = transK || 'none', gate128 = !!(T && T.gate);
        const fits128 = d => (!d.twoKids || kids128.length > 1) && (!d.soloOnly || kids128.length === 1) && (!d.transports || d.transports.includes(trans128)) && (!d.places || d.places.includes(placeK)) && !(d.notPlaces || []).includes(placeK) && !(d.notProblems || []).includes(probK) && !(gate128 && d.seat === 'way') && !(d.payoff && !P.helperShort);
        const pick128 = pool => pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
        const lifeSeat127 = life127 ? (life127.kind === 'danger' ? 'way' : 'leaving') : '';
        let worry128 = null, parent128 = null;
        const worryPool128 = LS128.worries128.filter(d => fits128(d) && d.seat !== lifeSeat127 && (!beachTeddy128 || d.key === 'bestfriend'));   // V4.148: the beach teddy is about friendship - that worry stands, no other in its place
        if (beachTeddy128 || Math.random() < .22) { const d128 = pick128(worryPool128); if (d128) worry128 = { key: d128.key, seat: d128.seat, payoff: !!d128.payoff, text: fill128(kids128.length === 1 && d128.soloText ? d128.soloText : d128.text), payoffText: d128.payoffText ? fill128(d128.payoffText) : '' }; }
        const parentPool128 = LS128.parents128.filter(d => fits128(d) && d.seat !== lifeSeat127 && !(worry128 && d.seat === worry128.seat));
        if (!beachTeddy128 && (!worry128 || !life127)) { if (Math.random() < .22) { const d128 = pick128(parentPool128); if (d128) parent128 = { key: d128.key, seat: d128.seat, text: fill128(kids128.length === 1 && d128.soloText ? d128.soloText : d128.text) }; } }
        // The close variant rests where another settled close already owns the ending: a deferred festive close, an Easy's plain leaving line, or a happily-ever-after that must stand immediately before the goodnight.
        let close128 = null;
        const easy128 = !!(life127 && life127.kind === 'lost' && life127.easy);
        if (!beachTeddy128 && !deferredFestiveK && !easy128 && endK !== 'happily') { const roll128 = Math.random(), pn128 = cap(String(papa.name).trim()), pHe128 = papa.pron === 'she' ? 'she' : 'he', pHis128 = papa.pron === 'she' ? 'her' : 'his', pHim128 = papa.pron === 'she' ? 'her' : 'him', PHe128 = pHe128 === 'she' ? 'She' : 'He', van128 = !!(homePlan122 && homePlan122.kind === 'van'), camp128 = !!(homePlan122 && homePlan122.kind === 'camp');
            if (roll128 < .13) close128 = { key: 'overtired', before: 'In bed, ' + A128.name + ' was overtired. ' + (A128.pron === 'he' ? 'He' : 'She') + ' kicked the blanket right off. "I can\'t sleep!" ' + A128.pron + ' said, crossly. ' + pn128 + ' did not get cross back. ' + PHe128 + ' tucked the blanket round ' + (A128.pron === 'he' ? 'him' : 'her') + ' again. "Then just rest," ' + pHe128 + ' said. "Resting counts." ' + A128.name + ' wriggled. ' + A128.name + ' sighed a big sigh. At last, ' + (A128.pron === 'he' ? 'his' : 'her') + ' eyes began to close. ', after: '' };
            else if (roll128 < .25) { const squeeze128 = van128 || Math.random() < .5, wake128 = 'Hours later, ' + A128.name + ' woke up. The ' + (van128 ? 'van' : 'house') + ' was very quiet. ' + (van128 ? (A128.pron === 'he' ? 'He' : 'She') + ' climbed out of ' + (A128.pron === 'he' ? 'his' : 'her') + ' bed. ' : (A128.pron === 'he' ? 'He' : 'She') + ' padded along the landing. ') + pn128 + ' was fast asleep, snoring gently. ' + A128.name + ' shook ' + pHis128 + ' shoulder. "' + pn128 + '," ' + A128.pron + ' whispered. "I woke up." ' + pn128 + ' woke up slowly. ' + PHe128 + ' sat up and rubbed ' + pHis128 + ' face. ';
                close128 = { key: squeeze128 ? 'visitor-squeeze' : 'visitor-walkback', before: '', after: ' ' + wake128 + (squeeze128 ? A128.name + ' climbed in beside ' + pHim128 + '. There was not much room. ' + pn128 + ' moved over, half asleep. ' + A128.name + ' snuggled down, warm and safe. Soon they were both fast asleep.' : '"Come on, then," ' + pHe128 + ' said. ' + PHe128 + ' walked ' + A128.name + ' back to ' + (camp128 ? 'the camp' : 'bed') + '. ' + PHe128 + ' tucked the blanket round ' + (A128.pron === 'he' ? 'him' : 'her') + ' again. ' + A128.name + '\'s eyes closed. This time, ' + A128.pron + ' stayed asleep.') }; }
            else if (roll128 < .38 && parent128 && /^mistake/.test(parent128.key)) { const regret128 = 'thought about getting it wrong earlier. ' + PHe128 + ' had said sorry. Still, ' + pHe128 + ' wished ' + pHe128 + ' had got it right first time.';   // V4.131: regret only for a mistake the story showed - no invented hurrying, spilt milk or clock
                close128 = { key: 'regret', before: '', after: ' ' + pn128 + ' sat a little longer. ' + PHe128 + ' ' + regret128 + ' "Tomorrow," ' + pHe128 + ' whispered, "I shall do better." ' + (van128 ? 'Then ' + pHe128 + ' lay down in ' + pHis128 + ' own bed.' : 'Then ' + pHe128 + ' tiptoed out of the room.') }; } }
        if (!worry128 && !parent128 && !close128) return null;
        return { worry: worry128, parent: parent128, close: close128 }; })();
    let worryDone128 = false, parentDone128 = false, payoffDone128 = false;
    const put128 = seat128 => { if (!life128) return;
        if (life128.worry && !worryDone128 && life128.worry.seat === seat128) { worryDone128 = true; put(life128.worry.text, 'worry128.' + life128.worry.key); }
        if (life128.parent && !parentDone128 && life128.parent.seat === seat128) { parentDone128 = true; put(life128.parent.text, 'parent128.' + life128.parent.key); } };
    const putPayoff128 = () => { if (!life128 || !life128.worry || !life128.worry.payoff || payoffDone128 || !worryDone128) return; if (!P.helperShort || !parts.join(' ').includes(P.helperShort)) return; payoffDone128 = true; put(life128.worry.payoffText, 'worry128.bestfriend#payoff'); };   // V4.128: wanting a best friend is answered by being chosen and choosing back, never by being handed one - the guide chooses the child before the farewell, and the child chooses the guide back in the same breath
    // V4.130: LIFE STOCK PART 3c (Laurence's direction, 2026-12-12) - wrong proverbs planted where they fit, Dad Jokes and the fake-punishment tickle, corrupted nursery games, child insistences mended kindly, the journey not the destination, the clothes twins, and the two mirror scenes. One beat at most, drawn occasionally, fitted honestly to cast, place, transport and ending or resting, and capped against the V4.127 and V4.128 beats so no telling crowds: a seat already taken is a seat refused, and where all three earlier beats ran, this one rests. The duckling keeps its own laugh - only the deaf guide's earnest proverb stands there. The guide's tour and the child's solve are never touched; the goodnight stays last.
    const life130 = (() => { const LS130 = kit.lifeStock; if ((probK === 'teddy' && placeK === 'beach') || !LS130 || !LS130.proverbs130 || !papa || sh.fiction || chs.length || !F.none || !ppl.length || ppl.length > 2 || ppl.some(x => x.kid && x.kid.adult)) return null;
        if (life127 && life128 && life128.worry && life128.parent) return null;   // the crowding cap: three life beats already stand
        const kids130 = ppl.map(x => ({ name: x.name, pron: x.pron === 'he' ? 'he' : 'she' })), ai130 = kids130.length > 1 && Math.random() < .5 ? 1 : 0, A130 = kids130[ai130], B130 = kids130[1 - ai130] || A130, two130 = kids130.length > 1;
        const fill130 = t => String(t).replace(/\{A\}/g, A130.name).replace(/\{B\}/g, B130.name)
            .replace(/\{Ahe\}/g, A130.pron).replace(/\{Ahis\}/g, A130.pron === 'he' ? 'his' : 'her').replace(/\{Ahim\}/g, A130.pron === 'he' ? 'him' : 'her')
            .replace(/\{Bhe\}/g, B130.pron).replace(/\{Bhis\}/g, B130.pron === 'he' ? 'his' : 'her').replace(/\{Bhim\}/g, B130.pron === 'he' ? 'him' : 'her');
        const trans130 = transK || 'none', gate130 = !!(T && T.gate), pn130 = cap(String(papa.name).trim()), van130 = !!(homePlan122 && homePlan122.kind === 'van');
        const used130 = new Set([life127 ? (life127.kind === 'danger' ? 'way' : 'leaving') : '', life128 && life128.worry ? life128.worry.seat : '', life128 && life128.parent ? life128.parent.seat : ''].filter(Boolean));
        const free130 = (...seats) => seats.every(s => !used130.has(s)) && !(gate130 && seats.includes('way'));
        const pick130 = pool => pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
        const shout130 = two130 ? A130.name + ' and ' + B130.name : A130.name, they130 = two130 ? 'they' : (A130.pron === 'he' ? 'he' : 'she');
        const cands130 = [];
        // 1. Wrong proverbs: the deaf guide earnest (duckling only, at the parting), Papa wrong on purpose and waiting, or the grown-up starting and a child finishing wrong with confidence.
        const deaf130 = probK === 'duckling' && Q.deafGuides && P.helperShort && Q.deafGuides[P.helperShort];
        if (deaf130) { const p130 = pick130(LS130.proverbs130);
            cands130.push({ kind: 'proverb', key: 'guide-' + p130.key, seat: 'guide', w: 10, text: fill130('{helperName} nodded wisely. "A saying for you," {hshe} said. "' + p130.wrong + '" ' + (two130 ? '{A} and {B} stared. "No!" they shouted. "' : '{A} stared. "No!" {Ahe} shouted. "') + p130.real + '" {helperName} beamed. {HShe} cupped an ear, looking confused. "That is what I said," {hshe} said. Then {hshe} said it again, quite loudly, very pleased. "' + p130.wrong + '"') }); }
        else if (probK !== 'duckling' && free130('way')) { const p130 = pick130(LS130.proverbs130), forms130 = [];
            if (pn130 === 'Papa') forms130.push({ key: 'papa-' + p130.key, text: fill130('Just then, {papa} said a saying. "' + p130.wrong + '" Then {papaHe} waited. {papaHe} said nothing at all. ' + (two130 ? '{A} and {B} looked at each other. "No, {papa}!" they shouted. "' : '{A} stared. "No, {papa}!" {Ahe} shouted. "') + p130.real + '" {papa} grinned. "Are you sure?" {papaHe} asked. "SURE!" shouted ' + shout130 + '.') });
            if (two130) forms130.push({ key: 'finish-' + p130.key, text: fill130('{papa} started a saying. "' + p130.start + '" {papaHe} said. Then {papaHe} stopped. {papaHe} left the end unsaid. {A} finished it at once. "' + p130.finishWrong + '" {Ahe} said, very sure. {B} shouted the real one. "' + p130.real + '" {Bhe} shouted. {papa} laughed. "Nearly," {papaHe} said.') });
            const f130 = pick130(forms130); if (f130) cands130.push({ kind: 'proverb', key: f130.key, seat: 'way', w: 8, text: f130.text }); }
        if (probK !== 'duckling') {
            // 3. Dad Jokes: escalation by groan, where the journey needs filling and the grown-up can sit and tell them.
            if (free130('way') && ['train', 'car', 'boat', 'balloon', 'rocket', 'plane', 'submarine', 'hovercraft', 'carpet', 'broom', 'horse'].includes(trans130)) { const j130 = LS130.jokes130.slice(), j1 = j130.splice(Math.floor(Math.random() * j130.length), 1)[0], j2 = pick130(j130);
                cands130.push({ kind: 'jokes', key: j1.key + '+' + j2.key, seat: 'way', w: 6, text: fill130('Just then, {papa} told a joke. "' + j1.q + '" {papaHe} said. {A} thought hard. "' + j1.a + '" said {papa}. ' + (two130 ? '{A} groaned. {B} groaned even louder. {papa} could not resist another one. "' + j2.q + '" {papaHe} said. "' + j2.a + '" {B} put {Bhis} head in {Bhis} hands. "That is the worst joke ever," {Bhe} said.' : '{A} groaned a great big groan. {papa} could not resist another one. "' + j2.q + '" {papaHe} said. "' + j2.a + '" {A} put {Ahis} head in {Ahis} hands. "That is the worst joke ever," {Ahe} said.') + ' {papa} looked very pleased. "Thank you," {papaHe} said.') }); }
            // 4. The fake punishment tickle, and 5. the corrupted nursery games: a wait filled at the leaving.
            if (free130('leaving')) cands130.push({ kind: 'tickle', key: 'tickle', seat: 'leaving', w: 6, text: fill130(two130 ? LS130.tickle130.text : LS130.tickle130.soloText) });
            if (free130('leaving')) { const n130 = pick130(LS130.nursery130); cands130.push({ kind: 'nursery', key: n130.key, seat: 'leaving', w: 8, text: fill130(!two130 && n130.soloText ? n130.soloText : n130.text) }); }
            // 6. Child insistences: shown at the moment it matters, a minor explosion, mended kindly, never mocked.
            const ins130 = LS130.insist130.filter(d => free130(d.seat) && (!d.transports || d.transports.includes(trans130)) && (!d.places || d.places.includes(placeK)));
            if (ins130.length) { const d130 = pick130(ins130); cands130.push({ kind: 'insist', key: d130.key, seat: d130.seat, w: 10, text: fill130(d130.text) }); }
            // 7. The journey, not the destination - and not the bike: the rattling or the rubbishness shown first, the complaint earned.
            const veh130 = LS130.journey130.vehicles[trans130];
            if (veh130 && free130('way')) cands130.push({ kind: 'journey', key: 'not-' + veh130[1], seat: 'way', w: 8, text: fill130(veh130[0] + ' was old. It rattled and creaked. It went slowly, slowly, slowly. "We shall never get there," said {A}. ' + (two130 ? '"It is so noisy," said {B}. ' : '"It is so noisy," said {A}. ') + '{papa} smiled. "It\'s the journey, not the ' + veh130[1] + '," {papaHe} said. {A} listened to the rattling. ' + veh130[2] + '. It did sound a bit like music.') });
            else if (trans130 === 'none' && free130('way') && LS130.journey130.places.includes(placeK)) cands130.push({ kind: 'journey', key: 'destination', seat: 'way', w: 8, text: fill130(two130 ? LS130.journey130.destination : LS130.journey130.destinationSolo) });
            // 8+9. The clothes twins, never both: party clothes and the watched puddle, or scruffy clothes and the late party saved by lending.
            const clothes130 = [];
            if (free130('leaving', 'way') && ['bike', 'none'].includes(trans130) && ['park', 'forest', 'farm', 'river', 'garden', 'zoo', 'mountain'].includes(placeK) && seasonK !== 'snow')
                clothes130.push({ kind: 'clothes', key: 'party', seat: 'leaving', payoffSeat: 'way', w: 14, text: fill130(LS130.clothes130.party.leaving), payoffText: fill130((trans130 === 'bike' ? 'They stopped and leaned their bikes against the hedge. A great muddy puddle lay across the path. ' : '')   /* V4.131: the bikes are parked in words, never abandoned unmentioned */ + (two130 ? LS130.clothes130.party.payoff : LS130.clothes130.party.payoffSolo).replace(/^A great muddy puddle lay across the path\. /, trans130 === 'bike' ? '' : 'A great muddy puddle lay across the path. ')) });
            if (free130('leaving') && endK === 'party' && P.helperShort && probK !== 'birthday' && (o.ending === 'party' || n >= 2))
                clothes130.push({ kind: 'clothes', key: 'scruffy', seat: 'leaving', payoffSeat: 'party', w: 14, text: fill130(LS130.clothes130.scruffy.leaving), payoffText: fill130(LS130.clothes130.scruffy.payoff) });
            const cl130 = pick130(clothes130); if (cl130) cands130.push(cl130);
            // 10+11. The mirrors, never crowding one telling: the child testing the mirror or only the listener noticing, or the grown-up dressing behind the locked door.
            const mirror130 = [];
            if (free130('leaving') && !van130) { const miss130 = Math.random() < .5;
                mirror130.push({ kind: 'mirror', key: miss130 ? 'child-miss' : 'child-notice', seat: 'leaving', w: 7, text: fill130(miss130 ? LS130.mirror130.miss : LS130.mirror130.notice) }); }
            if (!van130) { const bed130 = Math.random() < .45, easy130 = !!(life127 && life127.kind === 'lost' && life127.easy);
                const closeQ130 = !deferredFestiveK && !easy130 && endK !== 'happily' && !(life128 && life128.close) && Math.random() < .5;
                const mug130 = bed130 ? 'mug of cocoa' : 'mug of tea', handQ130 = bed130 ? 'Why were you right-handed in your clothes?' : 'Why were you left-handed in your pyjamas?';
                const dress130 = bed130
                    ? fill130('Home at last. {papa} made a ' + mug130 + ' in the kitchen. Before bed, {papa} went into {papaHis} bedroom. {PapaHe} was still dressed. {PapaHe} held {papaHis} ' + mug130 + ' in {papaHis} right hand. The door clicked locked. {A} counted. One, two, three. The door opened. {papa} came out in pyjamas. Teeth brushed. Hair brushed. In three counts. Now {papaHe} held {papaHis} ' + mug130 + ' in {papaHis} left hand. ' + (two130 ? '{B} stared. "You were right-handed in your clothes," {Bhe} said. "Now you are left-handed."' : '{A} stared. "You were right-handed in your clothes," {Ahe} said. "Now you are left-handed."'))
                    : fill130('{papa} made a ' + mug130 + ' in the kitchen. {papa} was still in {papaHis} pyjamas. {PapaHe} held {papaHis} ' + mug130 + ' in {papaHis} left hand. "Nearly ready," {papaHe} said. {PapaHe} went into {papaHis} bedroom. The door clicked locked. {A} counted. One, two, three. The door opened. {papa} came out dressed. ' + (endK === 'party' ? 'Party clothes. ' : 'Clean clothes. ') + 'Shoes on. Hair brushed. In three counts. "How did you do that so fast?" asked ' + (two130 ? '{B}' : '{A}') + '. {papa} only smiled. Now {papaHe} held {papaHis} ' + mug130 + ' in {papaHis} right hand. {A} stared. "You were left-handed in your pyjamas," {Ahe} said. "Now you are right-handed."');
                const ask130 = closeQ130 ? fill130(' "Hmm," said {A}. Nobody could explain it at all.') : fill130(' "Why?" asked ' + (two130 ? '{B}' : '{A}') + '. "I can blow my nose with both hands," said {papa}. That did not explain anything at all.');
                if ((bed130 && Math.random() < .6) || (!bed130 && free130('leaving'))) mirror130.push({ kind: 'mirror', key: 'dressing-' + (bed130 ? 'bed' : 'morning') + (closeQ130 ? '-close' : '-day'), seat: bed130 ? 'bed' : 'leaving', w: 7, text: dress130 + ask130, closeQ: closeQ130, handQ: handQ130 }); }
            const mi130 = pick130(mirror130); if (mi130) cands130.push(mi130);
            // 12. Gina stock (V4.136): witch-kind grown-up only, one beat singly, at the leaving where dressing, going out or tea stands. Suspected, never confirmed.
            if (/^gina$/i.test(String(papa.name || '').trim()) && papa.magic === 'witch' && LS130.gina136 && free130('leaving')) { const g136 = pick130(LS130.gina136); cands130.push({ kind: 'gina', key: g136.key, seat: 'leaving', w: 30, text: fill130(g136.text) }); }
        }
        if (!cands130.length) return null;
        let roll130 = Math.random() * (55 + cands130.reduce((a, x) => a + x.w, 0));
        if (roll130 < 55) return null; roll130 -= 55;
        for (const c130 of cands130) { if (roll130 < c130.w) return c130; roll130 -= c130.w; }
        return null; })();
    let life130Done = false, life130PayoffDone = false;
    const put130 = seat130 => { if (!life130) return;
        if (!life130Done && life130.seat === seat130) { life130Done = true; put(life130.text, 'life130.' + life130.kind + '.' + life130.key); }
        if (life130.payoffText && life130Done && !life130PayoffDone && life130.payoffSeat === seat130) { life130PayoffDone = true; put(life130.payoffText, 'life130.' + life130.kind + '.' + life130.key + '#payoff'); } };   // V4.130: a two-part beat's payoff stands only where its first part stood - the watched puddle after the party clothes, the lending before the party
    // V4.83: the pocket route is planned before the journey (Laurence's found-words design): where the grown-up comes along and the adventure takes the generic refrain introduction, he carries the words - a piece of paper, or a book called Spell Book, in his pocket, his jacket pocket or his bag - and reads them on the way out (fwBeat, planted in each journey branch below). The draw is made once, here, so the reading and the fall are the same object in the same place.
    if (papa && Q.refrain && !Q.refrainIntro && !Q.foundObject && probK !== 'race' && probK !== 'egg' && probK !== 'trick') fwRead = probK === 'duckling' ? { item: 'book', spot: 'pocket' } : { item: Math.random() < .45 ? 'paper' : (ppl.length && !chs.length && !(life127 && life127.kind === 'lost') && Math.random() < .6 ? 'diary' : 'book'), spot: ['pocket', 'jacket pocket', 'bag'][Math.floor(Math.random() * 3)] };   // V4.103: the duckling's book is always the Spell Book from the pocket (Laurence's shaping)   // V4.127: sometimes the book is the Magic Diary instead of the Spell Book (Laurence, 2026-12-12) - drawn where a child can read the cover, never in the duckling's settled telling, and it rests where a lost thing already ran, so two magic-object jokes never crowd one telling
    const fwBeat = () => { if (!fwRead) return ''; const VW = { train: 'The train', car: 'The car', boat: 'The boat', tractor: 'The tractor', hovercraft: 'The hovercraft', submarine: 'The submarine', plane: 'The plane', rocket: 'The rocket', balloon: 'The balloon', carpet: 'The carpet', broom: 'The broomstick', bike: 'The bikes', horse: 'The horses' };
        const thing = fwRead.item === 'paper' ? 'a piece of paper' : fwRead.item === 'diary' ? 'a little book' : 'a little book called Spell Book', thingBack = fwRead.item === 'paper' ? 'the paper' : 'the book', into = fwRead.spot === 'bag' ? '{papaHis} bag' : fwRead.spot === 'jacket pocket' ? 'the pocket of {papaHis} jacket' : '{papaHis} pocket';
        const slow = T && !T.gate && VW[transK] ? VW[transK] + ' began to slow down. ' : '';
        return '{papa} took out ' + thing + ', and read it with a smile. ' + slow + '"Already?" said {papa}, surprised. "The time has gone so quickly!" And {papaHe} stuffed ' + thingBack + ' back into ' + into + ', quickly and not very carefully.'; };   // V4.83: the reading beat itself (Laurence's skeleton, safe for the model): he reads, smiling; as the vehicle slows he is surprised how quickly the time went; and he stuffs what he was reading carelessly away - which is how it comes to fall out on arrival. Nobody explains why he had the words, ever
    const FW_READ = ['train', 'car', 'boat', 'hovercraft', 'submarine', 'plane', 'rocket'];   // V4.91 (class F): the transports on which a grown-up can SIT and read while time passes (Laurence's list: "train, car, boat and the like") - a passenger in a seat, with a journey long enough for time to go quickly. Every other way of travelling carries the words unread: the Secret Way (crawling, climbing, squeezing - hands busy, and a crawl through a tunnel takes no time to be surprised about), the bike and the horse (riding, hands on the reins or the handlebars), the broomstick (holding on), the balloon (standing in the basket), the carpet (open air, the wind would take the page), the tractor (he drives it). On those journeys fwBeat is never planted: the paper or book travels in the pocket or bag from the start, as the fall on arrival already assumes, and drops there unread
    const fwCanRead = () => !!T && !T.gate && FW_READ.includes(transK);
    // V4.132: the grown-up's frame stands at the opening, before the home furniture (above)
    if (papa && !T && fwRead && probK !== 'duckling' && probK !== 'alien') put(fwBeat(), 'fwread');   // V4.83: with no journey, the reading stands before they set off
    const teddyPoss = tok.leadPoss;   // V4.40: the teddy is carried under ONE hero's arm - the lead hero's (the first-named member, the engine's oneName) - so the word is baked in here, not left to the {his} token: that token is the whole party's and read "their" for a party, and the home boarding is filled after the cast may have narrowed, so the two boardings could even disagree (Laurence, from a screenshot of Papa, Amanda and Rumble: "Should be his or her arm")   // V4.41: the word itself lived in the {leadHis} token, so the boardings, the find and the globe took the carrier's word from the one source   // V4.42: the word is now the lead hero's NAME in the possessive ({leadPoss}: "under Papa's arm"), because his/her still left "Whose arm?" when two heroes shared a gender (Laurence)
    const teddyName = Q0.notTeddy && !noF && /teddy/i.test(String(friendK) + ' ' + String((friends[friendK] || {}).kind || '')) ? 'Ellie' : 'Mr Buttons', teddyDesc = teddyName === 'Ellie' ? 'soft old toy elephant with one floppy ear' : 'soft old teddy with one button eye';   // V4.47: the description is the teddy data's own (the notTeddy swaps carry the same words), not a new invention
    const teddyBoard = probK === 'teddy' ? ' ' + teddyName + ' was tucked under ' + teddyPoss + ' arm.' : '';   // cluster B: the premise introduces him once, with his carrier; the boarding names him travelling and does not describe him again   // V4.47: the outward boarding is his first mention in a journey story, so it introduces him - the carrier's teddy, soft, old and much-loved (Laurence's second reader pass)
    const teddyHome = probK === 'teddy' ? ' ' + teddyName + ' was tucked safely under ' + teddyPoss + ' arm.' : '';   // cluster B: the home boarding differs from the outward one by a word, so the sentence is not said twice verbatim tok.teddyHome = teddyHome;   // V4.100: the tucked-under sentence stands in the shared gate home just after setting off, where the carrying happens, not after the whole return   // V4.47: coming home he is long introduced; the plain line stands   // V4.38: the teddy boards with the party (Laurence's fourth Report to Muse) — he travels out (brought along, or beside the hero) and home (scooped up, tucked under his arm), and no boarding sentence named him; the name follows the notTeddy swap (Ellie when the friend is a teddy)
    const fitSeedJoin = t => { const m103 = String(t).match(/^(.*?)\s*(\{HShe\} knew \{place\} well, and \{hshe\} led the way\.)$/); return m103 ? m103[1] + ' "Will you come with us?" asked {oneName}. "I would like that," said {helperName}. ' + m103[2] : t; };   // V4.103: the bare join is extinct (Laurence's duckling reader note) - a generic seed invites, accepts, and states the purpose: she knew the place well, and she led the way. One child asks (no unison)
    const seedLine = () => { const fromPlace = !Q.seed && P.seed && P.seed.length; const raw = pick(Q.seed ? Q.seed : (P.seed && P.seed.length ? P.seed : ['Nearby lived {helper}. {HShe} knew {tThey} {tWere} coming, and was waiting to meet {tThem}. {HShe} had come to show {tThem} around {place}.']), 'seed.' + placeK).text; return (fromPlace ? fitSeedJoin(raw) : raw).replace(transK === 'train' ? '' : ', close to the station', ''); };   // V4.91: the invitation fitting applies to the PLACE seeds only - a telling's own seed (Q.seed: the museum's meeting, the river Vole's waiting, the forest Owl's watching-for, Clem in his rock pool) is Laurence's bespoke text and is never refitted; the faraway fallback keeps its own arrangement (she knew they were coming, and was waiting to meet them)   // V4.76: the bare stock seed is retired (Laurence's lullaby reader pass, his third ruling of the kind - Walter at the museum, the Vole at the river, Old Owl in the forest): the helper knows the party is coming and is waiting for them, so no draw may enter her with a bare "came along". The stock line was concatenated into every helper pool, so any place could draw it whatever its own seed said - the forest did, in Laurence's own story. The pool is now the place's own seed alone; the fallback stands only for a place with no seed of its own, which class 56 forbids, and it is waiting-shaped if it is ever reached.   // V4.81: the fallback is the faraway lands' only seed (their helpers are generated, so no kit seed exists), and the lullaby matrix sweep found its agreement hard-coded plural - a lone hero was met with "she were coming" and "waiting to meet them... came along with her"; the verb and the meeting now take the party's own tokens ({tWere}, {tThem}), so the line agrees with one traveller as with many (class 92 guards it) It still promises no help (class 38 stands), and a telling's Q.seed still leads, as before   // V4.45: a telling may bring its own seed - the museum Lost Teddy's party asked Walter for a tour, and he was waiting to meet them (Laurence's reader redesign); it keeps the seed's shape (joins with "came along with", promises no help), so classes 38/51/56 stand   // V4.47: the museum seed's opening is now "Close to the museum lived {helper}" (Laurence's second reader pass) - the entry marks in the engine and classes 34/38/51/56 admit that opening alongside "Nearby lived"   // V4.44: P1 (the polish study) - every place with a helper has a hand-written seed of its own in the kit (P.seed), in which she is met in her place ("Nearby lived Walter the watchman... He was doing his rounds of the quiet halls, and he came along with them."); the stock line stays in the pool. Every variant still opens "Nearby lived {helper}", so her entry is recognised exactly as before (classes 38/51 and the V4.24 entry marks stand), and none promises help - the flavour is the place, never a purpose (class 38 stands)
    let deferredSeed103 = false; const seedWanted103 = () => !(probK === 'teddy' && placeK === 'beach') && !!(P.helperShort && !(gateOn && keeper && P.helperShort === keeper.name) && !guideAtDoor123 && (Q.helper || Q.helperFound || (Q.plot2 && Q.plot2.helper)));   // V4.123: the den guide met at the door is not met again inside; the tour follows the meeting either way
    const deafGuide104 = probK === 'duckling' && Q.deafGuides && P.helperShort && Q.deafGuides[P.helperShort] ? P.helperShort : '';
    const deafKids105 = members.filter(m => !m.char && !m.adult).map(m => m.name), deafGrown105 = papa ? cap(String(papa.name).trim()) : '';
    const wax107 = probK === 'duckling' && !!papa && !deafGuide104 && deafKids105.length > 0 && Math.random() < .25;   // V4.107: the variant (Laurence, 2026-12-10: "From time to time, Papa gets a buildup of wax in his ears. (Which is true.) Same gag, different character.") - in one grown-up duckling story in four where the guide keeps his hearing (the garden and the farm), the grown-up carries the mishearing gag himself: kind, temporary, undiminished - wax, not age - and the children look after his hearing for once. NEVER BOTH DEAF AT ONCE: where Grandpa Vole or Mr Parkin is deaf, the grown-up hears normally, always
    const deafTaken105 = new Set(deafKids105.concat(deafGrown105 ? [deafGrown105] : [], deafGuide104 ? [deafGuide104] : []).map(x => x.toLowerCase()));
    const deafWrong105 = nm => { const w = (kit.mishearNames || {})[String(nm).trim().toLowerCase()]; return w && !deafTaken105.has(w.toLowerCase()) ? w : ''; };
    const deafGuideNames105 = deafKids105.map(k => deafWrong105(k) || k);   // V4.105: the names the deaf guide uses, in cast order - the wrong name where one is in play, the right name where none is; the narration keeps the right names throughout, so the listener holds both
    const deafAddress105 = (deafGuide104 || wax107) ? andList(deafGuideNames105.length ? deafGuideNames105 : names) : '';   // V4.107: one shared fitting of the wrong names serves whichever character carries the gag - the deaf guide, or the grown-up with the wax
    tok.askedDown = ['river','park','beach','farm','garden','forest','zoo'].includes(placeK) ? 'down to ' + P.place : 'to ' + P.place;
    // V4.140: Laurence's lullaby reader notes (2026-12-13) - hello all round at the meeting, fitted per guide (Grandpa Vole bows and raises his hat); each found note kept warm where that guide honestly keeps things (hat, pocket, bag, under a wing); Gina, clever at counting, watches the child count and the solve stays the child's
    const beachTeddy147 = probK === 'teddy' && placeK === 'beach', guide147 = papa ? '{papa}' : '{oneName}', guideHe147 = papa ? '{papaHe}' : '{oneNameHe}', guidehe147 = papa ? '{papaHe}' : '{oneNamehe}'; tok.papaSearch = papa ? ' {papa} searched too, keeping everyone together.' : ''; tok.sam = names.concat(!F.none && F.name ? [F.name] : [], papa ? [cap(String(papa.name).trim())] : []).includes('Sam') ? 'Jamie' : 'Sam'; tok.samThanks = ['museum', 'river'].includes(placeK) ? 'Thank you for helping us search.' : 'Thank you for forgiving me.';   // V4.145: Sam the taker in the generic telling, Sam the searcher in the museum and river bespoke tellings; never a second Sam beside a hero, friend or grown-up of that name
    tok.teddyBoat = placeK === 'beach' ? ' The footprints led straight to an old rowing boat on the beach.' : ''; tok.teddyLead = placeK === 'beach' ? '' : ' The footprints led towards {snugShort}.';   // V4.144: Laurence reader notes - grown-up woven into search, rowing boat introduced before solve
    if (beachTeddy147) tok.party = tok.party.replace(/ and Clem$/,'').replace(/, Clem(?=,| and |$)/,''); tok.guideHello = P.helperShort === 'Grandpa Vole' ? '"Hello, Grandpa Vole," said {Name}. Grandpa Vole bowed and raised his hat. "Hello," he said.' : '"Hello, {helperName}," said {Name}. "Hello," said {helperName}.';
    const noteStore140 = { 'Grandpa Vole': ['under his hat', 'out from under his hat'], 'Mr Parkin': ['in his coat pocket', 'out of his coat pocket'], 'Old Owl': ['under his wing', 'out from under his wing'], 'Mr Robin': ['under his wing', 'out from under his wing'], 'Clem': ['under his shell', 'out from under his shell'], 'Farmer Meg': ['in her apron pocket', 'out of her apron pocket'], 'Zara': ['in her pocket', 'out of her pocket'], 'Mo': ['in her little bag', 'out of her little bag'], 'Sir Whiskers': ['under his paw', 'out from under his paw'], 'the Queen': ['in her handbag', 'out of her handbag'], 'Cleo': ['in her saddlebag', 'out of her saddlebag'], 'Old Mother Elephant': ['in the curl of her trunk', 'out of the curl of her trunk'], 'Grandma Turtle': ['under her shell', 'out from under her shell'], 'Pola': ['under her paw', 'out from under her paw'], 'Madame Colette': ['in her apron pocket', 'out of her apron pocket'], 'Mrs Koala': ['in her pouch', 'out of her pouch'], 'Tembo': ['in the curl of her trunk', 'out of the curl of her trunk'], 'Grandma Hana': ['in her apron pocket', 'out of her apron pocket'], 'Grandpa Bison': ['under his shaggy mane', 'out from under his shaggy mane'], 'Luna': ['in her little bag', 'out of her little bag'], 'Nova': ['in her pocket', 'out of her pocket'], 'Blip': ['in his jelly-wobbly pocket', 'out of his jelly-wobbly pocket'], 'Grandma Diplodocus': ['under her chin', 'out from under her chin'], 'Patch': ['in her patch pocket', 'out of her patch pocket'], 'Walter': ['in his coat pocket', 'out of his coat pocket'], 'Buttercup': ['in her petal bag', 'out of her petal bag'], 'Granny Giant': ['in her apron pocket', 'out of her apron pocket'], 'Old Mother Moss': ['in her shawl pocket', 'out of her shawl pocket'], 'Mr Crumble': ['in his gingerbread pocket', 'out of his gingerbread pocket'], 'Mr Claws': ['in his big coat pocket', 'out of his big coat pocket'] }[P.helperShort] || ['in ' + (P.hshe === 'she' ? 'her' : 'his') + ' pocket', 'out of ' + (P.hshe === 'she' ? 'her' : 'his') + ' pocket'];
    tok.noteStore = noteStore140[0]; tok.noteOut = noteStore140[1];
    tok.ginaCount = (papa && /^gina$/i.test(String(papa.name || '').trim()) && papa.magic === 'witch') ? ' {papa} watched, and said nothing. {PapaHe} always spotted mistakes in counting.' : '';   // V4.137: asked down to the river, fitted per place (Laurence, 2026-12-13)
    if (probK === 'duckling') { tok.duckYours = deafAddress105 ? deafAddress105 + ', you' : 'You'; tok.duckListen = deafAddress105 ? deafAddress105 + ', we shall look all along the water.' : 'And we shall look all along the water.'; tok.duckNear = transK === 'bike' && placeK === 'river' ? 'Close to the bench' : 'Nearby'; tok.duckDown = { river: 'to the river', park: 'to the park', garden: 'to the garden', farm: 'to the farm' }[placeK] || 'to ' + String(P.place || 'the river').replace(/^the /, 'the '); }   // V4.132: the guide lives close to the bench; he had not come, he was here   // V4.105: the joke keeps running in the guide's own speech (the datum, the reassurance) until his goodbye
    const putTour103 = () => { const DT105 = (deafGuide104 || wax107) && Q.deafTour && Q.deafTour[placeK];
        if (DT105 && P.helperShort) { const shouters105 = andList(deafKids105.length ? deafKids105 : names), ord105 = ['First', 'Next', 'Next', 'Last'], spk105 = wax107 ? '{papa}' : '{helperName}', spkHe105 = wax107 ? '{papaHe}' : '{hshe}';   // V4.107: where the grown-up has the wax, the guide still shows them around - he knows the place - and it is Papa joining the tour who gets every place wrong, summarises wrong again, and asks after the Mike
            let t105 = (probK === 'duckling' ? 'Now the emergency was over, and everyone relaxed. ' : '') + '{helperName} showed {tThem} around ' + DT105.around + '.'   // V4.133: tour after the search, emergency over (Laurence, 2026-12-13) + (wax107 ? ' {papa} listened very hard.' : '') + ' "Come along, ' + deafAddress105 + '," ' + (wax107 ? 'said {papa}.' : '{hshe} said.');   // V4.107 (mill): Papa joins the tour listening very hard, so the wrong place-names are his mishearings of the guide's, not him conducting a tour of a place that is not his
            const sh105 = deafKids105.length ? deafKids105 : names, solo105 = sh105.length === 1, soloPron105 = solo105 ? (((members.find(m => m.name === sh105[0]) || {}).pron === 'he') ? 'his' : 'her') : 'their'; const stage105 = ['', ', louder', ', laughing', solo105 ? ', at the top of ' + soloPron105 + ' voice' : ', at the tops of their voices']; DT105.stops.forEach((st105, i105) => { t105 += ' {helperName} pointed at ' + (st105[4] || st105[1].toLowerCase()) + '. ' + (wax107 ? '{helperName} said, "' + (ord105[i105] || 'Next') + ', ' + st105[1].toLowerCase() + '." "' + (ord105[i105] || 'Next') + ', ' + st105[0] + '," said {papa}' : '"' + (ord105[i105] || 'Next') + ', ' + st105[0] + '," said {helperName}')   /* V4.133: point, name it right in narration, wrong word, shouted right - a listening child learns the real word */ + (i105 === 2 ? ', looking very pleased with ' + (wax107 ? '{papaHimself}' : (P.hshe === 'he' ? 'himself' : 'herself')) : '') + '. "' + st105[1] + '!" ' + (i105 === 3 ? 'yelled ' : 'shouted ') + shouters105 + (stage105[i105] || '') + '. ' + st105[2]; });   // V4.132: panto staging on the tour - each correction bigger
            if (DT105.tail) t105 += ' ' + DT105.tail;
            t105 += ' "So, here we are back at the beginning. ' + DT105.stops.map((st105, i105) => (i105 === DT105.stops.length - 1 ? 'And ' : '') + st105[3]).join('. ') + '," said ' + spk105 + '.';   // V4.105: at the tour's end he summarises everything they have seen and gets it all wrong again (Laurence's shaping) - fitted to the stops actually toured
            if (transK === 'bike') t105 += ' Then ' + spkHe105 + ' pointed at {oneName}. "And you say you came here on your Mike? Where is your Mike?" {oneName} pointed and shouted, "It\'s behind you!"';   // V4.105: bike misheard as Mike, the pantomime line as the join-in (Laurence's shaping); where they did not come by bike there is no honest equivalent, so the beat rests - never strained
            if (!F.none && F.name) t105 += ' {friend} came round the tour too, looking at everything.'; put(t105, 'tour.' + pid); return; }   // V4.105: the deaf guide's tour - every place wrong, the children correcting him at each stop (Laurence's second duckling read), addressed by their wrong names as he has called them since the meeting
        const friendTour = !F.none && F.name ? ' {friend} came round the tour too, looking at everything.' : ''; const tourText154 = t154 => probK !== 'alien' ? t154 : t154.replace(/ Then came [^.]+\. [^.]+\./, '');   // V4.154: faults1 - the alien tour no longer shows the middle stop the signpost then points to and the button is found at; the sign names a way not yet walked
        if (Q.tourFromPlace && P.helperShort) (put('{helperName} showed {tThem} around {place}. First came {spot1}. {tourWonder1} Then came {spot2}. {tourWonder2} Last came {spot3}. {tourWonder3}', 'tour.' + pid), put('Then {helperName} pointed to {snug}. {homeWonder} \"That is the Lullaby Bird\'s home,\" {hshe} said.' + (tok.treeNeighbours ? ' {treeNeighbours}' : '') + ' {helperName} pointed to {birdPerch}. There sat the Lullaby Bird herself. She nodded to {tThem}, sleepy and kind. \"Every night, she sings from there,\" {hshe} said.' + friendTour, 'tour.' + pid)); else if (Q.tourByPlace && Q.tourByPlace[placeK] && P.helperShort) put((probK === 'duckling' ? 'Now the emergency was over, and everyone relaxed. ' : '') + tourText154(Q.tourByPlace[placeK]) + friendTour, 'tour.' + pid); };   // V4.103: the keeper's tour, fitted to the place (Laurence's duckling reader note). V4.121: the guide's promised tour is the guide's in every cast - no shortened forest form where a grown-up came along, because the grown-up no longer tours first (Laurence: "Papa gives them a tour, but they are going there for the owl to give them a tour"). V4.126: the lullaby tour (the only tourFromPlace telling) plants the Lullaby Bird, her song reaching every tour stop, her home at the cosiest place and her perch - the spots-and-cosiest-place gathering read as a den site and the Bird arrived from nowhere (Laurence, 2026-12-12)
    const seedTour103 = () => { if (Q.seedAfterPapaTour && papa) { deferredSeed103 = true; return; } putSeedTour104(); };
    // V4.104: the deaf guide's name game (Laurence's design, from his granddaughters' toy: "Hello, what's your name?" - "Flora" - "Dora?" - "No, Flora!" - "Oh, DORA?" - "Noooo!!" - "Frankie!" - "OK, Hankie, please tell Dora here to speak more clearly"). Grandpa Vole (and Mr Parkin, where deafness suits the guide) is a bit deaf, kindly: at the meeting, after the greeting, he asks each child their name and mishears it from the kit's table - near, funny, kind, a line a listening child joins in with by shouting the right name. A name with no good mishearing is never strained: the beat rests on the child whose name does mishear, on the grown-up, or on a shouted hello. The deafness then does story work in the helper datum (Q.helperDeaf): his ears cannot pick out the faint peep, which is why the children must stand still and listen themselves.
    if (deafGuide104) tok.duckEar = Q.deafGuides[deafGuide104];
    let deafBeat104 = false;
    const putDeafBeat104 = () => {
        if (deafBeat104) return;
        if (wax107) { deafBeat104 = true;   // V4.107: the grown-up's wax game - he knows their names perfectly well, which is the joke: he calls them wrong, they shout him right, in Laurence's order (the second child first, as Flora brought him the toy). The wax itself was stated plainly in the premise, when it started; here he owns it kindly - "It is the wax" - and asks them to shout. The children look after Papa's hearing for once
            const kids107 = deafKids105, mis107 = kids107.map(k => ({ k, w: deafWrong105(k) })), shout107 = andList(kids107.length ? kids107 : names);
            const call107 = (k, w) => '"Come along, ' + w + '," said {papa}. "' + k + '!" shouted ' + k + '. {PapaHe} cupped a hand round one ear again, looking confused. "Oh, ' + w.toUpperCase() + '?" {papaHe} said, quite loudly. "Noooo!" laughed ' + k + '.';
            const callOne107 = (k, w) => 'Then {papaHe} turned to ' + k + '. "And you, ' + w + '." "' + k + '!" said ' + k + '. "' + w + '?" said {papa}. "No, ' + k + '!" laughed ' + k + '.';
            const clear107 = k => 'Then {papaHe} turned to ' + k + '. "And you, ' + k + '." "' + k + '!" said ' + k + ', very clearly. "' + k + '," said {papa}. "I heard that one."';
            const shoutNames107 = kids107.some(k => deafWrong105(k)) ? andList(deafGuideNames105) : '';
            const waxLine107 = '"It is the wax," said {papa}. "' + (shoutNames107 ? shoutNames107 + ', you might have to shout.' : 'You might have to shout.') + '"';
            const laugh107 = shout107 + ' laughed and laughed.';
            let text107 = '';
            if (kids107.length >= 2 && mis107.slice(0, 2).some(x => x.w)) { const a = mis107[0], b = mis107[1];
                if (a.w && b.w) text107 = call107(b.k, b.w) + ' ' + callOne107(a.k, a.w) + ' "Well, ' + a.w + ', please tell ' + b.w + ' here to speak more clearly," said {papa}. ' + laugh107 + ' ' + waxLine107;
                else if (a.w) text107 = call107(a.k, a.w) + ' ' + clear107(b.k) + ' "Well, ' + b.k + ', please tell ' + a.w + ' here to speak more clearly," said {papa}. ' + laugh107 + ' ' + waxLine107;
                else text107 = '"Come along, ' + a.k + '," said {papa}. "' + a.k + '!" said ' + a.k + ', very clearly. "' + a.k + '," said {papa}. "I heard that one." ' + callOne107(b.k, b.w) + ' "Well, ' + a.k + ', please tell ' + b.w + ' here to speak more clearly," said {papa}. ' + laugh107 + ' ' + waxLine107;
            } else if (kids107.length === 1 && mis107[0].w) { const a = mis107[0];
                text107 = call107(a.k, a.w) + ' "Well, ' + a.w + ', you will have to speak more clearly," said {papa}. ' + laugh107 + ' ' + waxLine107;
            } else text107 = '"Come along," said {papa}. "Eh?" {papaHe} cupped a hand round one ear. "COME ALONG!" shouted ' + shout107 + '. "There you are," said {papa}. ' + laugh107 + ' ' + waxLine107;
            put(text107, 'wax.' + pid); return; }
        if (!deafGuide104) return; deafBeat104 = true;
        const guide = deafGuide104, ear = Q.deafGuides[guide], hs = P.hshe;
        const kids104 = deafKids105, grown104 = deafGrown105, wrong104 = deafWrong105;   // V4.105: one fitting of the wrong names, shared by the game, the tour, the datum and the goodbye, so they can never disagree
        const shout104 = andList(kids104.length ? kids104 : names);
        const open104 = who => '"Now then," said ' + guide + '. ' + cap(hs) + ' cupped ' + ear + ' round one ear. "Remind me. What is your name?" ' + hs + ' asked ' + who + '.';
        const double104 = (k, w) => '"' + k + '," said ' + k + '. ' + cap(hs) + ' put ' + ear + ' to ' + (hs === 'he' ? 'his' : 'her') + ' ear again. "' + w + '?" ' + hs + ' replied, looking confused. "No, ' + k + '!" said ' + k + ', louder. ' + cap(hs) + ' cupped ' + ear + ' round one ear once more. "Oh, ' + w.toUpperCase() + '?" ' + hs + ' said, quite loudly. "Noooo!" laughed ' + k + '.';   // V4.132: panto staging (Laurence, 2026-12-13) - each repetition staged bigger, wider vocabulary round it
        const single104 = (k, w) => 'Then ' + hs + ' turned to ' + k + ', still cupping one ear. "And what is your name?" "' + k + '!" said ' + k + '. ' + cap(hs) + ' blinked, looking puzzled. "' + w + '?" ' + hs + ' said. "No, ' + k + '!" shouted ' + k + ', laughing.';
        const clear104 = (k, first) => (first ? '' : 'Then ' + hs + ' turned to ' + k + '. "And what is your name?" ') + '"' + k + '!" said ' + k + ', very clearly. "' + k + '," said ' + guide + '. "I heard that one."';
        const shoutNames105 = deafKids105.some(k => deafWrong105(k)) ? andList(deafGuideNames105) : (grown104 && deafWrong105(grown104) ? andList(deafGuideNames105.concat([deafWrong105(grown104)])) : '');
        const deafLine104 = '"I am a bit deaf," said ' + guide + '. "' + (shoutNames105 ? shoutNames105 + ', you might have to shout.' : 'You will have to shout.') + '"';   // V4.105 (Laurence's second duckling read): "Hankie and Dora, you might have to shout." - fitted to the misheard names in play, cast order; where no name mishears, the plain line stands
        const laugh104 = shout104 + ' laughed and laughed.';
        let text104 = '';
        const mis104 = kids104.map(k => ({ k, w: wrong104(k) }));
        if (kids104.length >= 2 && mis104.slice(0, 2).some(x => x.w)) {
            const a = mis104[0], b = mis104[1];
            if (a.w && b.w) text104 = open104(b.k) + ' ' + double104(b.k, b.w) + ' ' + single104(a.k, a.w) + ' "Well, ' + a.w + ', please tell ' + b.w + ' here to speak more clearly," said ' + guide + '. ' + laugh104 + ' ' + deafLine104;   // Laurence's game in his order: the second child is asked first, as Flora brought him the toy - Dora twice, then Hankie, and Hankie is asked to tell Dora to speak more clearly
            else if (a.w) text104 = open104(a.k) + ' ' + double104(a.k, a.w) + ' ' + clear104(b.k) + ' "Well, ' + b.k + ', please tell ' + a.w + ' here to speak more clearly," said ' + guide + '. ' + laugh104 + ' ' + deafLine104;
            else text104 = open104(a.k) + ' ' + clear104(a.k, true) + ' ' + single104(b.k, b.w).replace('"And what is your name?"', '"And what is your name?"') + ' "Well, ' + a.k + ', please tell ' + b.w + ' here to speak more clearly," said ' + guide + '. ' + laugh104 + ' ' + deafLine104;
        } else if (kids104.length === 1 && mis104[0].w) {
            const a = mis104[0];
            text104 = open104(a.k) + ' ' + double104(a.k, a.w) + ' "Well, ' + a.w + ', you will have to speak more clearly," said ' + guide + '. ' + laugh104 + ' ' + deafLine104;
        } else if (grown104 && wrong104(grown104)) {
            const w = wrong104(grown104);
            text104 = open104(grown104) + ' ' + double104(grown104, w) + ' "Well, ' + shout104 + ', please tell ' + w + ' here to speak more clearly," said ' + guide + '. ' + laugh104 + ' ' + deafLine104;
        } else {
            text104 = '"Hello, ' + guide + '!" shouted ' + shout104 + '. ' + guide + ' cupped ' + ear + ' round one ear. "Eh?" said ' + guide + '. "HELLO, ' + guide.toUpperCase() + '!" shouted ' + shout104 + '. "There you are," said ' + guide + '. ' + deafLine104;
        }
        put(guide + ' knew ' + shout104 + ' well. The name game was the game ' + hs + ' always played with ' + (kids104.length > 1 ? 'them' : (kids104[0] ? (members.find(m => m.name === kids104[0]) || {}).pron === 'he' ? 'him' : 'her' : 'them')) + '. ' + text104, 'deaf.' + pid);   // V4.133: the panto introduced as the game he always plays with them (Laurence, 2026-12-13)
    };
    const putSeedTour104 = glueSeed105 => { if (seedWanted103()) { if (glueSeed105) glue(seedLine(), 'there.seed'); else put(seedLine(), 'there.seed'); putDeafBeat104(); } else if (Q.cousinVisit && gateOn && keeper && P.helperShort === keeper.name) put(Q.cousinVisit, 'there.cousin'); if (probK === 'teddy' && placeK === 'beach' && transK === 'boat') put('Mr Buttons had been soaked by the dolphin\'s splash. So, {Name} decided to leave him in the little boat to dry out.  {He} would come back for him after the tour.', 'teddywet.' + placeK); if (probK !== 'duckling') putTour103(); };   // V4.145: wet and left drying BEFORE the tour, gone discovered after it - the tour is the time in which he can be taken (Laurence, 2026-12-14)   // V4.133: the duckling tour waits until the search is over - a tour must not delay an urgent promised problem; siblings checked: lullaby tour plants the Bird before the silence, den tour is the purpose, trick tour leads to the bridge, teddy tour is the visit, alien tour plants the jar   // cluster B: keeper-is-helper seed stands down, but the cousin the solve needs is still placed before it   // V4.104: greeting, name game, tour - the laugh stands at the meeting, after the greeting and before the showing around. V4.105: where the grown-up has led the party in, the meeting is glued to the end of his lead-in paragraph (Laurence's second duckling read: "'Papa led the way' is one paragraph too early. At the end of it they meet Grandpa Vole.") - one paragraph carries the leading in and the meeting at its end
   // V4.103: sequence - where the grown-up leads the party in (papaTour), the keeper is met a paragraph later, in sequence (Laurence's reader note), and the tour follows the meeting
        if (probK === 'alien') { const skyAlien = ['moon', 'space', 'planet'].includes(placeK), pawsAlien = heroKind === 'animal';
            tok.alienWatch = skyAlien ? 'watch the stars shine' : 'watch for the first star'; tok.alienStar = skyAlien ? 'brightest star' : 'first bright star';   // alien corners: out among the stars there is no first star to watch for - the brightest star is the one Pling's antennae turn to
            tok.alienSnackPlant = pawsAlien ? '{oneName} wore a little pouch on {oneNameHis} collar. Inside it was a little snack, saved just in case.' : heroKind === 'machine' ? '{oneName} carried a little snack in a little compartment, saved just in case.' : '{oneName} had brought a little snack in {oneNameHis} pocket, saved just in case.';   // alien corners: the snack is planted in the premise, pouch and all, before Pling is hungry
            tok.alienPick = '{oneName}'; tok.alienPickVerb = pawsAlien ? 'nudged it up with {oneNameHis} nose' : heroKind === 'machine' ? 'lifted it with a little magnet arm' : 'picked it up'; tok.alienPour = '{oneName}'; tok.alienPourVerb = pawsAlien ? 'nudged the jar with {oneNameHis} nose and poured' : heroKind === 'machine' ? 'tipped the jar with a little arm and poured' : 'poured'; tok.alienMend = '{oneName}'; tok.alienMendVerb = pawsAlien ? 'pushed' : heroKind === 'machine' ? 'pressed with a little arm and bent' : 'bent'; tok.alienPress = '{oneName}'; tok.alienPressVerb = pawsAlien ? 'pressed with {oneNameHis} nose' : heroKind === 'machine' ? 'pressed with a little arm' : 'pressed'; tok.alienUntie = '{oneName}'; tok.alienUntieVerb = pawsAlien ? 'loosened with {oneNameHis} teeth and untied' : heroKind === 'machine' ? 'loosened with two little grippers and untied' : 'untied';   // V4.143: the child hero does the physical solve, with verbs fitted to the hero's body - Pling never does her own rescue
            tok.alienHold = papa ? '{papa} held the little spaceship very steady. {PapaHe} held it with both hands.' : !F.none ? alienHold151 : '{Name} wedged the little spaceship gently. It would not wobble now.'; tok.alienCarry = papa ? '{papa} picked the little spaceship up very carefully. {PapaHe} carried it in both hands.' : !F.none ? alienCarry151 : '{helperName} picked the little spaceship up very carefully.'; }
    if (beachTeddy147) { const sw147 = t => String(t).replace(/\{helperName\}/g, guide147).replace(/\{HShe\}/g, guideHe147).replace(/\{hshe\}/g, guidehe147);   // V4.147: Laurence - a talking crab weakens the beach teddy. Mum (the grown-up along) takes the guide role: tour, tiptoe song, lively hum, search and lead home are hers; Clem stays a real crab in his rock pool, sideways, claws up, no words. Alone, the lead child carries the guide work. Other places' guides unchanged
        Q.premise = (papa ? '{papa} had promised to show {Name} around the beach today.' : '{Name} had planned a trip to the beach today.') + ' While {Name} {wasW} getting ready, {oneName} decided to take Mr Buttons. He was {leadPoss} soft old teddy. He had only one eye.';   // V4.164: Laurence P5
        Q.premisePapa = ''; Q.noFeel = true;   // V4.163: Laurence - cut the last sentence of P4;   // V4.148: named, not a loose She after Evie; no generic feelings beat in the friendship telling Q.papaTour = ''; Q.seedAfterPapaTour = false;
        Q.seed = [guide147 + ' led the way onto the beach.'];
        Q.tourByPlace = Object.assign({}, Q.tourByPlace, { beach: guide147 + ' showed {tThem} around {place}. First came a rock pool. In it sat Clem the crab. He walked sideways across the pool, with his claws up. Then came the high cliffs. Gulls nested halfway up, calling down. Last came a cave in the cliffs. It was cool and dark inside. {NameAll} wondered if pirates had ever hidden treasure in the cave.' });   // V4.162: Laurence - add a sentence, the children wondered if pirates had ever hidden treasure in the cave
        Q.refrainIntro = guide147 + ' said ' + guidehe147 + ' knew a song that would help with a search. ' + (papa ? '{PapaHe}' : '{oneNameHe}') + ' called it a tiptoe song, but it was fun to chant it very loudly.';   // V4.163: Laurence P11
        Q.refrain = ['"Tiptoe, tiptoe, quiet as a mouse," chanted {Name} very loudly. "Who\'s got Mr Buttons in their house?"', 'They continued the search. They carried on chanting the song, very loudly. "Tiptoe, tiptoe, quiet as a mouse, who\'s got Mr Buttons in their house?"'];
        Q.search = Q.search.map(sw147); Q.search[1] = guide147 + ' led the way, still chanting the song. The footprints led straight to an old rowing boat on the beach.';   // V4.163: Laurence P20
        Q.setback = Q.setback.map(sw147); Q.helper = Q.helper.map(sw147); if (Q.rideFlight) Q.rideFlight = sw147(Q.rideFlight);
        Q.endingScenes = Object.fromEntries(Object.entries(Q.endingScenes || {}).map(([k, v]) => [k, sw147(v)]));
        Q.endingScenes.dance = 'To celebrate getting Mr Buttons back, ' + guide147 + ' started to sing a happy dance song. All the children got up to dance. {party} and {sam} danced round and round. {sam} was in the middle of it all. They bumped into each other and laughed. {oneName2} was laughing so much {oneName2he} struggled to stop.'; }   // V4.163: Laurence P23
    if (claws171) {   // V4.172: Mr Claws (Laurence, 2026-12-15) - the premise names him as the grown-up's old friend, never the children's friend; on the treasure beach he gives the tour Clem used to give, and Clem is a real crab in the rock pool, sideways, claws up, no words, exactly as in the beach teddy. Language is the only tool: short sentences at the discovery, longer ones for the humour and the grown-ups talking.
        Q.premise = '{papa} had a very old friend called Mr Claws. He had asked {tThem} to come and visit him' + (placeK === 'beach' ? ' at the beach' : '') + ' today.'; Q.premisePapa = '';
        if (probK === 'treasure' && placeK === 'beach') {
            Q.start = [['First came the high cliffs. Mr Claws explained that the gulls had nests high up on the cliffs. It helped to keep their eggs safe. "And mind the cliffs," said Mr Claws. "Rocks fall down from there." But nobody heard him. They were watching two gulls fight over a chip. "I am sorry," said {oneName}. "What did you say?" "Mind the cliffs," said Mr Claws. "Rocks fall." Next Mr Claws showed them the huge rocks that contained rock pools. They were very colourful, with green seaweed, grey brown limpets and red anemones. {Name} looked carefully to see if there were any tiny fish. "In that one," said Mr Claws, "there is a crab. I call him Clem. Do you think the name suits him?" Clem walked sideways across the pool, with his claws up. After the rock pools, they came to the ice-cream place. It was Kerry\'s Ice Cream Shop, and a long queue stood outside it. Last came the sand castles. They looked just like miniature palaces.',
                'Mr Claws hated rubbish on the beach. As {tThey} explored, {tThey} picked up what people had left behind. There were crisp packets, and an old sock, and a bottle. The bottle was green and cloudy. It had a cork in the top.',
                Q.start[0][2]]];
            Q.search = Q.search.map(t => String(t).replace('{helperName} lifted the big pebble with {hhis} claws.', 'Mr Claws heaved the big pebble aside with both hands, puffing a little.'));
            if (Q.postSearch) Q.postSearch = Q.postSearch.replace('{oneName} picked up {helperName}. Then ', 'Then ');
            if (Q.postSearchPapa) Q.postSearchPapa = Q.postSearchPapa.replace('{papa} picked up {helperName}. Then ', 'Then ');
            if (Q.rideFlight) Q.rideFlight = Q.rideFlight.replace('{oneName} picked {helperName} up, and held {hher} safely. ', 'Mr Claws strode along the beach below, keeping up better than a man with that tummy had any right to. ');
            if (Q.rideFlightPapa) Q.rideFlightPapa = Q.rideFlightPapa.replace('{papa} picked {helperName} up, and climbed on too, holding {hher} safely. ', '{papa} climbed on too. Mr Claws strode along the beach below, keeping up better than a man with that tummy had any right to. ');
            Q.farewell = 'By this time it was getting late, and Mr Claws said he needed to go home to feed the animals. He walked back along the beach with {tThem}, and waved from the path. "When you come back, we will dig somewhere else next time," he called. "Only, please don\'t come in December. I am always very busy in December."';
            if (Q.endingScenes && Q.endingScenes.dance) Q.endingScenes = Object.assign({}, Q.endingScenes, { dance: 'Then Mr Claws made up a song that went with the melody from the music box. It had a Ho ho ho in every chorus. {Name} joined in on the Ho ho hos, louder every time, until {papa} was laughing too much to sing at all. {party} stamped and spun and bumped into each other, laughing. They danced until they were breathless.' });
        }
    }
    if (Q.premise) put(Q.premise + (papa && Q.premisePapa ? ' ' + Q.premisePapa : '') + (wax107 ? ' That day, {papa} had a build-up of wax in {papaHis} ears. From time to time it happened.' : ''), 'premise.' + pid);   // V4.107: the wax stated plainly and kindly when it starts, in Laurence's words fitted to the cast - no medical detail, nothing unkind; the game at the meeting then shows what it does   // V4.92: a telling may state its premise before the journey (the den: the children's idea, the guide's promise to teach, and the grown-up's heavy lifting - Laurence's design, 2026-12-10). It stands after the grown-up's introduction and before every way of travelling, and a telling that carries one takes no second planning line on the road (the vehicle branch below)
    if (Q.hats) tok.hatLetter = papa ? (tok.papaMagic === 'Fairy' ? 'F' : 'W') : '';   // V4.92: the grown-up's hat letter in the den's forest telling - the frame letter (W for a Wizard, F for a Fairy), read off the same {papaMagic} fitting as the introduction and the whispered ending, so the three can never disagree
    if (probK === 'den') { tok.rockPick = papa ? '{papa} gathered plenty of big rocks, armful after heavy armful.' : !F.none && rock151 ? rock151 + ' {Name} gathered plenty of big rocks, armful after heavy armful.' : '{Name} gathered plenty of big rocks, armful after heavy armful.'; tok.denFloorThings = placeK === 'beach' ? 'soft, dry sand and pretty shells' : placeK === 'pudding' ? 'soft icing grass and sugar flowers' : 'fresh grass and flowers'; tok.denFloorLine = placeK === 'beach' ? 'Its floor was soft sand, dotted with pretty shells.' : placeK === 'pudding' ? 'Its floor was soft icing grass, dotted with sugar flowers.' : 'Its floor was a blanket of flowers.'; const denKids97 = members.filter(m => !m.char && !m.adult).map(m => m.name); tok.denKids = andList(denKids97.length ? denKids97 : names); const denParty98 = members.map(m => m.name); if (papa && !denParty98.includes(cap(String(papa.name).trim()))) denParty98.push(cap(String(papa.name).trim())); if (!F.none && F.name && !denParty98.includes(F.name)) denParty98.push(F.name); tok.denInside = andList(denParty98.length ? denParty98 : names);   /* V4.98: Laurence's reader note on the V4.97 demonstration - the inside beat names the WHOLE PARTY crawling in, in his line fitted to the cast: "Frankie, Flora and Papa crawled inside." The heroes, the grown-up where one came along, and the friend where one travelled (a companion stands the grown-up down, so the two never crowd); children alone where neither came. The home moment includes the grown-up */ tok.denClose = (papa ? '{denKids} wanted to sleep the night in the den. But {papa} said {denKids} had to ' : '{denKids} wanted to sleep the night in the den. But {helperName} shook {hhis} head and said {denKids} had to ') + (placeK === 'garden' ? 'go back indoors' : 'go home') + '. {denKids} could stay another night. Everyone ' + (placeK === 'garden' ? 'indoors' : 'at home') + ' had to be told first. {denKids} did not want anyone to worry.'; tok.denGateGo = G ? G.go.replace('{Name}', '{denInside}').replace(', with {friend} close behind{papaWith}', '').replace('crawled inside.', placeK === 'forest' ? 'crawled inside the hollow log.' : 'crawled inside.') : '';
        const denGuide101 = P.helperShort || '', denVeh101 = { train: 'the little station', carpet: 'the magic carpet', rocket: 'the silver rocket', boat: 'the little boat', bike: tok.theBikes, car: 'the little red car', horse: 'Chestnut', tractor: 'the big green tractor', balloon: 'the hot-air balloon', broom: 'the broomstick', plane: 'the little blue plane', hovercraft: 'the bright orange hovercraft', submarine: 'the little yellow submarine' }[transK], denRouteRaw101 = ((Q.leadBack || {})[placeK] || {})[(T && T.gate) || (threshold123 && ['fairyland', 'witchland', 'pudding'].includes(placeK)) ? 'secret' : 'other'] || 'back the way they had come', denRoute101 = (T && T.gate) ? denRouteRaw101 : (denVeh101 && threshold123) ? 'back the way they had come, through ' + door123[1] + ', to ' + denVeh101 : denVeh101 ? (/ to [^,]+$/.test(denRouteRaw101) ? denRouteRaw101.replace(/ to [^,]+$/, ' to ' + denVeh101) : denRouteRaw101 + ', to ' + denVeh101) : denRouteRaw101.replace(/ to (?:the silver rocket|Chestnut|the magic carpet|the hot-air balloon|the little red car|the big green tractor|the little boat|the broomstick|the bikes|the bike|the little station|the little blue plane|the bright orange hovercraft|the little yellow submarine)$/, ' to the way out'),        denPapa101 = papa ? cap(String(papa.name).trim()) : '', denGuideTravels101 = !!denGuide101 && (denGuide101 === denPapa101 || (!F.none && denGuide101 === F.name)), denGuideHero101 = !!denGuide101 && names.includes(denGuide101), denLed101 = denParty98.filter(nm101 => nm101 !== denGuide101), denLedPron101 = denLed101.length !== 1 ? 'them' : (() => { const m101 = members.find(m => m.name === denLed101[0]); return m101 ? (m101.pron === 'he' ? 'him' : 'her') : denLed101[0] === denPapa101 ? (papa.pron === 'she' ? 'her' : 'him') : (!F.none && denLed101[0] === F.name ? (F.pron === 'he' ? 'him' : 'her') : 'them'); })();
        tok.denLeadBack = denGuideHero101 ? 'When it was time to set off for home, {tThey} set off together. {TThey} went ' + denRoute101 + '.' : 'When it was time to set off for home, {helperName} led the way. {HShe} led ' + andList(denLed101.length ? denLed101 : names) + ' ' + denRoute101 + '.' + (denGuideTravels101 ? '' : ' "Goodbye, {helperName}," said {oneName}. "Thank you for helping ' + (denLed101.length === 1 ? 'me' : 'us') + '." {helperName} smiled. "Goodnight," {hshe} said. "Sleep well."');   /* V4.101: the guide leads them back (Laurence's reader note on the V4.100 demonstration, Paper Laurence concurring and Laurence agreeing them all) - not signs left behind, and not a wave at the den: when it is time to set off, the guide leads the party back along the place's own route to its way out, in short pieces, one idea to a sentence, and the goodbye is said there, in person. By the Secret Way that is the far-side door or gate, before the return through it and the keeper's goodbye after the arrival (V4.100's order kept); where the guide is also the gate's keeper (the fairyland den's Mr Spider) he has travelled with the party as guide, so his goodbye stands at the way out and nobody waits at the home-side entrance he never stayed at. Where the guide travelled in another role - the grown-up, or the friend - he leads them back and travels on with them, so no goodbye is said at the way out; where the guide is one of the heroes, the party simply sets off together. The generic Before-going-home farewell stands down for the den (below): this paragraph is the farewell */
        tok.denGateHome = '{gateBack} {changeBack} {gateArrive} {keeperHomeBye}';   // V4.101: the den's gate return follows the lead-back paragraph, which has already told the setting off in short pieces, so the shared form's opening is not said twice; the return legs, the fading, the arrival and the keeper's goodbye keep V4.100's order
        tok.denWalkHome = (placeK === 'garden' ? 'Then {tThey} went back indoors.' : 'Then {tThey} went slowly home. The sky was full of sleepy stars.') + ' {naughtyBye}';
        // Cluster D: the den's site, materials and jobs, fitted to the place and the cast. The signpost's tonight arm is the site and is reached; its picture is the trick destination's own picture, shown to the whole party; the materials are seen lying there (or brought by the guide where the place cannot grow them) before anyone gathers them; the workers are the travelling party by name and the builders add the guide, so nobody is absent from the collecting, the building or the rebuild; the walls are held while they are fixed, before the roof; the broken piece is the place's own material; and the grown-up's click, where no magic has claimed it yet, stands at the finished den - the wonder - never glued to the song-teaching, which is not magic.
        const denSiteD = { garden: ['the Apple Tree', 'Apples hung there, red and round.'], park: ['the Bandstand', 'Its roof was painted red. Steps led up to it.'], river: ['the Reeds', 'Dragonflies zipped over the water.'], beach: ['the Rock Pools', 'Tiny fish darted in the clearest pool.'], farm: ['the Big Red Barn', 'Hay smelled sweet inside its open doors.'], zoo: ['the Elephant House', 'An elephant flapped its great ears.'], fairyland: ['the Toadstool Ring', 'Tiny lights danced in the middle of the ring.'], witchland: ['the Pumpkin Patch', 'The biggest pumpkin was round as a house.'], pudding: ['the Custard River', 'Custard rippled, warm and golden.'] }[placeK] || ['the ' + tok.signDest, ''];
        tok.denSite = denSiteD[0]; tok.denSitePicture = denSiteD[1];
        tok.denMaterials = placeK === 'beach' ? 'Long pieces of driftwood lay drying on the sand. {helperName} had brought big beach towels for the roof. Soft, dry sand and pretty shells lay all round.' : placeK === 'pudding' ? 'Long crunchy breadsticks grew beside the river. Big flat wafers leaned against a sugar rock. Soft icing grass and sugar flowers grew all round.' : placeK === 'zoo' ? '{helperName} had gathered long sticks and big leafy branches ready. Fresh grass and flowers grew all round.' : 'Under the trees lay fallen sticks. Leafy branches had fallen there too. Fresh grass and flowers grew all round.'   /* V4.131: materials seen lying where they fell, never staged ready nearby */;
        const denWorkersD = (denParty98.length ? denParty98 : names).filter(nm => F.none || !gather151 || nm !== F.name); tok.denWorkers = andList(denWorkersD.length ? denWorkersD : names); tok.denFriendGather = !F.none ? gather151 : ''; tok.denFriendBuild = !F.none ? hold151 : '';
        tok.denBuilders = andList(denWorkersD.includes(P.helperShort) ? denWorkersD : denWorkersD.concat([P.helperShort]).filter(Boolean));   // V4.151: builders pass/hold/fix with hands; the friend's holding stands fitted beside them
        tok.denHold = papa ? '{papa} held the walls steady, puffing a bit. The others fixed them in place. \"Teamwork!\" said {papa}.' : !F.none ? hold151 + ' {Name} fixed them in place.' : names.length > 1 ? names[0] + ' held the walls steady. ' + names[1] + ' fixed them in place.' : '{helperName} held the walls steady. {Name} fixed them in place.';
        const denMatD = placeK === 'beach' ? ['a thin, rotten piece of driftwood', 'The driftwood broke.', 'the broken driftwood', 'Rotten', 'rotten driftwood', 'sound driftwood', 'The best sound driftwood'] : placeK === 'pudding' ? ['a thin, stale breadstick', 'The breadstick broke.', 'the broken breadstick', 'Stale', 'stale breadsticks', 'sound breadsticks', 'The best sound breadsticks'] : ['a thin, rotten stick', 'The stick broke.', 'the broken stick', 'Rotten', 'rotten sticks', 'sound sticks', 'The best sound sticks'];
        tok.denBroken = denMatD[0]; tok.denSnap = denMatD[1]; tok.denBrokenPiece = denMatD[2]; tok.denRotten = denMatD[3]; tok.denOldWay = denMatD[4]; tok.denSound = denMatD[5]; tok.denSoundCap = denMatD[6];
        tok.denInsideVerb = denWorkersD.length === 1 && heroKindOf(sh) === 'machine' ? 'rolled' : 'crawled'; tok.denInsideLine = andList(denWorkersD.length ? denWorkersD : names) + ' ' + tok.denInsideVerb + ' inside.' + (!F.none ? ' {friend} ' + entry151 + '.' : '');   // V4.151: children crawl in; the friend enters as her body enters - ducked head, squeezed, fluttered
        tok.denClick = ''; tok.lullClick = ''; tok.teddyClick = ''; }   // V4.101: with no journey, the guide has led them to the way out and been said goodbye to there, so the walk home is its own short pieces and the stock going-home goodbye is not spent a second time   /* V4.99: Laurence's reader notes on the V4.98 den demonstration - at the hollow log Papa was missing, just the girls went in, so every Secret Way going-through in the den telling now names the whole party by name ({denInside}: the grown-up where one came along, the friend where one travelled, the children alone where neither did; nobody arrives anywhere they were not seen going in), and the long "When it was time to go home..." sentence is cut into pieces, one idea to a sentence, wherever that gate-home form stands in the den telling. V4.100: the den's own gate-home form is retired into the shared one (kit.gateText.home) - one form for every adventure, the return in short pieces, the magic fading, the arrival, then the keeper's goodbye in person */   // V4.97: Laurence's reader note on the V4.96 demonstration - "Old toad didn't want to sleep in the den, the children did." The wanting is the CHILDREN'S, so the closing beat no longer takes the generic {Name} (every hero the cast carries - a grown-up hero, a character hero, anyone the names list holds, could be swept into the wanting); it takes {denKids}, the child people alone, baked from the members list, and every sentence of the beat keeps them as its subject: the children wanted to sleep the night in the den; the grown-up (or the guide, where none came along - who now says it in words, not only a shaken head) said they had to go home; another night is promised; everyone has to be told first; they did not want anyone to worry. No gatekeeper and no guide is ever the one wanting. (V4.96's beat and its rocks/floor fittings stand otherwise: ring quantity, the old blanket killed, a blanket of flowers.)
    if (Q.leadBack && probK !== 'den') { const party102 = members.map(m => m.name); if (papa && !party102.includes(cap(String(papa.name).trim()))) party102.push(cap(String(papa.name).trim())); if (!F.none && F.name && !party102.includes(F.name)) party102.push(F.name); const guide102 = P.helperShort || '', route102 = (() => { const r102 = ((Q.leadBack || {})[placeK] || {})[(T && T.gate) || (threshold123 && ['fairyland', 'witchland', 'pudding'].includes(placeK)) ? 'secret' : 'other'] || 'back the way they had come'; const veh102 = { train: probK === 'lullaby' ? 'the steam train' : 'the little station', carpet: 'the magic carpet', rocket: 'the silver rocket', boat: 'the little boat', bike: tok.theBikes, car: 'the little red car', horse: 'Chestnut', tractor: 'the big green tractor', balloon: 'the hot-air balloon', broom: 'the broomstick', plane: 'the little blue plane', hovercraft: 'the bright orange hovercraft', submarine: 'the little yellow submarine' }[transK]; if (probK === 'lullaby') { if (placeK === 'garden' && (!T || T.gate)) return r102; if (T && T.gate) return 'back the way they had come, to the Secret Way'; if (veh102 && threshold123) return 'back the way they had come, through ' + door123[1] + ', to ' + veh102; if (veh102) return 'back the way they had come, to ' + veh102; return r102; }   // V4.129: the guide leads them back to the transport they came by, named, and the goodbye is said there (Laurence, 2026-12-12: "When the professor takes them back, it leads them to their balloon") - through the threshold door where a magical land's vehicle waits outside, to the Secret Way where that is how they came; the garden keeps its own doors
        if (T && T.gate) return r102; if (veh102 && threshold123) return 'back the way they had come, through ' + door123[1] + ', to ' + veh102; if (veh102) return / to [^,]+$/.test(r102) ? r102.replace(/ to [^,]+$/, ' to ' + veh102) : r102 + ', to ' + veh102; return r102.replace(/ to (?:the silver rocket|Chestnut|the magic carpet|the hot-air balloon|the little red car|the big green tractor|the little boat|the broomstick|the bikes|the bike|the little station|the little blue plane|the bright orange hovercraft|the little yellow submarine)$/, ' to the way out'); })(), papa102 = papa ? cap(String(papa.name).trim()) : '', travels102 = !!guide102 && (guide102 === papa102 || (!F.none && guide102 === F.name)), hero102 = !!guide102 && names.includes(guide102), led102 = party102.filter(nm => nm !== guide102), ledPron102 = led102.length !== 1 ? 'them' : (() => { const m = members.find(m => m.name === led102[0]); return m ? (m.pron === 'he' ? 'him' : 'her') : led102[0] === papa102 ? (papa.pron === 'she' ? 'her' : 'him') : (!F.none && led102[0] === F.name ? (F.pron === 'he' ? 'him' : 'her') : 'them'); })();
        const byeWrong104 = deafGuide104 ? deafKids105.map(k => deafWrong105(k)).filter(Boolean) : [];   // V4.104: the name game pays off at the farewell (the mill) - the deaf guide says goodbye to Hankie and Dora, and the listening child gets the laugh again. V4.105: the same shared fitting as the game and the tour, and the goodbye is where the wrong names stop
        const routeParts111 = String(route102).match(/^(back over .+?), past (\{trickName\}) waving (?:them|her|him) through, and (along .+)$/); tok.denLeadBack = hero102 ? 'When it was time to set off for home, {tThey} set off together. {TThey} went ' + route102 + '.' : 'When it was time to set off for home, {helperName} led the way. ' + (routeParts111 ? '{HShe} led ' + andList(led102.length ? led102 : names) + ' ' + routeParts111[1] + '. ' + routeParts111[2] + ' waved ' + ledPron102 + ' through. Then {hshe} led ' + ledPron102 + ' ' + routeParts111[3] + '.' : '{HShe} led ' + andList(led102.length ? led102 : names) + ' ' + route102 + '.') + (travels102 ? '' : ' \"Goodbye, {helperName},\" said {oneName}. \"Thank you for helping ' + (led102.length === 1 ? 'me' : 'us') + '.\" {helperName} smiled. ' + (byeWrong104.length ? '\"Goodbye, ' + byeWrong104.join('. Goodbye, ') + '. ' + (['duckling', 'trick'].includes(probK) ? 'Come again soon' : 'Goodnight. Sleep well') + ',\" {hshe} said.' : (['duckling', 'trick'].includes(probK) ? '\"Come again soon,\" {hshe} said.' : '\"Goodnight,\" {hshe} said. \"Sleep well.\"')));   // V4.103: the farewell fits the story's clock - a planned day by the water does not end in goodnights at the jetty (the mill)
        if (probK === 'duckling' && transK === 'bike') tok.denLeadBack = tok.denLeadBack.replace(/back along the (towpath|park path|farm lane|garden path) to [^.]+\./, 'back to the bench, where {theBikes} ' + (tok.theBikes === 'the bikes' ? 'were' : 'was') + ' locked.');   // V4.153: class 10 - one bike was locked;   // V4.132: the guide leads them back to the bench and the locked bikes, not past them to the jetty
        if (probK === 'lullaby' && threshold123 && !travels102 && !hero102) tok.denLeadBack += ' Then {helperName} went back through ' + door123[1] + '.';   // V4.129: the guide who led them through the door to their transport is seen going back through it - nobody is left standing outside the land
        tok.denGateHome = '{gateBack} {changeBack} {gateArrive} {keeperHomeBye}';
        tok.denWalkHome = (placeK === 'garden' ? 'Then {tThey} went back indoors.' : 'Then {tThey} went slowly home. The sky was full of sleepy stars.') + ' {naughtyBye}';
        tok.partyInside = andList(party102.length ? party102 : names); tok.thankUs = led102.length === 1 ? 'me' : 'us';   // V4.111: the whole travelling party by name, for the Secret Way going-through in any lead-back telling - nobody arrives anywhere they were not seen going in (the den's V4.99 ruling, generalised)
        if (probK === 'trick') { tok.trickName = N ? (N.spell ? N.spell.name : N.name) : 'Bertram'; tok.trickBlocker = N ? (N.full || 'the wicked witch') : 'an enormous toad called Bertram'; tok.trickBlockerSize = N ? (N.pron === 'she' ? 'She was right in the way.' : 'He was right in the way.') : 'He was as big as an armchair. He was twice as lumpy.'; tok.trickDest = ((Q.destByPlace || {})[placeK] || '') + (!F.none ? ' {friend} looked too.' : '') + (papa ? ' {papa} looked too.' : '');   // Cluster D: the destination's picture is shown to the whole party - the friend and the grown-up look too, nobody vanishes at the payoff
            tok.trickClap = '{Name} clapped and clapped.' + (!F.none ? ' {friend} ' + applause151 + ', loudest of all.' : '') + (papa ? ' {papa} clapped too.' : '');   // V4.151: the friend is Bertram's audience in her own body's way - hooves, tail, wings, paws
            tok.trickCountFriend = !F.none ? '{friend} ' + count151 + '.' : '';   // Cluster D: counted along - a puppy has no fingers to count on
            tok.trickCross = '{helperName} led the way across.' + (papa ? ' {papa} kept {Name} close beside {papaHim}.' : ' {Name} followed close behind.') + (!F.none ? ' {friend} came across too.' : '');   // Cluster D: the friend crosses too, named - Sparkle does not vanish at the bridge
            // Cluster D: one bridge, introduced definite and kept the same bridge all the way through - the garden's stepping stones do not become a bridge under Bertram, and no bridge is indefinite at the start and definite in the boast. The only-way line establishes the crossing, dry places first: a dry riverbed nobody could simply walk across.
            tok.bridge = { garden: 'the little bridge over the lily pond', park: 'the little bridge over the duck pond', forest: 'the little wooden bridge over the stream', river: 'the little humpbacked bridge', beach: 'the stepping-stone bridge over the stream', farm: 'the little wooden bridge over the stream', zoo: 'the little bridge over the flamingo pond', mountain: 'the wobbly wooden bridge over the mountain stream', desert: 'the little rope bridge over the dry riverbed', jungle: 'the wobbly rope bridge across the river', northpole: 'the bridge of solid blue ice', france: 'the pretty old bridge over the river Seine', australia: 'the little wooden bridge over the creek', kenya: 'the little wooden bridge over the river', japan: 'the little red bridge over the koi pond', usa: 'the great big Brooklyn Bridge', faraway: 'the little bridge over the giggling stream', dino: 'the log bridge over the steamy stream', fairyland: 'the little bridge of woven grass over the babbling brook', witchland: 'the crooked wooden bridge over the bubbling purple stream', pudding: 'the bridge made of chocolate fingers over the custard river' }[placeK] || tok.bridge;
            tok.trickOnlyWay = { desert: 'Below it, the dry riverbed was deep and steep. The little rope bridge was the only way across.', northpole: 'The frozen pond below was smooth and slippery. The ice bridge was the only way across.', forest: 'Below it, the stream ran deep and fast. The little bridge was the only way across.', usa: 'Below it, the river ran wide and deep. The great bridge was the only way across.' }[placeK] || 'It was the only way across.';
            const trickClappersD = names.length + (!F.none ? 1 : 0) + (papa ? 1 : 0);
            tok.trickClapUs = trickClappersD === 1 ? 'me' : 'us'; tok.trickYouAll = trickClappersD === 1 ? 'You looked!' : 'You all looked!';   // Cluster D: Laurence's wording stands for a clapping party; one clapper alone is not 'you all'
            tok.trickSneak = heroKindOf(sh) === 'machine' ? 'rolling quietly' : 'tiptoeing';   // Cluster D: Bolt has wheels, not toes
            // V4.115: Laurence's pantomime shaping, fitted to the cast honestly. The grown-up along names it ("I think he thinks he is pantomime"); with no grown-up, the naming rests with a child (the second child where there are two, so the heckle answers it; the one child where there is one) or rests where no child person is along. The heckle is the first child person's, the behind-you line the second's (the same child solo). An animal or machine hero lets the spoken lines rest - never strained - and the clapping still earns the twirl. Bertram's water is the place's own wet water (V4.112), named as the tour names it, so the fall and the behind-you line are true at every wet place. A chosen baddy takes the counting pieces and none of this: the pantomime is Bertram's.
            const trickKids115 = members.filter(m => !m.char && !m.adult), trickAdult115 = papa ? cap(String(papa.name).trim()) : ((members.find(m => !m.char && m.adult) || {}).name || ''), trickHeckler115 = trickKids115[0] || null, trickBehind115 = trickKids115[1] || trickHeckler115, trickNamer115 = trickAdult115 || (trickKids115[1] ? trickKids115[1].name : trickHeckler115 ? trickHeckler115.name : '');
            const trickWater115 = { garden: 'pond', park: 'pond', river: 'river', beach: 'stream', farm: 'pond', zoo: 'pond', mountain: 'stream', jungle: 'river', france: 'river', australia: 'creek', kenya: 'river', japan: 'pond', faraway: 'stream', dino: 'stream', fairyland: 'brook', witchland: 'stream', pudding: 'custard river' }[placeK] || 'water';
            tok.trickWater = trickWater115; tok.trickWaterSurface = placeK === 'pudding' ? 'custard' : 'water'; tok.trickWeed = placeK === 'pudding' ? 'custard' : 'weed'; tok.trickWeedCap = placeK === 'pudding' ? 'Custard' : 'Weed';   // V4.116: the encore's weed is the place's own wet stuff - in Pudding Land he comes up covered in custard, and a bit of custard hangs out of his mouth; weed in a custard river would be a lie the picture cannot carry
            const trickPlant115 = 'Bertram threw both arms wider still. His grin grew bigger still. He lifted one foot. Then he looked round. Nobody was clapping. He put it down.';
            tok.trickPanto = trickNamer115 ? '"I think he thinks he is pantomime," said ' + trickNamer115 + '.' + (trickHeckler115 ? ' ' + (trickHeckler115.name === trickNamer115 ? (trickHeckler115.pron === 'he' ? 'He' : 'She') : trickHeckler115.name) + ' shouted, "Do you think you\'re on stage? You should be a girl! Put on a dress and give us a twirl!"' : '') + ' ' + trickPlant115 : trickPlant115;
            tok.trickBehind = trickBehind115 ? '"Look out for the ' + trickWater115 + ', it\'s behind you!" called ' + trickBehind115.name + '.' : '';
            tok.trickEncore = trickHeckler115 ? 'As they walked away, ' + trickHeckler115.name + ' turned. ' + (trickHeckler115.pron === 'he' ? 'He' : 'She') + ' smiled. "Encore!" ' + (trickHeckler115.pron === 'he' ? 'he' : 'she') + ' shouted.' + (trickKids115[1] ? ' Then ' + trickKids115[1].name + ' turned too. "Yeah, more!" ' + (trickKids115[1].pron === 'he' ? 'he' : 'she') + ' yelled.' : '') + ' Bertram bowed in the {trickWater} again.' : '';   // V4.125: the second child answers the Encore (Laurence, 2026-12-12) - Flora turns too and yells "Yeah, more!"; fitted to cast as the Encore is, solo rests honestly   // V4.116: the heckler turns fan - as the party walks away after the thanks, the child who heckled turns, smiles and shouts "Encore!" (Laurence's beat), and Bertram answers with one distant bow in the water before climbing back; no second goodbye is spent, and where no child heckled (animal/machine heroes) the shout and the bow rest together
            }
        if (probK === 'treasure') tok.wolfySniff = sh.fiction === 'wolfy' ? 'Wolfy sniffed the pebble. "Paper," he said. "Old paper, under here."' : '';   // cluster B: Wolfy's nose, introduced in his opening, does the finding it promised - and rests where he is not the hero
        if (probK === 'alien') { tok.alienHold = papa ? '{papa} held the little spaceship very steady. {PapaHe} held it with both hands.' : !F.none ? alienHold151 : '{Name} wedged the little spaceship gently. It would not wobble now.'; tok.alienCarry = papa ? '{papa} picked the little spaceship up very carefully. {PapaHe} carried it in both hands.' : !F.none ? alienCarry151 : '{helperName} picked the little spaceship up very carefully.'; }   // V4.113: the cast's jobs at the spaceship - the grown-up or the friend holds her steady while the children mend, and the children wedge her where neither came; nobody is furniture. V4.114: whoever held her steady carries her on the button search, so the ship is present at the solve and nobody's job dissolves at the signpost
        }   // V4.111: the trick's cast jobs at the payoff - the friend is the audience Bertram wanted (or counts along, quietly, where counting is the trait), the guide leads across, the grown-up keeps the children close, and the destination's wonder stands in the solve. V4.102: the guide-leads-back machinery generalises from the den to any telling that carries leadBack routes (the Lost Duckling, lessons-applied pass) - same order, same fittings: goodbye at the way out in person, then the return, the fading, the arrival, the keeper's goodbye; a travelling guide leads and travels on; a hero-guide sets off with the party
    if (probK === 'den' && placeK === 'forest') tok.denRing = papa ? '{papa} set the rocks {tThey} had collected in a ring on the forest floor, puffing a bit. The ring would hold the bottom of the den. ' : '{TThey} set the rocks {tThey} had collected in a ring on the forest floor. The ring would hold the bottom of the den. ';   // V4.95: the rocks are used once, in the ring, as the first act of building; V4.96 (Laurence's reader note): the ring is set from the rocks ALREADY collected - no second collecting at the building, no "collected more rocks", and the sentence says so
    putLife127('leaving'); put128('leaving'); put130('leaving');   // V4.128: a worry or a parents-are-people beat at the leaving stands after the premise and before the journey, beside the V4.127 leaving seat and never crowding it   // V4.127: the rushed leaving - a lost thing travelling into the future, or Friday-swimming ears - stands after the premise and before the journey, so it never steals the adventure's solve
    // --- The journey there ---
    sec = 'journey';
    if (T && T.gate) {   // the Secret Way: the way in, the gatekeeper's chant, the door, the view, Papa's trip and the magic
        const GT = kit.gateText;
        if ((probK === 'den' || probK === 'trick' || probK === 'alien' || (probK === 'teddy' || probK === 'treasure')) && keeper && !keeperIn) { const chat96 = probK === 'teddy' ? (P.helperShort === keeper.name ? '\"Hello, {keeper},\" said {oneName}. \"{We} have come to see you.\" {keeper} smiled. \"Then keep Mr Buttons safe,\" {khe} said.' : '\"Hello, {keeper},\" said {oneName}. \"{We} have come to see {helperName}.\" {keeper} nodded. \"Then keep Mr Buttons safe,\" {khe} said.') : probK === 'treasure' ? (P.helperShort === keeper.name ? '\"Hello, {keeper},\" said {oneName}. \"{We} have come to see you.\" {keeper} smiled. \"Then keep your eyes open,\" {khe} said.' : '\"Hello, {keeper},\" said {oneName}. \"{We} have come to see {helperName}.\" {keeper} nodded. \"Then keep your eyes open,\" {khe} said.') : probK === 'alien' ? '\"Hello, {keeper},\" said {oneName}. \"{TWe} {tAmAre} going to {alienWatch}.\" {keeper} nodded. \"Then mind you look up,\" {khe} said.' : probK === 'trick' ? '\"Hello, {keeper},\" said {oneName}. \"{TWe} {tAmAre} going to the {signDest}.\" {keeper} nodded. \"Then mind the bridge,\" {khe} said.' : placeK === 'forest' ? '\"Hello, {keeper},\" said {oneName}. \"{TWe} {tAmAre} going to build a den.\" {keeper} blinked {khis} big round eyes. \"Deep in the forest?\" {khe} said. \"Then mind the roots.\"' : '\"Hello, {keeper},\" said {oneName}. \"{TWe} {tAmAre} going to build a den.\" {keeper} nodded. \"Then build it well,\" {khe} said.'; put(G.start + ' ' + GT.meet + ' ' + chat96, 'tset.' + transK); put((probK === 'den' ? tok.denGateGo : String(G.go || '').replace('{Name}', '{partyInside}').replace(', with {friend} close behind{papaWith}', '')) + teddyBoard, 'tset.' + transK + '#go'); }   // V4.111: the trick greets its gatekeeper and names the whole party going through, as the den does. V4.96: the gatekeeper is met properly in the den telling (Laurence's reader note on the V4.95 demonstration) - the children greet Old Toad at the log and have a brief chat, a line or two fitted to him, before anyone crawls in; they do not ignore him and dive into the log. Fitted to other gatekeepers in the same shape wherever the den telling meets one by the Secret Way; where the keeper travels with the party there is no gate meeting to greet
        else put(G.start + ' ' + (keeperIn ? GT.meetIn : GT.meet) + ' ' + (probK === 'den' ? tok.denGateGo : G.go) + teddyBoard, 'tset.' + transK);   // V0.86: meet the gatekeeper, then go through
        if (Q.gateChange) {   // V4.92: a telling may stage its own change INSIDE the way in, before the door (the den in the forest, Laurence's design, 2026-12-10: the log turns into a tunnel as they crawl, the party turn into elves and get smaller, stand up and walk - and where the grown-up came along, the hat letters are noticed and asked about in the tunnel). The passage is the telling's own (the log has not turned yet), the chant stands, and the door is put after the change, as its own paragraph; the stock run and change line stand down for such a telling
            put([Q.gatePassage || G.passage, GT.chant].filter(Boolean).join(' '), 'tjour.' + transK);
            if (papa) { clickPlaced103 = true; put('As {tThey} crawled through the hollow log, {oneName2} heard a click. Where had it come from? Then {oneName2} remembered. {papa} often clicked {papaHis} fingers, and {papaHe} was very good at it. So {oneName2} put it out of {oneName2his} mind, and thought about getting through the log instead.', 'gateclick.' + pid); }   // V4.93 TUNNEL FORM, the DARK interior beat (Laurence's placement rulings, 2026-12-10): where the magic starts in the dark or enclosed, the click is HEARD, not seen, and the joining almost happens inside the story and is set aside - one child (the noticing child, {oneName2}, who asks about the hats in the same tunnel) hears the click; a wondering sentence; the remembering (the habit, with the child's admiration of the skill: he was very good at it); then the dismissal, naming the present task, and the listener is left holding the thought the child put down. It stands immediately before the change paragraphs, at the magic's start, and the plain seen gesture does not stand in a tunnel story. V4.94 (Laurence's den reader note): the click is heard while they are still crawling through the HOLLOW LOG, not the tunnel - the log becomes the tunnel only when the magic changes it, and the click comes first; the dismissal's task names the log too
            Q.gateChange.forEach((t, j) => { put(t, 'gatechange.' + pid + '#' + j); if (j === 1) put(papa && Q.gateChangePapa ? Q.gateChangePapa : 'The magic was everywhere.', 'gatechange.' + pid + '#papa'); });   // V4.94: the transformation in Laurence's sequence - log magically a tunnel, the children elves, "The magic was everywhere. Even Papa turned into an elf, with a pointy hat.", then "Elves are small" and the standing and walking. The grown-up's paragraph stands between the children's change and the smallness, never after it; with no grown-up along, the magic-everywhere line stands alone in the same seat
            if (papa && Q.gateGlowPapa) put(Q.gateGlowPapa, 'gateglow.' + pid); else if (!papa && Q.gateGlow) put(Q.gateGlow, 'gateglow.' + pid);   // V4.94: the walk through the tunnel by faint light - the grown-up's glowing eyes where he came along (just enough light to see by, and the hat letters are seen by it in the beat that follows), the tunnel's glow-worms where he did not; either way they walk carefully, ducking under the roots growing down from the tunnel roof
            if (Q.hats && papa) { const HL = tok.hatLetter, hart = HL === 'F' ? 'an F' : 'a W', htoo = names.some(nm => (nm[0] || '').toUpperCase() === HL) ? ' too' : '';
                put(names.map((nm, i) => 'On ' + nm + "'s hat was the letter " + (nm[0] || '').toUpperCase() + (i ? ' too' : '') + '.').join(' ') + ' But on {papa}\'s hat was ' + hart + '.', 'hats.' + pid);
                put(HL === 'F' ? '"{papa}," said {oneName2}. "Why have you got an F' + htoo + '?" {papa} paused and thought. "I think it must stand for Funny," {papaHe} said.' : '"{papa}," said {oneName2}. "Why have you got a W?" "W must stand for Wise," said {papa}.', 'hats.' + pid + '#ask'); }   // the cover story, fitted to the letter: Wise for the Wizard; for the Fairy she pauses and thinks, and says Funny - the truth is neither confirmed nor denied, here or at the meeting (class 137 guards the shapes)
            if (animal) put(GT.animal, 'gate.' + placeK + '#animal');   // an animal friend still learns to talk inside the bespoke change, as she does inside the stock one
            put([G.obstacle, n >= 2 ? '' : G.view].filter(Boolean).join(' '), 'tjour.' + transK + '#door');
        } else {
        // In a longer story the place is described next, so no view.
        put([G.passage, GT.chant, G.obstacle, n >= 2 ? '' : G.view].filter(Boolean).join(' '), 'tjour.' + transK);
        // V4.91 (class F): no reading beat by the Secret Way - nobody reads a book while crawling through a hollow log, and the crawl takes no time to be surprised about. The words travel in his pocket or bag, unread, and fall out on arrival, as the pattern's second half already assumes (the V4.83 look-up form is retired)
        put([G.run || GT.run, tok.changeLine].filter(Boolean).join(' '), 'gate.' + placeK);   // (Papa's trip is now in the adventure)
        // V4.103: no gesture glued to a bare arrival (Laurence's duckling reader note) - where no change or talking claimed the click, it waits for the song's seat below
        }
        if (P.shrink) { if (!tok.gardenChanged) put(names.length === 1 && F.none && !papa ? 'And as {Name} arrived, {he} began to shrink, smaller and smaller, until {he} was as small as a ladybird.' : P.shrink, 'shrink'); else if (shrinkWho.length) put(P.shrinkOthers.replace('{others}', andList(shrinkWho)), 'shrink'); }   // V3.31: the garden folk are tiny already; anyone not changed shrinks, once
        /* V3.84: no hello greeter who vanishes (Muse) */
        if (P.make) add(P.there, 'there.' + placeK);   // a Faraway Land still needs naming
        if (Q.keeperStays && keeper && !keeperIn) put('{keeper} stayed by the entrance, looking after the Secret Way.', 'keeperstays.' + placeK); seedTour103();   // V4.43: the seed names the party she joins ('came along with them'), the one seed edit every improver in the polish study made; no promise of help is added - class 38 stands   // V4.14: the gatekeeper is already with them - no second introduction as the helper (Step 5 loop 1)   // V3.90: the helper is seeded on arrival; no place catalogue (Muse)
        if (Q.hatConfirm && papa) put(Q.hatConfirm, 'hatconfirm.' + pid);   // V4.92: at the meeting, the children ask Old Owl what the letter stands for, and he will not say (Laurence's design) - spent once the guide has been met, only where the grown-up came along to wear the hat
    } else if (T) {
        const so89 = setoffFor(soloTr(T.setoff)); put((Q.premise ? '' : pick(Q.tripLead || kit.tripLead, 'tlead').text.replace('{dest}', P.dest || P.place) + ' ') + (papa && Q.papaTicket && transK === 'train' ? Q.papaTicket + ' ' : '') + (papa && Q.boardPapa && transK === 'train' ? Q.boardPapa + ' ' + so89.slice(so89.indexOf('. ') + 2) : so89) + teddyBoard, 'tset.' + transK);   // V4.89: a telling may carry the grown-up's own boarding (boardPapa) - in the beach Treasure Hunt, Laurence's fourth pass: "Papa took Frankie and Flora to the station. They climbed aboard a shiny green steam train." The grown-up takes the children to the station and boards WITH them; the stock setoff's fitted "with Papa close behind" is replaced by his two sentences, and the whistle and the chug follow from the setoff as before   // V4.88: papaCame no longer rides in this paragraph - the grown-up was introduced in the opening (the papacame paragraph above)
        putLife127('danger'); put128('way'); put130('way');   // V4.128: a worry or parents-are-people beat on the way stands here, fitted to the transport or resting
        // V4.127: the small danger stands on the way, after setting off and before the journey carries them on
        if (fwRead && fwCanRead() && probK !== 'duckling') put(fwBeat(), 'fwread');   // V4.103: no journey reading in the duckling - the girls already know the book as a dictionary, and its fall is the surprise   // V4.83: the pocket route's reading beat rides on the journey out - planted on the boarding paragraph, so he reads as they travel and stuffs the words away as the vehicle slows, before the arrival where they fall out (Laurence's design)   // V4.91 (class F): only where the transport lets a grown-up sit and read (fwCanRead) - on a bike, a broomstick, a horse, a balloon, a carpet or a tractor the words travel unread in his pocket or bag and simply fall out on arrival   // V4.78: a telling may give the grown-up the ticket-buying (the lullaby: Papa had bought the tickets at the station) - it stands in the boarding paragraph after his introduction and before the setoff, and only where he came along and the ride is the train   // V4.45: the boarding paragraph opens with the planned trip - it arrived abruptly before (Laurence's reader redesign)   // V4.49: the destText ending is gone - the lead-in already names the destination, and the old glue (which predates the lead-in) named it again at the end of the same paragraph: "{TThey} {tWere} off to {dest}!", or asked and answered it: "And where were they going? All the way to the museum!" (Laurence, reading V4.48: "End of the paragraph, remove the last two lines. We know where they are going.")
        if (false && T.onway && T.onway.length && (n === 3 || Math.random() < .5)) {   /* V3.85: no journey detours (Muse: minor) */   /* V3.14: half the time, now every story is medium */ sec = 'onway'; add(T.onway.map(soloTr), 'onway.' + transK);   /* V1.71: one child on her own, on the way too */ sec = 'journey'; }   // V0.73: something happens on the way
        let journey132 = T.journey; if (transK === 'boat' && placeK === 'beach') { journey132 = String(journey132).replace('a friendly dolphin leapt out of the water to say hello.', 'a friendly dolphin leapt out of the water to say hello. It made a big splash as it re-entered the water.' + (probK === 'teddy' ? ' The water soaked Mr Buttons.' : ' The water splattered over the boat.')).replace('It bumped to a stop.', 'It bumped against the sand.'); if (papa) journey132 = journey132.replace('Then {tThey} stepped out {inPlace}.', '{papa} jumped into the water. {PapaHe} pulled the boat up onto the sand. Then the children stepped onto the beach.'); }   // V4.162: Laurence reader notes - the dolphin made a big splash and the water soaked Mr Buttons; the boat bumped gently to a stop against the sandy beach. V4.144: Mum in the water, boat pulled up onto the sand if (transK === 'bike') { const bench137 = { river: ['a bench stood by the river', 'the bench'], park: ['a bench stood by the duck pond', 'the bench'], farm: ['the farm gate stood', 'the gate'], garden: ['a bench stood by the lily pond', 'the bench'], forest: ['the forest gate stood', 'the gate'], beach: ['the railings stood by the promenade', 'the railings'], zoo: ['the zoo fence stood', 'the fence'], castle: ['the castle gate stood', 'the gate'], palace: ['the palace gate stood', 'the gate'], museum: ['the museum railings stood', 'the railings'], toyshop: ['the toyshop railings stood', 'the railings'] }[placeK]; if (bench137) journey132 = String(journey132).replace(/got off \{tOffBikes\} \{inPlace\}\./, 'stopped where ' + bench137[0] + '. {TThey} got off {tOffBikes}. ' + (papa ? '{papa} locked {theBikes} to ' + bench137[1] + '.' : '{TThey} leaned {theBikes} against ' + bench137[1] + '.')); }   // V4.137: bench and locking wherever bikes arrive at a place with a bench or fence honestly standing, every adventure (Laurence, 2026-12-13); V4.132 duckling first
        const journey123 = threshold123 ? String(T.journey).replace('{inPlace}', 'at the edge of {place}').replace('{trainStop}', 'at a little station at the edge of {place}') : journey132;   // V4.123: the vehicle stops at the edge of the magical land, never inside it
        const NL = (kit.nearLines || {})[placeK] || {}, AIRT = ['carpet', 'broom', 'balloon', 'rocket', 'plane'];   // V3.15: the place coming near
        const nearL = transK === 'submarine' ? NL.water : AIRT.includes(transK) || rideMagic93 ? (NL.air || NL.ground) : (NL['ground' + cap(transK)] || NL.ground || NL.air);   // V4.57: a place may carry a ground line fitted to one vehicle ("groundTrain", the river's) - it wins over the shared ground line for that vehicle only, and every other vehicle keeps the shared line   // V4.93: the magical-ride term reads rideMagic93, so a rhythm click in a natural ride never lifts the near line into the air
        if (n >= 2 || tok.magic) put(soloTr(nearL ? journey123.replace(/^([^.!?]*[.!?])[^{]*\{magic\}/, (m, first) => ['plane', 'rocket'].includes(transK) ? first + '{magic}' : m).replace('{magic}', '{magic} ' + nearL) : journey123), 'tjour.' + transK);   // the plane's and the rocket's second sentence is a view too, so it gives way   // V0.71: the ride itself (V3.14: medium stories too)
        else { const jp = String(soloTr(journey123) || '').split('{magic}'), land = jp[1], ride = tiny ? '' : ((jp[0].match(/^.*?[.!?](?=\s|$)/) || [''])[0]).trim();   // V3.14: a short story keeps the ride's first sentence
               if (land && land.trim()) glue((ride ? ride + ' ' : '') + land.trim().replace(/^(Then|Before long),? /, 'Before long, ').replace(/^Before long, (\w)/, (m, c) => 'Before long, ' + c.toLowerCase()), 'tarrive.' + transK); }   // V1.19: every journey ends with an arrival   // V4.45: never "At last" - it implies a long journey (Laurence's reader redesign)
        if (threshold123) put(door123[0] + (guideAtDoor123 ? ' {helper} was waiting beside it. {HShe} was waiting just as {hshe} had said {hshe} would. {HShe} opened it wide. ' + andList(party123) + (party123.length > 1 ? ' went through, one by one.' : ' went through.') + ' Then {helperName} led the way in.' : ' ' + andList(party123) + (party123.length > 1 ? ' went through, one by one.' : ' went through.') + ' Then it clicked shut behind them.'), 'threshold.' + placeK);   // V4.123: seen going in, whole party named; the den's guide met as arranged at the door
        // V4.103: the arrival glue is retired - a click with no magic beside it is a finger-snap for no reason (Laurence's duckling reader note); the song's seat below claims it
        if ((gateOn || tok.talkOnly) && tok.changeLine) put(tok.changeLine, 'gate.' + placeK);   // the magic of the land (the gatekeeper only comes by the Secret Way)
        if (P.shrink) { if (!tok.gardenChanged) put(names.length === 1 && F.none && !papa ? 'And as {Name} arrived, {he} began to shrink, smaller and smaller, until {he} was as small as a ladybird.' : P.shrink, 'shrink'); else if (shrinkWho.length) put(P.shrinkOthers.replace('{others}', andList(shrinkWho)), 'shrink'); }   // V3.31
        /* V3.84: no hello greeter */
        if (P.make) add(P.there, 'there.' + placeK);
        seedTour103();   // V4.14: the gatekeeper is already with them - no second introduction as the helper (Step 5 loop 1)   // V3.90 (Muse)
    }
    else { add((Q.arriveByPlace && Q.arriveByPlace[placeK] ? [Q.arriveByPlace[placeK]] : P.arrive).map(t143 => String(t143).replace(/\{Name\}/g, '{partyInside}')), 'arrive.' + placeK);   // V4.143: no-journey arrival names the whole travelling party, grown-up included - nobody materialises inside   // V4.103: no arrival gesture with no journey either - the click waits for the magic (the song's seat)
    putLife127('danger'); put128('way'); put130('way');   // V4.128: on foot the worry or parents-are-people beat stands just after the arrival, on the path in, before the guide is met
    // V4.127: on foot the small danger stands just after the arrival, on the path in, before the guide is met - the walk there is not retold backwards
    seedTour103();   /* V4.01: seeded at home too (Laurence) */ { const so = (!F.none ? [F.name] : []).concat(papa ? [cap(String(papa.name).trim())] : []); if (P.shrinkOthers && so.length) put(P.shrinkOthers.replace('{others}', andList(so)), 'shrink'); }   /* V3.31: the friend shrinks too, when there's no journey */ if (P.make) add(P.there, 'there.' + placeK); if (P.hello) put(P.hello, 'hello.' + placeK); }   // no journey: still the land, and the hello
    if (n === 3 && !Q.noWander) pickN(P.wander, 'wander.' + placeK, 1).forEach(i => glue(P.wander[i], 'wander.' + placeK + '#' + i));   // V4.111: a telling whose guide tours the place carries no stock wander line on top of the tour   // the sights (V0.71: one is enough; the extra words go into the adventure)
    if (TL && !tiny) add(tellList('early'), 'tlearly.' + tellK);
    if (SE && !tiny) { const at = SE.touchAt && SE.touchAt[placeK]; if (at) put(at, 'stouch.' + seasonK + '.' + placeK); else if ((SE.touch || []).length) { const nt = SE.touch.filter(t => !/\{helper/.test(t)); add(nt.length ? nt : SE.touch, 'stouch.' + seasonK); } }   // V3.31: the helper is met in the adventure, not before it (Muse)
    if (papa && Q.papaTour && !Q.papaTourAfterTour) glue(Q.papaTour, 'papatour.' + placeK)   /* V4.131: the grown-up's work woven into the action paragraph, never a presence-tag paragraph standing alone */; if (deferredSeed103) { deferredSeed103 = false; putSeedTour104(!Q.seedOwnPara); }   // V4.103: the keeper met after the grown-up has led the way in, then the tour   // V4.121: papaTour is a misnomer kept for the seat - the grown-up's lead-in and looking-after beat, never a tour. Where the guide promised to show them around, the tour is the guide's alone; nobody does another's promised job (Laurence's reader note, 2026-12-12)
    if (probK === 'lullaby' && Q.refrain && Q.refrain.length >= 3) { const rest = [], pn = papa ? cap(String(papa.name).trim()) : ''; if (pn && !names.includes(pn)) rest.push(pn); if (!F.none && F.name && !names.includes(F.name) && !rest.includes(F.name) && (F.pal || F.charType || animal || !/dog|kitten|cat|hedgehog/.test(String(F.kind || F.petKind || '')))) rest.push(F.name); if (P.helperShort && (Q.helper || Q.helperFound || (Q.plot2 && Q.plot2.helper)) && !names.includes(P.helperShort) && !rest.includes(P.helperShort)) rest.push(P.helperShort); tok.answerers = andList(rest); }   // V4.79: the lullaby's refrain is sung in TWO VOICES (Laurence's fourth lullaby reader pass) - the heroes and companion sing the first line, and the rest of the party present (the grown-up, the friend, the helper, as drawn) answer with the second: call and answer, and the whole party is in the song. The words are the refrain's own, unchanged; the third appearance keeps its deliberate difference (its answer is the new line); the verbs stay honest - the lines carry words, so they are sung and answered, never hummed. The answering party is whoever can sing: a pal, a storybook friend, or a friend the magic teaches to talk (the animal of the change line); a friend who never talks in this story does not answer. With nobody to answer - a hero alone with no grown-up, friend or seeded helper - the kit's appearances carry the {answerers} slot, and this line fills it. V4.82: the single-voice fallback is KILLED (Laurence's programme, on the matrix sweep's evidence: it never fired in 572 draws - two-voice in every one - and it could only fire for a hero entirely alone with no seeded helper, a composition this adventure cannot produce, since its solve is the helper's datum and she is spent in every draw). The kit's three appearances now stand in two voices themselves, the answering party named by the {answerers} token this line sets; no one-voice text is left to fall back to. Class 97 guards both sides
    // --- The adventure ---
    sec = 'adventure';
    if (probK === 'trick' || probK === 'den') signpost94('route');   // V4.94: the path-in seats - Bertram blocks tonight's way, the den site lies along it, Clem's tour takes the rock-pool path; the forest den's signpost stands inside Laurence's tour and this call stands down there
    if (papa && Q.papaTour && Q.papaTourAfterTour) glue(Q.papaTour, 'papatour.' + placeK)   /* V4.131: the grown-up's work woven into the action paragraph, never a presence-tag paragraph standing alone */;
    if (papa && Q.clickAtStart && !clickPlaced103) { Q.start = [tok.papaGesture + ' ' + Q.start[0]].concat(Q.start.slice(1)); clickPlaced103 = true; }
    if (probK === 'teddy' && placeK === 'beach' && transK === 'boat') Q.start = ['After the tour, {Name} went back to the little boat. To their horror, Mr Buttons was gone! In his place was a shiny pebble. It lay there like a little thank-you. A row of footprints went away from the boat. They were small, childlike footprints. "Somebody has taken Mr Buttons," said {Name}. "Let\'s find out who."'];   // V4.145: discovery after the tour; the splashing and drying stand before it (Laurence, 2026-12-14)
    const stP = addStart();   // V4.158: the beach Treasure Hunt meets its signpost at the mid-search seat with every other treasure telling, after the map is out and the first clue counted, so the Treasure sign names a hunt the children already know they are on (Clem has still welcomed and toured before it)
    if (Q.mapOut && Q.refrain) { const si88 = stP ? (+String(stP.id).split('#')[1] || 0) : 0; if (!Q.mapOutIf || Q.mapOutIf.includes(si88)) put(papa && Q.mapOutPapa ? Q.mapOutPapa : Q.mapOut, 'mapout.' + pid); }   // V4.88: a telling may take its found thing OUT before the words on it are read (Laurence's third Treasure Hunt pass: the map comes out of the bottle) - spent between the start and the first refrain appearance, in the form of whoever reads the words (the grown-up's, where he came along), and only on the starts that found the thing inside something (mapOutIf)
    if (Q.bottleOut) glue(papa && Q.bottleOutPapa ? Q.bottleOutPapa : Q.bottleOut, 'bottleout.' + pid);   // V4.89: a telling may finish its own discovery inside the paragraph that found it (the beach Treasure Hunt's bottle: the cork comes out, the paper is old, its words at the top and its drawing underneath, everyone leans in, and a hero cries what it is - Laurence's fourth pass) - glued to the start's last paragraph, as the map's coming out is put above, in the form of whoever opens it
    if (Q.refrain) { let ri = refrainIntro(); if (papa && !clickPlaced103 && !['treasure','lullaby','teddy'].includes(probK))   /* V4.131: no click beside silence or song-teaching - the lullaby click stands beside the Bird's song returning, the teddy click beside Mr Buttons puffing back up */ { ri = ri ? tok.papaGesture + ' ' + ri : tok.papaGesture; clickPlaced103 = true; } else if (papa && probK === 'den' && clickPlaced103) { tok.denClick = ''; } if (papa && !clickPlaced103 && probK === 'lullaby') { tok.lullClick = tok.papaGesture + ' '; clickPlaced103 = true; } if (papa && !clickPlaced103 && probK === 'teddy') { tok.teddyClick = tok.papaGesture + ' '; clickPlaced103 = true; }   /* V4.131: no click at the finished den - there is no magic beside it there; the den's click stands only where magic stands (the hollow log, the gate change), already claimed above */ if (ri) put(ri, 'rintro.' + pid);   // Cluster D: in the den the song-teaching is not magic, so the click does not stand beside it (Mum's orphan click at the farm); it waits for the finished den, the wonder, where magic seems to follow the grown-up;   // V4.103: the click's last seat is the song itself - beside the found words, the taught song, the boast or the map - never bare on an arrival (Laurence's duckling reader note); exactly once in a grown-up story, as before
        put(papa && Q.papaRefrain ? Q.papaRefrain : Q.refrain[0], 'refrain.' + pid + '#0'); }   // V4.35: introduced first, then the refrain in a paragraph of its own (Laurence)   // V0.96: the refrain, for joining in   // V4.83: a telling may give the grown-up the reading of the found words (the beach Treasure Hunt: Papa reads the words at the top of the map, and the friends sing) - spent in place of the first appearance where he came along; the hero-reads appearance is the no-Papa form, and the words themselves are the refrain's own either way
    if (false && friendTr && !tiny && MO[friendTr.mood]) add(MO[friendTr.mood].react.map(t => charLine(t, F.name, F.pron)), 'mood.' + friendTr.mood);
    if (joinLine) put(JT.cue[jc[0]], 'jcue#' + jc[0]);
    // V0.87: no question at the start: nothing has happened yet to ask about
    const nSearch = n >= 2 || len === 'short' ? Q.search.length : 1;   // V0.71: short stories have both steps of the adventure too
    const datumEarly134 = !!Q.datumBeforeSearch; if (datumEarly134) add(deafGuide104 && Q.helperDeaf ? Q.helperDeaf : wax107 && Q.helperWax ? Q.helperWax : Q.helper, 'helper.' + pid);   // V4.134: the guide's datum before the child's noticing, never after the feather or the find (Muse's read of V4.133) - data first, then the children look, then the child's idea
    put(Q.search[0], 'search.' + pid + '#0');
    if (Q.signBridge) put(Q.signBridge, 'signbridge.' + pid);   // V4.114 (Laurence's alien reader note): a stationary inspection may not hand straight to a junction - where a telling's first search stands still, its bridge introduces the setting-off and its purpose before the signpost is met; the teddy, duckling and lullaby searches are already moving when they meet theirs, so they carry no bridge
    if (['teddy', 'duckling', 'alien'].includes(probK)) signpost94('lost'); else if (probK === 'lullaby') signpost94('route');   // V4.113: Pling is lost, so the alien meets its signpost mid-search with the safe arms standing - Home, and the grown-up's name beside it - and takes tonight's way, where the button search leads; the homeward seat stands down
    // V4.170: treasure signpost moved below, after the second singing - between the first clue and the cool-and-quiet thinking it was completely out of place (Laurence) - the loss is known by now, so the safe arms stand (Home, and the grown-up's name beside it where a grown-up came along); the Treasure Hunt away from the beach takes tonight's way and leaves the promise standing
    // V0.71: a setback: they try, and it goes wrong (two in a long story, the second after the next step)
    const SBK = (Q.setback || []).filter(t => !(quirkPlan && quirkPlan.key === 'clumsy' && /tripped over/.test(t))), sbi = SBK.length ? pickN(SBK, 'setback.' + pid, Math.min(n === 3 ? 2 : 1, SBK.length)).sort((a, b) => a - b) : []; if (probK === 'teddy' && !['museum', 'river'].includes(placeK)) { const bi145 = SBK.findIndex(t => /little bed somebody had made/.test(t)); if (bi145 >= 0 && sbi.length && !sbi.includes(bi145)) { sbi[sbi.length - 1] = bi145; sbi.sort((a, b) => a - b); } }   // V4.145: footprints, song and the little bed lead to Sam - the bed Sam made is always found in the generic telling (Laurence, 2026-12-14)
    if (probK === 'shrinkgiant') { const ti = SBK.findIndex(t => /round toe prints/.test(t)); if (ti >= 0 && !sbi.includes(ti)) { if (sbi.length) sbi[sbi.length - 1] = ti; else sbi.push(ti); sbi.sort((a, b) => a - b); } }   // V4.67: both solves follow the toe prints, so the toe-print evidence is always drawn - a solve may not spend evidence the story never showed (launch-gate round 6, class CA)
    if (quirkPlan && quirkPlan.Q.troubleSmall) {   // V3.45: a small party gets the bossy pieces that name only who is there (Muse)
        const w = quirkPlan.who, bn = w == null ? names[0] : typeof w === 'object' ? w.name : (ppl[w] || {}).name || names[0];
        const party = names.concat(F.none ? [] : [F.name], papa ? [cap(String(papa.name).trim())] : []).filter((x, i, a) => x && a.indexOf(x) === i);
        if (party.length <= 3) { const oth = party.filter(x => x !== bn), os = oth.length ? andList(oth) : '\u0001', sub = L => L.map(t => t.replace(/\{others\}/g, os));
            quirkPlan.Q = Object.assign({}, quirkPlan.Q, { trouble: sub(quirkPlan.Q.troubleSmall), save: sub(quirkPlan.Q.saveSmall), saveAny: sub(quirkPlan.Q.saveAnySmall) }); } }
    if (quirkPlan && !tiny && n >= 2 && quirkPlan.key !== 'clumsy' && !(quirkPlan.key === 'stubborn' && conflictK)) putOne(quirkPlan.Q.trouble, 'qtrouble.' + quirkPlan.key, t => (lateQ ? forWho(quirkPlan.Q.intro, quirkPlan.who) + ' ' : '') + forWho(t, quirkPlan.who));   // a little trouble…
    if (sbi[0] != null) put(papa && Q.setbackPapa ? Q.setbackPapa : F.none && Q.setbackSolo ? Q.setbackSolo : SBK[sbi[0]], 'setback.' + pid + '#' + sbi[0]);   // V4.89: a telling may carry its own exchange for the heroes alone (setbackSolo), spent where neither the grown-up's form nor the friend's can stand - in the beach Treasure Hunt, the map dialogue is cast from whoever is present, and no speech floats in any form (Laurence's fourth pass)   // V4.86: a telling may carry a Papa form of its setback (the beach Treasure Hunt: Papa read the words, so Papa answers for them) - spent here, the twin of the papaRefrain hook below
    const petQuiet = !F.none && !F.pal && !F.charType && ['unicorn', 'puppy', 'kitten', 'owl', 'teddy', 'pony', 'hedgehog'].includes(F.petKind || friendK) && !tok.changeAnimal;
    const feelR = !F.none && !petQuiet && probK !== 'birthday' ? { n: '{friend}', he: '{fhe}' } : papa ? { n: '{papa}', he: '{papaHe}' } : petQuiet && probK !== 'birthday' ? { n: '{friend}', he: '{fhe}', pet: true } : null, feelFill = t => feelR ? t.replace(/\{R\}/g, feelR.n).replace(/\{Rhe\}/g, feelR.he) : t;
    const feelPool = pool => { let p = Q.feelSwap ? pool.map(t => Q.feelSwap.reduce((x, [a, b]) => x.split(a).join(b), String(t))) : pool; if (!Q.feelAvoid) return p; const f = p.filter(t => !String(t).includes(Q.feelAvoid)); return f.length ? f : p; };   // V4.47: a telling may rule a feelings beat out - the museum Lost Teddy rules out "taking ages", unearned there (Laurence's second reader pass); if filtering would empty a pool, the pool stands   // V4.50: a telling may also REWORD a feelings line (Q.feelSwap, the twin of feelAvoid) - in the museum telling the worry names its object, "What if we can't find him?", where the shared line's "can't do it" feared nothing in particular (Laurence's third reader pass)
    if (sbi[0] != null && !worryPlan && (Q.worryPapa || Q.worryHelper)) put(wax107 ? '"What if we can\'t find her mummy?" whispered {oneName}. {papa} put a kind hand on {oneNameHis} shoulder. "Then we shall keep looking together," {papaHe} said. "' + deafAddress105 + ', we shall listen all along the water."' : papa && Q.worryPapa ? Q.worryPapa : Q.worryHelper, 'worry.' + pid);   // V4.107: the reassurance is spoken to Hankie and Dora by their wrong names, as he has called them since the meeting   // V4.103: a telling's own worry, naming the feared thing, reassured in kind (Laurence's duckling reader note) - it stands in the feelings slot, always, where the telling carries one
    else if (sbi[0] != null && !tiny && !busy && n >= 2 && !worryPlan && !Q.noFeel && kit.feelings && Math.random() < .45) putOne(feelR ? (feelR.pet ? feelPool(kit.feelings.setbackPet) : feelPool(kit.feelings.setback)) : feelPool(kit.feelings.setbackAlone), feelR ? (feelR.pet ? 'feel.setP' : 'feel.set') : 'feel.setA', feelFill);   // V1.06: a feeling, named   // V4.86: a telling may close the beat slot altogether (Q.noFeel - the beach Treasure Hunt, where Laurence killed the caves frustration outright: no feeling beat of any wording fires at that puzzle)
    if (Q.refrain && !tiny) { if (Q.refrain2Intro) put(Q.refrain2Intro, 'refrain2intro.' + pid); put(Q.refrain[1], 'refrain.' + pid + '#1'); } if (probK === 'treasure') signpost94('route'); let askNextDone = false;   // V4.170: the junction stands where the way must be chosen, after the singing, before the dots lead on if (asks && n >= 2 && Q.askEarly) { ask('next'); askNextDone = true; }   // V4.35: its own paragraph too   // V4.114 (Laurence's alien reader note): where the beat before the second appearance does not lead into singing - a worry answered, not a search under way - the telling introduces it in a sentence of its own; the refrain still stands in a paragraph of its own, keeping its "again" tag   // …again, at the hardest moment let askNextDone = false;
    if (OB && probK !== 'treasure') { if (probK === 'race' && OB.race) put(OB.race, 'orace.' + objK);   // magic boots in a race: that wouldn't be fair
    else if (/\{step\}/.test(OB.use[ou[0]]) && !stepKnown()) objFinder = true;   // V3.67: the object is a finder among the moments, so it leads to the find, once (Muse: no search after the find)   // V3.38: an object that points at the goal waits until the goal is known (Muse)
    else put(OB.use[ou[0]], 'ouse.' + objK + '#' + ou[0]); }   // V4.88: the whole use block is gated off for the Treasure Hunt (the object there is found, never used) - and since no other adventure draws an object now, these lines stand as the record of the old machinery, unreachable in a story
    if (TL && n >= 2) add(tellList('mid'), 'tlmid.' + tellK);
    /* V4.13: the funny telling's grown-up piece is extinct - it named a literal "Papa" whoever the story's grown-up was, and its reply dangled when the friend element was stripped (Muse takeover, Step 4 loop 2) */
    // Everyone's moments (the children's powers, the friend's skill and best thing, Papa the hero), shared out between the steps
    // of the adventure rather than all in a row, so each one comes as part of what's happening.
    if (Q.stay) pickAvoid = pickAvoid ? new RegExp(pickAvoid.source + '|' + STAYX.source, 'i') : STAYX;
    const skillKey = 'skill.' + (F.pal ? 'pal' : (F.petKind || F.charType || friendK));
    const KO = t => (kit.keepOut || []).some(r => r.re.test(t) && ((r.problems || []).includes(probK) || (r.places || []).includes(placeK)));   // V1.35: pieces kept out of some adventures and places
    const skills = F.none || probK === 'birthday' ? [] : pickN(F.skill, skillKey, 1).map(i => !KO(F.skill[i]) ? i : F.skill.findIndex(t => !KO(t))).filter(i => i >= 0);   // V0.86: one, so it isn't one more finding beat
    const usedUse = {};
    const pStep = t => Q.powerStep ? String(t).replace(/\{step\}/g, Q.powerStep) : t;   // V2.17: friends, quirks and powers point the way, never find the goal
    // V4.88: powerUse is gone with the chosen power (above) - no power-use beat is made in any story. Q.powerStep and the friends'/quirks' pointing beats are untouched: they were never the chosen power.
    const moments = [], late = []; let wobbled = false;
    if (objFinder) moments.push({ t: OB.use[ou[0]], id: 'ouse.' + objK + '#' + ou[0] });   // V3.67: the magic object leads to the find
    /* V4.07: the Secret Way trip beat is extinct (Muse takeover): it fired in the middle of the adventure but named the gate's own prop (a rope in the boat the party had left), so the grown-up tripped over things that were no longer there. Papa's ordinary trip beats remain. */
    const giantF = /giant/i.test(String(F.charType || F.petKind || friendK || '')) && kit.giantFor && kit.giantFor[probK];   // V1.11: a giant friend's moment, made for this adventure
    // V1.49: a listening friend hears a sound, but spots an object
    const hearOrSee = t => { const nx = String(Q.steps ? Q.steps[tok.stepNo % Q.steps.length] : tok.step || '');
        return /And in the quiet, there was \{step\}!/.test(t) && !/jingle|hum|sound|quack|call|song|note|tap/i.test(nx) ? t.replace('And in the quiet, there was {step}!', '"Look!" {fhe} whispered, pointing. And there, in the quiet, was {step}!') : t; };
    const LIFT = /\blifted \{heavy\}|lifted a great big|\{heavy\}.{0,40}lifted/;   // V1.41: one lifter per story
    const kidLifts = powerPlan.some(q => q.key === 'strong'), giantOK = giantF && !(kidLifts && LIFT.test(giantF)) ? giantF : null;
    if (skills.length && !tiny && !(kidLifts && !giantOK && LIFT.test(F.skill[skills[0]]))) { const sk0 = F.skill[skills[0]], fly0 = Q.rideFlight && /Climb on my back/.test(sk0) ? (naughtyK === 'goblin' && Q.rideFlightGobbo ? Q.rideFlightGobbo : papa && Q.rideFlightPapa ? Q.rideFlightPapa : Q.rideFlight) : sk0, fly = probK === 'treasure' && papa && !clickPlaced103 && fly0 !== sk0 ? (clickPlaced103 = true, tok.papaGesture + ' ' + fly0) : fly0;   /* cluster B: where the beach flight is the magic working, the click stands beside it */ moments.push(giantOK ? { t: giantOK, id: 'skill.gfor.' + probK } : { t: pStep(hearOrSee(fly)), id: skillKey + '#' + skills[0], gf: fly === Q.rideFlightGobbo && !!Q.meetGobbo }); }   // V4.47: gf marks the flight that spots the naughty one, so the meeting below can be pulled up against it   // V4.45: a telling may turn the friend's ride into a search from the air - the museum Lost Teddy, where the unicorn's flight looks down for Mr Buttons and spots the goblin (Laurence's reader redesign); only where the drawn skill is a climb-on-my-back ride, and only in the telling that defines it   // V4.86: a telling may carry a Papa form of its flight (the beach Treasure Hunt: Papa picks Clem up and carries him)
    if (!F.none && !tiny && ['teddy','treasure','duckling','lullaby','alien'].includes(probK) && !moments.some(m => /^skill\./.test(m.id))) { const fkM = String(F.petKind || F.charType || friendK || ''), hkM = /giant/i.test(fkM) ? 'giant' : /dragon|unicorn|pony|knight|prince|horse/i.test(fkM) ? 'big' : /fairy|pixie|witch|wizard|elf|mermaid/i.test(fkM) ? 'magic' : /owl/i.test(fkM) ? 'owl' : /puppy|dog/i.test(fkM) ? 'puppy' : /kitten|cat/i.test(fkM) ? 'kitten' : /teddy/i.test(fkM) ? 'teddy' : 'small';
      const duckWork151 = (kit.friendHelpDuck || {})[hkM];
      const workT151 = probK === 'duckling' ? duckWork151 : probK === 'treasure' && hkM === 'big' ? '{friend} carried the map carefully in {fhis} teeth. {FHe} kept it safe and dry.' : (kit.friendHelp || {})[hkM];
      if (workT151) moments.push({ t: workT151, id: 'fhelp.' + hkM }); }   // V4.151: no skill stands (kept out, or another finder first) - the friend still does real, body-fitted work; trick and den rest here, their clapping and building already are her work
    if (papa && Q.papa) moments.push({ t: Q.papa, id: 'papahero.' + pid });   // V0.94
    else if (papa && kit.papaHero.length) { const papaOK = kit.papaHero.filter(t => !KO(t)).filter(t => !(powerPlan.some(q => q.key === 'strong') && /across the way/.test(t)) && !(T && T.gate && /tripped over/.test(t)) && !(quirkPlan && quirkPlan.key === 'clumsy' && /tripped over/.test(t)) && !(sbi.some(i => /\btripped\b/.test(SBK[i])) && /tripped over/.test(t)) && !(probK === 'egg' && /\{step\}/.test(t))).filter(t => !(members.some(m => m.char) && /tired/.test(t)) && !(/wings/.test(t) && !/fair/.test(tok.changeMany))); const spotter = powerPlan.some(q => q.key === 'fly') || (quirkPlan && quirkPlan.key === 'clumsy'), papaBest = papaOK.filter(t => !/trickiest part/.test(t) && !(spotter && /\{step\}/.test(t))), pp = pick(papaBest.length ? papaBest : papaOK, 'papahero'); (/tired/.test(pp.text) ? late : moments).push({ t: pp.text, id: pp.id }); }   // carrying the little ones when they're tired comes near the end
    if (false && friendTr && !tiny && BE[friendTr.best]) { const b = pick(BE[friendTr.best].shine.map(t => charLine(t, F.name, F.pron)), 'best.' + friendTr.best); moments.push({ t: b.text, id: b.id }); }   // the friend's moment to shine
    if (false && heroTr && n >= 2 && BE[heroTr.best] && (!friendTr || friendTr.best !== heroTr.best)) { const b = pick(BE[heroTr.best].shine.map(t => charLine(t, H.name, H.pron)), 'hbest.' + heroTr.best); moments.push({ t: b.text, id: b.id }); }
    if (skills[1] != null && n === 3 && !(friendTr && BE[friendTr.best])) moments.push({ t: pStep(F.skill[skills[1]]), id: skillKey + '#' + skills[1] });
    // V1.10: only one character finds something; anyone else who would have found something helps in another way
    const FINDER = /\{step\}|I can see|Follow me|showed everyone the way|knew just where|found a trail|pointed the way/i;
    const noStep = !Q.step && !(Q.steps && Q.steps.length);   // V4.07: an adventure with no step (e.g. the duckling: the solve is listening) has nothing to find, so every find beat is extinct in it - with no step, {step} filled as 'the way' and the beat announced a way nobody ever took (Muse takeover)
    let finderTaken = false;
    { const fk = String(F.petKind || F.charType || friendK || ''), FH = kit.friendHelp || {};
      const helpKind = /giant/i.test(fk) ? 'giant' : /dragon|unicorn|pony|knight|prince|horse/i.test(fk) ? 'big' : /fairy|pixie|witch|wizard|elf|mermaid/i.test(fk) ? 'magic' : /owl/i.test(fk) ? 'owl' : /puppy|dog/i.test(fk) ? 'puppy' : /kitten|cat/i.test(fk) ? 'kitten' : /teddy/i.test(fk) ? 'teddy' : 'small';
      const order = m => /^puse/.test(m.id) ? 0 : /^skill\./.test(m.id) ? 1 : /^papahero/.test(m.id) ? 2 : 3;
      if (['oops', 'race'].includes(probK)) moments.forEach(m => { if (/^skill\./.test(m.id) && !/^skill\.gfor/.test(m.id) && FH[helpKind]) { m.t = FH[helpKind]; m.id = 'fhelp.' + helpKind; } else if (/^skill\./.test(m.id) && !/^skill\.gfor/.test(m.id) && /\{step\}|found|spotted|the way/.test(m.t)) m.drop = true; });   // V1.21: no clue that leads nowhere   // V1.12
      moments.slice().sort((a, b) => order(a) - order(b)).forEach(m => {
          if (m.drop) return;
          if (['trick', 'den'].includes(probK) && /\{step\}/.test(m.t) && !/^puse/.test(m.id)) { m.drop = true; return; }
          if ((Q.stay || ['race', 'birthday'].includes(probK)) && STAYX.test(m.t) && !/^(puse|papahero|ptrip)/.test(m.id)) { m.drop = true; return; }   // V1.19: nobody's going anywhere   // V1.16: nothing to find in a clever trick
          if (noStep && FINDER.test(m.t)) { const dw151 = probK === 'duckling' ? (kit.friendHelpDuck || {})[helpKind] : null; if (/^skill\./.test(m.id) && (dw151 || FH[helpKind])) { m.t = dw151 || FH[helpKind]; m.id = 'fhelp.' + helpKind; } else m.drop = true; return; }   // V4.151: a find beat with nothing to find becomes fitted listening work, never furniture   // V4.07: no step, no find (Muse takeover)
          if (!FINDER.test(m.t) && !(Q.powerStep && m.t.includes(Q.powerStep))) return;   // V3.55: a power that shows the way is the finder (Muse: found twice)
          if (!finderTaken) { finderTaken = true; return; }
          if (/^skill\./.test(m.id) && FH[helpKind]) { m.t = FH[helpKind]; m.id = 'fhelp.' + helpKind; }
          else if (/^papahero/.test(m.id)) { const safe = (kit.papaHero || []).filter(t => /tripped over/.test(t) && !/\{step\}/.test(t)); if (safe.length && !sbi.some(i => /\btripped\b/.test(SBK[i]))) m.t = safe[0]; else m.drop = true; }
          else m.drop = true; });
      moments.splice(0, moments.length, ...moments.filter(m => !m.drop)); }
    // V0.87: no more than three moments in the middle (Papa's trip and the child's power first), so none of them is a dead end
    { const first = /^(ptrip|papahero|puse|phave)/, keep = moments.filter(m => /^puse/.test(m.id)).concat(moments.filter(m => first.test(m.id) && !/^puse/.test(m.id))).concat(moments.filter(m => !first.test(m.id))).slice(0, Math.max(n === 3 ? 3 : 2, moments.filter(m => first.test(m.id)).length + (moments.some(m => /^(skill|fhelp)\./.test(m.id)) ? 1 : 0))); const keep2 = n === 1 ? moments.filter(m => /^(puse|phave)/.test(m.id)).concat(moments.filter(m => /^(skill|fhelp)\./.test(m.id)), moments.filter(m => /^(papahero|ptrip)/.test(m.id))) : keep;   // V1.10: a short story keeps three: the children's powers and the friend first   // V4.68: phave travels with its puse - the cap may not keep a power's use and drop its introduction
      moments.splice(0, moments.length, ...moments.filter(m => keep2.includes(m))); }
    const gaps = nSearch >= 2 ? 3 : 2, share = Math.ceil(moments.length / gaps);
    let firstTake = true; const takeMoments = () => { const nP = firstTake ? moments.filter(m => /^(puse|phave)/.test(m.id)).length : 0; firstTake = false; moments.splice(0, Math.max(share, nP)).forEach(m => put(m.t, m.id)); };
    takeMoments();   // after the first step
    // then the naughty one, a falling-out and the wobble, between the moments
    if (N && probK !== 'trick') { const gi = moments.findIndex(m => m.gf); if (gi >= 0) { const gm = moments.splice(gi, 1)[0]; put(gm.t, gm.id); }   // V4.47: the flight that spots him belongs immediately before his meeting, not wherever the moments happened to fall
        if (Q.meetGobbo && parts.some(p => /bossing all the museum people about/.test(p))) put(Q.meetGobbo, 'nmeet.' + naughtyK + '#flight'); else if (Q.meetTroll && naughtyK === 'troll') put(Q.meetTroll, 'nmeet.' + naughtyK); else add(N.meet, 'nmeet.' + naughtyK);   // V4.47: flown down to Gobbo, the meeting continues from the landing instead of introducing him a second time (Laurence's second reader pass); met on the ground, the global meeting stands untouched   // V4.79: a telling may also bring its own troll meeting (the Lost Lullaby: the bridge is reached by a decision and a path, not by "Soon they came to") - spent in that telling's troll meetings only, under the meeting's own seg, so the ordering classes read it as before
        { const kc = Q.challenge && naughtyK === 'troll' ? chs.find(c => c.id === 'knight') : null; if (kc) put(String(Q.challenge).replace(/\{knight\}/g, kc.name), 'nchallenge.' + naughtyK); }   // V4.78: a telling may put the knight's challenge before the winning (the forest Lost Lullaby: Sir Bramble challenges Grizzle first, and the hero's greeting in the telling's own wonNaughty is the intervention) - spent only where a knight rides along and the blocker is the troll, and he is named from his own cast entry (Laurence's third lullaby reader pass)
        { if (Q.naughtyAnswer && naughtyK === 'troll') put(Q.naughtyAnswer, 'nanswer.' + naughtyK); }   // V4.79: a telling may let the blocker ANSWER before he is won (the Lost Lullaby: Grizzle names himself and his guarding, a little sadly, ahead of the greeting) - after the challenge where one was made, after the meeting where none was, and always before the winning (Laurence's fourth lullaby reader pass)
        add(Q.wonNaughty && naughtyK === 'troll' ? Q.wonNaughty : N.won, 'nwon.' + naughtyK); if (N.spell) tok.naughty = N.spell.name; }   // the spell is broken: now we know their real name   // V4.72: a telling may carry its own winning of the troll (the river Lost Teddy: Laurence's asked-properly exchange, which names the lost teddy and his one eye, so it belongs to that telling alone, and to the troll alone - any other naughty one, and every other telling, keeps the character's own won)
    const cLate = C && !group && probK === 'birthday' && !papa && pair && pair.includes(P.helperShort);   // V1.42: a falling-out with the helper waits until the helper has arrived
    if (C && !cLate) { add(C.start, 'cstart.' + conflictK); add(C.mend, 'cmend.' + conflictK); }   // V3.39: "Little steps" too, straight after the hard part, before anything is found (Muse)   // V0.86: made up straight away
    const friendMute = !F.none && !F.pal && !gateOn && /dog|kitten|cat|hedgehog/.test(String(F.kind || F.petKind || ''));   // V4.15: puppy, kitten and hedgehog friends do not talk (their own pieces never give them speech); outside the Secret Way, no shared piece may give them any (Step 6 loop 2)
    const noSpeech = list => { if (!friendMute) return list; const f = list.filter(t => !/said \{friend\}|\{fhe\} said|\{pal\} said/.test(t)); return f.length ? f : list; };
    if (worryPlan && !tiny && !(worryPlan.key === 'giveup' && conflictK === 'struggle')) { wobbled = true; const wob = () => putOne(noSpeech(kit.worries[worryPlan.key].wobble), 'wwob.' + worryPlan.key, t => forWho(t, worryPlan.wWho)); if (tok.pal === '\u0001' && !segs.some(x => /^helper\./.test(x)) && kit.worries[worryPlan.key].wobble.every(t => /\{pal/.test(t))) deferWob = wob; else wob(); }
    // V4.07: the naughty one's help is a find beat: extinct in an adventure with no step (Muse takeover)
    if (N && !tiny && kit.naughtyHelps && probK !== 'trick' && !['oops', 'race'].includes(probK) && !finderTaken && !Q.arriveLast && probK !== 'tries' && !noStep) { const nhQ = Q.naughtyHelp && naughtyK === 'troll', nh = pick(nhQ ? Q.naughtyHelp : (N.helps || kit.naughtyHelps), nhQ ? 'nhelp.' + pid : (N.helps ? 'nhelp.' + naughtyK : 'nhelp')); moments.push({ t: pStep(nh.text), id: nh.id }); }   // forgiven, and now helping   // V4.78: a telling may carry its own winning-help for the troll (the forest Lost Lullaby: Grizzle brings ideas of his own, never the announced "big help after all") - scoped to that telling and that blocker, as V4.72 scoped the wonNaughty exchange
    const qStep = pStep;   // V2.15: a quirk, like a power, points the way and never finds the goal itself
    const SEARCHY = ['teddy', 'duckling', 'treasure', 'crown', 'oops', 'lullaby', 'elves', 'egg', 'rainbow', 'star', 'storm', 'christmas', 'easter'];
    const qAny = !(SEARCHY.includes(probK) || !quirkPlan || !quirkPlan.Q.saveAny) || (finderTaken && quirkPlan && quirkPlan.Q.saveAny && quirkPlan.Q.save.some(t => /\{step\}/.test(t))) || !!(Q.magicSolve && Q.solve[0] === Q.magicSolve && quirkPlan && quirkPlan.Q.saveAny);   // V1.87: no remembered step when magic makes the third try
    if (quirkPlan && SEARCHY.includes(probK)) { const qp = pick(!qAny ? quirkPlan.Q.save : quirkPlan.Q.saveAny, 'qsave.' + quirkPlan.key + (!qAny ? '' : 'A')); if (!(noStep && /\{step\}/.test(qp.text))) moments.push({ t: forWho(qStep(qp.text), quirkPlan.who), id: qp.id }); }   // V4.07: no step, no find   // V1.12: before the find
    if (nSearch >= 2) {   // V1.17: the themes, the quirk's moment and the strength go in before the last step
        themes.filter(k => !kit.themes[k].late && (kit.themes[k].acts || []).length).forEach(k => { const p = pick(kit.themes[k].acts, 'theme.' + k); if (p) moments.push({ t: p.text, id: p.id }); });
        if (quirkPlan && !SEARCHY.includes(probK)) { const p = pick(!qAny ? quirkPlan.Q.save : quirkPlan.Q.saveAny, 'qsave.' + quirkPlan.key + (!qAny ? '' : 'A')); if (p && !(pickKO && pickKO(p.text)) && !(noStep && /\{step\}/.test(p.text))) moments.push({ t: forWho(qStep(p.text), quirkPlan.who), id: p.id }); }   // V4.07: no step, no find
        if (strengthPlan && strengthPlan.key !== 'thankful') { const p = pick(strengthPlan.S.moment, 'smoment.' + strengthPlan.key); if (p) moments.push({ t: sIn(forWho(squabFix(p.text), strengthPlan.mWho)), id: p.id }); }
    }
    const findI = (Q.search || []).findIndex(t => /\{step\}/.test(String(t))), helperEarly = !!(Q.helperFound && Q.helper && (Q0.ages || []).includes('junior') && findI >= 1 && findI < nSearch && Math.random() < .5), helperLate = helperEarly && !!Q.helperLate;   // V2.85: where the helper's data is about the trail itself, it comes after the evidence, at the usual helper place   // V2.80: sometimes the helper arrives before the find, so HELPER 1 and 2 bring their data first (Laurence's decision A)
    let groundFind = false;   // V4.89: whether the search's last step was spent in its ground form (a telling whose find is led on foot may follow it with its own arrival beat - postSearch, below); the alternative form (a flight) arrives by itself
    for (let i = 1; i < nSearch; i++) { if (helperEarly && !helperLate && i === findI) add(Q.helper, 'helper.' + pid); if (Q.arriveLast !== false && i === nSearch - 1) moments.splice(0).forEach(m => put(m.t, m.id)); if (i === 1 && sbi[1] != null && Q.sbBefore !== false) put(SBK[sbi[1]], 'setback.' + pid + '#' + sbi[1]); const useAlt89 = Q.searchAlt && Q.searchAlt[i] && Q.searchAltIf && seenIn(Q.searchAltIf) && (!Q.searchAltNeeds || new RegExp(Q.searchAltNeeds, 'i').test(parts.slice(advStartAt).join(' '))); if (!useAlt89 && i === nSearch - 1) groundFind = true; put((probK === 'treasure' && papa && !clickPlaced103 ? (clickPlaced103 = true, tok.papaGesture + ' ') : '') + (useAlt89 ? Q.searchAlt[i] : Q.search[i]), 'search.' + pid + '#' + i);   /* cluster B: the click stands beside the dots appearing, the magic the singing woke */   /* V1.41: when the place is already found, the search just follows the clues there */ if (i === 1 && sbi[1] != null && Q.sbBefore === false) put(SBK[sbi[1]], 'setback.' + pid + '#' + sbi[1]); if (i === 1 && gaps === 3) takeMoments(); }
    if (Q.postSearch && groundFind) put(papa && Q.postSearchPapa ? Q.postSearchPapa : Q.postSearch, 'postsearch.' + pid);   // V4.89: the telling's own arrival at the find (the beach Treasure Hunt: the guide is picked up, they all run to the cave, and inside stands the boat with the painted X - Laurence's fourth pass), spent only where the ground form led them there
    if (ouLate) put(OB.use[ou[0]], 'ouse.' + objK + '#' + ou[0]);   // V3.38: now the goal is known
    if (OB && objFinder && !segs.some(x => /^ouse\./.test(x)) && !(probK === 'race' && OB.race)) put(OB.use[ou[0]], 'ouse.' + objK + '#' + ou[0]);   // V3.67: if another finder came first, the object still has its moment
    // V3.67: each magic object is used once (Muse)
    if (nSearch < 2) themes.filter(k => !kit.themes[k].late && (kit.themes[k].acts || []).length).forEach(k => add(kit.themes[k].acts, 'theme.' + k));
    if (worryPlan && !tiny && worryPlan.key === 'shy' && probK !== 'oops' && (kit.worries.shy.wobble || []).length) wobbled = true, putOne(kit.worries.shy.wobble, 'wwob.shy', t => forWho(t, worryPlan.wWho));   // V4.07: the shy wobble is extinct (see kit), so this no longer fires   // V1.41: shy at an earlier meeting, so the brave hello can come when the helper arrives
    moments.splice(0).forEach(m => put(m.t, m.id));   // the rest, just before help arrives
    if (joinLine && n >= 2 && jc[1] != null) put(JT.cue[jc[1]], 'jcue#' + jc[1]);
    if (asks && n >= 2 && !askNextDone) ask('next');
    if (quirkPlan && !SEARCHY.includes(probK) && nSearch < 2 && !noStep) putOne(!qAny ? quirkPlan.Q.save : quirkPlan.Q.saveAny, 'qsave.' + quirkPlan.key + (!qAny ? '' : 'A'), t => forWho(qStep(t), quirkPlan.who));   // V4.07: no step, no find
    if (strengthPlan && strengthPlan.key !== 'thankful' && nSearch < 2) putOne(strengthPlan.S.moment, 'smoment.' + strengthPlan.key, t => sIn(forWho(squabFix(t), strengthPlan.mWho)));   // V1.06: the strength matters   // …and then it saves the day
    if (worryPlan && !tiny && worryPlan.key === 'shy' && probK === 'oops' && (kit.worries.shy.wobble || []).length) wobbled = true, putOne(kit.worries.shy.wobble, 'wwob.shy', t => forWho(t, worryPlan.wWho));   // V4.07: shy wobble extinct   // V1.12: shy, just before owning up
    let braveP = null; if (worryPlan && !tiny && worryPlan.key === 'shy' && kit.worries.shy.brave) { braveP = pick(kit.worries.shy.brave, 'wbrave.shy'); if (/Hello/.test(braveP.text)) { put(forWho(braveP.text, worryPlan.wWho), braveP.id); braveP = null; } }   // V1.41: the brave hello comes as the helper arrives, before the helper speaks
    if (helperLate) add(deafGuide104 && Q.helperDeaf ? Q.helperDeaf : wax107 && Q.helperWax ? Q.helperWax : Q.helper, 'helper.' + pid);   // V2.85   // V4.104: the deaf guide's datum - he hears the big quack, cannot pick out the peep, and the listening is the children's
    else if (helperEarly) {}   // V2.80: the helper has already come
    else if (Q.helperFound && [Q.step].concat(Q.steps || []).some(x => x && parts.join(' ').toLowerCase().includes(fill(String(x)).toLowerCase()))) put(Q.helperFound, 'helper.' + pid + '#found');   // V1.40: the way is already found, so the helper walks beside them
    else if (Q.helperKnown && Q.helperKnownIf && seenIn(Q.helperKnownIf)) put(Q.helperKnown, 'helper.' + pid + '#known');   // V1.44: the way is already known, so the helper adds the reason
    else if (papa && Q.helperPapa) put(Q.helperPapa, 'helper.' + pid);   // V4.89: a telling may carry the grown-up's form of its helper beat (the beach Treasure Hunt's digging: with Papa along, his hand finds the hard thing - Laurence's fourth pass), the twin of setbackPapa above
    else if (datumEarly134) {}   // V4.134: datum already given before the search
    else add(deafGuide104 && Q.helperDeaf ? Q.helperDeaf : wax107 && Q.helperWax ? Q.helperWax : Q.helper, 'helper.' + pid);   // V4.104: as above
    if (cLate) { add(C.start, 'cstart.' + conflictK); add(C.mend, 'cmend.' + conflictK); }
    if (braveP) put(forWho(braveP.text, worryPlan.wWho), braveP.id);   // V0.80: the shyness pays off: brave, just this once
    // The solve never includes the ending's event (so it doesn't happen twice), where that's possible
    const tags = Q.solveTags || [], tripDone = /\btripped (over|and)\b(?! things)/.test(parts.join(' ')), okSolve0 = Q.solve.map((t, i) => i).filter(i => !(tags[i] || []).includes(endK) && !(tripDone && /\btripped\b/.test(Q.solve[i]))), okSolve = okSolve0.filter(i => !pickKO || !pickKO(Q.solve[i])).length ? okSolve0.filter(i => !pickKO || !pickKO(Q.solve[i])) : okSolve0;   // V1.40: the keep-out list for endings too
    const solveI = probK === 'oops' && Q.solve.length > 1 && /somewhere high/.test(parts.join(' ')) ? 1 : rnd(okSolve.length ? okSolve : Q.solve.map((t, i) => i));   // V2.50: searched high, so the hat is not found high
    { let ii = -1; for (let k = parts.length - 1; k >= 0; k--) if (/"I've got an idea\."/.test(parts[k])) { ii = k; break; }   // V1.16: hints and moments come before "I've got an idea", not between it and the trick
      if (probK === 'trick' && ii >= 0 && ii < parts.length - 1) parts.push(parts.splice(ii, 1)[0]); }
    const byStep = (Q.solveByStep || []).find(([st]) => Q.solve[0] !== Q.magicSolve && parts.join(' ').toLowerCase().includes(fill(String(st)).replace(/^(a|an|the|some) /i, '').toLowerCase()));   // V1.45: each found thing can have its own ending
    const noFr = t => F.none && /\{friend\} and \{helper\}/.test(String(t)) ? String(t).replace(/\{friend\} and \{helper\}/g, '{helper}') : (F.none && (pid === 'birthday2' || pid === 'birthday')) ? String(t).replace(/\{friend\}/g, '{helper}').replace(/\{fhis\}/g, '{hhis}').replace(/\{fhe\}/g, '{hshe}') : t;   // V1.85: no friend, so the present is for the helper
    const putSolve111 = (x, id) => { if (Array.isArray(x)) x.forEach((y, j) => put(noFr(y), j ? id + '+' + j : id)); else put(noFr(x), id); };   // V4.111: a solve may stand in two paragraphs - the trick and the crossing, then the laugh, the thanks and the destination - as a search variant already could
    if (byStep) putSolve111(byStep[1], 'solve.' + pid + '#by' + (Q.solveByStep.indexOf(byStep)));
    else if (Q.solveStep && (Q.solveStepIf || Q.step) && Q.solve[0] !== Q.magicSolve && parts.join(' ').toLowerCase().includes(fill(String(Q.solveStepIf || Q.step)).replace(/^(a|an|the) /, '').toLowerCase())) putSolve111(Q.solveStep, 'solve.' + pid + '#step');   // V1.32: something found to stand on is what the third try uses
    else putSolve111(Q.solve[solveI], 'solve.' + pid + '#' + solveI);
    if (OB && OB.found) put(OB.found, 'ofind.' + objK);   // V4.88: in the Treasure Hunt the magic object is FOUND, with the treasure (Laurence) - its line stands straight after the solve that finds the treasure, and the object does nothing else in the story: it is part of the finding, never a solution brought from Make
    if (Q.refrain && Q.refrain[2]) put(Q.refrain[2], 'refrain.' + pid + '#2'); if (probK === 'duckling') putTour103();   // V4.133: tour as reward, emergency over   // V4.35: its own paragraph too, no introduction   // …and with a happy twist at the end
    if (strengthPlan && strengthPlan.key === 'thankful') putOne(strengthPlan.S.moment, 'smoment.thankful', t => forWho(t, strengthPlan.mWho));   // V1.12: thanks, once there's been help
    if (probK === 'trick' && N && N.spell) { add(N.won, 'nwon.' + naughtyK); tok.naughty = N.spell.name; }   // V1.07: the trickster was under a spell
    /* V4.05: the post-solve proud/happy feelings beat is extinct (Laurence: kill the class) - it interrupted the reunion/ending in every sweep */
    const solveHad = tags[solveI] || [];
    themes.filter(k => kit.themes[k].late && (kit.themes[k].acts || []).length).forEach(k => add(kit.themes[k].acts, 'theme.' + k));
    if (TL && probK !== 'duckling') add(tellList('late'), 'tllate.' + tellK);   // V4.13: telling-late x duckling is extinct - the reunion and the ducks' own goodbye are the ending, and a late beat can only land after that goodbye, stalling the close (as V4.07 killed duckling x celebrate and duckling x ending scene) (Muse takeover, Step 4 loop 2)
    // --- The ending ---
    sec = 'resolve';
    if (P.endWeather && probK !== 'storm' && (!P.endWeatherNeeds || new RegExp(P.endWeatherNeeds, 'i').test(parts.join(' ')))) put(P.endWeather, 'weather.' + placeK);   // V1.24: only after rain   // the rain stops, just in time
    if (n === 3 && !E.festive && !solveHad.length && endK !== 'promise' && !['duckling', 'trick', 'alien', 'lullaby'].includes(probK)) add(kit.celebrate, 'party');   // V4.113: Pling's twinkling goodbye is the alien's celebration; a stock party on top would spend the close twice   // V4.111: the trick's destination wonder is its celebration; a stock party on top would spend the close twice   // V4.07: duckling x celebration is extinct (Muse takeover): the reunion and the ducks' own goodbye are the ending
    if (N && tok.naughty && !parts.join(' ').includes(tok.naughty)) { tok.naughtyJoin = ''; tok.naughtyBye = ''; }   // global template pass: a baddy never met does not materialise at the ending
    put130('party');   // V4.130: the scruffy clothes are saved by lending just before the party they were discovered for
    if (E.scene && (n >= 2 || o.ending) && !(probK === 'birthday' && /party|picnic/.test(endK)) && !(probK === 'duckling' && !o.ending)) put(Q.endingScenes && Q.endingScenes[endK] ? Q.endingScenes[endK] : endK === 'promise' && Q.leadBack && beachTeddy147 ? 'Before they set off back, {Name} gave Sam a big hug. "Will we see you again?" asked {oneName}. "Of course," said Sam. "Promise?" "I promise." And that was a proper promise.' : endK === 'promise' && Q.leadBack ? 'Before they set off back, {Name} gave {helperName} a big hug. "Will we see you again?" asked {oneName}. "Of course," said {helperName}. "Promise?" "I promise." And that was a proper promise.' : solveHad.includes(endK) && E.more ? E.more : E.scene, 'end.' + endK);   // V4.111: where the guide leads the party back, the promise is made before setting off and the goodbye itself stands at the way out - never a goodbye said twice, once at the destination and once at the gate   // V4.16: the V4.07 duckling extinction covers only UNCHOSEN scenes - an ending the family picked must happen (Step 7 loop 1)   // V0.86: no picnic straight after the party
    if (probK === 'birthday' && endK === 'gifts' && E.scene) glue(F.none ? 'And {helper}, the birthday star, got one more present too: a big box from everyone, tied up with a bright red bow, and inside was a birthday crown, just the right size.' : 'And {friend}, the birthday star, got one more present too: a big box from everyone, tied up with a bright red bow, and inside was a birthday crown, just the right size.', 'bgift');   // V1.13
    // V1.31: what they learnt, before they set off home (sleepy lines still wait until they're home)
    const wrapLater = [];
    if (worryPlan && (wobbled || worryPlan.key === 'giveup' && conflictK === 'struggle')) { const n0 = parts.length; putOne(noSpeech(kit.worries[worryPlan.key].overcome), 'wover.' + worryPlan.key, t => forWho(t, worryPlan.wWho).replace(/^(On the way home|Later on|Later|When they got home), (\w)/, (m, a, c) => 'Before they set off for home, ' + c).replace(', as they got ready to go home', '')); if (parts.length > n0 && /sleepily|snuggled|asleep|drifted|bedtime|goodnight kiss|At bedtime/i.test(parts[parts.length - 1])) wrapLater.push({ done: [parts.pop(), segs.pop()] }); }   // before setting off home
    const lessonDone = parts.length > 0 && segs.some(x => /^wover\./.test(x));   // V3.37: one lesson paragraph at most (Muse): the worry's, else the strength's, else one theme's
    if (false && strengthPlan && strengthPlan.S.end && !lessonDone) put(forWho(strengthPlan.S.end, strengthPlan.who), 'send.' + strengthPlan.key);   // V1.39: what they learned, before they set off home
    late.forEach(m => put(m.t, m.id));   // Papa carries the tired little ones (V1.01: after the party or sing-song, not before)
    let deferredLeave = null;   // V4.72: on a journey, a character companion's going-home paragraph waits until after the journey home itself (Laurence's river reader pass: "The Sir Bramble paragraph is too early. He needs to take the train home.") - he travelled with the party, so he rides home with them first, and only then is he goodnighted and set off for his own home. With no journey the paragraph stands where it always stood.
    if (!sh.fiction && chs.length) {   // the characters go home to where they live; the children go home to bed
        const nearby = m => ppl.length && /garden/i.test(m.home || '');   // lives in the children's garden: comes home with them
        const leave = ppl.length ? members.filter(m => m.char && !nearby(m)) : members.slice(1);
        if (leave.length) {
            const leaveText = `Then ${andList(leave.map(m => m.name))} said goodnight, and set off ${leave.length === 1 ? 'home to ' + leave[0].home : 'for home'}.`, leaveRest = members.filter(m => !leave.includes(m));
            if (T) deferredLeave = { text: leaveText, rest: leaveRest }; else { put(leaveText, 'leave'); setCast(leaveRest); }
        }
    }
    put130('guide');   // V4.130: the deaf guide's earnest wrong proverb stands at the parting, while he is still there to be shouted right
    putPayoff128(); if (probK === 'teddy' && placeK === 'beach' && papa && names.length > 1) { put("{sam} lived nearby in the seaside town. Just then, {sam}'s parents came to find him, bringing an ice cream for him. \"Sorry we were so long. There was a long queue at the ice-cream place,\" said {sam}'s mum. \"The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood.\" \"Would you mind having this one, {sam}? We think it is raspberry nipple.\" \"Raspberry ripple?\" said {papa}. {sam} took it and had a lick. \"Raspberry ripple,\" he said. \"Just right.\" \"This is our rowing boat,\" said {sam}'s dad. \"I like it,\" said {papa}. {papa} pointed. \"And over there is our motor boat.\" {papa} and {sam}'s parents started talking about boats.", 'samice164.0'); put("{papa} said ice creams were called for. The ice-cream shop was just a short walk away. {Name} and {sam} went with {papa} to the counter. The shopkeeper cupped one ear and smiled. \"I am a bit deaf,\" he said. \"Shout nicely, and we shall get there.\"", 'samice149.0'); put("\"Vanilla and strawberry, please,\" said {oneName}. The shopkeeper leaned closer, one hand to his ear. \"Manilla?\" he said. \"That is a place, not an ice cream.\" \"VANILLA!\" shouted {Name}. \"Vanilla it is,\" he said, grinning. \"And a straw hat?\" \"STRAWBERRY!\" shouted {Name}, louder. \"You cannot eat a straw hat,\" he said. \"Sprinkles on top, please,\" said {oneName}. He cupped his ear again, looking puzzled. \"Wrinkles?\" he said. \"I have quite enough of those.\" \"SPRINKLES!\" shouted {Name}, louder still. He finally understood and poured sprinkles all over the ice-cream.", 'samice149.1'); put("\"Mango and chocolate, please,\" said {oneName2}. The shopkeeper took a little dance step. \"Tango?\" he said. \"That is a dance, not an ice cream.\" \"MANGO!\" shouted {Name}. \"Mango it is,\" he said, still grinning. \"And a clock?\" \"CHOCOLATE!\" shouted {Name}, louder. \"It is not time for a clock,\" he said. \"A flake in it, please,\" said {oneName2}. He looked out towards the sea. \"A lake?\" he said. \"We have only just come from the water.\" \"FLAKE!\" shouted {Name}, louder still. He got a flake ready, like a little flag waiting to fly.", 'samice149.2'); put("\"Blueberry and mint for me,\" said {papa}. The shopkeeper cupped his ear, then shook his head. \"Blue Dairy?\" he said. \"There is no such place.\" \"BLUEBERRY!\" shouted {Name}. \"Blue cherry?\" he said, looking very puzzled. \"Cherries are red, not blue.\" \"BLUEBERRY!\" shouted {Name}, louder than ever. \"Blueberry it is,\" he said, laughing. \"And skint?\" \"MINT!\" shouted {Name}. \"I hope nobody is skint,\" he said. \"Tub or cone?\" he asked. \"CONE!\" shouted {Name}. \"A phone?\" he said. \"You cannot eat ice cream out of a phone.\" \"CONE!\" they all shouted together. \"Cones all round,\" he said. \"We got there in the end.\"", 'samice149.3'); put("Then they all ate their ice creams together in the sunshine. {papa} and {sam}'s parents arranged for the children to meet the very next day.", 'samice164.4'); } else if (probK === 'teddy' && placeK === 'beach') put('{sam} lived nearby in the seaside town. Just then, {sam}\'s parents came to find him, bringing an ice cream for him. "Sorry we were so long. There was a long queue at the ice-cream place," said {sam}\'s mum. "The queue was long because it is hard to get the ice cream you want there. It was hard to make ourselves understood." "Would you mind having this one, {sam}? We think it is raspberry nipple." ' + (papa ? '"Raspberry ripple?" said {papa}. ' : '"Raspberry ripple?" said {sam}. ') + '{sam} took it and had a lick. "Raspberry ripple," he said. "Just right." "This is our rowing boat," said {sam}\'s dad. ' + (papa ? '"I like it," said {papa}. {papa} pointed. "And over there is our motor boat." ' : '') + '"Hang on," said {sam}\'s mum. "The ice-cream shop is just a short walk away. We will buy ice creams for everyone." ' + (papa ? '{papa} and {sam}\'s parents arranged for the children to meet the very next day.' : '{sam}\'s parents arranged for the children to meet the very next day.'), 'samice.' + placeK);   // V4.149: Laurence - Mum buys the ice creams and the deaf shopkeeper mishears every flavour, staged bigger, children shouting the real words, never mocked, he grins and gets each right; Sam's parents turn up late, difficulty buying the flavour Sam wanted, raspberry nipple for ripple, Mum asks 'Raspberry ripple?' and no child shouts at Sam's parents as they turn up (Laurence, 2026-12-15)
    if (probK === 'teddy') put('"Goodbye, {sam}," said {oneName}. "Goodbye," said {sam}. "{samThanks}" He waved until {tThey} could not see him any more.', 'sambye.' + placeK);   // V4.145: Sam is said goodbye to in person, after the ending and the chosen-friend payoff, before the guide leads them back (Laurence, 2026-12-14)   // V4.128: the best-friend payoff stands before the homeward signpost and the farewell, while the guide is still there to choose and be chosen
    sec = 'home';
    signpost94('homeward');   // V4.94: the homeward seat - the Little Lost Alien meets its signpost turning homeward, late, the Home arm taken and the promise left standing; and any story no earlier seat claimed takes this form, so every story carries its one signpost
    if (Q.farewell) put(Q.farewell, 'farewell.' + pid);
    if (beachTeddy147) tok.denLeadBack = 'When it was time to set off for home, ' + guide147 + ' led the way. ' + guide147 + ' led them back along the sandy path. They passed the rock pool on the way. Clem the crab walked sideways across it, with his claws up. {Name} waved to him as they went by.'; if (Q.leadBack && !(probK === 'treasure' && placeK === 'beach')) put('{denLeadBack}', 'denlead.' + placeK);   // cluster B: Clem's own farewell is the beach lead-back; no second goodbye is pasted after it   // V4.101: the guide leads the party back to the way out and is said goodbye to there, at the head of the journey home, before the gate return, the ride home or the walk home   // V4.89: a telling may carry its own farewell to the helper (the beach Treasure Hunt: the summing-up and Clem's own choice to walk home, in Laurence's fourth-pass text) - spent at the head of the home section, before the journey home; the stock "Before going home" farewell is not inserted after it, because the paragraph farewells him in the closing passes' own scan
    const homeAfter = !sh.fiction && chs.length && ppl.length ? members.filter(m => m.char && /garden/i.test(m.home || '')) : [];
    if (T && T.gate) put(Q.leadBack ? '{denGateHome}' : kit.gateText.home, 'thome.' + transK);   // home the same secret way - one shared form for every adventure (V4.100); the den's setting off stands in its lead-back paragraph (V4.101), so its return begins at the door
    // V4.103: the grown-up leads home too, in front from the start of the ride (Laurence's duckling reader note, both ways)
    else if (T) { if (threshold123 && probK !== 'lullaby') put(andList(party123) + ' went back through ' + door123[1] + '. ' + ({ bike: tok.tOffBikes === 'their bikes' ? 'Outside, {tOffBikes} were leaning where {tThey} had left them.' : 'Outside, {tOffBikes} was leaning where {tThey} had left it.', train: 'Outside, the little train was waiting at the station.', car: 'Outside, the little red car was waiting.', horse: 'Outside, Chestnut was waiting, swishing her tail.', tractor: 'Outside, the big green tractor was waiting.', boat: 'Outside, the little boat was bobbing and waiting.', hovercraft: 'Outside, the bright orange hovercraft was waiting.', submarine: 'Outside, the little yellow submarine was waiting in its magic pool.', balloon: 'Outside, the hot-air balloon was waiting.', plane: 'Outside, the little blue plane was waiting.' }[transK] || 'Outside, everything was just as {tThey} had left it.'), 'threshold.' + placeK + '#back');   // V4.123: seen coming back out, to the vehicle left waiting at the edge
        let homeT = (Q.softHome && Q.softHome[transK]) || T.home; if (papa && transK === 'bike') homeT = String(homeT).replace(/^([^.!?]*[.!?])/, '$1 {papa} rode in front.'); if (papa && transK === 'horse') homeT = '{TThey} climbed back onto Chestnut. {papa} led the way home. ' + String(homeT).replace(/^Then Chestnut carried/, 'Chestnut carried'); if (tok.changeBack) { put(Q.leadBack ? String(tok.changeBack) : String(tok.changeBack).replace(/^On the way, /, 'As {tThey} set off for home, '), 'gback'); glue(soloTr(homeT).replace(/^([^.!?]*[.!?])/, '$1' + teddyHome), 'thome.' + transK); } else put(soloTr(homeT).replace(/^([^.!?]*[.!?])/, '$1' + teddyHome), 'thome.' + transK); }   // V1.17: the magic fades before they land   // home the way they came, and the magic fades on the way
    else if (Q.leadBack) put('{denWalkHome}', 'home');   // V4.101: no journey - the walk home after the guide's lead-back and goodbye at the way out
    else if (n >= 2) { const gh = kit.goingHome.filter(t => !/\{helper/.test(t) || segs.some(x => /^helper\./.test(x))); add(gh.length ? gh : kit.goingHome, 'home'); }   // V3.94: no goodbye from a helper never met (Muse)
    if (deferredLeave) { put(deferredLeave.text, 'leave'); setCast(deferredLeave.rest); }   // V4.72: the companion has ridden home with the party; now his own going-home paragraph, and the cast narrows for the bedtime that follows
    if (homeAfter.length) {   // e.g. Wolfy trots off to his kennel, and the children go to bed
        put(homeAfter.map(m => `${m.name} said goodnight, and went off to ${m.home}.`).join(' '), 'leave');
        setCast(members.filter(m => !m.char));
    }
    if (SE) add(SE.end, 'send.' + seasonK);
    if (false && OB) (SE ? glue : put)(SE ? OB.back.replace(/^Back home, (\w)/, (m, c) => c.toUpperCase()) : OB.back, 'oback.' + objK);   // the magic object put safely away (with the season's "Back home", if there is one)   // the tree twinkling, the snow still falling...
    /* V3.90: no asserted lesson (Muse) */
    wrapLater.forEach(w => { if (w.done) { parts.push(w.done[0]); segs.push(w.done[1]); } else put(w.t, w.id); });   // V1.07: the sleepy wrap-up, once they're home
    put130('bed');   // V4.130: the mirror dressing in reverse stands at home, before the teeth and bed of the close
    if (asks) ask('end');   // V1.19: the question before the sleepy wind-down
    if (n === 3 || tellK === 'cosy') add(kit.sleepy, 'sleepy');   // V0.71: one sleepy paragraph, even in a long story   // cosy: a little extra sleepiness
    if (joinLine) add(JT.end, 'jend');
    if (endK === 'sleep') add(probK === 'alien' && placeK === 'garden' && Q.endingsPoolHome ? Q.endingsPoolHome : Q.endingsPool || (homePlan122 && homePlan122.kind === 'van' ? kit.vanEndings : kit.endings), 'end');   // alien corners: in the garden they are already home, so no second arrival stands before the teeth and bed   // V4.114 (Laurence's alien shaping): a telling may carry its own homecoming close pools - finally home, tired, teeth brushed, jumped into bed - so its routine is said once and never doubled against the generic pool's home and teeth; the finished tellings keep the generic close they were approved with   // V4.122: a van night closes in the van (the alien's own pool lands there through {bedShort}); every other plan's bed is the {bed} token the generic pool already spends
    else { const gnPoolAlien = probK === 'alien' && placeK === 'garden' && Q.goodnightPoolHome ? Q.goodnightPoolHome : Q.goodnightPool || (homePlan122 && homePlan122.kind === 'van' ? kit.vanGoodnight : kit.goodnight); add(endK === 'happily' ? gnPoolAlien.filter(t => !/asleep/.test(t)) : gnPoolAlien, 'gnight'); if (endK === 'happily') { const L = parts.length - 1, m = parts[L].match(/^([\s\S]*?)\s((?:Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?(?:\s+(?:Goodnight|Good night|Night night|Sweet dreams|Sleep tight)[^.!]*[.!]?)*\s*)$/);   /* V2.63: before every farewell, not between two */ const happily143 = names.length === 1 ? 'And ' + names[0] + ' lived happily ever after.' : kit.happilyLine; parts[L] = m ? m[1] + ' ' + happily143 + ' ' + m[2] : parts[L] + ' ' + happily143; } }   // V2.55: happily ever after comes once they are home, just before the goodnight   // V1.03: the goodnight is always last   // V4.08: with a happily ending, the goodnight pool drops its fell-asleep lines - the happily line could only land after the sleep, mid-closing (Muse takeover)
    if (homePlan122 && homePlan122.kind === 'van' && parts.length) { const vi134 = parts.length - 1; parts[vi134] = ('When ' + andList(names) + ' got home, ' + cap(String(papa.name).trim()) + ' said, "Van night tonight, just for fun." ' + parts[vi134].replace(/^(?:Back home[^.]*\.|When [^.]* got home[^.]*\.|Home at last\.|Finally home[^.]*\.|That night,[^.]*\.)\s*/, '').replace(/^[a-z]/, c134 => c134.toUpperCase())); }   // V4.134: the van night decided at homecoming, like the camp - tonight's sleeping place is not morning planning (Laurence, 2026-12-13)
    if (homePlan122 && homePlan122.kind === 'camp' && parts.length) { const ci133 = parts.length - 1; parts[ci133] = ('When ' + andList(names) + ' got home, ' + (names.length > 1 ? 'they' : he) + ' made a camp on the ' + homePlan122.room + ' bedroom floor, just for fun. ' + parts[ci133].replace(/^(?:Back home[^.]*\.|When [^.]* got home[^.]*\.|Home at last\.|Finally home[^.]*\.)\s*/, '').replace(/^[a-z]/, c133 => c133.toUpperCase())); }   // V4.133: camp decided and made at homecoming, a small ending pleasure (Laurence, 2026-12-13)
    if (dayTrip && parts.length) parts[parts.length - 1] = parts[parts.length - 1].replace(/"What a night," ([A-Z][\w' ]*?) yawned\./, '"What a great day," said $1.');   // V4.133: no What a night after a day trip, class (the beach fit generalised)
    if (life130 && life130.seat === 'bed' && life130Done && parts.length) { const li130 = parts.length - 1; parts[li130] = parts[li130].replace(/^(?:Back home[^.]*\.|When [^.]* got home[^.]*\.|Home at last\.|Finally home[^.]*\.)\s*/, '').replace(/^[a-z]/, ch130 => ch130.toUpperCase()); }   // V4.130: the bedtime mirror dressing is the homecoming - the close pool's own arrival sentence rests, so home is arrived at once
    if (/Keep it under your pillow/.test(parts.join(' ')) && parts.length && !/under (the|her|his|their) pillows?/.test(parts[parts.length - 1])) parts[parts.length - 1] = parts[parts.length - 1].replace(/(\s*(Goodnight|Night night|Sweet dreams)[^]*)?$/, m => ' And the little present was tucked safely under the pillow, ready for rainbow dreams.' + m);   // V1.31
    if (parts.length && !/\b([Gg]ood ?night|[Nn]ight,? night|[Ss]weet dreams),? [A-Z]/.test(parts[parts.length - 1])) glue('Goodnight, {NameAll}.', 'gnight+');   // V1.17: exactly one goodnight to the children, at the end

    usedSegs = segs.concat(usedSegs.filter(s => !segs.includes(s))).slice(0, 80); LS.set('used', usedSegs);
    const cast = allNames.map(nm => ({ name: nm, look: lookOf(nm) })).concat(F.none ? [] : [{ name: F.name, look: lookOf(F.name, F) }]);
    if (papa) cast.push({ name: tok.papa, look: [(S.papa.look || '').trim() || 'a kind grown-up', looksPhrase(S.papa.looks)].filter(Boolean).join(', ') });
    if (gateOn && keeper && !keeperIn) cast.push({ name: keeper.name, look: lookOf(keeper.name) || keeper.kind });
    const changed = gateOn && G.change && (ppl.length || papa) ? { who: andList(ppl.map(x => x.name).concat(F.pal ? [F.name] : [], papa ? [tok.papa] : [])), many: G.change.many, look: G.change.look } : null;
    const title = fill(allNames.length > 1 ? Q.title.replace('{Name} and the', allNames.join(', ') + ' and the') : Q.title);
    const kids = ppl.filter(x => x.kid).map(x => x.kid.id);
    // V1.21: order rules and fixed lines from the reviews
    { const fi = re => parts.findIndex(t => re.test(t));
      const moveBefore = (reA, b) => { const a = fi(reA); if (b >= 0 && a > b) parts.splice(b, 0, parts.splice(a, 1)[0]); };
      if (probK === 'storm') {   // the creatures come before the huddle; the full-up hiding place comes before the find
          moveBefore(/Lots of little creatures were hurrying about/, fi(/everyone huddled close together/));
          if (P.snug) moveBefore(/found a place that looked just right/, parts.findIndex(t => t.includes(P.snug) && !/found a place that looked just right/.test(t))); }
      if (probK === 'bean') moveBefore(/bounced right off the path/, fi(/\b[Kk]nock(ed)?\b/));   // bounce off before the knock
      if (probK === 'bean') { const w = fi(/Then she waved goodbye, and [^.]*back down/), g = fi(/gave the Cloud Giant /);   // the gifts before climbing back down
          if (w >= 0 && g > w) { const at = parts[w].search(/Then she waved goodbye, and [^.]*back down/); parts[g] += ' ' + parts[w].slice(at).trim(); parts[w] = parts[w].slice(0, at).trim(); } }
      moveBefore(/^Before (they|she|he) set off (for )?home/, fi(/set off for home|carried (them|her|him) home|went (slowly )?home|home through|Home they zoomed|climbed back (into|onto|aboard)|When it was time to go home|sailed home|flew home/));
      if (probK === 'race') {   // waiting for "Go!", not waiting in the middle of the race
          parts.forEach((t, i) => { parts[i] = t.replace(/wanted to rush ahead, but this was a job for slow and careful\. (She|He|They) /, (m, p) => `wanted to start right now, but ${p.toLowerCase()} had to wait for "Go!" ${p} `); });
          moveBefore(/wanted to start right now, but/, fi(/"Ready, steady, GO!"/)); }
      const alone = allNames.length === 1 && noF && !papa, indoor = ['castle', 'palace', 'toyshop', 'museum'].includes(placeK);
      const self = allNames.length > 1 ? ['They', 'themselves'] : pron === 'he' ? ['He', 'himself'] : ['She', 'herself'];
      const second = ({ toyshop: 'a great big rocking horse', museum: 'a big stone statue', castle: 'a heavy suit of armour', palace: 'a heavy suit of armour' })[placeK] || (/log|trunk|tree|branch/.test(tok.heavy || '') || /sea|moon|space|planet|desert|northpole|beach/.test(placeK) ? 'a big round rock' : 'a fallen log');   // V3.23: indoors, no fallen log
      const high = indoor ? null : placeK === 'jungle' ? 'peered into the tops of the palm trees' : /sea|moon|space|planet|desert|northpole|beach/.test(placeK) ? 'peered over the tops of the tallest rocks' : 'peered into the tops of the tallest trees';
      parts.forEach((t, i) => {
          t = t.replace(/\b(climbed (?:down|out)|stepped out|got off the bikes?|got off their bikes|arrived) in the (toyshop|castle|palace|museum)\b/g, '$1 at the $2')
               .replace(/\bover (an? [^,."]*?bridge) over /g, 'over $1 across ')
               .replace(/, and everything else nearby, one after another,/g, ` and ${second}, one after another,`)
               .replace(/"Don't worry," said [A-Z][a-z]+(?: and [A-Z][a-z]+)?\. (?=[A-Z][^"]*")/g, '');   // the refrain straight after makes the same promise
          if (high) t = t.replace(/looked on the very top shelves, where nobody else could reach/g, high + ', where nobody else could reach');
          if (alone) t = t.replace(/Can we join in\?/g, 'Can I join in?').replace(/Now we're right at the back!/g, "Now I'm right at the back!").replace(/Will we see you again\?/g, 'Will I see you again?');
          if (noF) t = papa ? t.replace(/(["”]) "I'm proud of you\." /g, `$1 "I'm proud of you," said ${tok.papa}. `) : t.replace(/(["”]) "I'm proud of you\." ([A-Z][a-z]+(?: and [A-Z][a-z]+)?) smiled\./g, (m, q, who) => `${q} ${who} smiled. ${self[0]} felt proud of ${self[1]}.`);   // nobody there to say it
          parts[i] = t; }); }
    // V1.00: hiding places with the right little word ("in the hollow", "under the boat"), and a short name after the first time
    { const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), seen = {};
      const tidy = (full, short, prep) => { if (!full || !short) return; const re = new RegExp('(\\bby )?' + esc(full), 'g');
          parts.forEach((t, i) => { parts[i] = t.replace(re, (m, by) => { const first = !seen[full]; seen[full] = true; return (by ? (prep || 'by') + ' ' : '') + (first ? full : short); }); }); };
      tidy(P.snug, P.snugShort, P.snugPrep); tidy(P.high, P.highShort, null);
      // (V1.76: 'got off the bike' for one child is now in the bike piece itself: {tOffBikes})
      // (V1.76: the old seatbelt fix is gone: the plane now says "Seatbelts safely buckled" for everyone)
      if (allNames.length > 1) parts.forEach((t, i) => { parts[i] = t.replace(/\b([Tt]heir) (own )?(tummy|heart|face|head|nose|mind|mouth)\b/g, (m, a, o, b) => a + ' ' + (o || '') + (b === 'tummy' ? 'tummies' : b === 'mouth' ? 'mouths' : b + 's')); });   // V1.41: tummies, mouths
      (Q.swap || []).forEach(([a, b]) => parts.forEach((t, i) => { parts[i] = t.replace(a, b); }));
      parts.forEach((t, i) => { parts[i] = t.replace(/([a-z]) with a soft bump/g, '$1, with a soft bump'); });
      if (allNames.length === 1 && F.none && !papa) {   // V1.79: a child on her own laughs by herself until someone else turns up
          const who = [P.helperShort, P.helper, keeper && keeper.name, N && tok.naughty].filter(w => w && String(w).length > 1), nm = allNames[0], self = he === 'he' ? 'himself' : 'herself'; let met = false;
          const fixR = x => x.replace(/^"Oh, [^"]+!" every(one|body) (?:laughed|giggled|sighed)\.$/, `${nm} laughed at ${self}.`).replace(/^("[^"]+") every(?:one|body) laughed\.$/, `$1 ${nm} laughed.`)
              .replace(/^(And )?Every(?:one|body) (laughed|giggled)( and laughed)?\.$/, (m, a, v, x) => `${a || ''}${nm} ${v}${x || ''}.`).replace(/^Every(?:one|body) (laughed|giggled) so much that/, `${nm} $1 so much that`)
              .replace(/, so loudly that everybody jumped and covered their ears\.$/, ', so loudly that the birds flapped up in surprise.').replace(/^"Not so loud," whispered everyone\.$/, '"WOW, wow, wow," went the echo.')
              .replace(/^(\S+) noticed that someone looked sad, and went to sit beside them\.$/, (m, w) => `${w} thought kind thoughts about everyone ${he} was trying to help, and that made ${he === 'he' ? 'him' : 'her'} feel braver.`).replace(/^"Can I help\?" (she|he) asked gently\.$/, '').replace(/^That little bit of kindness made all the difference\.$/, '').replace(/^Soon the sad face was smiling again, and everyone was helping each other\.$/, '');
          const him = he === 'he' ? 'him' : 'her', hisW = he === 'he' ? 'his' : 'her';
          const fixP = p => p
              .replace(/Everyone was ready to stop looking\. "Not yet," said (\S+?),/, `$1 was nearly ready to stop looking. "Not yet," $1 told ${self},`)
              .replace(/It was very tricky, and everyone was ready to give up\. "Not yet," said (\S+?),/, `It was very tricky, and $1 was nearly ready to give up. "Not yet," $1 told ${self},`)
              .replace(/ Everybody sighed, but \S+ wouldn't budge\./, '')
              .replace(/So they all looked one more time/, `So ${he} looked one more time`).replace(/So they tried just once more, all together,/, `So ${he} tried just once more,`)
              .replace(/"See\?" said (\S+?)\. "We're getting there!"/, `"See?" said $1. "I'm getting there!"`)
              .replace(/Everybody laughed\. "Sometimes it's good to be stubborn!"/, `${nm} laughed. "Sometimes it's good to be stubborn!"`)
              .replace(/so loudly that everyone covered their ears/, 'so loudly that the birds flapped up in surprise').replace(/Everyone listened hard, and set off/, `${nm} listened hard, and set off`)
              .replace(/"What have you got in there\?" everybody wondered\. "Just useful things," said (\S+?),/, `"Just useful things," $1 whispered to ${self},`)
              .replace(/"[^"?]+\? [^"!]+!" everyone called\. But (\S+) was busy daydreaming about a flying teapot, and didn't hear a thing, until somebody gently tapped \S+ on the shoulder\. "Oh!" said \S+?\. "Sorry\. Were you talking to me\?"/, `$1 was busy daydreaming about a flying teapot, and didn't notice a thing, until a leaf landed gently on ${hisW} nose. "Oh!" said $1. "Where was I?"`)
              .replace(/Everyone was stuck, and nobody knew what to do\. (\S+) went quiet/, `$1 was stuck, and didn't know what to do. $1 went quiet`).replace(/ "Oh, [^"]+ is daydreaming again," everyone sighed\./, '').replace(/We went right past (.*?), and nobody noticed!"/, 'I went right past $1, and never noticed!"')
              .replace(/Everyone else rushed on, but (\S+) took/, '$1 took').replace(/something everyone else had rushed right past\. "Wait!" (\S+) called\./, `something ${he} might easily have rushed right past. "Wait!" $1 said.`).replace(/Everybody came back, and laughed\. "Being slow has its uses!"/, `${nm} laughed. "Being slow has its uses!"`)
              .replace(/Everyone else wanted to hurry, but (\S+) went slowly/, '$1 went slowly')
              .replace(/"Come on, slowcoach!" called everyone else, because (\S+) had stopped, again, to look at something tiny and shiny\. "Coming!" said \S+?, and came hurrying over, and then stopped again to look at something even tinier\./, '$1 kept stopping to look at something tiny and shiny, and then stopping again to look at something even tinier.')
              .replace(/"Right," said (\S+?)\. "(?:[Aa] little mouse|Little mouse|little mouse), you go over there\. Everybody else, stand here, and nobody move until I say\." Everyone looked at each other\. "Please\?" added \S+?, a little bit late\. And everyone laughed\./, `"Right," said $1 to a little mouse. "You go over there, and don't move until I say." The little mouse looked very surprised. "Please?" added $1, a little bit late. And the little mouse laughed.`)
              .replace(/Everyone was looking all at once, in the same places, over and over\. "STOP!" said (\S+?)\. Everyone stopped\. "You look there," said \S+?\. "You look here\. And I'll look in the middle\." And because everyone had their very own place to look, it wasn't long before somebody found it:/, `$1 had been looking everywhere at once, in the same places, over and over. "STOP!" $1 told ${self}. "First there, then here, and then the middle." And because ${he} looked in each place just once, it wasn't long before ${he} found it:`)
              .replace(/"Right," said (\S+?)\. "You carry this\. You carry that\. And you walk at the front\." And with everybody carrying exactly one thing, nothing got dropped at all\./, `"Right," said $1. "This goes here. That goes there. And I'll go at the front." And with everything in its own place, nothing got dropped at all.`)
              .replace(/"Thank you," everybody said\. "And now," said (\S+?), smiling, "what do all of you think\?" Because a good leader listens, too\./, `"Good plan," $1 told ${self}, smiling. Because a good leader can lead ${self}, too.`);
          parts.forEach((t, i) => { if (met) return; if (!who.some(w => t.includes(w))) t = fixP(t); const ss = t.split(/(?<=[.!?]["”]?)\s+(?=["“A-Z])/); for (let j = 0; j < ss.length; j++) { if (who.some(w => ss[j].includes(w))) { met = true; break; } ss[j] = fixR(ss[j]); } parts[i] = ss.filter(Boolean).join(' '); }); }
      if (pid === 'storm') {   // V1.82: the helper is found at the end of the trail the story has already found
          const hi = parts.findIndex(t => /^(Then a friendly voice called out\.|Just then, .{1,60}? appeared, with a big, kind smile\.)/.test(t));
          const before = hi > 0 ? parts.slice(0, hi).join(' ') : '', foot = /footprints, hurrying away towards shelter/.test(before), light = /little light, twinkling far away/.test(before);
          if (hi > 0 && (foot || light)) { const pre = foot ? `${tok.TThey} followed the little footprints, and at the end of them,` : `${tok.TThey} followed the little light, and when ${tok.tThey} reached it,`;
              parts[hi] = parts[hi].replace(/^Then a friendly voice called out\./, pre + ' a friendly voice called out.').replace(/^Just then, (.{1,60}?) appeared, with a big, kind smile\./, (m, w) => pre + ' there was ' + w.replace(/,+\s*$/, '') + '.'); } }
      { const base = String(P.high || '').replace(/^the (very )?(top|tops) of (the )?/, ''); if (base) parts.forEach((t, i) => { parts[i] = t.replace(/\bthe foot of the (very )?top(?=[.,!?;:"\u201d]|$)/g, 'the foot of the ' + base.replace(/^the /, '')).replace(/\bthe foot of the (very )?top of (the )?/g, 'the foot of the ').replace(/\bthe foot of the treetops\b/g, 'the foot of the trees').replace(/\bthe foot of the top shelf\b/g, 'the foot of the shelves'); }); }   // V1.85: a top has no foot
      if (probK === 'oops') { const hi = parts.findIndex(t => /perched on .*, in plain sight/.test(t)); if (hi > 0 && parts.slice(0, hi).some(t => /hat wasn't (there|up there)|highest places|tall places|high places/.test(t))) parts[hi] = parts[hi].replace(/perched on [^,]*, in plain sight, where everyone had walked straight past underneath it/, 'tucked under a big leaf right beside the path, in plain sight, where everyone had walked straight past it'); }   // V1.86: never found where it was searched
      parts.forEach((t, i) => { const before = parts.slice(0, i).join(' '); parts[i] = t.replace(/\b(some )?more of the ((?:great big|tiny|big webbed|little) footprints)/g, (m, s, w) => /footprint/.test(before) ? m : w).replace(/\bsome more (tiny footprints)/g, (m, w) => /footprint/.test(before) ? m : 'some ' + w); });   // V1.89: no sequel without a first find
      parts.forEach((t, i) => { const seen = {}; parts[i] = t.replace(/\b([Aa]) little (mouse|rabbit|fish|bird|creature|moon-mouse|space-mouse|jelly-bug)\b/g, (m, a, w) => { if (seen[w]) return (a === 'A' ? 'The' : 'the') + ' little ' + w; seen[w] = 1; return m; }).replace(/\b(sitting|waiting|standing) on the river\b/g, '$1 by the river'); });   // V1.89: the second mouse is the mouse; sit by the river
      parts.forEach((t, i) => { parts[i] = t.replace(/([A-Z][\w-]* whispered, )"\s*((?:And )?[Tt]he little present was tucked[^.]*\.)\s*/g, (m, w, s) => s.replace(/^And t/, 'T') + ' And ' + w.charAt(0).toLowerCase() === '' ? m : s.replace(/^And t/, 'T') + ' ' + w + '"'); });   // V1.89: narration out of the goodnight
      parts.forEach((t, i) => { parts[i] = t.replace(/\bwas (?=(some (big|more|tiny|pretty)|more of the|tiny footprints|(great big |big webbed |little )?footprints|the best sticks)\b)/g, 'were ')   /* V2.10: plural finds */
          .replace(/\b(\S+) carried the big things, ((?:Grumble|Rumble|Bodger|Big Bertha|the giant)\b[^,]*) carried the little things/g, '$2 carried the big things, $1 carried the little things')
          .replace(/"([a-z])( little [\w-]+), you go over there/g, (m, a, w) => '"L' + w.slice(2) + ', you go over there')
          .replace(/^(.*)$/, s => /^(moon|space|planet)$/.test(placeK) ? s.replace(/picked a bunch of pretty flowers/g, 'collected a handful of pretty, sparkly moon pebbles').replace(/the flowers had gone all droopy and sleepy\./g, 'the pebbles had gone all dull and dusty.') : s); });   // V1.91: TEST 42 seams
      if (Q0.stepSense === 'sound') {   // V2.01: a find that is heard, not seen (an echo, a bell): friends and helpers listen for it
          const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), S = [Q.step, ...(Q.steps || [])].filter(Boolean).map(esc).join('|');
          parts.forEach((t, i) => { parts[i] = t
              .replace(/"Have you seen anything\?"/g, '"Have you heard anything?"').replace(/looked — and there it was: /g, 'listened — and there it was: ').replace(/"Look!" /g, '"Listen!" ')   // V4.26: the friend sighting frames listen, in a sound adventure (junior campaign loop 3).replace(/"I saw something," it said\. "Look!"/g, '"I heard something," it said. "Listen!"')   // V2.07: asking about a sound
              .replace(/snuffled along the ground with (his|her|its|their) little pointy nose\. Snuffle, snuffle, snuffle\.\.\. and there, right under \1 nose, (was|were) /g, (m, w, v) => `pricked up ${w} ears and trotted towards the sound. Snuffle, snuffle, snuffle... and there it was again, right over ${w} head: `)
              .replace(/right under (his|her|its|their) (?:little )?nose, (was|were) /g, 'right over $1 head, $2 ')
              .replace(/put (his|her|its) nose down and sniffed\. Sniff, sniff, sniff\. (She|He|It) sniffed here, and (she|he|it) sniffed there,/g, 'pricked up $1 ears and listened, very still. $2 listened here, and $3 listened there,').replace(/hurried over to look\b/g, 'hurried over to listen').replace(/peered over everything, where nobody else could see,/g, 'listened over everything, where nobody else could hear,').replace(/peeped into all the corners nobody else could get close to, and there was /g, 'crept into all the corners nobody else could get close to, and listened, and there was ')
              .replace(/looked over the top of everything, ever so quietly, and found /g, 'stood very still, ever so quietly, and listened over the top of everything, and heard ')
              .replace(new RegExp('\\b(spotted|found|saw|noticed|sniffed out|could see|discovered|spied)( just)? (' + S + ')', 'g'), 'heard$2 $3'); }); }
      if (Q0.stepSense === 'smell') {   // V4.67: a find that is smelled, not seen (the staircase's fresh paint, the compass's jam, the recipe's lemony smell): the pointing frames breathe it in, they do not look at it (launch-gate round 6, class CC)
          parts.forEach((t, i) => { parts[i] = t
              .replace(/looked — and there it was: /g, 'breathed in — and there it was: ').replace(/"Look!" /g, '"Smell that!" ')
              .replace(/looked, and there, just where/g, 'sniffed, and there, just where').replace(/looked\. And there, just where/g, 'sniffed. And there, just where')
              .replace(/hurried over to look\b/g, 'hurried over for a good sniff'); }); }
      if (Q0.ages && !Q0.ages.includes('little')) {   // V2.05: the adventure's own search makes the find; nobody else finds it twice. Before it, others point the way; after it, they spot where it goes next
          const esc = s => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), S = [Q.step, ...(Q.steps || [])].filter(Boolean).sort((a, b) => b.length - a.length).map(esc).join('|');
          const chunk = t => String(t).split(/\{[^}]+\}/).map(s => s.trim()).filter(s => s.length >= 15).sort((a, b) => b.length - a.length)[0];
          const own = [].concat(Q.start || [], Q.search || [], Q.setback || [], Q.helper || [], Q.helperFound || [], Q.solve || [], Q.papa || [], Q.strong || [], Q.fly || [], Q.hard || [], Q.refrain || []).filter(t => typeof t === 'string').map(chunk).filter(Boolean);
          const finds = (Q.search || []).filter(t => /\{step\}/.test(t)).map(t => { const a = t.split('{step}')[1] || ''; return (a.split('{')[0] || '').slice(0, 25); }).filter(s => s.length >= 6);
          const at = parts.findIndex(t => finds.some(f => new RegExp('(' + S + ')' + esc(f)).test(t)));
          const trail = /footprint|prints|tracks|trail|sparks|line of/i.test(Q.step); const vv = v => ({ heard: 'found', saw: 'found', noticed: 'found', 'could see': 'found', were: 'was', 'there were': 'there was' })[v] || v;
          const V = new RegExp('\\b(found|spotted|discovered|spied|sniffed out|could see|saw|noticed|heard|showed them|showed everyone|there was|there were|was|were|swirled all around|where to find|pointed straight to)( just)? (' + S + ')', 'g');
          if (at >= 0 && Q.setbackAfter) Q.setbackAfter.forEach(k => { const c = chunk((Q.setback || [])[k - 1] || ''), si = c ? parts.findIndex(t => t.includes(c)) : -1, a2 = parts.findIndex(t => finds.some(f => new RegExp('(' + S + ')' + esc(f)).test(t))); if (si >= 0 && si < a2) parts.splice(a2, 0, parts.splice(si, 1)[0]); });   // V2.06: a setback about the find waits until it has been found
          if (at >= 0) parts.forEach((t, i) => { if (i === at || own.some(c => t.includes(c)) || !V.test(t)) return; V.lastIndex = 0;
              parts[i] = i < at ? t.replace(/I know where to find (.*?)(,"|\."|!")/, 'I know which way to look$2').replace(/showing them just where to find /, 'showing them ').replace(V, (m, v, j) => vv(v) + ' a clue to which way to look').replace(/"So that's where it is!"(.{0,40}a clue to which way to look)/, '"So that\'s it!"$1')
                  : trail ? (/listening\.\.\. and there (was|were) /.test(t) ? t.replace(/listening\.\.\. and there (was|were) .*$/, 'listening... and somewhere up ahead, very faint, something was still on the move.') : t.replace(/I know where to find (.*?)(,"|\."|!")/, (m, s, e) => 'I can see where ' + s + ' goes next' + e).replace(V, (m, v, j, s) => (v === 'found' ? 'spotted' : v) + ' ' + s + ' again, further on, further than anyone had followed it yet').replace(/ yet in a twinkling\./, ' yet, in a twinkling.'))
                  : t.replace(/I know where to find (.*?)(,"|\."|!")/, 'I know which way it went$2').replace(V, (m, v) => vv(v) + ' a fresh little trail, leading on'); }); }   // V3.55: a real clue, not "the way to go next" (Muse)
          parts.forEach((t, i) => { if (!/a clue to which way to look|I know which way to look/.test(t)) return; parts[i] = /(special|magical|wonderful) power/.test(t) ? t.split(/(?<=[.!?]["”]?)\s+(?=["“A-Z])/).filter(x => !/a clue to which way to look|which way to look/.test(x)).join(' ') : ''; }); for (let i = parts.length - 1; i >= 0; i--) if (!parts[i]) parts.splice(i, 1);   // V3.76: no vague pointers (Muse: extinct)
      if (probK === 'bean') { const k = parts.findIndex(t => /all the way to the little cottage, and knocked/.test(t)), c = parts.findIndex(t => /path of stepping-stone clouds/.test(t)); if (k >= 0 && c > k) parts.splice(k, 0, parts.splice(c, 1)[0]); }   // V2.11: the cloud path is found before it is walked
      if (!(Q0.ages && !Q0.ages.includes('little')) && Q.step && probK !== 'trick') {   // V2.21: in the little ones' adventures too, a second finder finds "the same" thing, not a new one
          const esc = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), S = [Q.step, ...(Q.steps || [])].filter(Boolean).flatMap(x => /\{/.test(x) && x.split('{')[0].trim().length >= 12 ? [x, x.split('{')[0].trim()] : [x]).map(x => { const f = /\{/.test(x) ? fill(x) : x; return f.charAt(0).toLowerCase() + f.slice(1); }).filter((x, k, a) => a.indexOf(x) === k).sort((x, y) => y.length - x.length).map(esc).join('|');
          const V = new RegExp('\\b(found|spotted|there(?:, [a-z ]{1,20},)? (?:was|were)|where to find|showed them|I\'ve found)( just)? (' + S + ')', 'gi'); let seen = {};
          const ownS = [].concat(Q.solve || [], Q.solveStep || [], (Q.solveByStep || []).map(z => z[1]), Q.helper || [], Q.search || []).filter(z => typeof z === 'string').map(z => String(z).split(/\{[^}]+\}/).map(y => y.trim()).filter(y => y.length >= 15).sort((p1, p2) => p2.length - p1.length)[0]).filter(Boolean);
          parts.forEach((t, i) => { if (ownS.some(c => t.includes(c))) return; parts[i] = t.replace(V, (m, v, j, x) => { const key = x.toLowerCase().replace(/^(a|an|some|the) /, '').slice(0, 18); if (!seen[key]) { seen[key] = 1; return m; } const pl = /^(some|two|three) /i.test(x) || /s$/.test(x.split(',')[0].trim()); return (pl ? v.replace(/\bwas$/i, 'were') : v.replace(/\bwere$/i, 'was')) + (j || '') + ' the same ' + x.replace(/^(a|an|some|the) /i, ''); }); }); }
      if (Q.powerStep && /^(a|an) /.test(Q.powerStep)) { const ps = String(Q.powerStep); let seen = 0; parts.forEach((t, i) => { parts[i] = t.split(ps).map((x, k, arr) => k < arr.length - 1 ? x + (seen++ ? 'the same ' + ps.replace(/^(a|an) /, '') : ps) : x).join(''); }); }   // V2.16: the way shown twice is the same way
      parts.forEach((t, i) => { parts[i] = t.replace(/We went right past (.+?), and nobody noticed!/, (m, x) => { const key = x.replace(/^(a|an|some|the) /i, '').slice(0, 18); if (!parts.slice(0, i).some(p => p.includes(key))) return m; const pl = /^(some|two|three) /i.test(x) || /s$/.test(x.split(',')[0].trim()); return 'We found ' + x + ', and now I know what ' + (pl ? 'they' : 'it') + ' meant!'; }); });   // V2.42: a daydream remembers what a found clue meant, not that it was missed
      if (probK === 'storm' || probK === 'lullaby') { const sn = String(P.snug || '').toLowerCase(), alt = ['a ring of toadstools', 'an old hollow stump', 'a flat stone by the path'];   // V4.77: the replacement spots are concrete, of the same kind as the mossy log and the crunchy leaves - "a quiet little corner" was a gesture, not a place (Laurence's second lullaby reader pass)   // V2.46: with no spare spot, the place it ends up is not one already searched
          const named = parts.findIndex(t => t.toLowerCase().includes(sn.slice(0, 20))); spots.filter(x => String(x).toLowerCase().split(/\W+/).some(w => w.length > 3 && !['with', 'that', 'little', 'great', 'very', 'giant', 'tall', 'tallest', 'cosy'].includes(w) && sn.includes(w))).forEach((x, k) => { const f = String(x); parts.forEach((t, i) => { if ((named < 0 || i < named) && /(searched|searching|looking|hiding|looked)/.test(t)) parts[i] = t.split(f).join(alt[k % alt.length]); }); }); }   /* V2.48: only the searching before the place is named; the ending keeps its address */
      { const qualX = []; Object.keys(kit.worries || {}).forEach(wk => { const W = kit.worries[wk]; if (!W) return; const segX = s => String(s).split(/\{[^}]+\}/).sort((p1, p2) => p2.length - p1.length)[0] || ''; const sigX = a => (a || []).map(x => { let c = ''; try { c = segX(fill(String(x))); } catch (e) { c = ''; } if (!c || c.length < 10) c = segX(String(x)); return c; }).filter(c => c && c.length >= 10); const wobX = sigX(W.wobble), oveX = sigX(W.overcome); if (!wobX.length || !oveX.length) return; const wiX = parts.findIndex(t => wobX.some(c => t.includes(c))), oiX = parts.findIndex(t => oveX.some(c => t.includes(c))); if (wiX >= 0 && oiX >= 0 && oiX < wiX) qualX.push([wiX, oiX]); }); if (qualX.length === 1) { const x = parts.splice(qualX[0][1], 1)[0]; parts.splice(qualX[0][0], 0, x); } }   // V4.62: a worry's overcome never precedes its wobble (launch-gate round 2, class X)
      { const segOf = s => String(s).split(/\{[^}]+\}/).map(y => y.trim()).sort((a, b) => b.length - a.length)[0] || ''; const riA = parts.findIndex(t => /^Before they set off for home,/.test(t)); if (riA >= 0) { const solA = [].concat(Q.solve || []).filter(z => typeof z === 'string').map(segOf).filter(c => c && c.length >= 12), siA = parts.findIndex(t => solA.some(c => t.includes(c))); if (siA >= 0 && riA < siA) { const x = parts.splice(riA, 1)[0], siA2 = parts.findIndex(t => solA.some(c => t.includes(c))), fwA = parts.findIndex((t, j) => j > siA2 && (/^Before going home,/.test(t) || /time to say goodbye/.test(t))); parts.splice(fwA >= 0 ? fwA : siA2 + 1, 0, x); } } }   // V4.63: a "still thinking" recall belongs to the wind-down, never mid-quest (launch-gate round 3, class AL)   // V4.65: the signature is the opener alone (launch-gate round 4, class BE) - the praise recall escaped the narrower signature and landed mid-search, before the trail was even found
      if (probK === 'shadow') { const di = parts.findIndex(t => /looked at the runaway shadow for a long moment/.test(t)), fi2 = parts.findIndex(t => /waving one long arm, with nobody at the top of it/.test(t)); if (di >= 0 && fi2 >= 0 && di < fi2) { const x = parts.splice(di, 1)[0], f2 = parts.findIndex(t => /waving one long arm, with nobody at the top of it/.test(t)); parts.splice(f2 + 1, 0, x); } }   // V4.66: the shadow helper's datum describes the runaway shadow, so it may not land before the find beat that first shows the shadow standing alone - it moves to just after the find (launch-gate round 5, class BN)
      { const tiB = parts.findIndex(t => /practised the telling, all the way home/.test(t)); if (tiB >= 0) { let hiB = -1; parts.forEach((t, j) => { if (/(carried them home|carried her home|carried him home|sailed home|flew home|rode home|walked home|hurried home|went slowly home|travelled home)/.test(t)) hiB = j; }); if (hiB >= 0 && tiB < hiB) { const x = parts.splice(tiB, 1)[0]; parts.splice(hiB, 0, x); } } }   // V4.63: the telling is practised on the journey home, not before it (launch-gate round 3, class AI)
      if (probK === 'bell') { const li = parts.findIndex(t => /one particular somewhere/.test(t)); if (li >= 0) { const mv = []; for (let j = parts.length - 1; j > li; j--) if (/ringing again, high and faint/.test(parts[j])) mv.unshift(parts.splice(j, 1)[0]); if (mv.length) { const li2 = parts.findIndex(t => /one particular somewhere/.test(t)); parts.splice(li2, 0, ...mv); } } }   // V4.67: the localisation beat establishes the ringing as a rope from one particular somewhere, so a pointing beat that re-presents it as faint and newly found may not land after it - the sightings move to just before it (launch-gate round 6, class CE)
      if (probK === 'clockwork') { const riC = parts.findIndex(t => /might be walking in a great big ring/.test(t)), ciC = parts.findIndex(t => /first chaser who worked it out/.test(t)); if (riC >= 0 && ciC >= 0 && riC > ciC) { const x = parts.splice(riC, 1)[0]; parts.splice(ciC, 0, x); } }   // V4.63: the ring hypothesis precedes the circle conclusion (launch-gate round 3, class AP2)
      if (placeK === 'moon') parts.forEach((t, i) => { parts[i] = t.replace(/before moonrise/g, 'before earthrise').replace(/by moonrise/g, 'by earthrise'); });   // V4.63: no moonrise deadline on the Moon itself (launch-gate round 3, class AR)
      if (Q.step) { const sks = [Q.step, ...(Q.steps || [])].map(x => fill(x).toLowerCase().replace(/^(a|an|some|the) /, '').slice(0, 20)); parts.forEach((t, i) => { if (i && /wanted to stop/.test(t) && sks.some(sk => parts[i - 1].toLowerCase().includes(sk))) parts[i] = /^Then came the hardest part of all\./.test(t) ? t.replace(/ [^.!?]* wanted to stop\./, '') : t.replace(/, and [^.!?,]* wanted to stop\./, '.'); }); }   // V2.47: nobody wants to stop straight after a hopeful find
      parts.forEach((t, i) => { parts[i] = t.replace(/"I've found the way to go( next)?!"/g, '"This way, quick! Follow me!"'); });   // V2.57: a pointer points, it doesn't claim a find
      parts.forEach((t, i) => { parts[i] = t.replace(/\b(he|she|they|it) had found the way to go( next)?([.!])/gi, (m, w, n, e) => w + ' ' + (/they/i.test(w) ? 'were' : 'was') + ' pointing the way to go' + (n || '') + e); });   // V2.59: a redeemed naughty one, or a pet, points too
      parts.forEach((t, i) => { if (/turned out to be a big help/.test(t)) parts[i] = t.replace(/\b(?<!had )found the way to go( next)?\b/g, (m, n) => 'pointed the way to go' + (n || '')); });   // V2.61: every turned helper points (Muse, TEST 80)
      if (Q.flyAfter && typeof Q.fly === 'string') { const fc = String(Q.fly).split(/\{[^}]+\}/).map(y => y.trim()).sort((p1, p2) => p2.length - p1.length)[0], fi = parts.findIndex(t => t.includes(fc)), ai = parts.findIndex(t => new RegExp(Q.flyAfter).test(t)); if (fi >= 0 && ai > fi) parts.splice(ai, 0, parts.splice(fi, 1)[0]); }   // V2.91: nobody flies off towards a sound before it has been heard
      if (Q.papaAfter && typeof Q.papa === 'string') { const pc = String(Q.papa).split(/\{[^}]+\}/).map(y => y.trim()).sort((p1, p2) => p2.length - p1.length)[0], pi = parts.findIndex(t => t.includes(pc)), di = Math.max(...[].concat(Q.papaAfter).map(r => parts.findIndex(t => new RegExp(r).test(t)))); if (pi >= 0 && di > pi) parts.splice(di, 0, parts.splice(pi, 1)[0]); }   // V2.88: a grown-up seconds the child's plan; he does not rehearse it (Muse, annotation 4)
      if (Q.cleverUse) parts.forEach((t, i) => { parts[i] = t.replace(/\S+ thought very hard\. [\s\S]*?I've got it!" [\s\S]*?there was [^!]*!/, () => fill(Q.cleverUse)).replace(/"Let's think about this," said [\s\S]*?like a jigsaw\. "A clue!" [\s\S]*?And there was [^!]*!/, () => fill(Q.cleverUse)); });   // V2.73: in an adventure whose step is an idea, the clever child notices instead of finding (Muse, TEST 86)
      parts.forEach((t, i) => { if (/turned out to be a big help/.test(t)) parts[i] = t.replace(/"I know the way to go( next)?[.!] Follow me!"/g, '"This way, quick! Follow me!"').replace(/"I know the way to go( next)?([.!])"/g, '"This way$2"').replace(/"I know the way to go( next)?,"/g, '"This way, quick,"'); });   // V2.70: the "know the way" claim points too (Muse, TEST 85)
      { const tI = parts.findIndex(t => /^Then the (light began to thin|moon heaved itself over)\b/.test(t)), big = z => String(z).split(/\{[^}]+\}/).map(y => y.trim()).sort((p1, p2) => p2.length - p1.length)[0].slice(0, 40), solC = [].concat(Q.solve || []).filter(z => typeof z === 'string').map(big).filter(x => x.length > 12), sI = tI < 0 ? -1 : parts.findIndex((t, j) => j > tI && solC.some(c => t.includes(c)));   // V2.66: the timer is drawn last: it fires just before the helper's confirmation, or else just before the solve (Muse: a timed state keeps its budget by position)
        if (sI > tI + 1) { const hC = typeof Q.helperFound === 'string' ? big(Q.helperFound) : '', hI = hC.length > 12 ? parts.findIndex((t, j) => j > tI && j < sI && t.includes(hC)) : -1, to = hI >= 0 ? hI : sI, x = parts.splice(tI, 1)[0]; parts.splice(to - 1, 0, x); } }
      if (probK === 'shrinkgiant') { const tp = parts.findIndex(t => /round toe prints/.test(t)); parts.forEach((t, i) => { if (tp < 0 || tp > i) parts[i] = t.replace(/looked at the toe prints, and then/, 'looked at the prints, and then'); }); }   // V2.85: no toe prints are named before they have been seen
      if (probK === 'shrinkgiant') parts.forEach((t, i) => { parts[i] = t.replace(/(Toes down, heels up," said [^.]+\. ")That's [a-z ]+!/, "$1That's tiptoeing!"); });   // V2.52: the child's deduction keeps its own word, even under the sea
      if (probK === 'lullaby') { const s0 = parts.findIndex(t => /went looking for the lost notes/.test(t)), c = parts.findIndex(t => /But a lullaby needs four/.test(t)); if (s0 >= 0 && c > s0 + 1) { let dest = s0 + 1; const rc = dryFill(Q.refrain ? Q.refrain[0] : '').slice(0, 30); while (dest < c && (/knew a little song for a journey like this|sang a little song (he|she|they) knew|boastful little song/.test(parts[dest]) || (rc && parts[dest].includes(rc)))) dest++; if (dest < c) parts.splice(dest, 0, parts.splice(c, 1)[0]); } }   // V4.35: the count still comes first, but never between the refrain's introduction and the refrain itself   // V2.47 (state audit): the count comes first, so every later piece knows there is a fourth note
      if (probK === 'lullaby') { const ci = parts.findIndex(t => /But a lullaby needs four/.test(t)), ii = parts.findIndex(t => /Three notes were safe and warm/.test(t)), ri = parts.findIndex(t => /"La, laa, laaa/.test(t)); if (ci >= 0 && ii >= 0 && ri >= 0 && ii < ci) { const intro = parts.splice(ii, 1)[0], rj = parts.findIndex(t => /"La, laa, laaa/.test(t)), ref = parts.splice(rj, 1)[0], ck = parts.findIndex(t => /But a lullaby needs four/.test(t)); parts.splice(ck + 1, 0, intro, ref); } }   // V4.76: the refrain is introduced at its occasion (Laurence's lullaby reader pass, the museum's refrain-timing principle): the telling's own introduction (the three notes hummed together, as the Bird sang them) and the first appearance move to just after the count - the three notes are found, the fourth is known missing, and only then is the song for finding it sung. Composition still places the pair after the start; this pass re-seats them, as the count pass above re-seats the count. A no-op if the count is absent. The first appearance is found by its sung words, not by dryFill: who hums it varies with the cast ("The friends hummed softly to themselves" when a character hero rides along), so a filled template's opening words cannot be trusted to find it - the first dense draw caught exactly that, in every story with Sir Bramble aboard
      if (parts.some(t => /was always a hero/.test(t))) parts.forEach((t, i) => { parts[i] = t.replace(/ [A-Z][\w' ]{0,20} was a hero, as always\./g, ''); });   // V1.90: the hero line once
      { const end = parts.findIndex(t => /no more footprints at all/.test(t)); if (end >= 0) for (let i = end + 1; i < parts.length; i++) parts[i] = parts[i].replace(/tiptoed after the tiny footprints/g, 'tiptoed towards the sound').replace(/followed the tiny footprints/g, 'followed the sound'); }   // V1.83: a trail that has ended is not followed
      parts.forEach((t, i) => { parts[i] = t.replace(/\bTheir voice was small, but it was there\b/g, 'Their voices were small, but they were there').replace(/\b(smile|grin)([^.]*?), (appeared|came along|came by),? with (?:a big, kind smile|a smile|a big smile)\./g, '$1$2, $3.'); });   // V1.87: two voices; one smile
      parts.forEach((t, i) => { parts[i] = t.replace(/\bwere a bit of an? (worrier|chatterbox|slowcoach|daydreamer|show-off)\b/g, (m, w) => 'were ' + (/x$|ch$/.test(w) ? w + 'es' : w + 's')); });   // V1.84: two worriers, not one
      { const fl = parts.findIndex(t => /went flump/.test(t)); parts.forEach((t, i) => { if (fl < 0 || i < fl) parts[i] = t.replace(/\bamong the fallen\b/g, 'among the spare'); }); }   // V1.84: nothing has fallen before the den falls
      if (!parts.some(t => /went flump/.test(t))) parts.forEach((t, i) => { parts[i] = t.replace(/\bamong the fallen\b/g, 'among the spare'); });   // V1.79: nothing has fallen unless the den fell
      if (parts.some(t => /Above, the northern lights danced/.test(t))) parts.forEach((t, i) => { parts[i] = t.replace(/ In the sky, the northern lights danced in ribbons of green and pink\./, ''); });   // V1.79: the lights once
      { let idea = 0, laugh = 0; parts.forEach((t, i) => { parts[i] = t.replace(/\bhad an idea\b/g, m => idea++ ? 'thought of something' : m).replace(/\b(Every(?:one|body)) laughed\b/g, (m, w) => laugh++ ? w + ' giggled' : m); }); }   // V1.78: the same moment only once
      if (placeK === 'sea' && !F.none && !/fish|mermaid|dolphin|octopus|turtle|crab|whale|seahorse|seal|duck|frog|shark/i.test(String(F.petKind || F.charType || friendK || '') + ' ' + (F.kind || ''))) {   // V1.17: a friend who can't breathe underwater gets a bubble
          let bi = parts.findIndex(t => /began to talk/.test(t)); if (bi < 0) bi = parts.findIndex(t => /under the sea/.test(t));
          if (bi >= 0 && !/bubble popped round/.test(parts.join(' '))) parts[bi] += ` And a shiny bubble popped round ${F.name}'s nose, so that ${fhe ? 'he' : 'she'} could breathe underwater too.`; }
      if (placeK === 'sea') { const ai0 = parts.findIndex(t => /under the sea|under the waves/i.test(t)), ai1 = parts.findIndex((t, i) => i >= ai0 && /\b(climbed|swam|stepped) out\b/.test(t)), ai = ai1 >= 0 ? ai1 : ai0;   /* V1.72: the bubble arrives when they climb out */ if (ai >= 0 && !/everyone they met/.test(parts.join(' '))) parts[ai] += (!group && noF && !papa) ? ' Then, pop! A shiny magic bubble popped round ' + tok.Name + ', so that ' + tok.he + ' could breathe as easily as a fish.' : (/merfolk|mermaid|merman|underwater/.test(parts.join(' ')) ? '' : ' Then, pop! A shiny magic bubble popped round each of them, so that they could breathe as easily as fish.'); }   // V1.74: one version of the bubble line, and none for merfolk   // V1.27
      { const seen = {}; [/something is (still )?missing/i, /fork in the path/i].forEach((re, r) => { for (let i = 0; i < parts.length; i++) if (re.test(parts[i])) { if (seen[r]) { parts.splice(i, 1); i--; } else seen[r] = true; } }); }   // V1.17: one of each
      parts.forEach((t, i) => { parts[i] = t.replace(/\bwere a ((?:\w+ )?)child\b/g, 'were $1children'); });   // V1.24
      parts.forEach((t, i) => { parts[i] = t.replace(/\bstepped out on the river\b/g, 'stepped out on the riverbank').replace(/\b(got off their bikes?|got off|climbed out|stepped off) on the river\b/g, '$1 beside the river').replace(/\b((?:Mr |Mrs |Sir |Captain )?[A-Z][a-z]+) and ((?:Mr |Mrs |Sir |Captain )?[A-Z][a-z]+) and ((?:Mr |Mrs |Sir |Captain )?[A-Z][a-z]+)\b/g, '$1, $2 and $3'); });   // V1.19
      parts.forEach((t, i) => { parts[i] = t.replace(/\b(landed|stopped|came gently down|came down) in the (toyshop|castle|palace|museum|bakery|library)\b/g, '$1 outside the $2').replace(/\bclimbed out in the\b/g, 'climbed out at the'); });   // V1.16
      const homeAt = parts.findIndex((t, i) => i > 2 && /set off for home|time to go home|Home at last|all the way home|went home|back home|carried (her|him|them) home/.test(t));   // V1.69: home is always home, so the swaps stop here
      ((kit.placeSwap || {})[placeK] || []).filter(([a]) => !(Q0.keep && new RegExp('\\b' + Q0.keep + '\\b', 'i').test(String(a)))).forEach(([a, b]) => parts.forEach((t, i) => { if (homeAt >= 0 && i >= homeAt && /tiptoe|flew|fly|flying|swoop|float|climb/i.test(String(a))) return; if (probK === 'shrinkgiant' && /tiptoe/i.test(String(a))) return;   /* V2.63: the Giant keeps the whole tiptoe family, even under the sea */ parts[i] = t.replace(a, b.replace(/\{(\w+)\}/g, (m, x) => tok[x] != null ? tok[x] : m)); })); }
    if (probK === 'crown' && /crown of flowers/.test(parts.join(' '))) parts.forEach((p, i) => { parts[i] = p.replace('"With a feather on top, and the right way round!"', '"A cosy nest tonight, upside down!"'); });   // V1.68: the twist matches the ending
    if (placeK === 'beach') parts.forEach((p, i) => { parts[i] = p.replace('over the rooftops and into the evening sky', 'over the rooftops and into the sky').replace("didn't play a single trick for the rest of the evening", "didn't play a single trick for the rest of the day").replace('"I shared tonight,"', '"I shared today,"').replace(/"What a night," ([A-Z][\w' ]*?) yawned\./, '"What a great day," said $1.'); if (/being kind and fair to/.test(parts[i])) parts[i] = parts[i].replace(/, all evening\./, ', all day.'); });   // V4.85: the beach fit for the mid-story evening phrases (Laurence's ruling: today, every time, at the beach) - the broom sets off into a daytime sky, the won-over fox minds his tricks for the rest of the day, the goblin is kind and fair all day, and the sharing closer shares today. The pieces themselves are shared with every other place and keep their evening there; class 104 guards these shapes at the beach   // V4.86: the bedtime summing-up follows the story's clock too (Laurence's second pass) - at the beach it names the day ("What a great day," said the hero the rotation chose - a hero, not always the same one), where the shared ending yawns "What a night"; evening stories elsewhere keep their night
    parts.forEach((p, i) => { parts[i] = p.replace(/\bthe (bottom|foot) of the (very )?top of /g, 'the foot of '); });
    if (transK === 'bike' && tok.theBikes === 'the bikes') parts.forEach((p, i) => { parts[i] = p.replace('Then the chain came off with a clatter and a clank, and the bike wobbled to a stop.', 'Then one of the chains came off with a clatter and a clank, and that bike wobbled to a stop.').replace(/but the bike went slower, and slower, until it stopped\. So (.+?) got off and pushed it, step by step/, 'but the bikes went slower, and slower, until they stopped. So $1 got off and pushed them, step by step'); });   // V1.73: two bikes
    if (!group && noF && papa) parts.forEach((p, i) => { parts[i] = p.replace(/\beverybody helped (\S+) back up\b/g, tok.Name + ' helped $1 back up').replace(/\bwhile everybody else fixed them in place\b/g, 'while ' + tok.Name + ' fixed them in place'); });
    if (probK === 'treasure' && placeK === 'sea') parts.forEach((p, i) => { parts[i] = p.replace(/\ba sunken treasure chest\b/g, 'an old sunken ship'); });   // V1.74: only one treasure chest in a treasure hunt   // V1.73: only one child there to help   // V1.66: never 'the bottom of the top of'

    // V3.31 (Muse, Wolfy review): the ending fits the hero's home, says goodnight to a friend, and doesn't repeat itself
    { const hi = segs.findIndex(x => /^helper\./.test(x)), hn = P.helperShort || P.helper, hm = P.hshe === 'he';   // V3.44: no invented mouse; the helper stands in once met, otherwise the beat is skipped (Muse)
      for (let i = parts.length - 1; i >= 0; i--) if (/[\u0001-\u0004]/.test(parts[i])) {
        if (hn && hi >= 0 && hi < i) parts[i] = parts[i].replace(/(^|[.!?] |")\u0001/g, (m, a) => a + cap(hn)).replace(/\u0001/g, hn).replace(/\u0002/g, hm ? 'his' : 'her').replace(/\u0003/g, hm ? 'him' : 'her').replace(/\u0004/g, hm ? 'he' : 'she');
        else { parts.splice(i, 1); segs.splice(i, 1); } } }
    { let seenHome = false; for (let i = 0; i < parts.length; i++) if (/^Back home\b/.test(parts[i])) { if (seenHome) parts[i] = parts[i].replace(/^Back home,? (\w)/, (m, c) => c.toUpperCase()); seenHome = true; } }   // V3.37: "Back home," once only
    for (let i = 1; i < parts.length; i++) parts[i] = parts[i].replace(/When ([^,]+?) tripped and bumped (his|her|their) knee, (.+?) was there in a flash, and stayed close until \1 felt better\./, (m, who, hs, nm) => parts.slice(0, i).some(p => p.includes(who + ' tripped')) ? `${nm} hadn't forgotten ${who}'s tumble earlier, and stayed close by, just in case.` : m);   // V3.42: nobody trips twice (Muse)
    if (parts.length) parts[parts.length - 1] = parts[parts.length - 1].replace(/\b(Goodnight|Good night|Night night), ([^.!]+)[.!] Sweet dreams\.\s*$/, 'Sweet dreams, $2. $1.');   // V3.37: the goodnight comes last
    { const qi = parts.findIndex(p => /Then everything was quiet\./.test(p)); if (qi >= 0) for (let i = qi + 1; i < parts.length; i++) parts[i] = parts[i].replace(/\s*Everything was quiet\./, ''); }
    const lastPlain = () => { let j = parts.length - 2; while (j > 0 && /^🤔/.test(parts[j])) j--; return j; };   // never inside a question for the listener
    { const HOME = /^(Home at last|Back home|Outside the window|That night|When [^.]* got home|[A-Z][^.]* tiptoed into the (?:cosy|little) house)/, tw = T && T.label ? String(T.label).toLowerCase().split(/\s+/).pop() : '', hi = tw ? parts.findIndex(p => /^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(p) && p.toLowerCase().includes(tw) && !HOME.test(p) && !/^Then the (light began to thin|moon heaved itself over)\b/.test(p)) : -1;   // V4.27: the comet/clockwork timer setback ('Then the light began to thin over the toy train's bridge... spend the night away from home') matches the journey-home shape and was dragged to just before the goodnight (junior campaign loop 4, S12) - a timer is never the journey home (Muse takeover)
      if (hi >= 0) { const [pp] = parts.splice(hi, 1); const lv72 = parts[hi] && /said goodnight, and set off (home to|for home)/.test(parts[hi]) ? parts.splice(hi, 1)[0] : null; let ei = parts.findIndex((p, k) => k >= Math.floor(parts.length / 2) && (HOME.test(p) || /whispered the special words|big, slow breath|count the stars|Listen to the quiet/.test(p))); if (ei < 0) ei = parts.length - 1; if (lv72) parts.splice(ei, 0, pp, lv72); else parts.splice(ei, 0, pp); } }   // V3.67/V3.68: the journey home comes after everything at the place   // V4.13: but before the wind-down beats (the sleepy lines and the join-in whisper) - assembly put those after the journey home, and this move used to leapfrog them, asserting bedtime at the place (Muse takeover, Step 4 loop 2)   // V4.72: a companion's going-home paragraph stands immediately after the journey home (the ending's deferral put it there), so it rides along with this move - otherwise the move strands it before the journey it follows (the boat home, whose paragraph this pass always lifts)
    { const ARR = /^(Home at last|Back home|When [^.]* got home|[A-Z][^.]* tiptoed into the (?:cosy|little) house)/; for (let i = 0; i < parts.length - 1; i++) if (/^(Back home, |Outside the window, )/.test(parts[i]) && parts.slice(i + 1).some(p => ARR.test(p))) { const L0 = parts.length - 1; if (i < L0 && ARR.test(parts[L0]) && parts.slice(i + 1, L0).every(p => !ARR.test(p))) { const x = cap(parts[i].replace(/^Back home, /, '')), f0 = parts[L0], k0 = f0.search(/[.!?] [A-Z]/); parts.splice(i, 1); const L1 = parts.length - 1; parts[L1] = k0 > 0 && !/asleep|Sweet dreams|Goodnight/.test(f0.slice(0, k0 + 1)) ? f0.slice(0, k0 + 2) + x + ' ' + f0.slice(k0 + 2) : x + ' ' + f0; i--; } else parts[i] = cap(parts[i].replace(/^Back home, /, '')); } }   /* V3.85: the home touch comes after arriving home (Muse) */   // V3.75: one arrival home (Muse: extinct duplicate home), just before the first moment at home (Muse: ending order)
    if (!(chs.length && ppl.length)) { const W = /^(That evening|That night), [^.]*?\b(didn't ask for the television|put a few toys back|put all the toys back|smiled a sleepy smile)/; for (let i = parts.length - 2; i > 2; i--) if (W.test(parts[i])) { let x = parts.splice(i, 1)[0]; { const home = names.filter(nm => ppl.some(q => q.name === nm)); if (home.length && home.length < names.length) x = x.split(andList(names)).join(andList(home)).replace(/\bthey snuggled down\b/, (home.length > 1 ? 'they' : (ppl[0].pron === 'he' ? 'he' : 'she')) + ' snuggled down'); }   /* a storybook hero has gone home to their own bed */ const ai = parts.findIndex((p, k) => k >= Math.floor(parts.length / 2) && /^(Home at last|Back home|When [^.]* got home|[A-Z][^.]* tiptoed into the (?:cosy|little) house)/.test(p)); if (ai >= 0 && ai < parts.length - 1) parts.splice(ai + 1, 0, x); else { const L0 = parts.length - 1, f0 = parts[L0], k0 = f0.search(/[.!?] [A-Z]/); if (k0 > 0 && !/asleep|Sweet dreams|closed (his|her|their) eyes/.test(f0.slice(0, k0 + 1))) parts[L0] = f0.slice(0, k0 + 2) + x + ' ' + f0.slice(k0 + 2); else parts.splice(L0, 0, x); } break; } }   /* after arriving home; if arriving home is the last paragraph, inside it, before bed */   /* V3.65/V3.71: a worry's own ending goes just before the last goodnight, after arriving home; never an adventure's start (Muse) */
    { const bi2 = parts.findIndex(p => /went back indoors/.test(p)); if (bi2 >= 0) parts.forEach((p, i) => { if (i > bi2) parts[i] = p.replace(/^Home at last\. /, '').replace(/^Back home in [^,]+, /, '').replace(/^Back home, /, '').replace(/^When [^.]* got home, /, ''); }); }   // V4.05/V4.06: already indoors, so no second arrival home in any wording (garden class killed)
    if (papa && !/staying at home tonight/.test(parts.join(' '))) { const pn2 = cap(String(papa.name).trim()), esc2 = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), talks2 = !F.none && F.name && (F.pal || parts.some(p => p.includes(F.name) && (/began to talk/.test(p) || new RegExp('(said|asked|whispered|hooted|replied) ' + esc2(F.name) + '\\b').test(p) || new RegExp(esc2(F.name) + ' (said|asked|whispered|hooted|replied)\\b').test(p)))), party2 = (tok.Name || names[0]) + ' and ' + pn2 + (talks2 ? ' and ' + F.name : ''); parts.forEach((p, i) => { parts[i] = p.replace(/"Goodnight," they said, and they went/g, `"Goodnight," said ${party2}, and they went`); }); }   // V4.06: the grown-up who came along is named in the helper goodnight, not hidden in "they" (Muse takeover)
    // V4.07: the grown-up who came along says goodnight at the bed too, even when a farewell line near the end already named him (Muse takeover)
    if (papa && parts.length > 2) { const pn = cap(String(papa.name).trim()); if (pn && parts.slice(0, -1).some(p => p.includes(pn)) && !parts[parts.length - 1].includes(pn) && !parts.slice(-3).some(p => p.includes(pn + ' gave'))) { const hug = heroKindOf(sh) === 'animal' ? `${pn} gave ${tok.Name || names[0]} a gentle goodnight pat.` : `${pn} put ${tok.Name || names[0]} to bed, and gave ${names.length > 1 ? 'them' : members[0] && members[0].pron === 'he' ? 'him' : 'her'} a goodnight cuddle.`, L0 = parts.length - 1; let f0 = parts[L0]; const k0 = f0.search(/[.!?] [A-Z]/), homeB = parts.slice(Math.floor(L0 / 2), L0).some(x => /\b(Back home|Home at last|got home)\b/.test(x)) || !/^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(parts[L0 - 1] || '');   /* V3.76: 'Back home' only straight after the journey home (Muse) */ const bedM122 = f0.match(/jumped into [^.]*\./); if (bedM122) parts[L0] = f0.slice(0, bedM122.index + bedM122[0].length) + ' ' + hug + f0.slice(bedM122.index + bedM122[0].length);   // V4.122: the bed jumped into may be a camp or a van bed tonight - the cuddle still stands after the routine   // V4.114 (Laurence's alien shaping): where the close carries the homecoming routine - home, tired, teeth, jumped into bed - the cuddle stands in bed, after the routine, never between arriving home and brushing teeth
        else if (k0 > 0 && !/asleep|Sweet dreams|Goodnight|closed (his|her|their) eyes/.test(f0.slice(0, k0 + 1))) parts[L0] = f0.slice(0, k0 + 2) + hug + ' ' + f0.slice(k0 + 2); else { f0 = f0.replace(/^(Home at last|Back home),? (and )?/, ''); parts[L0] = (homeB ? '' : 'Back home, ') + hug + ' ' + cap(f0); } } }   // V3.41: and a way home (Muse)   // V3.39: the grown-up says goodnight too (Muse)
    { const comp = (F.none ? [] : [F.name]).filter(Boolean), nm = tok.Name;   // V3.43/V3.45: the friend arrives too, whatever the first move (Muse)   // V4.91 (class A): the grown-up is no longer in this list - the insertion it fed (", with Papa close behind,") was a presence clause, and the class is killed engine-wide: he does his beats, or is not mentioned
      if (comp.length && nm) { const lastIntro = Math.max(...comp.map(c => parts.findIndex(p => p.includes(c))));
        if (lastIntro >= 0) for (let i = lastIntro + 1; i < Math.min(parts.length, lastIntro + 5); i++) { const re = new RegExp('^(One evening, )?' + nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' (found(?= (?:himself|herself|themselves|itself|a|an|the) )|went|arrived|followed|slid|landed|flew|sailed|rode|climbed|drove|zoomed|whizzed|hopped|set off|stepped|floated|bounced|tumbled|swam|rowed|chugged)\\b');
          if (re.test(parts[i])) { const miss = comp.filter(c => !parts[i].includes(c)); if (miss.length && !/\b(they|together|everyone)\b/i.test(parts[i].split(/[.!?]/)[0])) parts[i] = parts[i].replace(re, (m, a, v) => `${a || ''}${nm}, with ${andList(miss)} close behind, ${v}`); break; } } } }
    if (F.pal && parts.length > 2 && !parts.slice(-2).some(p => p.includes(F.name))) parts[lastPlain()] += ` ${F.name} waved goodnight, and hurried home to ${F.pron === 'he' ? 'his' : 'her'} own bed.`;
    parts.forEach((p, i) => { parts[i] = p.replace(/ And (she|he|they) undid every bit of the mischief (she|he|they) had made\./, (m, a, b) => / colours faded/.test(parts.slice(0, i).join(' ')) ? ` And ${a} undid every bit of the mischief ${b} had made, and all the colours came flooding back.` : m)   // V3.51: say what was put right (Muse)
        .replace(/("Goodnight," they said, and they went slowly home[^.]*\.) ([A-Z]\w+ waved goodbye too[^.]*\.)/, '$2 $1'); });
    parts.forEach((p, i) => { const m = p.match(/ ([A-Z]\w+) waved goodbye too, ([^.]*\.)/); if (!m) return; const ss = p.replace(m[0], '').split(/(?<=[.!?]"?)\s+(?=["A-Z])/), k = ss.findIndex(x => /\b(set off for|went (slowly )?home|went back indoors|set off home)\b/.test(x)); if (k < 0) return; ss.splice(k, 0, `${m[1]} waved goodbye, ${m[2]}`); parts[i] = ss.join(' '); });   // V3.51/V3.54: the goodbye comes before setting off, as a whole sentence (Muse)   // V4.08: "went back indoors" counts as the setting-off sentence too - indoors is an arrival, so a wave after it is just as late (Muse takeover)
    if (partySize() > 1 && H && H.home) parts.forEach((p, i) => { parts[i] = p.split(`home to ${H.home}`).join('home').split(`set off for ${H.home}`).join('set off for home'); });   // V3.54: only the hero lives there (Muse)
    if (papa) { const pn = cap(String(papa.name).trim()); parts.forEach((p, i) => { parts[i] = p.split(pn + ' arrived with').join(pn + ' came over with'); }); }   // V3.54: the grown-up is already there (Muse)
    { const li = parts.length - 1; if (li > 0) parts[li] = parts[li].replace(/ Night night, ([^.]+)\.$/, ' Sweet dreams, $1. Goodnight.').replace(/(Sweet dreams, [^.]+\.)$/, '$1 Goodnight.'); }   // V3.54: the goodnight is the very last word (Muse)
    { const T0 = i => parts.slice(0, i).join(' '); parts.forEach((p, i) => { if (/As the sky grew dusky, it lit up with fireworks:/.test(p) && /firework/i.test(T0(i))) parts[i] = p.replace('As the sky grew dusky, it lit up with fireworks:', 'And still the fireworks went on:'); }); }   // V3.55: time only goes forwards (Muse) // V4.17: the continuation wording may only replace the opening when fireworks were actually mentioned before - a darkness mention (the dark worry) is not fireworks, and the rewrite otherwise presupposed an unbegun display (Phase 3, random round 1)
    if (heroKindOf(sh) && H && H.home && names.length === 1) parts.forEach((p, i) => { parts[i] = p.split('in the cupboard under the stairs').join('in a corner of ' + String(H.home).replace(/^an? /, 'the ')); });   // V3.55: back where the hero lives (Muse)
    if (seasonK === 'bonfire') parts.forEach((p, i) => { parts[i] = p.replace(/a beautiful rainbow appeared over /, 'a beautiful rainbow appeared in the last of the evening light, over '); });
    if (SE && ['bonfire', 'halloween', 'christmas'].includes(seasonK)) parts.forEach((p, i) => { parts[i] = p.replace(/^One evening, /, 'Tonight, ').replace(/^One night, /, 'Tonight, '); });   // V4.27: a fixed-night occasion opening has already named this night - the hero's arrival may not drift back to a vague 'One evening' (Laurence's reader feedback, 2026-12-07; state check class 37)
    if (P.helper) { const hn = String(P.helperShort || P.helper); parts.forEach((p, i) => { if (i && parts.slice(0, i).join(' ').includes(hn)) parts[i] = p.split(hn + ' came along, and ').join(hn + ' '); }); }   // V3.55: the helper is already there (Muse)
    { const hn = P.helper ? String(P.helperShort || P.helper) : '';   // V3.55/V3.59: a together solve names each one's job; the helper only once met (Muse)
      const jobsAt = i => { const cast = names.slice().concat(papa ? [cap(String(papa.name).trim())] : [], F.none ? [] : [F.name]).concat(hn && parts.slice(0, i).join(' ').includes(hn) ? [hn] : []).filter((x, k, a) => x && a.indexOf(x) === k).slice(0, 3);
          return cast.length >= 3 ? `${cast[0]} held, ${cast[1]} pushed, and ${cast[2]} turned` : cast.length === 2 ? `${cast[0]} held, and ${cast[1]} pushed` : ''; };
      parts.forEach((p, i) => { const jobs = jobsAt(i); if (!jobs) return; parts[i] = p.replace(/So they counted, one, two, three, and all tried together, all at once, and the tricky part gave way at last\./, `So they counted, one, two, three, and all together: ${jobs}. Click! The tricky part gave way at last.`)
          .replace(/So for the third try, everybody helped\./, `So for the third try, they all helped: ${jobs.replace('held', 'held steady').replace('pushed', 'reached up').replace('turned', 'gave the last little push')}.`); }); }
    if (names.length > 1) parts.forEach((p, i) => { parts[i] = p.replace(/scooped them up and carried them on (his|her) shoulders/, 'gave them a piggyback, one at a time'); });   // V3.60: two on one pair of shoulders (Muse)
    parts.forEach((p, i) => { parts[i] = p.replace(/\b([A-Z][a-z]+) and ([A-Z][a-z]+) turned into little knights and princesses\b/, (m, x, y) => { const pr = n => ((ppl.find(q => q.name === n) || {}).pron); const t = n => pr(n) === 'he' ? 'a little knight' : 'a little princess'; return t(x) === t(y) ? `${x} and ${y} turned into ${t(x) === 'a little knight' ? 'little knights' : 'little princesses'}` : `${x} turned into ${t(x)}, and ${y} into ${t(y)}`; }); });   // V3.60: each one what they are (Muse)
    parts.forEach((p, i) => { parts[i] = p.replace(/\bon their mitten\b/g, 'on their mittens'); });   // V3.61
    parts.forEach((p, i) => { parts[i] = p.replace(/\b([A-Z][a-z]+) and ([A-Z][a-z]+)'s (elbow|arm|leg|hand|foot|shoulder)\b/g, '$1 and $2\'s $3s'); });   // V4.15: two children do not share one elbow (Step 6 loop 1)
    // V4.91 (class A): the V3.61 journey insertion (", with {papa} close behind,") is deleted with the rest of the grown-up's presence clauses - a grown-up who is following is not looking after anyone (Laurence's fourth Treasure Hunt pass), and his presence on the journey is carried by his introduction, his beats and the party's own verbs, never by a trailing clause
    if (P.helper && P.helperShort && P.helper !== P.helperShort) { const full = String(P.helper), sh = String(P.helperShort), T0 = parts.join('\n'), a0 = T0.replace(/"[^"]*"/g, m => ' '.repeat(m.length)).replace(/had planned a trip to [^.\n]*\./g, m => ' '.repeat(m.length)).replace(/[^.\n]*had said (he|she) would (show [^.\n]*how to do it|be watching for [^.\n]*)\./g, m => ' '.repeat(m.length))   // V4.111: the trick's premise names the promised guide on the same ground as the den's, so the introduction stays in the seed.indexOf(sh), b0 = T0.indexOf(full);   // V3.68: the helper is introduced the first time they are named (Muse)   // V4.77: the lullaby's planned trip names the helper as another friend on purpose (Laurence's second reader pass) - a naming by design, not an accidental first mention, so that sentence is blanked for this search like speech, and her introduction stays in her seed where it belongs   // V4.92: the den's premise names the promised teacher on the same ground (Laurence's design: the guide had said he would show them how to do it) - that sentence is blanked too, so the guide's introduction stays in his seed, and the premise keeps the short name the design's sentence carries
      if (a0 >= 0 && b0 > a0) { let done = false; const T1 = T0.slice(0, a0) + full + T0.slice(a0 + sh.length), b1 = T1.indexOf(full, a0 + full.length); const T2 = b1 >= 0 ? T1.slice(0, b1) + sh + T1.slice(b1 + full.length) : T1; const np = T2.split('\n'); if (np.length === parts.length) np.forEach((p, i) => { parts[i] = p; }); } }
    if (probK === 'bean' && /elephant|giant|bear|bison|hippo|whale|Giant/i.test(String(P.helper))) parts.forEach((p, i) => { parts[i] = p.replace(/was standing at the bottom of the beanstalk, and called up to them\./, 'was standing at the bottom of the beanstalk, much too big to climb it, and called up to them.').replace(/"I climbed up once, years ago,"/, '"I tried to climb it once, years ago, but I was much too big,"'); });   // V3.71: a big helper does not climb (Muse)
    if (P.helperShort) { const hs = String(P.helperShort), hf = String(P.helper || hs), fi = parts.findIndex(p => p.includes(hs)); if (fi > 0 && (parts[fi].startsWith(hs) || parts[fi].startsWith(hf))) { const p0 = parts[fi], sen = (p0.split(/(?<=[.!?]["”]?)\s+/).find(x => x.includes(hs)) || ''); if (!/\b(came|come|along|arrived|hurried|appeared|waiting|was standing|lived|met|popped|flew down|waddled|swam up|scuttled|trotted|wandered|bustled|said hello|called out|was there)\b/.test(sen)) { const k = p0.indexOf(hf); parts[fi] = k < 0 ? 'Just then, along came ' + hf + '. ' + p0 : 'Just then, along came ' + hf + '. ' + p0.slice(0, k) + hs + p0.slice(k + hf.length + (p0.charAt(k + hf.length) === ',' && hf.includes(',') ? 1 : 0)); } } }   // V3.76: nobody appears without arriving (Muse: no bare helpers)
    powerPlan.forEach(q => { const PWRE = { fly: /\b(flew|floated|flying|fly)\b/, strong: /super strength|super strong|as easily as|lifted/, fast: /\b(zoom|zoomed|whoosh|fast as)\b/i, magic: /\bmagic\b/, invisible: /invisible|vanished/, singing: /\b(sang|singing)\b/, animals: /\btalk/, clever: /clever/, brave: /brave/, water: /underwater|swam/ }[q.key], hT = fill(forWho(kit.powers[q.key].have, q.who)), rest = parts.join(' ').replace(hT, ''); if (segs.some(x => x.startsWith('puse.' + q.key)) && !(q.key === 'fly' && placeK === 'sea')) return;   // V4.14: a used power keeps its intro (Step 5 loop 1)
        if (segs.some(x => /^puse\./.test(x)) && (!PWRE || PWRE.test(rest)) && !(q.key === 'fly' && placeK === 'sea')) return; const h = fill(forWho(kit.powers[q.key].have, q.who)); parts.forEach((t, i) => { if (t.includes(h)) parts[i] = t.replace(h, '').replace(/\s{2,}/g, ' ').trim(); }); }); for (let i = parts.length - 1; i >= 0; i--) if (!parts[i]) parts.splice(i, 1);   // V3.85: a power that was not used is not introduced (Muse)
    /* V3.96: the old naming pass is gone; one pass, below */
    parts.forEach((t, i) => { parts[i] = t.replace(/,? (and floated gently back down )?to tell everyone\b/g, (m, f) => f ? ' and floated gently back down' : ''); });   // V3.81: nobody to tell (Muse)
    if (P.helperShort && segs.includes('there.seed')) { const h = String(P.helperShort).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const R = [[new RegExp('Just then, ' + h + ' came along, with a big, kind smile\\.'), P.helperShort + ' gave a big, kind smile.'], [new RegExp('Just then, ' + h + ' came along, and stopped, and listened\\.'), P.helperShort + ' stopped, and listened.'],
        [new RegExp('Just then, ' + h + ' came (along|by)\\. '), P.helperShort + ' smiled. '], [new RegExp(h + ' came to sit beside '), P.helperShort + ' sat down beside '], [new RegExp(h + ' came along with a little spade\\.'), P.helperShort + ' went off and came back with a little spade.'],
        [new RegExp(h + ' came along, and listened too\\.'), P.helperShort + ' listened too.'], [new RegExp(h + ' came along, and smiled\\.'), P.helperShort + ' smiled.'], [new RegExp('(^|\\. )' + h + ' came along\\. '), '$1' + P.helperShort + ' smiled. '],
        [new RegExp(h + ' came to see what (all )?the (bustle|fuss) was about\\. '), P.helperShort + ' took a good look. '], [new RegExp(h + ' came by, carrying a jar\\.'), P.helperShort + ' went off and came back with a jar.'], [new RegExp('And (he|she) set down the jar (he|she) was carrying\\.'), 'And $1 set down the jar $2 had brought.'],
        [new RegExp('Just then, along came ' + h + '\\. '), P.helperShort + ' smiled. '], [new RegExp(h + ' came hurrying over\\. '), P.helperShort + ' smiled. '], [new RegExp('Just then, ' + h + '(, [^.]*?)? stopped, and listened\\.'), P.helperShort + ' stopped, and listened.']];
      parts.forEach((t, i) => { if (/^Nearby lived /.test(t)) return; let x = t; R.forEach(([a, b]) => { x = x.replace(a, b); }); parts[i] = x.replace(/^([a-z])/, m => m.toUpperCase()); }); }   // V4.01: the helper comes along from the start, so never appears suddenly with the answer (Laurence)
    if (/Spider/.test(names.join(' '))) parts.forEach((t, i) => { parts[i] = t.replace(/tucked (his|her) nose under (his|her) tail/g, 'tucked all eight legs in'); });   // V3.98: a spider has no tail (Muse)
    if (/elephant|giant|bear|bison|hippo|whale|diplodocus|dinosaur|Giant/i.test(String(P.helper))) parts.forEach((t, i) => { parts[i] = t.replace(/(\S+)'s littlest cousin, very small,/g, 'a tiny mouse who lived nearby,'); });   // V3.97: no tiny elephant (Muse)
    { const bi = parts.findIndex(p => /big red button/.test(p)); if (bi >= 0 && !/popped right off|popped off|button had popped/.test(parts.slice(0, bi + 1).join(' ')) && /(picked up|spotted|there it was: the) (the )?big red button/.test(parts[bi])) parts[bi] = 'One of the wings was bent, and the big red button had popped right off. ' + parts[bi]; }   // V3.95: the button is missing before it is found (Laurence's story)
    // V4.07: everyone who came along waves to the duckling and says the goodnight - children, the grown-up and the friend - so a solo child's goodnight is never an unexplained 'they' (Muse takeover) // V4.11: the helper who is standing there is in the goodbye party too - she was dropped from the paragraph and farewelled separately a paragraph later (Muse takeover, Step 3 loop 3)
    if (probK === 'duckling') { const ri3 = parts.findIndex(p => /You found your mummy/.test(p)), si2 = parts.findIndex(p => /gathered her baby under her wing/.test(p)), ji = ri3 >= 0 ? ri3 + 1 : si2 >= 0 ? si2 + 1 : parts.length - 1; if (ji > 0) parts.splice(ji, 0, `${andList(names)} waved to the duckling, safe under Mummy Duck's wing. "Goodbye, little duckling," said ${names[0]}. "Stay close to your mummy." Mummy Duck gave a soft, happy "Quack." Then off the two ducks waddled together, the duckling peeping all the way. The light was turning golden.`); }   // V4.103: the goodbye stands after the third refrain (the reunion is sung before anyone waves), and fits the day-trip clock - goodbye and stay close, no goodnight, no home to bed (the mill)   // V4.102: the goodbye is the children's, names once and one child speaking
    { // V4.17: no long paragraph may appear twice - a beat that fires into two slots (the shy wobble did, in a crowded feelings draw) otherwise plays the identical moment again as if for the first time. Refrains and join-in lines are short or glued, so only standalone long paragraphs are deduped (Phase 3, random round 1)
      const seenP = new Set(); for (let i = parts.length - 1; i > 0; i--) { const t = parts[i]; if (t.length >= 80 && !/^🤔/.test(t) && !/\n/.test(t)) { if (seenP.has(t)) parts.splice(i, 1); else seenP.add(t); } } }
    { // V4.17: a farewell is final, for the ending scenes too - the promise ending's hug goodbye is placed with the ending, before the feelings wrap beats, so if the helper is addressed again after it (the unkind apology mend), the hug moves to just after her last such beat, still before the journey home and bed (Phase 3, random round 1; state check class 26)   // V4.21: both this pass and the finality sweep below now exclude every journey-home form from their beat scans - a Secret Way back beat (climbed back, went back through the door) is the journey home, not a beat; without the exclusion the hug landed AFTER it, a goodbye from people who had already left (junior batch, round 2)
      if (P.helperShort && segs.some(x => /^helper\./.test(x))) { const hs = String(P.helperShort), escH = hs.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), hugAt = () => parts.findIndex(p => p.includes(hs) && /time to say goodbye/.test(p) && /big hug/.test(p)); let fi = hugAt(); if (fi >= 0) { let lh = -1; parts.forEach((p, k) => { if (k > fi && p.includes(hs) && !/^🤔/.test(p) && !/fell asleep|snuggled into|Sweet dreams|Home at last|carried them home|sailed home|climbed back|went back|all the way back/.test(p)) lh = k; }); if (lh > fi) { const hug = parts.splice(fi, 1)[0]; parts.splice(lh, 0, hug); fi = hugAt(); }   // ...and before the place's own close: a close that farewells her and takes the party indoors (the garden close) may not precede the hug - indoors first, then back out for a hug, reads backwards
        const closeRe = new RegExp('went back indoors|said goodbye to ' + escH + '\\b'), ci = parts.findIndex((p, k) => k < fi && p.includes(hs) && (closeRe.test(p) || /"Goodnight," said/.test(p))); if (ci >= 0) { const hug = parts.splice(fi, 1)[0]; parts.splice(ci, 0, hug); } } } }
    { // V4.17: the finality sweep - whatever farewell form came first (the garden close that takes the party indoors, a said-goodbye close), no later beat may address or include the helper again: a feelings wrap beat naming her (the patience reflection, with the helper snuggling up close) moves to just before that farewell. Exit lines, bed lines and the journey home are not beats and stay where they are (Phase 3, random round 1; state check class 26)
      if (P.helperShort && segs.some(x => /^helper\./.test(x))) { const hs = String(P.helperShort), escH = hs.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), fw = parts.findIndex(p => p.includes(hs) && !/waved to the duckling/.test(p) && (/^Before going home,/.test(p) || /time to say goodbye/.test(p) || /went back indoors/.test(p) || new RegExp('(said goodbye to|waved to|said goodnight to) ' + escH + '\\b').test(p) || new RegExp('"Goodnight[^"]*," said ' + escH + '\\b').test(p) || new RegExp(escH + ' smiled\\. "Goodnight').test(p))); if (fw >= 0) { const offs = []; for (let k = parts.length - 2; k > fw; k--) { const t = parts[k]; if (t.includes(hs) && !/^🤔/.test(t) && !/fell asleep|Sweet dreams|goodnight cuddle|said goodnight|waved goodbye|went off to|set off|curled up|settled|carried them home|sailed home|climbed back|went back|all the way back|"Goodnight," said|said goodbye to/.test(t)) offs.unshift(parts.splice(k, 1)[0]); } if (offs.length) parts.splice(fw, 0, ...offs); } } }
    { // V4.25: the hug farewell is the goodbye - if the promise ending's hug scene is in the story, a going-home paragraph may not say the goodbye to the helper a second time; its goodbye clause is struck, and the setting-off remains (junior campaign loop 2; state check class 35)
      if (P.helperShort && segs.some(x => /^helper\./.test(x))) { const hs = String(P.helperShort), escH = hs.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), hug = parts.findIndex(p => p.includes(hs) && /time to say goodbye/.test(p) && /big hug/.test(p)); if (hug >= 0) parts.forEach((p, k) => { if (k > hug) parts[k] = p.replace(new RegExp(' said goodbye to ' + escH + ', and ', 'g'), ' ').replace(new RegExp('[^.!?]* said goodbye to ' + escH + '\\.\\s*', 'g'), ''); });   // V4.101: the going-home goodbye is its own sentence now (the set-off cut into pieces), so the whole sentence is struck after the hug, not the old clause
      } }
    { // V4.26: a cast name that starts lower-case (the Queen is the only one) is capitalised where it starts a sentence - feelings pieces retargeted to her and helper fills at sentence starts otherwise leave '.\" the Queen snuggled up close' (state check class 33; hunted down in a 12,000-story sweep after the class fired once in 4,000)
      const hn2 = P.helperShort; if (hn2 && /^[a-z]/.test(hn2)) { const escQ = hn2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), capQ = hn2.charAt(0).toUpperCase() + hn2.slice(1), reQ = new RegExp('([.!?]\" )(' + escQ + ')', 'g'), reQ2 = new RegExp('([.!?] )(' + escQ + ')', 'g'); parts.forEach((p, k) => { parts[k] = p.replace(reQ, '$1' + capQ).replace(reQ2, '$1' + capQ); if (parts[k].startsWith(hn2)) parts[k] = capQ + parts[k].slice(hn2.length); }); } }
    { // V4.09: a befriended naughty one gets an exit, like the helper does - otherwise Grizzle, Bodger and their kind simply vanish (Muse takeover)
      // V4.13: in the last-mention scan above, a listener question naming someone ("Meeting Gobbo?") does not count as that person being present - counting it hid his real goodbye (in the going-home paragraph, before the question) and this pass inserted a second one (Muse takeover, Step 4 loop 2)
      const nn = N ? String(N.name || N.spellName || tok.naughty || '') : ''; if (nn && probK !== 'trick' && segs.some(x => /^nwon\./.test(x))) { const escN = nn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), lastN = parts.map((p, i) => p.includes(nn) && !/^🤔/.test(p) ? i : -1).filter(x => x >= 0).pop(); let hi2 = parts.findIndex((p, k) => k > (lastN == null ? 0 : lastN) && (/^Before going home, /.test(p) || /^When it was time to set off for home,/.test(p) || /^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(p) || /^As (they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) set off for home/.test(p))); if (hi2 < 0) hi2 = parts.length - 1; if (lastN != null && hi2 > lastN && !parts.slice(lastN).some(p => new RegExp(escN + '[^.]*\\b(goodbye|waved|went on|set off)\\b').test(p))) parts.splice(hi2, 0, Q.naughtyBye && naughtyK === 'troll' ? fill(Q.naughtyBye) : nn + ' waved goodbye, and went on ' + (N.pron === 'he' ? 'his' : 'her') + ' way.'); } }   // V4.12: the exit may be in the last-mention paragraph itself (an ending scene's 'waved goodbye too') - scanning only after it inserted a second farewell (Muse takeover)
    { // V4.12: the cast ledger is closed for the travelling friend too - her exit was carried only by the sleep ending's bed line, so with any other ending she simply vanished at the close (Muse takeover, state-model correction)
      if (!F.none && F.name) { const fn = String(F.name), lastF = parts.map((p, i) => p.includes(fn) && !/^🤔/.test(p) ? i : -1).filter(x => x >= 0).pop();   // V4.13: same rule as the naughty pass - a listener question naming the friend is not a mention of her presence (Muse takeover)
        const accountedF = parts.some(p => p.includes(fn) && /goodnight in words/.test(p)) || parts.some(p => p.includes(fn) && /"Goodnight/.test(p) && /\bsaid\b/.test(p) && !/little duckling/.test(p));   // V4.17: a friend who has already said her goodnight (in words, or in the place's goodnight exchange) has been accounted for - she must not be given a second, separate exit below (Phase 3, random round 1); the duckling's goodnight is said TO the duckling, not by way of farewell
        if (!accountedF && lastF != null && lastF < parts.length - 2 && !/(waved goodbye|went on (his|her) way|curled up|snuggled down|settled (down|on)|tucked (his|her) head|tucked (himself|herself))/.test(parts[lastF])) { let hi2 = parts.findIndex((p, k) => k > lastF && (/^Before going home, /.test(p) || /^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(p) || /^As (they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) set off for home/.test(p) || /set off for home|went back indoors|went slowly home|lit the way home/.test(p) || /^(Back home|Home at last|When [A-Z][a-z]+ got home)/.test(p))); if (hi2 < 0) hi2 = parts.length - 1; if (Q.leadBack) { const lb111 = parts.findIndex((p,k) => k > lastF && /led (them|her|him) back along/.test(p)); if (lb111 >= 0) hi2 = lb111 + 1; }   // V4.111: where the guide leads the party back, the friend crosses back with them and waves goodbye at the way out, not at the destination before the lead-back
          if (hi2 > lastF) parts.splice(hi2, 0, fn + ' waved goodbye, and went on ' + (F.pron === 'he' ? 'his' : 'her') + ' way home.'); } } }
    if (!Q.leadBack && P.helperShort && segs.some(x => /^helper\./.test(x))) { const hs = String(P.helperShort), esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), hi = parts.findIndex(p => p.includes(hs)), said = parts.some((p, k) => k > hi && p.includes(hs) && !/waved to the duckling/.test(p) && /goodbye|Goodbye|Goodnight|goodnight|Time to go home|getting late|waved/.test(p));   // V4.11: the duckling goodbye does not count as the helper's farewell - she is in that crowd now, and still gets her own 'Before going home' paragraph (Muse takeover, Step 3 loop 3)
      if (hi >= 0 && !said) { const HL = T ? String(fill(T.gate ? kit.gateText.home : soloTr((Q.softHome && Q.softHome[transK]) || T.home)) || '').slice(0, 24) : ''; let ti = HL ? parts.findIndex((p, k) => k > hi && p.startsWith(HL)) : -1; if (ti < 0) ti = parts.findIndex((p, k) => k > hi && (/^(Then |And then )?(they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) (went (slowly )?home|went back indoors|walked home)/.test(p) || /^As (they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) set off for home/.test(p) || (HL && p.includes(HL)))); if (ti < 0) ti = parts.length - 1; { const gi = parts.findIndex((p, k) => k > hi && (/lit the way home|went back indoors|went slowly home/.test(p) || (/set off for/.test(p) && !/^Before /.test(p)))); if (gi >= 0 && gi < ti) ti = gi; } { const qi = parts.findIndex((p, k) => k > hi && k < ti && /^🤔/.test(p)); if (qi >= 0) ti = qi; } { let lh = -1; parts.forEach((p, k) => { if (k > hi && p.includes(hs) && !/^🤔/.test(p) && !/^Before going home, /.test(p)) lh = k; }); if (lh >= ti) ti = Math.min(lh + 1, parts.length - 1); const hx = parts.findIndex((p, k) => k > hi && k > lh && ((HL && p.startsWith(HL)) || /^(Then |And then )?(they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) (went (slowly )?home|went back indoors|walked home)/.test(p) || /^As (they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) set off for home/.test(p) || /lit the way home|went slowly home/.test(p))); if (hx > ti) ti = Math.min(hx, parts.length - 1); }   // V4.13: a farewell is final in POSITION too - it may not land before the helper's last act (her datum, her confirmation of the solve; the duckling goodbye names her in its crowd, so it counts as an act), nor before the journey home begins - "Before going home" is said at the leaving, after the solve whether or not the solve paragraph names her; the question rule above pulled it mid-search in every asks-on story (Muse takeover, Step 4 loop 2)   // V4.79: the home head is the head of the home paragraph the story actually spends - a telling with a softHome (the lullaby) is found by its own first words, not the stock home's it no longer opens with
        const nm = tok.Name || names[0];   // V4.08: the farewell also goes before the going-home paragraph itself, not just the transport home line - a "way home" paragraph is a heading-home beat, so a farewell after it reads backwards (Muse takeover)   // V4.07: the farewell goes after the 'Before they set off for home' wrap-up beats, not before them - otherwise the helper (or the friend standing in) speaks again after saying goodnight (Muse takeover)
        // V4.07: the grown-up who came along waves to the helper too, not just the children (Muse takeover)
        const wv = heroKindOf(sh) === 'animal' ? 'said goodnight to' : 'waved to'; const nmItems = String(nm).split(/, | and /).filter(Boolean), nmWithPapa = papa && !/staying at home tonight/.test(parts.join(' ')) ? nmItems.concat([cap(String(papa.name).trim())]) : nmItems, nmP = andList(nmWithPapa); const nmW = wv === 'waved to' && !F.none && F.name ? andList(nmWithPapa.concat([F.name])) : nmP; const nmS = !F.none && F.name && (F.pal || parts.some(p => p.includes(F.name) && (/began to talk/.test(p) || new RegExp('(said|asked|called|whispered|hooted|replied) ' + F.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b').test(p) || new RegExp(F.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' (said|asked|called|whispered|hooted|replied)\\b').test(p)))) ? andList(nmWithPapa.concat([F.name])) : nmP; parts.splice(ti, 0, `Before going home, ${nmW} ${wv} ${hs}. "Thank you for helping," ${nmS.includes(' and ') ? 'they said' : 'said ' + nmS}. "Goodnight." ${cap(hs)} smiled. "Goodnight," said ${hs}. "Sleep well."`);   // V4.77: the farewell spends the party's names once - the wave names them, the thanks is "they said" when the speakers are a list (a single speaker keeps her name), and the helper goodnights the party rather than roll-calling it (Laurence's second lullaby reader pass). The beat still opens "Before going home,", still carries the helper, and her "Goodnight," is still hers to say, so classes 14/17/18/26 read it as before   // V4.79: a name list takes commas and one "and" at the end (Laurence's fourth lullaby reader pass: "Frankie and Flora and Papa and Sparkle - too many ANDs") - the wave's list was hand-chained with "and" at every join; the same names are now listed and joined by andList, the app's one list builder, as every other machine-built list already is. Who waves, and who thanks, is unchanged - only the joining
        if (papa) { const pn = cap(String(papa.name).trim()), L0 = parts.length - 1; if (!parts.slice(-2).some(p => p.includes(pn))) { const f0 = parts[L0], k0 = f0.search(/[.!?] [A-Z]/), hug = `${pn} put ${nm} to bed, and gave ${names.length > 1 ? 'them' : members[0] && members[0].pron === 'he' ? 'him' : 'her'} a goodnight cuddle.`; parts[L0] = k0 > 0 && !/asleep|Sweet dreams|Goodnight|closed (his|her|their) eyes/.test(f0.slice(0, k0 + 1)) ? f0.slice(0, k0 + 2) + hug + ' ' + f0.slice(k0 + 2) : hug + ' ' + f0; } } } }   // V3.90: Muse's helper farewell, word for word (the grown-up still says goodnight)   // V4.08: the helper goodnights the whole party that thanked her, grown-up included; a friend who can talk (a pal, or the magic talking beat) thanks and is goodnighted too, a silent animal friend only waves (Muse takeover)
    { // V4.50: in a telling that asks for it (Q.naughtyByeInFarewell - the museum Lost Teddy), the won-over naughty one's goodbye is folded INTO the helper's "Before going home" farewell beat - he waves goodbye too, there - instead of standing alone in a line of his own just before it: two waves in a row (Laurence's third reader pass). The fold runs now, when the farewell paragraph exists; his exit stays accounted, because the farewell paragraph carries his wave (state check classes 14 and 17 still read it), and if a draw has no "Before going home" beat, the standalone line stands as his exit.
      if (Q.naughtyByeInFarewell && N) { const nn = String(N.name || N.spellName || tok.naughty || ''); if (nn) { const eN = nn.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), solo = parts.findIndex(p => new RegExp('^' + eN + ' waved goodbye, and went on (his|her) way\\.$').test(p)), fw = parts.findIndex(p => /^Before going home, /.test(p)); if (solo >= 0 && fw >= 0 && solo !== fw) { parts.splice(solo, 1); const fw2 = parts.findIndex(p => /^Before going home, /.test(p)); if (fw2 >= 0) parts[fw2] = parts[fw2] + ' ' + nn + ' waved goodbye too.'; } } } }
    { // V4.16: the friend's ledger is closed LAST - the helper-farewell pass above can insert a paragraph naming her (in the waving crowd) after her exit line, and then she is present again after going home (Step 7 loop 1)
      if (!F.none && F.name) { const fn = String(F.name), exitRe = /(waved goodbye|went on (his|her) way|curled up|snuggled|settled|goodnight in words|said goodnight|fell asleep|fast asleep)/; let lastF = parts.map((p, i) => p.includes(fn) && !/^🤔/.test(p) ? i : -1).filter(x => x >= 0).pop(), exitAt = parts.map((p, i) => p.includes(fn) && exitRe.test(p) ? i : -1).filter(x => x >= 0).pop();
        { // V4.17: a waved-goodbye exit that lands AFTER she was already accounted for (her goodnight in words, or coming back indoors with the party) is a second accounting of the same friend - her bed line replaces it, since she came home with them (Phase 3, random round 1)
          const wv = parts.map((p, i) => p.includes(fn) && /waved goodbye, and went on/.test(p) ? i : -1).filter(x => x >= 0).pop(), acc = parts.map((p, i) => p.includes(fn) && (/goodnight in words/.test(p) || /went back indoors/.test(p)) ? i : -1).filter(x => x >= 0).pop();
          if (wv != null && acc != null && acc < wv) { const bl = F.bed ? fill(F.bed) : ''; if (bl && !/§|\{/.test(bl)) parts[wv] = bl; else parts.splice(wv, 1); } }
        { const fwI = parts.findIndex(p => /^Before going home, /.test(p) && p.includes(fn)); if (exitAt != null && fwI > exitAt && lastF === fwI && /waved goodbye, and went on/.test(parts[exitAt])) { const ex = parts.splice(exitAt, 1)[0]; parts.splice(fwI, 0, ex); exitAt = fwI; } }   // V4.20: her waved-goodbye exit was placed before the helper's farewell, whose crowd then names her as if she had never gone - the exit moves to just after that farewell, instead of the insert below adding a second accounting of her (junior batch, round 1)
        { const lb112 = Q.leadBack ? parts.findIndex(p => /led (them|her|him) back along/.test(p)) : -1; if (exitAt != null && lb112 > exitAt && /waved goodbye, and went on/.test(parts[exitAt])) { const ex112 = parts.splice(exitAt, 1)[0]; const lb113 = parts.findIndex(p => /led (them|her|him) back along/.test(p)); parts.splice(lb113 + 1, 0, ex112); exitAt = lb113 + 1; lastF = exitAt; } }
        if (lastF != null && (exitAt == null || lastF > exitAt) && lastF < parts.length - 1) { const talked = parts.some(p => p.includes(fn) && /goodnight in words/.test(p)) || parts.some(p => p.includes(fn) && /went back indoors/.test(p)) || parts.some(p => p.includes(fn) && /"Goodnight/.test(p) && /\bsaid\b/.test(p) && !/little duckling/.test(p)); let hi2 = parts.findIndex((p, k) => k > lastF && (/set off for home|went back indoors|went slowly home|lit the way home/.test(p) || /^(Back home|Home at last|When [A-Z][a-z]+ got home)/.test(p))); if (hi2 < 0) hi2 = parts.length - 1; let exitText = fn + ' waved goodbye, and went on ' + (F.pron === 'he' ? 'his' : 'her') + ' way home.'; if (talked && F.bed) { const bl = fill(F.bed); if (bl && !/§|\{/.test(bl)) { exitText = bl; hi2 = parts.length - 1; } }   // V4.16: if her talking has already closed ("one last goodnight in words"), she came home with them - her bed line closes her ledger, not a second goodbye (Step 7 loop 3) // V4.17: the same holds when she came back indoors with the party or said her goodnight in the place's exchange - the closure must not create the double accounting it exists to prevent (Phase 3, random round 1)
          if (hi2 > lastF) parts.splice(hi2, 0, exitText); } } }
    // V4.11: an 'everyone' paragraph is about to be expanded to the named cast by the crowd pass, so the keepers treat it as naming the party - a tag there would double the naming (Muse takeover, Step 3 loop 3)
    { // V4.09: presence keepers - a grown-up or helper who came along is named again after three silent paragraphs, so nobody dissolves mid-story (Muse takeover)
      const keepPresent = (nm, tag, stopFn, enterRe) => { if (!nm) return; const tags = Array.isArray(tag) ? tag : [tag]; let tagNo = 0; const nmRe = new RegExp('\\b' + String(nm).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b'); let run = 0, started = false; for (let i = 0; i < parts.length - 1; i++) { const t = parts[i]; if (!started) { if ((enterRe || nmRe).test(t)) started = true; continue; } if (stopFn && stopFn(t, i)) break; if (/^🤔/.test(t) || /\n/.test(t)) continue; if (/all by themselves/.test(t)) { run = 0; continue; }   // V4.17: a presence tag may never contradict the paragraph it lands on ("snuggled down, all by themselves. Papa was there too, close by.")
        if (nmRe.test(t) || /\b(everyone|everybody)\b/i.test(t)) { run = 0; continue; } if (/A signpost stood there\./.test(t)) continue;   // V4.94: the signpost moment is light-touch and never explained - a presence tag glued to its paragraph would make it a set-piece with a dangling reminder, so the keeper's tag lands on the next plain narration paragraph instead (the run is left standing, as at a speech paragraph)
        if (probK === 'lullaby' && /Three notes were safe and warm/.test(t)) { run = 0; continue; }   // V4.78: the lullaby's humming paragraph is the whole party acting together (the friends hum the three notes as one), so it confirms presence as an everyone-paragraph does - a keeper's tag glued to it was a dangling non-event, and Laurence struck both of the ones that landed there ("the last two sentences are rubbish"); the reminder is not spent there, and the count restarts, as it does at a crowd line
        if (++run >= 3) { if (tagNo < Math.min(tags.length, 2) && !/["“”]/.test(t)) { parts[i] = t + ' ' + tags[tagNo++]; run = 0; } } } };   // V4.43 (polish study): a tag never lands on a paragraph carrying speech or song - glued to a refrain or a speech paragraph it reads as a dangling non-event, and every improver in the study cut it there; the run is left standing, so the reminder lands on the next plain narration paragraph instead. And at most two tags per character per story: beyond two, improvers cut them all, and two reminders keep the anti-dissolve purpose   // V4.37: the reminder's wordings rotate and each is spent once used, so no presence tag is ever repeated word for word   // V4.21: the name is matched as a whole word - as a substring, "Mo" started (and reset) on "Moon" and "Mother", and her tag fired before she was ever introduced (junior batch, round 3)
      // V4.91 (class A): the grown-up's presence keeper is DELETED, engine-wide - "Papa was there too, close by." and its two sisters ("was still there, close by.", "stayed close by.") were struck by Laurence in every reader pass that met them (the lullaby at V4.79/V4.82, the beach at V4.83, and now the V4.90 demonstrations, where the tags stood in the generic kit of two more adventures). The exemption-by-telling is over: the keeper does not run for the grown-up anywhere. His presence is his introduction, his own beats (tickets, guiding, carrying, the tour) and the party's verbs - where a scene does not give him something to do, he is simply not mentioned. Class 122, extended in this build, guards the whole kit, not only the bespoke tellings
      if (!['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(probK) && !Q.noTags && P.helperShort && !Q.noHelperTag && segs.some(x => /^helper\./.test(x))) { const hs = String(P.helperShort); keepPresent(hs, [cap(hs) + ' was still with ' + (names.length > 1 || papa || !F.none ? 'them' : (tok.him || 'them')) + '.', cap(hs) + ' kept close beside ' + (names.length > 1 || papa || !F.none ? 'them' : (tok.him || 'them')) + '.'], (t, i2) => (t.includes(hs) && /goodbye|Goodnight|goodnight/.test(t) && !/waved to the duckling/.test(t)) || /^As (they|he|she|[A-Z][a-z]+( and [A-Z][a-z]+)?) set off for home/.test(t) || /^When it was time to set off for home,/.test(t) || /went back indoors|went slowly home|lit the way home/.test(t) || /^Home at last/.test(t) || /(carried (them|him|her)( \w+)?|sailed|flew|rode|walked|hurried|travelled) home/.test(t) || [segs[i2 - 2], segs[i2 - 1], segs[i2], segs[i2 + 1], segs[i2 + 2]].some(x => /^(thome|denlead)\./.test(x || '')), /^Nearby lived |^Close to the museum lived |looked after the Secret Way/); } }   // V4.83: the stop list learns the remaining journey-home forms (carried home on the carpet or the broomstick, sailed, flew, rode, walked, hurried, travelled home) - the farewell is re-seated before the journey home by the V4.80 pass, which runs after this keeper, so a home paragraph the list missed could still collect the helper's tag and wear it after her farewell (classes 18/26, alien draws)   // V4.83 (second form): the stop also reads the paragraph's own segment - any thome or denlead paragraph ends the helper's clock, whatever words the journey home is told in (the rocket's zoom home evaded every text form); the segment is checked with its neighbours, as the segs drift a place or two from the paragraphs wherever a pass has spliced one list without the other   // V4.82: the helper's keeper is lullaby-exempt with Papa's, above   // V4.47: the museum telling's seed opens "Close to the museum lived" - the entry mark admits it   // V4.24: her presence clock starts at her ENTRY, not at a passing mention (junior campaign, loop 1)   // V4.17: the helper's tag stops at ANY farewell form (the hug goodbye and the goodnight exchange, not only "waved to") and at the journey home - a helper who has been farewelled, or stayed behind at the place, is never "still with them" in the wind-down (Phase 3, random round 1)   // V4.91 (class A): the helper's "was still there, close by." wording is retired with the grown-up's forms - the same presence-clause family; her two remaining wordings stand for her own adventures' passes, as before
    if (probK === 'lullaby' || Q.noTags) { const escT = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), tagNames = [papa ? cap(String(papa.name).trim()) : '', P.helperShort ? String(P.helperShort) : ''].filter(Boolean); parts.forEach((t, i) => { if (/^(Nearby lived|Close to the museum lived|Down by the river lived) /.test(t)) { let x = t; tagNames.forEach(n => { x = x.replace(new RegExp(' ' + escT(n) + ' (?:was there too, close by|was still there, close by|stayed close by|was still with (?:them|him|her)|kept close beside (?:them|him|her))\\.$'), ''); }); parts[i] = x; } }); }   // V4.79: no presence tag rides on the helper's seed paragraph in this telling (Laurence's fourth lullaby reader pass: "Papa was there too, close by. Rubbish, cut it.") - the seed is the helper's introduction, and a keeper's tag glued to its end dangles off somebody else's paragraph; the reminder is simply not spent there, and the grown-up is named again soon enough by his own beats. Scoped to the lullaby, whose seed paragraphs this pass audits; the same shape in other tellings is reported, not swept   // V4.83: the strip runs in a noTags telling too, on the same ground
    if (probK === 'lullaby') { const fi80 = parts.findIndex(t => /search the whole forest/.test(t)); if (fi80 >= 0 && !F.none && F.name) { const esc80 = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), ground80 = []; if (papa && !/staying at home tonight/.test(parts.join(' '))) { const pn80 = cap(String(papa.name).trim()); if (parts.slice(0, fi80).some(t => new RegExp('\\b' + esc80(pn80) + '\\b').test(t))) ground80.push(pn80); } if (N) { const nn80 = String(N.name || N.spellName || tok.naughty || ''); if (nn80 && parts.slice(0, fi80).some(t => t.includes(nn80) && /join the search/.test(t)) && parts.slice(0, fi80).some(t => /I will!/.test(t))) ground80.push(nn80); } if (ground80.length) { const who80 = andList(ground80), land80 = ' Then ' + F.name + ' swooped down and landed softly,'; if (parts[fi80].includes(land80)) parts[fi80] = parts[fi80].replace(land80, ' Down below, ' + who80 + ' followed the path through the trees, watching ' + F.name + ' overhead.' + land80).replace(/(slid down from [^.]+'s back\.)$/, '$1 ' + who80 + ' hurried up the path to join them.'); } } }   // V4.80: everyone is placed during the flight (Laurence's V4.79 read, carried by Paper Laurence) - the riders ride and the helper flies ahead, but the grown-up who came along (and Grizzle, once he has been invited and has joined) walked the ground below: the flight paragraph says so, following the path and watching the friend overhead, and when she lands they hurry up the path to join the party, so the walk to the hollow sets off with everyone together. The line is fitted to the drawn cast - it names only who is truly there and truly on the ground, and a draw with nobody on the ground (no grown-up along, no won-over blocker joined) needs no line at all
    { const EV = /\b(everyone|everybody|Everyone|Everybody)\b/, SOME = /\b(others|someone|somebody|Someone|Somebody|anyone)\b/, pn0 = papa ? cap(String(papa.name).trim()) : '', home0 = /staying at home tonight/.test(parts.join(' '));
      const hs0 = P.helperShort ? String(P.helperShort) : '', hsEsc = hs0.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), hFare = hs0 ? parts.findIndex(p => p.includes(hs0) && (new RegExp('(waved to|said goodnight to|said goodbye to) ' + hsEsc + '\\b').test(p) || /time to say goodbye|^Before going home,|went back indoors/.test(p) || new RegExp('"Goodnight[^"]*," said ' + hsEsc + '\\b').test(p) || new RegExp(hsEsc + ' smiled\\. "Goodnight').test(p))) : -1;   // V4.17: the crowd pass must stop naming the helper from her farewell onwards, in EVERY farewell form - with only "waved to" recognised, a hug-farewelled helper was expanded back into late "everyone" paragraphs (Phase 3, random round 1)
      const hEnter = hs0 ? (() => { const si = parts.findIndex(p => (/(^|\. )(Nearby lived|Close to the museum lived|Down by the river lived) /.test(p) || /was watching for (them|him|her), just as/.test(p) || /was waiting [^.]*watching for (them|him|her)/.test(p)) && p.includes(hs0)); return si >= 0 ? si : parts.findIndex(p => p.includes(hs0) && /looked after the Secret Way/.test(p)); })() : -1;   // V4.24: the helper counts in a crowd only from her ENTRY (her seed paragraph, or the gate paragraph that introduces her as keeper) - a mere mention before her entry (a gate chant naming the Queen) expanded her into a journey crowd before she had arrived (junior campaign, loop 1)
      parts.forEach((t, i) => { if (/^🤔/.test(t) || /\n/.test(t)) return; const cast0 = names.concat(pn0 && !home0 && parts.slice(0, i + 1).join(' ').includes(pn0) ? [pn0] : [], !F.none && F.name && parts.slice(0, i + 1).join(' ').includes(F.name) ? [F.name] : [], hs0 && hEnter >= 0 && i >= hEnter && (hFare < 0 || i < hFare) ? [hs0] : []);   // V4.09: the helper who is standing there is part of the crowd too, until her farewell - naming only the travelling party dropped her out of sharing payoffs and room lists (Muse takeover)   // V4.08: the friend who came along is part of the crowd being named too - naming only the children and grown-up dropped Clover/Daisy out of group lines they were standing in (Muse takeover)
        const segsQ = t.split(/("[^"]*")/); for (let g = 0; g < segsQ.length; g += 2) { let seg = segsQ[g]; if (!seg) continue;
          seg = seg.split(/(?<=[.!?])\s+/).map(x => /\b(wrapped|mittens|scarves|hats|coats|boots|pyjamas|wellies|shivered)\b/.test(x) ? x : x.replace(/\b(everyone|everybody|Everyone|Everybody)\b(?! (else|in |who|they |he |she |we |you |I |nearby|around|below|at |on |to sleep|to know))(\s+(was|has|is)\b)?/g, (m, w, x0, x2, v, off, str) => { if (!v && /^\s+[a-z]+s\b/.test(str.slice(off + m.length))) return m; const before = str.slice(0, off), c = cast0.filter(n => !new RegExp('\\b' + n + '\\b').test(before)); if (!c.length) return '\u0002'; const nm = /^E/.test(w) ? cap(andList(c)) : andList(c); return nm + (v ? (c.length > 1 ? ({ was: ' were', has: ' have', is: ' are' })[v] : ' ' + v) : ''); })).join(' ');
          if (/\u0002/.test(seg)) { const ss0 = seg.split(/(?<=[.!?])\s+/), first0 = g > 0, last0 = g < segsQ.length - 1; seg = ss0.map((x, k) => /\u0002/.test(x) ? ((first0 && k === 0) || (last0 && k === ss0.length - 1) ? x.replace(/\u0002/g, 'everyone') : '') : x).filter(Boolean).join(' '); }
          segsQ[g] = seg; }   // V4.12: the SOME sentence-deletion is extinct - an indefinite 'somebody' is not the crowd, and deleting those sentences silently removed whole state paragraphs (the jealousy intro above all), leaving wobbles that presupposed a feeling never shown (Muse takeover, state-model correction)
        parts[i] = segsQ.join('').replace(/\s{2,}/g, ' ').trim(); }); for (let i = parts.length - 1; i >= 0; i--) if (!parts[i]) parts.splice(i, 1); }   // V3.92: an unnamed crowd in the narration is named, or the sentence goes; speech is never touched (Muse)
    parts.forEach((t, i) => { parts[i] = t.replace(/\s*[A-Z][a-z]+ was a hero, as always\./g, '').replace(/\bIn their pocket,/g, 'In a pocket,'); }); for (let i = parts.length - 1; i >= 0; i--) if (!parts[i].trim()) parts.splice(i, 1);   // V3.89: no hero-as-always assertion; one pocket (Muse: minor)
    if (names.length === 1 && !papa && F.none) parts.forEach((t, i) => { parts[i] = t.split(/("[^"]*")/).map((g, gi) => gi % 2 && !(joinLine && g.includes(String(joinLine).slice(0, 12))) ? g.replace(/\bWe'll\b/g, 'I\'ll').replace(/\bwe'll\b/g, 'I\'ll') : g).join('').replace(/how clever they had been/g, 'how clever ' + names[0] + ' had been'); });   // V3.86: a hero on her own is not "we" (Muse)
    // V4.91 (class A): the V3.76/V3.80 clause-insertion pass is DELETED - it wove "with {papa} close by", "with {papa} right beside them" and "with {papa} just behind them" into the heroes' action sentences after two paragraphs without his name, and all three are the presence clauses Laurence has cut in every pass (the "just behind" form also broke his never-behind rule, as V4.89 noted while exempting one telling). The exemption is now the rule: no telling takes the insertion. The grown-up stays in the story by his introduction and his beats, as the lullaby and the beach already proved a story can do
    if (probK === 'star' && /elephant|giant|bear|bison|hippo|whale|Giant/i.test(String(P.helper))) { const hn = String(P.helperShort || P.helper).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); parts.forEach((p, i) => { parts[i] = p.replace(/"Then I will walk beside you, all the way to [^,]+, and keep you safe on the steep parts\."/, '"I am much too big to climb up there, so I will wait at the bottom and watch."').replace(new RegExp('"That\'s it exactly!" said ' + hn + ', beaming'), '"That\'s it exactly!" called ' + (P.helperShort || P.helper) + ', from far below'); }); }   // V3.74: a big helper does not climb to the star's high place (Muse)
    if (partySize() === 1) (kit.soloSwap || []).forEach(([a, b]) => parts.forEach((p, i) => { parts[i] = p.replace(a, String(b).replace(/\{Name\}/g, tok.Name)); }));   // V3.47: one hero alone (Muse)
    { const kind = heroKindOf(sh);   // V3.36: compatibility swaps by the hero's kind (kit.kindSwap)
      ((kit.kindSwap || {})[kind] || []).forEach(([a, b]) => parts.forEach((p, i) => { parts[i] = p.replace(a, b.replace(/\{he\}/g, (ppl.length + chs.length) > 1 ? 'they' : H.pron === 'she' ? 'she' : 'he').replace(/\{was\}/g, (ppl.length + chs.length) > 1 ? 'were' : 'was')); })); }
    if (S.carnMarth === false) parts.forEach((p, i) => { parts[i] = noCarnMarth(p); });   // V1.52: the Secret Way starts in any family's garden
    { const qi = parts.findIndex(t => /^🤔 What was your favourite part of the story\?/.test(t)); if (qi >= 0) { const HL = T ? String(fill(T.gate ? kit.gateText.home : soloTr((Q.softHome && Q.softHome[transK]) || T.home)) || '').slice(0, 24) : '', isHome = t => (HL && t.startsWith(HL)) || /^When it was time to go home,/.test(t) || /set off for home|went slowly home|lit the way home|went back indoors|carried (them|her|him) home|sailed home|flew home|chugged home|drove slowly home|pedalled slowly home/.test(t) || /^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(t); let ji = -1; parts.forEach((t, j) => { if (j > qi && isHome(t)) ji = j; }); if (ji < 0) { const fw = parts.findIndex(t => /^Before going home,/.test(t)); if (fw > qi) ji = fw; } if (ji > qi) { const x = parts.splice(qi, 1)[0]; let j2 = -1; parts.forEach((t, j) => { if (isHome(t)) j2 = j; }); if (j2 < 0) j2 = parts.findIndex(t => /^Before going home,/.test(t)); if (j2 >= 0) parts.splice(j2 + 1, 0, x); else parts.splice(qi, 0, x); } } }   // V4.66: the favourite-part question belongs to the wind-down, after the farewell and the journey home - assembly and the farewell passes could leave it ahead of both, asking for a favourite part of a journey not yet finished (launch-gate round 5, class BR)   // V4.79: as in the farewell pass above, the home head is the spent home's own head (a softHome telling is recognised by its tired steps, not by the stock boarding it no longer uses)
    { const isHome80 = t => !/^Before they set off for home,/.test(t) && (/^(Back home|Home at last|When [A-Z][a-z]+ got home)/.test(t) || /climbed back|carried .* home|sailed home|flew home|drove slowly home|pedalled slowly home|chugged home|sat on the magic carpet again|When it was time to go home/.test(t) || /^With tired steps,/.test(t) || /^As .* set off for home, .*goodnight in words/.test(t) || (/^Now it was getting late/.test(t) && /set off for|went slowly home/.test(t))), ji80 = () => parts.findIndex(isHome80); let ji = ji80(); if (ji >= 0) { const esc80 = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), nn80 = N ? String(N.name || N.spellName || tok.naughty || '') : '', fn80 = !F.none && F.name ? String(F.name) : '', isFare80 = t => (nn80 && new RegExp('^' + esc80(nn80) + ' waved goodbye').test(t)) || (nn80 && t.includes(nn80) && /thanked the friends, and waved goodbye/.test(t)) || (fn80 && new RegExp('^' + esc80(fn80) + ' waved goodbye, and went on').test(t)), late80 = []; for (let k80 = parts.length - 1; k80 > ji; k80--) if (isFare80(parts[k80])) late80.unshift(parts.splice(k80, 1)[0]); if (late80.length) { const j280 = ji80(); if (j280 >= 0) parts.splice(j280, 0, ...late80); } } if (P.helperShort && segs.some(x => /^helper\./.test(x))) { const hs80 = String(P.helperShort), fw80 = () => parts.findIndex(t => /^Before going home, /.test(t) && t.includes(hs80)), hers80 = t80 => t80.includes(hs80) && !/^\u{1F914}/u.test(t80) && !/fell asleep|snuggled into|Sweet dreams|Home at last|carried them home|sailed home|climbed back|went back|all the way back|\"Goodnight,\" said|said goodbye to|waved goodbye|waving goodbye/.test(t80); let fw = fw80(); if (fw >= 0) { const offs80 = []; for (let k80 = parts.length - 1; k80 > fw; k80--) { const j80 = ji80(); if (j80 >= 0 && k80 > j80 && hers80(parts[k80])) offs80.unshift(parts.splice(k80, 1)[0]); } if (offs80.length) { fw = fw80(); if (fw >= 0) parts.splice(fw, 0, ...offs80); } fw = fw80(); const j81 = ji80(); if (fw >= 0 && j81 >= 0 && fw > j81) { const mid80 = []; for (let k80 = fw - 1; k80 > j81; k80--) if (hers80(parts[k80])) mid80.unshift(parts.splice(k80, 1)[0]); fw = fw80(); if (fw >= 0) { const fv80 = parts.splice(fw, 1)[0], j82 = ji80(); if (j82 >= 0) parts.splice(j82, 0, ...mid80, fv80); } } } } }   // V4.80: goodbyes precede the journey home (engine-wide) - the farewell passes above place each goodbye by its own home patterns, and a home none of them knows (the Secret Way's gate home, the carpet's carried home, a telling's soft home) left the inserted goodbye standing after the journey home it belongs before (Grizzle's goodbye, found in V4.79's small-party lullaby draws, then proved on V4.79 in six of the seven little adventures). This closing pass is the net under all of them: a won-over naughty one's waved goodbye or a friend's waved-goodbye exit found after the first journey-home paragraph moves to just before it, and the helper's Before-going-home farewell does the same - carrying with it, in their own order, any beat of hers the wind-down had stranded on the wrong side of the journey (the patience wrap that snuggles her up close belongs with her farewell, ahead of it, as the V4.17 finality sweep has it), so her farewell stays after her last act as well as before the journey home. The companion's going-home paragraph is not a farewell beat and keeps its V4.72 place after the ride home; the favourite-part question keeps its V4.66 place too
    { const lv = parts.findIndex(t => /^Then (.+) said goodnight, and set off (home to|for home)/.test(t)); if (lv >= 0) { const leavers = parts[lv].match(/^Then (.+) said goodnight, and set off/)[1].split(/, | and /).filter(Boolean), escG = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), gn = parts.findIndex((t, j) => j !== lv && leavers.every(n => new RegExp('"Goodnight[^"]*," said [^.]*\\b' + escG(n) + '\\b').test(t))); if (gn >= 0) parts[lv] = parts[lv].replace(' said goodnight, and set off ', ' set off '); } }   // V4.79: a companion goodnights ONCE (Paper Laurence's concurrence item at the V4.78 delivery) - where the party's spoken goodnight at the house (the {gnPals} line) already names the leaving companion among its sayers, his own going-home paragraph does not say the word a second time: he set off home, the goodnight having been said with everyone. Where he was not among those sayers, his paragraph keeps its goodnight, and it stands as his only one. Runs last, after every pass that moves the home and leave paragraphs, so both goodnights are in their final places when they are compared   // V4.88: the gate on the lullaby comes off (Laurence's third Treasure Hunt pass, concurrence item) - the shape is the shared ending machinery's, not the lullaby's, and the same double goodnight stood in the V4.86 treasure demonstration; the rule is now every adventure's
    if (papa && parts.length) { const pn90 = cap(String(papa.name).trim()), kids90 = ppl.length ? ppl : members.filter(m => !m.adult), allShe90 = kids90.length > 0 && kids90.every(m => m.pron !== 'he'), allHe90 = kids90.length > 0 && kids90.every(m => m.pron === 'he'), word90 = kids90.length > 1 ? (allShe90 ? 'girls' : allHe90 ? 'boys' : 'children') : (allHe90 ? 'boy' : 'girl'), were90 = kids90.length > 1 ? 'were' : 'was', eyes90 = kids90.length > 1 ? 'Their' : (allHe90 ? 'His' : 'Her'), fast90 = kids90.length > 1 ? 'They were' : (allHe90 ? 'He was' : 'She was'), pHis90 = papa.pron === 'she' ? 'her' : 'his', pHe90 = papa.pron === 'she' ? 'she' : 'he', pHim90 = papa.pron === 'she' ? 'her' : 'him', being90 = (deafGuide104 || wax107) ? ({ Wizard: 'a lizard', Fairy: 'a dairy', Witch: 'a sandwich' })[papaMagicKind(papa)] : 'a ' + papaMagicKind(papa).toLowerCase()   /* V4.106: the final gag (Laurence, 2026-12-10) - where the deaf guide's mishearings have run through the story, the frame's whispered answer bends with the joke: "Perhaps it came from a lizard." The fairy form bends in kind, fairy misheard as dairy - near, funny, kind, the same panto shape. Where no deaf joke ran (hearing guides, every other adventure) the whisper stands exactly as V4.90 built it: the gag belongs to the joke, not to every story. The children still do not hear the answer; the goodnight remains last */, deferred90 = deferredFestive120(), core90 = deferred90 ? deferred90.text + ' "' + pn90 + '?" mumbled ' + deferred90.first + '. "Where did the magic come from today?" ' + pn90 + ' put ' + pHis90 + ' finger to ' + pHis90 + ' lips. "Of course," ' + pHe90 + ' whispered. "We just have to decide which. Perhaps it came from ' + being90 + '." But the ' + word90 + ' did not hear ' + pHim90 + '. ' + fast90 + ' already fast asleep.' : (life130 && life130.closeQ && life130Done ? '"' + pn90 + '," mumbled ' + names[0] + '. "Where did the magic come from today?" ' + pn90 + ' put ' + pHis90 + ' finger to ' + pHis90 + ' lips. "' + life130.handQ + '" mumbled ' + (names[1] || names[0]) + '. "Perhaps it came from ' + being90 + '," ' + pHe90 + ' whispered. Then ' + pHe90 + ' noticed ' + (kids90.length > 1 ? 'both ' + word90 : 'the ' + word90) + ' ' + were90 + ' asleep. "I can blow my nose with both hands," ' + pHe90 + ' said.' : (life127 && life127.kind === 'lost' && life127.easy && !(homePlan122 && homePlan122.kind === 'van') ? '"' + pn90 + '," mumbled ' + names[0] + '. "Where did the magic come from today?" ' + pn90 + ' put ' + pHis90 + ' finger to ' + pHis90 + ' lips. "Why is it called an Easy?" mumbled ' + (names[1] || names[0]) + '. "Perhaps it came from ' + being90 + '," ' + pHe90 + ' whispered. Then ' + pHe90 + ' noticed ' + (kids90.length > 1 ? 'both ' + word90 : 'the ' + word90) + ' ' + were90 + ' asleep. ' + (pHe90 === 'she' ? 'She' : 'He') + ' did not answer. And ' + pHe90 + ' left the room.' : '"' + pn90 + '," mumbled ' + names[0] + '. "Where did the magic come from today?" ' + pn90 + ' put ' + pHis90 + ' finger to ' + pHis90 + ' lips. "Perhaps it came from ' + being90 + '," ' + pHe90 + ' whispered. But the ' + word90 + ' did not hear ' + pHim90 + '. ' + fast90 + ' fast asleep.' + (life128 && life128.close ? life128.close.after : '')));   // V4.130: the handedness question mumbled half asleep is ALWAYS answered - "I can blow my nose with both hands", said even to sleeping girls, the goodnight still last (Laurence's ruling, 2026-12-12); it rests where a deferred festive close, an Easy's leaving line, a happily-ever-after or a V4.128 close variant already owns the ending   // V4.128: the night visitor and the hidden regret stand after the whispered exchange and the falling asleep, before the goodnight, which stays last; the visitor wakes the grown-up first, shown waking, so nobody is asleep and then answering
    // V4.127: where an Easy ran, the close ends in Laurence's shaping - the half-asleep question, the finger to the lips, both asleep, no answer, and the plain last line before the goodnight; nothing explains it and nothing points at it, in the story or anywhere else. A deferred festive close keeps its own settled shape and the Easy question rests there   // V4.120: where a festive lullaby ending was chosen, the falling-asleep questions come together - the missed celebration, another day, and where the magic came from - and the grown-up answers both in one unheard whisper, so the close is not spent twice and the frame's whisper still stands
        // V4.91 (class B): the pass is rebuilt around the close's ORDER, which is fixed: the falling-asleep beats, then the exchange, then "happily ever after" where that ending is drawn, then the goodnight cluster, goodnight last. The V4.90 pass opened each close shape where it stood, and its fallback - the route the happily close takes - appended the exchange AFTER the happily line, breaking the closing-lines rule (the happily line must stand immediately before the goodnight cluster), and several shapes left the close stuttering (eyes closed, then almost asleep, then fast asleep said twice over). The pass now takes the close apart and rebuilds it in order: the trailing goodnight cluster is lifted off; a happily sentence is lifted out of what remains; the close's own falling-asleep is NORMALISED - its fast-asleep assertions are taken back to almost-asleep (the smile softened, the breath-out's "fell fast asleep" undone, the heavy eyes left heavy, the drift left at closed eyes, the Moon's and the yawn's "was fast asleep" sentences removed) - and the exchange is built from what the close has not already said (eyes closed only if they are not closed yet, almost asleep only if it is not already said), so the sequence runs once, in order: almost asleep, the mumbled question, the whispered maybe, fast asleep. Where the falling-asleep stands in the paragraph before the goodnight paragraph, the exchange is built there, and the happily and the goodnight follow it in theirs
        const GNRE91 = /((?:Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?(?:\s+(?:Goodnight|Good night|Night night|Sweet dreams|Sleep tight)[^.!]*[.!]?)*\s*)$/;
        const sleepy91 = s => /fast asleep|drifted off to sleep|eyes grew heavy|fell asleep|closed (?:his|her|their) eyes|eyes were closed|almost asleep/.test(s);
        const norm91 = s => { s = s.replace(new RegExp('[^.!?]*\\b' + pn90.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b[^.!?]*(?:snoring|fast asleep|fell asleep|already asleep)[^.!?]*[.!?]', 'g'), '');   // V4.123: nobody asleep then answering (Laurence, 2026-12-12: "In the van, Papa cannot be asleep first and then answer a question") - a grown-up asleep or snoring sentence standing before the whispered exchange is struck, in van nights and every close
            s = s.replace(/[^.!?]*\bfell asleep with a smile[^.!?]*[.!?]/, m => (m.startsWith(' ') ? ' ' : '') + eyes90 + ' eyes were closed. The ' + word90 + ' ' + were90 + ' almost asleep, with a smile.');
            s = s.replace(/, and fell fast asleep\./g, '.');
            s = s.replace(/[^.!?]*\beyes grew heavy\.\.\. and heavier\.\.\.[^.!?]*[.!?]/, m => (m.startsWith(' ') ? ' ' : '') + eyes90 + ' eyes grew heavy... and heavier...');
            s = s.replace(/,? and drifted off to sleep\./g, '.');
            s = s.replace(/\s*And (?:then|soon) (?:(?:he|she) was|they were) fast asleep\.?/g, '');
            s = s.replace(/\s{2,}/g, ' ').trim();
            return { s, eyes: /closed (?:his|her|their) eyes|eyes were closed/.test(s), almost: /almost asleep/.test(s) }; };
        const block91 = (eyes, almost) => life128 && life128.close && life128.close.before ? life128.close.before + core90 : (eyes ? '' : eyes90 + ' eyes were closed. ') + (almost ? '' : 'The ' + word90 + ' ' + were90 + ' almost asleep. ') + core90;   // V4.128: an overtired child kicks the blanket off and settles at last before the mumbled question, so the eyes-closed and almost-asleep prefix rests there and the whisper order stays honest
        if (!/Perhaps it came from a (wizard|fairy|witch|lizard|dairy|sandwich)/.test(parts.join(' '))) { let li91 = parts.length - 1; if (/^🤔/.test(parts[li91]) && li91 > 0) li91--;
            let tail91 = '', head91 = parts[li91]; const gm91 = head91.match(GNRE91); if (gm91) { tail91 = gm91[1].trim(); head91 = head91.slice(0, head91.length - gm91[1].length).trim(); }
            let happily91 = ''; const hm91 = head91.match(/\s*(?:And )?[Tt]hey all lived happily ever after\./); if (hm91) { happily91 = 'And they all lived happily ever after.'; head91 = head91.replace(hm91[0], ' ').replace(/\s{2,}/g, ' ').trim(); }
            const strip128 = s128 => { if (!(life128 && life128.close && life128.close.before)) return s128; let t128 = s128.replace(/[^.!?]*\b(?:eyes were closed|closed (?:their|her|his) eyes|almost asleep|fast asleep)\b[^.!?]*[.!?]/g, '').replace(/\s{2,}/g, ' ').trim(); if ((t128.match(/"/g) || []).length % 2) t128 = t128.replace(/"[^"]*\.\s+/, ''); return t128; };   // V4.128: no eyes-closed sentence stands before an overtired kicking-off   // V4.130 mill: stripping that sentence could take a closing quote with it and leave its opening quote dangling ("Tomorrow, we'll have another adventure. In bed, Frankie was overtired...) - the orphaned quoted sentence goes too, so speech marks always match
            if (!sleepy91(head91) && li91 > 0 && sleepy91(parts[li91 - 1])) { const n91 = norm91(parts[li91 - 1]), s91 = strip128(n91.s); parts[li91 - 1] = (s91 ? s91 + ' ' : '') + block91(n91.eyes, n91.almost); }
            else { const n91 = norm91(head91), s91 = strip128(n91.s); head91 = (s91 ? s91 + ' ' : '') + block91(n91.eyes, n91.almost); }
            parts[li91] = [head91, happily91, tail91].filter(Boolean).join(' '); } }   // V4.90: the grown-up frame (Laurence's rulings, the evening after V4.89) - the whispered ending is no longer one telling's (the wizardEnd gate is gone): the introduction and this ending are a matched pair, and the pair stands WHENEVER a grown-up came along, in every adventure and place, and in NEITHER half where none came. The whisper answers the introduction in kind: "Perhaps it came from a wizard" for a grown-up who is he, "...from a fairy" for one who is she (his ruling: a fairy, not a white witch), fitted by the same pron the introduction's {papaMagic} reads. A child, almost asleep, asks where the magic came from today; the grown-up - who would not say - whispers a MAYBE, unheard, the children already fast asleep; the goodnight stays last, and no "Shhh" stands anywhere (his standing rule). Class 129 guards the pair, both halves, both ways; class 130 guards the order
    if (deferredFestiveK && !papa && parts.length) { const deferred120 = deferredFestive120(), GNRE120 = /((?:Goodnight|Good night|Night night|Sweet dreams)[^.!]*[.!]?(?:\s+(?:Goodnight|Good night|Night night|Sweet dreams|Sleep tight)[^.!]*[.!]?)*\s*)$/;
        const sleepers120 = ppl.filter(x => !(x.kid && x.kid.adult)), many120 = sleepers120.length > 1, pron120 = many120 ? 'they' : sleepers120.length ? (sleepers120[0].pron === 'he' ? 'he' : 'she') : (H.pron === 'he' ? 'he' : 'she');
        const fast120 = many120 ? 'They were already fast asleep.' : (pron120 === 'he' ? 'He was already fast asleep.' : 'She was already fast asleep.');
        const norm120 = t => t.replace(/[^.!?]*\bfell asleep with a smile[^.!?]*[.!?]/, m => (m.startsWith(' ') ? ' ' : '') + (many120 ? 'Their eyes were closed.' : pron120 === 'he' ? 'His eyes were closed.' : 'Her eyes were closed.'))
            .replace(/, and fell fast asleep\./g, '.').replace(/,? and drifted off to sleep\./g, '.')
            .replace(/\s*And (?:then|soon) (?:(?:he|she) was|they were) fast asleep\.?/g, '')
            .replace(/[^.!?]*\b(?:was|were) fast asleep\b[^.!?]*[.!?]/g, m => /dreaming|smile/.test(m) ? '' : m.replace(/\b(?:was|were) fast asleep\b/, many120 ? 'were almost asleep' : 'was almost asleep'))
            .replace(/\s{2,}/g, ' ').trim();
        let li120 = parts.length - 1; if (/^🤔/.test(parts[li120]) && li120 > 0) li120--;
        let tail120 = '', head120 = parts[li120]; const gm120 = head120.match(GNRE120); if (gm120) { tail120 = gm120[1].trim(); head120 = head120.slice(0, head120.length - gm120[1].length).trim(); }
        const sleepy120 = t => /fast asleep|drifted off to sleep|eyes grew heavy|fell asleep|closed (?:his|her|their) eyes|eyes were closed|almost asleep/.test(t);
        const drowsy120 = t => sleepy120(t) ? '' : (many120 ? 'Their eyes were closed. They were almost asleep.' : pron120 === 'he' ? 'His eyes were closed. He was almost asleep.' : 'Her eyes were closed. She was almost asleep.');
        if (!sleepy120(head120) && li120 > 0 && sleepy120(parts[li120 - 1])) parts[li120 - 1] = [norm120(parts[li120 - 1]), deferred120.text, fast120].filter(Boolean).join(' ');
        else { const normed120 = norm120(head120); parts[li120] = [normed120, drowsy120(normed120), deferred120.text, fast120, tail120].filter(Boolean).join(' '); } }   // V4.120: with no grown-up along, nobody is dragged back into the bedroom to promise - the guide has been farewelled at the way out - so the children's two lines stand and sleep takes them; a solo sleeper's second line rests

    { // V4.150: CLASS 7 - unused introductions (structured test 2). Absence detector: an introduction whose distinctive thing never returns in a later paragraph is wired a return at a fitted anchor (tour, search, setback, celebration, journey home), never a new scene and never another's promised job. Taste items stand untouched: Gina counting/homework, hawthorn berries. Towers trait rests except at the beach, where a sandcastle tower can be knocked down honestly.
      const ask150 = p => /^🤔/.test(p);
      let last150 = parts.length - 1; while (last150 > 0 && ask150(parts[last150])) last150--;
      const N150 = tok.Name || names[0], F150 = F.name || '', H150 = names[0] || '';
      const HOME150 = /carried them home|chugged home|sailed home|flew .* home|went .* home|set off for home|journey home|all the way home|got home|Back home/i;
      const TOUR150 = /showed them|showed .* round|show .* around|tour/i;
      const SEARCH150 = /search|looking for|looked all around|listening|listened|tiptoed on/i;
      const CELEB150 = /party|dance|dancing|celebrat|cheered|fireworks|picnic|sing-song/i;
      const rows150 = [
        [/could be stubborn/, /stubborn|overtired/, 'home', '{N} got overtired and a little bit stubborn, just for a minute.'],
        [/got cross very quickly/, /\bcross\b|hungry/, 'setback', '{N} felt cross, just for a minute.'],
        [/could be very noisy/, /made a great noisy cheer/, 'celeb', '{N} made a great noisy cheer.'],
        [/did not like waiting/, /waited, even though waiting/, 'search', '{N} waited, even though waiting felt much too slow.'],
        [/liked to be in charge/, /took charge/, 'search', 'For a moment {N} took charge, and everyone listened.'],
        [/felt shy with new people/, /talked and talked|never stopped talking/, 'celeb', 'By now {N} never stopped talking, quite happily.'],
        [/missed what people said/, /Say it again/, 'tour', '{N} missed what was said, watching something wonderful. \'Say it again, please,\' said {N}.'],   // V4.169: trait return works in the scene, not tacked on
        [/sometimes dawdled/, /dawdl/, 'tour', '{N} dawdled behind, looking at everything, noticing the best things.'],
        [/very silly sometimes, especially at bath time/, /\bsilly\b/, 'home', '{N} got very silly, giggling all the way home.'],
        [/asked questions about everything/, /asked questions/, 'tour', '{N} asked questions about everything, one after another.'],
        [/walked into things, looking up/, /clouds were looking down|looked up, wondering/, 'home', '{N} looked up, wondering if the clouds were looking down.'],
        [/carried too much at once/, /carried too much|it all wobbled/, 'search', '{N} carried too much at once, and it all wobbled.'],
        [/sang the wrong words/, /wrong word/, 'celeb', '{N} sang one wrong word, very loudly, then laughed and laughed.'],
        [/tidy (child|children)/, /tidily|tidy way/, 'celeb', '{N} put everything back tidy, just where it belonged.'],
        [/knocking .* towers down/, /sandcastle tower/, 'celeb', '{N} knocked down the sandcastle tower. That was the best bit.'],
        [/tiny rainbows sprang up/, /tiny rainbows/, 'movement', '{F} tossed her rainbow mane, and tiny rainbows sprang up behind her.'],
        [/silver horn that glowed/, /\bhorn\b/, 'home', "{F}'s silver horn glowed softly in the dark."],
        [/cold, wet nose, and a tail/, /wet nose|wagged .* tail/, 'celeb', "{F}'s tail wagged and wagged, and her nose was cold and wet."],
        [/purr like a tiny engine/, /\bpurr/, 'celeb', '{F} purred and purred, like a tiny engine.'],
        [/patched-up ear and a red bow tie/, /bow tie/, 'celeb', "{F}'s red bow tie sat crooked after all the hugging."],
        [/big round eyes that could see in the dark/, /see in the dark/, 'home', '{F} could see in the dark with her big round eyes.'],
        [/no taller than a teacup/, /pointy red hat|teacup/, 'celeb', '{F} tipped her pointy red hat.'],
        [/white star on .* nose/, /white star|clip-clop/, 'home', '{F} went clip-clop, clip-clop, the white star shining on her nose.'],
        [/tiny black eyes that twinkled like currants/, /currant/, 'celeb', "{F}'s tiny black eyes twinkled like currants."],
        [/nose that could sniff out anything/, /sniffed the (?:air|pebble|trail)/, 'search', '{H} put his nose down and sniffed the trail. Sniff, sniff, sniff. Something small and lost had passed this way, not long ago.'],
        [/waggy tail/, /waggy|wagged .* tail/, 'celeb', "{H}'s waggy tail wagged and wagged."],
        [/muddy puddles and tummy tickles/, /tummy tickle/, 'home', '{H} rolled over for a tummy tickle.'],
        [/puffed out little clouds of smoke/, /clouds of smoke|toast and honey/, 'celeb', '{H} puffed out little clouds of smoke, warm and sparkly.'],
        [/fluffiest ears/, /fluffy ears/, 'search', "{H}'s fluffy ears twitched, and his nose twitched too."],
        [/always shared .* carrots/, /shared his carrots/, 'celeb', '{H} shared his carrots, as always.'],
        [/curled up into a tight, prickly ball/, /curled up/, 'home', '{H} curled up into a tight, prickly ball.'],
        [/lights flashed all the colours/, /lights flashed/, 'celeb', "{H}'s lights flashed all the colours of the rainbow."],
        [/could count stars, and mend toys/, /counted the stars/, 'home', '{H} counted the stars on the way home.'],
        [/mend toys/, /mended .*?(?:toy|button|wheel|strap)/, 'celeb', '{H} mended a loose button on his own chest panel with one careful twist. There. Good as new.'],
        [/little bit clumsy|rather clumsy/, /bumped into|tripped over|dropped .* and laughed/, 'movement', '{H} tripped over his own wheels, wobbled, and laughed. "I meant to do that," {H} said.'],
        [/armour that was a little bit too big/, /\bclank/, 'movement', "{H}'s armour went clank, clank, clank."],
        [/always polite, and always kind/, /\bpolite\b/, 'celeb', '{H} was polite to everyone, as always.'],
        [/trail of golden sparkles/, /golden sparkles/, 'movement', '{H} left a little trail of golden sparkles.'],
        [/parrot, Pickle/, /\bPickle\b/, 'celeb', 'Pickle sat on {H}\'s shoulder. "Ahoy!" said Pickle.'],
        [/bunk beds/, /\bbunk\b/, 'home', 'Their bunk beds were waiting at home.'],
        [/red front door/, /red front door/, 'home', 'Soon the red front door would shut softly behind them.'],
        [/Animal Hospital charity shop/, /charity-shop toys/, 'home', 'The charity-shop toys were waiting by the bed.'],
      ];
      const used154 = new Set();
      for (const [intro150, payoff150, zone154, sent150] of rows150) {   // V4.154: faults1 - a return stands at its own beat, never jammed at the first paragraph an anchor word happens to match: tour returns on the tour, search returns before the find, celebration returns after it, home returns on the way home, one return to a paragraph, and where no paragraph in the zone can carry it honestly it stands in a short paragraph of its own at that beat
        const i150 = parts.findIndex(p => intro150.test(p)); if (i150 < 0) continue;
        if (parts.slice(i150 + 1).some(p => payoff150.test(p))) continue;
        if (/bunk/.test(intro150.source) && parts.slice(i150 + 1).some(p => /made a camp|van night/.test(p))) continue;   // camp/van close supersedes the bunk beds
        let last154 = parts.length - 1; while (last154 > 0 && ask150(parts[last154])) last154--;
        const find154 = (() => { const f = parts.findIndex(p => /giving Mr Buttons a great big hug|gave (?:him|it|Mr Buttons) back|found Mr Buttons|pulled it out together|wooden chest|Mummy Duck gathered|got your mummy back|last lost note|home again, home we go|den was finished|Bertram bowed|clapped him on|Pling.*blinking home|ship.*blinks back|found the lot/i.test(p) && !ask150(p)); return f < 0 ? Math.floor(parts.length / 2) : f; })();
        const home154 = (() => { const h = parts.findIndex((p, k) => k > find154 && /set off for home|led .* back (?:along|the way|to)|carried (?:them|him|her) home|went slowly home|Back home\.|Home at last|climbed back (?:onto|into)|motored home|pedalled slowly home|sailed home|chugged home|sat on the magic carpet again|went back indoors|went back through|Finally, .* got home/i.test(p) && !ask150(p)); return h < 0 ? last154 : h; })();
        const tour154 = parts.findIndex(p => /(First came|showed .* around|showed them|showed .* places)/.test(p) && !/promised to show|had said .* show/.test(p));
        const askTail158 = (() => { for (let k = find154 + 1; k < parts.length; k++) if (ask150(parts[k]) && /favourite part/.test(parts[k])) return k; return parts.length; })();   // V4.158: no return stands after the favourite-part question or orphaned before home (about 11/42 structured tellings) - the question closes the adventure, so every return's zone ends where it begins
        const bad154 = k => ask150(parts[k]) || k >= askTail158 || used154.has(k) || /"Goodbye," said|^"?Goodbye,|One sign said/.test(parts[k]) || (zone154 !== 'home' && /led .* back (?:along|the way|to)|set off for home/.test(parts[k]));
        const cand154 = (lo, hi, re) => { for (let k = lo; k < hi; k++) if (k > i150 && !bad154(k) && (!re || re.test(parts[k]))) return k; return -1; };
        let j154 = -1, insert154 = -1;
        if (zone154 === 'tour') { if (tour154 > i150 && !bad154(tour154)) j154 = tour154; else if (tour154 < 0) { j154 = cand154(i150 + 1, find154, /search|followed|led the way|walked|looking/); if (j154 < 0) insert154 = find154; } else insert154 = tour154 + 1; }   // a telling with no tour (river teddy) carries its tour traits on the search, where dawdling and not listening honestly happen
        else if (zone154 === 'search') { j154 = cand154(Math.max(tour154 + 1, i150 + 1), find154, /search|looking|listening|listened|followed|footprints|gathered|carried|quiet|still/); if (j154 < 0) j154 = cand154(Math.max(tour154 + 1, i150 + 1), find154, null); if (j154 < 0) insert154 = find154; }
        else if (zone154 === 'setback') { j154 = cand154(Math.max(tour154 + 1, i150 + 1), find154 + 1, /gone|empty|Oh no|missing|not there|wasn't there/); }   // V4.173: no real setback in this telling, the cross return rests - never bolted in at the find to get the jeopardy up (Laurence, 2026-12-15) its own paragraph before the find, with its cause, not jammed after the tour or the party for no reason
        else if (zone154 === 'celeb') { j154 = /tidy/.test(sent150) ? cand154(find154 + 1, home154, /picnic|party|shared|cake|sandwiches/) : -1; if (j154 < 0) j154 = cand154(find154 + 1, home154, /party|dance|dancing|picnic|fireworks|sing|cheer|laugh|shared|cake|sandwiches|celebrat/); if (j154 < 0) j154 = cand154(find154 + 1, home154, null); if (j154 < 0) insert154 = Math.min(home154, askTail158); }
        else if (zone154 === 'movement') { j154 = cand154(Math.max(tour154 + 1, i150 + 1), Math.min(home154, askTail158), /trotted|hurried|followed|led|walked|fluttered|flew|clip-clop/); if (j154 < 0) insert154 = Math.min(home154, askTail158); }
        else { j154 = cand154(home154, Math.min(last154, askTail158), /home|bed|dark|stars|moon|back|way/); if (j154 < 0) j154 = cand154(home154, Math.min(last154, askTail158), null); if (j154 < 0) { const markers158 = /got overtired and a little bit stubborn|got very silly, giggling|silver horn glowed|bunk beds were waiting|red front door would shut|rolled over for a tummy tickle|counted the stars on the way home|looked up, wondering|charity-shop toys were waiting|big round eyes|white star shining|curled up into a tight/g; for (let k158 = home154; k158 < Math.min(last154, askTail158); k158++) if (!ask150(parts[k158]) && /carried (?:them|him|her) (?:slowly )?home|all the way home|chugged home|sailed home|motored home|pedalled .* home|went (?:slowly )?home|back through|back along/.test(parts[k158]) && (parts[k158].match(markers158) || []).length < 2) { j154 = k158; break; } } if (j154 < 0) j154 = -2; }   // a third home return weaves into the final home paragraph itself, before the goodnight cluster - never a list of three on the ride, never orphaned   // two home returns may share the journey-home paragraph (silly giggling and bunk beds waiting both belong to that ride); a second orphaned paragraph before the question is the fault this class kills   // V4.158: a home return weaves into the journey home itself (giggling all the way home, the horn glowing in the dark, bunk beds waiting) - the lead-back paragraph can carry it honestly, and where nothing can, it stands before the favourite-part question, never after it
        let text154 = sent150.replace(/\{N\}/g, N150).replace(/\{NW\}/g, group ? 'were' : 'was').replace(/\{F\}/g, F150).replace(/\{H\}/g, H150);
        if (zone154 === 'setback' && insert154 >= 0) text154 += ' ' + N150 + (group ? ' were' : ' was') + ' hungry, and it was still hidden.';
        if (zone154 === 'celeb' && /tidy/.test(sent150) && j154 >= 0 && /danced|dancing/.test(parts[j154])) { insert154 = j154 + 1; j154 = -1; }   // tidying stands after the dance, in its own paragraph, never mid-dance
        if (j154 === -2) { const cluster158 = /goodnight cuddle|goodnight pat|tucked up|snuggled (?:down|into)|jumped into bed|eyes were closed|eyes grew heavy|gave a big yawn|mumbled|murmured|Where did the magic come|fast asleep|fell asleep|almost asleep|Sweet dreams|happily ever after|called an Easy|still loved to explore|was just the same/; const lastText158 = parts[last154]; let ci158 = lastText158.search(cluster158); if (ci158 > 0) { const before158 = lastText158.slice(0, ci158); const boundary158 = Math.max(before158.lastIndexOf('. '), before158.lastIndexOf('! '), before158.lastIndexOf('? ')); ci158 = boundary158 >= 0 ? boundary158 + 2 : 0; } parts[last154] = ci158 > 0 ? (lastText158.slice(0, ci158).trim() + ' ' + text154 + ' ' + lastText158.slice(ci158)).replace(/\s{2,}/g, ' ') : text154 + ' ' + lastText158; used154.add(last154); }
        else if (j154 > i150) { parts[j154] += ' ' + text154; used154.add(j154); }
        else if (insert154 > i150) { parts.splice(insert154, 0, text154); const shifted154 = new Set(); used154.forEach(k => shifted154.add(k >= insert154 ? k + 1 : k)); used154.clear(); shifted154.forEach(k => used154.add(k)); used154.add(insert154); }
      }
    }

    { // V4.151: CLASS 8 closing guard - present at the find, thanked at the goodbye, and no party sentence lends the friend hands, knees or a clap she has not got. Source tokens carry the fitted forms; this pass catches the crowd-expanded party lines and the find/goodbye absences the dense batch counted.
      const seven151 = ['teddy','treasure','duckling','lullaby','trick','den','alien'].includes(probK);
      if (seven151 && !F.none && F.name) {
        const fn151 = String(F.name), esc151 = fn151.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const low151 = x => x.charAt(0).toLowerCase() + x.slice(1), applauseDone151 = low151(fill(applause151)), entryDone151 = low151(fill(entry151)), reactionDone151 = fill(reaction151);
        const strip151 = list => list.replace(new RegExp(', ' + esc151 + '(?= and |$)'), '').replace(new RegExp('^' + esc151 + ' and '), '').replace(new RegExp(' and ' + esc151 + '$'), '').replace(new RegExp(', ' + esc151 + '$'), '');
        for (let i151 = 0; i151 < parts.length; i151++) {
          if (/^🤔/.test(parts[i151])) continue;
          parts[i151] = parts[i151].split(/(?<=[.!?])\s+/).map(sent151 => {
            let m151 = sent151.match(new RegExp('^(.+) clapped along\\.$'));
            if (m151 && m151[1].includes(fn151) && !/tiny hands|soft paws/.test(sent151)) return strip151(m151[1]) + ' clapped along. ' + fn151 + ' ' + applauseDone151 + ' along too.';
            m151 = sent151.match(new RegExp('^' + esc151 + ' clapped loudest of all\\.$'));
            if (m151) return fn151 + ' ' + applauseDone151 + ', loudest of all.';
            if (/^(They|Everyone|Everybody) (laughed and )?clapped( along)?\b/.test(sent151)) return tok.Name + ' clapped along. ' + fn151 + ' ' + applauseDone151 + ' along too.';
            if (/^So they dug with their hands\.$/.test(sent151)) { const dig151 = { unicorn: 'scraped with one hoof', pony: 'scraped with one hoof', puppy: 'dug with ' + fill('{fhis}') + ' paws', kitten: 'dug with ' + fill('{fhis}') + ' little paws', teddy: 'dug with ' + fill('{fhis}') + ' soft paws', owl: 'scratched with ' + fill('{fhis}') + ' talons', fairy: 'dug with ' + fill('{fhis}') + ' tiny hands', hedgehog: 'snuffled and pushed with ' + fill('{fhis}') + ' nose' }[fk151]; if (dig151) return tok.Name + ' dug with ' + (names.length > 1 ? 'their' : low151(fill('{his}'))) + ' hands. ' + fn151 + ' ' + dig151 + '.'; }
            m151 = sent151.match(new RegExp('^(.+) wound it up, and it played a sleepy tune\\.$'));
            if (m151 && m151[1].includes(fn151)) return strip151(m151[1]) + ' wound it up, and it played a sleepy tune. ' + reactionDone151;
            m151 = sent151.match(new RegExp('^(.+) (crawled|tiptoed) (inside|through)\\.$'));
            if (m151 && m151[1].includes(fn151) && ['unicorn','pony','owl','fairy'].includes(fk151)) return strip151(m151[1]) + ' ' + m151[2] + ' ' + m151[3] + '. ' + fn151 + ' ' + entryDone151.replace(/ inside$/, ' ' + m151[3]) + '.';
            return sent151;
          }).join(' ');
        }
        const FIND151 = { teddy: /gave (him|her|it) back|Mr Buttons waved|found Mr Buttons|Sam gave/i, treasure: /pulled it out|wooden chest|chocolate coins|found the lot/i, duckling: /Mummy Duck gathered|That's Mummy Duck|got your mummy back/i, lullaby: /last lost note, drifting|found themselves back|Curled up there/i, trick: /Splash!|fell off the bridge/i, den: /den was finished/i, alien: /spaceship zoomed|Goodbye, Pling|Home safe/i }[probK];
        const fi151 = parts.findIndex(p => FIND151.test(p) && !/^🤔/.test(p));
        if (fi151 >= 0 && !parts.slice(fi151, fi151 + 2).some(p => p.includes(fn151))) parts[fi151] += ' ' + reactionDone151;
        const tail151 = parts.slice(Math.floor(parts.length * 2 / 3)).join(' ');
        if (!new RegExp('Thank you for coming, ' + esc151 + '|Goodnight, ' + esc151 + '|Goodbye, ' + esc151).test(tail151)) {
          let gi151 = -1;
          for (let i151 = parts.length - 1; i151 >= Math.floor(parts.length / 2); i151--) if (parts[i151].includes(fn151) && /Goodbye,|set off for home|led .* back|waved goodbye, and went on|goodnight in words/.test(parts[i151]) && !/fast asleep|fell asleep/.test(parts[i151])) { gi151 = i151; break; }
          if (gi151 < 0) for (let i151 = parts.length - 2; i151 >= Math.floor(parts.length / 2); i151--) if (parts[i151].includes(fn151) && !/fast asleep|fell asleep|Goodnight\.?$/.test(parts[i151])) { gi151 = i151; break; }
          if (gi151 >= 0) parts[gi151] += ' "Thank you for coming, ' + fn151 + '," said ' + (tok.oneName || names[0]) + '.';
        }
      }
    }
    { // V4.154: faults1 - Sam present at the find and the dance; Clem talks only on the magic beach
      if (probK === 'teddy') {
        const find154 = parts.findIndex(p => /giving Mr Buttons a great big hug|gave (?:him|it|Mr Buttons) back|Sam gave/.test(p));
        if (find154 >= 0 && !/\bSam\b/.test(parts[find154])) parts[find154] += ' Sam was right there too, quiet as a mouse.';   // the cousin tellings: Sam searched beside them, so Sam is there when Mr Buttons is found, not absent until the party
        const bye154 = parts.findIndex(p => /"Goodbye, Sam,"/.test(p));
        parts.forEach((p, k) => { if (find154 >= 0 && k > find154 && (bye154 < 0 || k < bye154) && /\b(danced|dancing)\b/.test(p) && !/\bSam\b/.test(p)) parts[k] += ' Sam danced too, in the middle of it all.'; });
      }
      if (placeK === 'beach' && probK !== 'teddy' && P.helperShort === 'Clem' && !/magic beach/.test(parts.join(' '))) {
        const ci154 = parts.findIndex(p => /\bClem\b/.test(p));
        if (ci154 >= 0) parts[ci154] += ' Clem lived on the magic beach, where crabs could talk.';   // the beach teddy's Clem is a real crab and silent (Mum guides); every sibling beach where Clem guides is named the magic beach, so the two beaches never clash - Treasure Hunt, built round Clem, stands
      }
    }
    { // V4.155: RESEARCH A - one failed try before the find/solve, fitted to each of the seven Little Ones adventures, and paragraph hooks where honest (child-writing research 2026-12-14, suggestions 1-2, Laurence approved automatic implementation). The try uses the adventure's own datum, fails funny or kind, the child learns from it and still solves; the helper's datum stands, nobody's promised job is taken, nobody is furniture (everyone listens/tiptoes where the party must stay present). Each failed-try paragraph ends on a hook - a question, a sound, a half-reveal - and one earlier search paragraph ends on an honest question too; not every paragraph, and the bedtime close is untouched, so the slowing at the end stands. Kill combinations: no try where its datum has not been established, no wish jar before the button (it is introduced after), no Sam named before the teddy find, no refrain, click or goodnight spent in the try.
      const seven155 = ['teddy', 'treasure', 'duckling', 'lullaby', 'trick', 'den', 'alien'].includes(probK);
      if (seven155) {
        const one155 = tok.oneName || names[0];
        const solve155 = {
          teddy: /giving (?:Mr Buttons|Ellie) a great big hug/,
          treasure: /pulled it out together/,
          duckling: /had an idea\. "The footprints go this way/,
          lullaby: /cosiest place/,
          trick: /clapped and clapped|bet you cannot count/,
          den: /fell down flat/,
          alien: /big red button shone/
        }[probK];
        const si155 = parts.findIndex(q => solve155.test(q) && !/^\u{1F914}/u.test(q));
        if (si155 > 4) {
          const before155 = parts.slice(0, si155).join(' ');
          let try155 = '';
          if (probK === 'teddy')
            try155 = '';   // V4.163: Laurence - P18/P19 deleted, they are terrible; do not add text just to get the jeopardy up, it does not work. The teddy jeopardy arises from the story itself: gone, pebble, footprints, empty castle, boat
          else if (probK === 'treasure')
            try155 = '';   // V4.168: Laurence - do not add text just to get the jeopardy up; Treasure jeopardy arises from the story: a map, a clue, four caves, nobody knowing which
          else if (probK === 'duckling' && /feather/.test(before155)) {
            const actor155 = (parts[si155].match(/^(.+?) had an idea\./) || [])[1] || one155;
            try155 = actor155 + ' hurried after the footprints, quick as quick. The footprints twisted this way and that. Soon ' + actor155 + ' had lost the trail. The duckling peeped, small and sad. "Sorry," said ' + actor155 + '. "Hurrying muddles everything. Slowly is better." So everyone went back to the feather. Then, from round the bend, came a soft sound. Was that a quack?';
          } else if (probK === 'lullaby' && /three notes/.test(before155))
            try155 = one155 + ' sang the three notes as loudly as possible. "La, Laa, Laaa!" Nothing answered at all. ' + one155 + ' laughed at the great big sound. "Too loud," said ' + one155 + '. "The last note is a sleepy note." So everyone listened, soft and still. Then something went past them, very softly. What was that?';
          else if (probK === 'trick' && /teatime/.test(before155))
            try155 = one155 + ' bowed very low, just as Bertram had at teatime. Back came Bertram\'s bow, nose to the bridge. But he stayed right in the middle. A bow was not enough. He wanted more than a bow. Then ' + one155 + ' saw his grin grow bigger. What did Bertram want most of all?';
          else if (probK === 'trick' && /counted every step home/.test(before155)) {
            const bm155 = parts[si155].match(/watched (.+?) count (his|her) toes/);
            if (bm155) { const bn155 = bm155[1], bc155 = bn155.charAt(0).toUpperCase() + bn155.slice(1); try155 = one155 + ' counted the stones on the bridge, out loud. "One, two, three!" ' + bc155 + ' counted them too, happily. But ' + bn155 + ' stayed right in the middle. Counting stones was too easy. ' + (bm155[2] === 'her' ? 'She' : 'He') + ' needed a count that would take ages. What could ' + bn155 + ' count for a very long time?'; }
          } else if (probK === 'den' && /roof/.test(before155))
            try155 = one155 + ' tried to make the roof thicker, all at once. Wibble, wobble went the den. ' + one155 + ' stopped just in time, laughing. "Bit by bit," said ' + one155 + '. "That is the way." So everyone took the extra weight off again. But would it all stay up?';
          else if (probK === 'alien' && /antennae wiggled to the song/.test(before155))
            try155 = one155 + " followed Pling's wiggling antennae, just in case. They wiggled this way. They wiggled that way. But they were dancing to the song. They were not pointing at the button. \"Antennae dance,\" said " + one155 + '. "Eyes look." So everyone looked properly, eyes wide open. Then something red shone, just ahead. Could that be it?';
          if (try155) {
            // one earlier honest hook, on a search/middle paragraph of this adventure
            const hooks155 = {
              teddy: [[/just the right size for (?:Mr Buttons|Ellie)/, ' Where had ' + teddyName + ' gone next?'], [/started the search for/, ' But who had taken ' + teddyName + '?']],
              treasure: [[/second clue/, ' Where would the clue send them?']],
              duckling: [[/pointed at the mud/, ' Would the footprints still be there?']],
              lullaby: [[/lined the three notes up/, ' Where was the last note hiding?']],
              trick: [[/have to be clever/, ' But how?']],
              den: [[/den began to grow/, ' Would it stand up tall and strong?']],
              alien: [[/off they went to look for the button/, ' Where had it popped to?']]
            }[probK];
            for (const [re155, hook155] of hooks155) {
              const hi155 = parts.findIndex((q, k) => k > 3 && k < si155 && re155.test(q) && !/^\u{1F914}/u.test(q) && !/\?["']?$/.test(q.trim()));
              if (hi155 >= 0) { parts[hi155] += hook155; break; }
            }
            parts.splice(si155, 0, try155);
          }
        }
      }
    }
    { // V4.156: RESEARCH B - two planted rich words a telling (ages 4-5) and one echo line at the close (child-writing research 2026-12-14, suggestions 4 and 6, Laurence approved automatic implementation). Each word is introduced in this adventure's own scene, exemplified by what is happening there (never dictionary-defined, never a word list bolted on), and repeated in a different context: the first word in the failed try or the find and again at the payoff, the second at the payoff and again in the echo. The words belong to the adventure's own things - the teddy, the chest, the duckling's feathers, the notes, the blocker, the den, the spaceship - so they are true in every place that adventure honestly goes. Kill combinations: no word before its thing has been seen (no shimmering key before the chest, no luminous ship before the button, no voyage before Pling leaves, no cherished teddy before the find, so Sam is never named early), no refrain, click or goodnight spent on a rich word, and no echo where the opening it mirrors did not stand. The echo mirrors this telling's opening - still loved to explore, or the home just the same - changed by tonight's adventure, and stands before the goodnight cluster: before the cuddle, the sleep, the whisper frame and the happily-ever-after, with the goodnight last and the Easy leaving never explained.
      const seven156 = ['teddy', 'treasure', 'duckling', 'lullaby', 'trick', 'den', 'alien'].includes(probK);
      if (seven156) {
        const names156 = tok.Name || names[0], one156 = tok.oneName || names[0];
        const find156 = (re, from) => parts.findIndex((q, k) => k >= (from || 0) && re.test(q) && !/^\u{1F914}/u.test(q));
        const after156 = (i, re, text) => { if (i < 0 || !re.test(parts[i])) return false; parts[i] = parts[i].replace(re, m => m + ' ' + text); return true; };
        const before156 = (i, re, text) => { if (i < 0 || !re.test(parts[i])) return false; parts[i] = parts[i].replace(re, m => text + ' ' + m); return true; };
        const append156 = (i, text) => { if (i >= 0) parts[i] += ' ' + text; };
        const try156 = {
          teddy: /Tiptoe-quiet was the way/, treasure: /Too heavy for one/,
          duckling: /Hurrying muddles everything/, lullaby: /The last note is a sleepy note/,
          trick: /A bow was not enough|Counting stones was too easy/,
          den: /Wibble, wobble went the den/, alien: /Antennae dance/
        }[probK];
        const payoff156 = {
          teddy: /giving (?:Mr Buttons|Ellie) a great big hug/,
          treasure: /pulled it out together/,
          duckling: /Mummy Duck gathered her baby under her wing/,
          lullaby: /Curled up there/,
          trick: /clever way past/,
          den: /den was finished/,
          alien: /spaceship zoomed away/
        }[probK];
        const ti156 = find156(try156), pi156 = find156(payoff156, Math.max(ti156, 0));
        let changed156 = '', echoTail156 = '';
        if (probK === 'teddy') {
          after156(pi156, /giving (?:Mr Buttons|Ellie) a great big hug\./, 'His breathing went in and out, in and out.');   // V4.163: Laurence - His breathing; cut all the cherished stuff
          changed156 = placeK === 'beach' ? 'chanting very loudly and following the footprints' : 'tiptoeing and following the footprints';
          echoTail156 = 'And ' + teddyName + ' was safe again.';
        } else if (probK === 'treasure') {
          const gi156 = find156(/dots were glowing/);
          if (gi156 >= 0) parts[gi156] = parts[gi156].replace('The dots were glowing.', 'The dots were shimmering, on and off, on and off.');   // V4.182: shimmering stands alone - glowing and shimmering both was one idea said twice
          if (!after156(pi156, /tiny music box\./, 'The golden key was shimmering in the light.')) after156(pi156, /(?:melody that would be great to dance to|fast, clicking tune)\./, 'The golden key was shimmering in the light.');
          changed156 = 'following the clues';
          echoTail156 = '';
        } else if (probK === 'duckling') {
          before156(ti156, /So everyone went back to the feather\./, "The duckling's downy feathers stood up, soft and fluffy.");
          after156(pi156, /Mummy Duck gathered her baby under her wing\./, 'The downy feathers settled flat again.');
after156(pi156, /The downy feathers settled flat again\./, 'Behind her, the water was rippling softly.');
          changed156 = 'going slowly';
          echoTail156 = 'Somewhere behind, the water was still rippling softly.';
        } else if (probK === 'lullaby') {
          after156(ti156, /Nothing answered at all\./, 'It was not a melody yet. A melody needs its last note.');
          after156(pi156, /softest, sweetest song in the world\./, 'Now the melody was whole, all four notes together.');
          if (!after156(pi156, /She sang the last line sitting down\./, 'The Lullaby Bird was drowsy, head nodding, eyes closing.'))
            before156(pi156, /"A song is only/, 'The Lullaby Bird was drowsy, head nodding, eyes closing.');
          changed156 = 'listening for the last note';
          echoTail156 = 'Now ' + names156 + (names.length > 1 ? ' were' : ' was') + ' drowsy too.';
        } else if (probK === 'trick') {
          if (!before156(ti156, /What did Bertram want most of all\?/, 'Being patient meant watching, and waiting, and not pushing past.'))
            before156(ti156, /What could .+ count for a very long time\?/, 'Being patient meant watching, and waiting, and not pushing past.');
          before156(pi156, /"There's always a clever way past,"/, names156 + ' felt gleeful, and grinned and grinned.');
          changed156 = 'being patient, then clever';
          echoTail156 = 'That gleeful feeling stayed with ' + (names.length > 1 ? 'them' : one156) + '.';
        } else if (probK === 'den') {
          before156(ti156, /But would it all stay up\?/, 'It was not sturdy yet. Sturdy things do not wibble and wobble.');
          after156(pi156, /den was finished\./, 'Now the den was sturdy. It did not wibble. It did not wobble.');
          after156(pi156, /And then it felt like home\./, 'It was a shelter, snug and safe inside.');
          changed156 = 'building bit by bit';
          echoTail156 = 'Home was a shelter too, just like the den.';
        } else if (probK === 'alien') {
          const si156 = find156(/big red button shone/, Math.max(ti156, 0));
          after156(si156, /big red button shone[^.]*\./, 'It was luminous, shining all by itself.');
          after156(pi156, /Blink, blink, blink went the lights!/, 'The whole ship was luminous now.');
          after156(pi156, /spaceship zoomed away\./, "Pling's voyage home had begun, all the way to her mummy.");
          changed156 = 'catching starlight in a jar';
          echoTail156 = "Pling's voyage home had ended safely.";
        }
        // The echo: this telling's opening, changed by tonight, before the goodnight cluster.
        let li156 = parts.length - 1;
        while (li156 > 0 && /^\u{1F914}/u.test(parts[li156])) li156--;
        const opening156 = parts[0] || '';
        let first156 = '';
        if (/liked to explore/.test(opening156)) first156 = names156 + ' still liked to explore.';
        else {
          const hm156 = opening156.match(/lived in (?:a|an) ([^.]+)\./) || opening156.match(/pink over (?:a|an) ([^.]+)\./);
          first156 = /got (?:back )?home to (?:the|a)|tiptoed into (?:the|a)/.test(parts[li156]) ? 'It was just the same.' : hm156 ? 'The ' + hm156[1].replace(/, with /, ' with ').replace(/ in a street.*$/, '') + ' was just the same.' : 'Home was just the same.';
        }
        const echo156 = probK === 'treasure' ? '' : first156 + ' But tonight, exploring had meant ' + changed156 + '. ' + echoTail156;   // V4.170: Laurence cut the treasure echo, still-love-to-explore to keepsake tune
        const cluster156 = /had a warm drink|brushed (?:their|his|her) teeth|goodnight cuddle|goodnight pat|tucked up|snuggled (?:down|into)|jumped into bed|eyes were closed|eyes grew heavy|gave a big yawn|mumbled|murmured|Where did the magic come|fast asleep|fell asleep|almost asleep|Sweet dreams|happily ever after|called an Easy|finger to (?:his|her) lips|closed (?:his|her|their) eyes|thought about all the lovely|drifted off to sleep/;
        const last156 = parts[li156];
        const sentRe156 = /[^.!?]+[.!?]+["']?\s*/g;
        let insertAt156 = -1, m156;
        while ((m156 = sentRe156.exec(last156)) !== null) {
          if (cluster156.test(m156[0])) { insertAt156 = m156.index; break; }
          if (m156.index + m156[0].length >= last156.length) break;
        }
        if (insertAt156 < 0) { // no cluster sentence found: stand before the goodnight itself
          const gm156 = last156.search(/(?:Sweet dreams|Goodnight|Good night|Night night)/);
          insertAt156 = gm156 >= 0 ? gm156 : last156.length;
        }
        if (echo156) parts[li156] = (last156.slice(0, insertAt156) + echo156 + ' ' + last156.slice(insertAt156)).replace(/\s{2,}/g, ' ').trim();
      }
    }
    { // V4.159: AGE RE-PITCH - the junior jeopardy brief becomes the working brief for the main shelf (Laurence, 2026-12-14: aim at least 8; Frankie and Flora are highly intelligent sixes and the 4-5 pitch was too low). Every one of the seven adventures now passes the shape: a want named early in the child's own terms, a personal visible cost if it fails, TWO failed tries (the V4.155 try and a bigger or funnier one before it, each teaching the datum the solve uses), a low point shown not announced, the child turn from fair-play clues already standing, and the happy outcome earned with the echo carrying what tonight cost. The grown-up or guide steps back at the low point - limited, sometimes wrong (the signpost-swap), never the solver; the guide's datum stands and nobody's promised job is taken. Rich words rise from two to four a telling, planted in scene and repeated in a different context. Humour callbacks do plot work at the payoff: the first failure is named as the thing that taught the solve. Sentences re-pitch upwards to a 22-word cap, one idea to a sentence, fitted variation with short sentences at the low point; the close still slows and the goodnight stays last. Signpost-swap only where honest separation stands: a grown-up along (the spell wearing off as they turn home), the guide said goodbye to, the same signpost met again on the way back - tonight and promise signs swapped, the Home sign on the homeward side still true, the grown-up wrong down the promise way, the child working it out from their own footprints. Both ways are safe; nobody is truly lost at bedtime. Kill combinations: no second try where its datum is not established (a fitted fallback stands), no Sam, wish jar, refrain, click or goodnight spent in a try, no swap without a grown-up or before the guide's goodbye.
      const seven159 = ['teddy', 'treasure', 'duckling', 'lullaby', 'trick', 'den', 'alien'].includes(probK);
      if (seven159) {
        const A159 = tok.oneName || names[0], B159 = names.length > 1 ? tok.oneName2 : A159;
        const find159 = (re, from) => parts.findIndex((q, k) => k >= (from || 0) && re.test(q) && !/^🤔/u.test(q));
        const try1_159 = { teddy: /Tiptoe-quiet was the way/, treasure: /Too heavy for one/, duckling: /Hurrying muddles everything/, lullaby: /The last note is a sleepy note/, trick: /A bow was not enough|Counting stones was too easy/, den: /Wibble, wobble went the den/, alien: /Antennae dance/ }[probK];
        const payoff159 = { teddy: /giving (?:Mr Buttons|Ellie) a great big hug/, treasure: /pulled it out together/, duckling: /Mummy Duck gathered her baby under her wing/, lullaby: /Curled up there/, trick: /clever way past/, den: /den was finished/, alien: /spaceship zoomed away/ }[probK];
        const ti159 = find159(try1_159), pi159 = find159(payoff159, Math.max(ti159, 0));
        const stepBack159 = (probK === 'teddy' && placeK === 'beach' && !papa) ? A159 + ' took a slow breath. "Think," ' + A159 + ' said. "Think properly."' : papa ? tok.papa + ' stepped back. "This one is yours," ' + tok.papa + ' said. "I shall keep everyone together."' : (P.helperShort ? P.helperShort + ' shook ' + (P.hshe === 'he' ? 'his' : 'her') + ' head slowly. "That is all I know," ' + P.helperShort + ' said.' : A159 + ' took a slow breath.');
        const before159 = ti159 > 0 ? parts.slice(0, ti159).join(' ') : '';
        let want159 = '', second159 = '', callback159 = '';
        if (probK === 'teddy') {
          want159 = '"We have to find ' + teddyName + ' before bedtime," said ' + A159 + '. "He is missing, and tonight will feel all wrong without him."';   // V4.162: Laurence - from however cut to the end, none of the forlorn stuff works, removed everywhere
          second159 = ''; callback159 = '';   // V4.163: Laurence - no bolted tries in the teddy telling; jeopardy must arise from the story
        } else if (probK === 'treasure') {
          want159 = '"I want to follow every clue properly," said ' + A159 + '. "Somebody hid this map for a reason."';
          second159 = ''; callback159 = '';   // V4.168: no bolted second try in Treasure either; the four caves are the low point the story itself provides
        } else if (probK === 'duckling') {
          want159 = '"We have to find her mummy before dark," said ' + A159 + '. "A duckling alone at night will be cold, and frightened, and much too small for the dark, without its mother anywhere near." Somewhere close by came a trembling peep.';
          second159 = A159 + ' called out loudly, "Mummy Duck! Mummy Duck! Where are you?" at the top of a very helpful voice. The trembling peep stopped at once. Silence. Complete silence. "I have frightened her," said ' + A159 + ', in a much smaller voice. ' + stepBack159 + ' Then ' + B159 + ' held up one ' + (B159 === 'Wolfy' ? 'paw' : 'hand') + '. What would a frightened duckling listen for?';
          callback159 = 'The silence after shouting had taught them how to listen. No trembling peep was hiding now.';
        } else if (probK === 'lullaby') {
          want159 = '"I want the whole song tonight," said ' + A159 + '. "If the last note stays lost, the Lullaby Bird will sit silent, and nobody here will sleep properly, however tired everybody feels." A lingering silence hung over everything.';
          second159 = A159 + ' hummed the three notes and left a gap where the last one belonged. Perhaps the song would mend itself, out of politeness. It did not. The gap stayed empty. Nobody answered. "It will not sing itself," said ' + B159 + '. ' + stepBack159 + ' Then ' + A159 + ' listened to the lingering silence. Where had the last note gone?';
          callback159 = 'The empty gap had shown them exactly what was missing. Nothing was lingering now.';
        } else if (probK === 'trick') {
          const bm159 = before159.match(/called (\w+)\./), bn159 = bm159 ? bm159[1] : 'Bertram';
          const bf159 = /She was right in the way|She counted the party/.test(before159);
          want159 = '"We have to get past before dark," said ' + A159 + '. "The long way round would take hours, and this bridge is the only way home that we know, before the light goes." ' + bn159 + ' stood immovable in the middle.';
          second159 = A159 + ' tried to squeeze past quickly, on the very edge, holding a breath in. Perhaps nobody would notice. ' + bn159 + ' stepped sideways at once. Still blocked. Completely blocked. "We shall have to turn back," said ' + B159 + '. ' + stepBack159 + ' Then ' + A159 + ' stayed watchful instead of pushing. What did ' + bn159 + ' actually want?';
          callback159 = 'Trying to squeeze past had taught them to watch ' + (bf159 ? 'her' : 'him') + ' instead. Being watchful had found the clever way. ' + (bf159 ? 'She' : 'He') + ' was not immovable after all.';
        } else if (probK === 'den') {
          want159 = '"I want a den we can really sit in," said ' + A159 + '. "If it falls down before tea, all our building will just be a pile of pieces again, after all that careful carrying." The crooked pieces waited in a heap.';
          second159 = A159 + ' put the biggest crooked pieces up first, because biggest felt strongest. The gaps between them were big enough to post a sandwich through. A roof piece slid down, slowly, then all at once. Crash. "It will never stand," said ' + B159 + '. ' + stepBack159 + ' Then ' + A159 + ' began sorting the pieces by size, sorted into piles. Which ones belonged where?';
          callback159 = 'Sorting the crooked pieces first had made the walls honest. Every sorted piece was doing its job.';
        } else if (probK === 'alien') {
          want159 = '"We have to get Pling home tonight," said ' + A159 + '. "If her star stops blinking, she will be stranded here, however kind we are to her, with her mummy still blinking." The distant star blinked again, patiently.';
          second159 = A159 + ' searched close by first, underneath and behind and in every corner a button could have popped to. No button. Nowhere. Pling\'s antennae drooped. The signal blinked on, unanswered. "What if it is gone for good?" said ' + B159 + '. ' + stepBack159 + ' Then ' + A159 + ' looked further away, where the light fell. What was shining over there?';
          callback159 = 'Searching close by first had taught them to look further away. The distant signal had been answered.';
        }
        // Want and cost stand early, at the discovery; the second try and low
        // point stand before the first failed try, so the tries escalate.
        const discovery159 = { teddy: new RegExp(teddyName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' was gone|wasn\'t there|was not there'), treasure: /treasure hunt|It\'s a map|old map|map!/, duckling: /lost duckling|duckling.*peep|peep.*duckling|find her mummy/i, lullaby: /notes have blown away|no song at all|has not sung/, trick: /sitting right in the middle|right in the way|only way across|stood in the middle|blocked the|would not let/, den: /everything (?:they|she|he) would need to build a den|best place for a den|lovely place for a den/, alien: /Pling|big red button|lost.*button|button.*lost/i }[probK];
        let di159 = find159(discovery159);
        if (di159 < 0 || (ti159 > 0 && di159 >= ti159)) { di159 = Math.max(2, ti159 - 2); while (di159 > 2 && (/^🤔/u.test(parts[di159]) || /nobody gets past me|tiptoe, tiptoe|La, laa|X marks the spot|beep, boop|bit by bit/i.test(parts[di159]))) di159--; }   // want/cost never land on a listener question or a refrain paragraph
        if (want159 && di159 >= 0 && di159 < parts.length) parts[di159] += ' ' + want159;
        let si159 = ti159;   // V4.161: second try seats where its datum stands - treasure back at the pebble before the second-clue search (never after the dig has found something hard), den before the proper build (never after the den already stands)
        if (probK === 'treasure') { const k159 = find159(/second clue was tricky|Somewhere cool and quiet|map slipped out of/); if (k159 > 4 && k159 < ti159) si159 = k159; }
        if (probK === 'den') { const k159 = find159(/began with .*for the walls|set the rocks .*in a ring/); if (k159 > 4 && k159 < ti159) si159 = k159; }
        if (second159 && si159 > 4) parts.splice(si159, 0, second159);
        const pi2_159 = find159(payoff159, Math.max(ti159, 0));
        if (callback159 && pi2_159 >= 0) parts[pi2_159] += ' ' + callback159;
        // Signpost-swap: grown-up along, guide goodbye said, same signpost met
        // again on the way back. Signs swapped by the wearing-off spell, the
        // Home sign still true, the grown-up wrong, the child right by footprints.
        if (papa) {
          const si159 = find159(/One sign said ([^.]+)\. The other sign said ([^.]+)\./);
          const sm159 = si159 >= 0 ? parts[si159].match(/One sign said ([^.]+)\. The other sign said ([^.]+)\./) : null;
          let bye159 = -1;
          for (let k159 = parts.length - 1; k159 > Math.max(si159, pi2_159); k159--) if (/"Goodbye,/.test(parts[k159]) && !/^🤔/u.test(parts[k159])) { bye159 = k159; break; }
          if (sm159 && bye159 > 0 && bye159 + 1 < parts.length && !/^🤔/u.test(parts[bye159 + 1]) && bye159 + 1 < parts.length - 1) {
            const tonight159 = sm159[1], promise159 = sm159[2];
            const swap159 = 'On the way back, they came to the signpost again. The signs had swapped round. ' + promise159 + ' now pointed the way they had come, and ' + tonight159 + ' pointed down the wrong way. On this side, a sign said Home. The Home sign still pointed home. ' + tok.papa + ' started down the ' + promise159 + ' way. "Wait," said ' + A159 + '. "Look at our footprints." Their own footprints pointed home, plain as writing. ' + tok.papa + ' laughed and turned round. "Quite right," ' + tok.papa + ' said. "Footprints do not swap." So they followed the Home sign, and their footprints, all the way back.';
            parts.splice(bye159 + 1, 0, swap159);
          }
        }
      }
    }
    { // V4.162: Laurence teddy reader notes (2026-12-15) - in the shade of a big rock they found a castle, quite big, made of rocks, pebbles and seaweed, too small for a child but just right for a teddy to stand in and defend, the little bed Sam made inside it; and where the footprints lead to the old rowing boat, they look in it at once - the failed tries and the helper datum stand before the boat is reached, never between finding the boat and looking inside. Generic teddy telling; museum and river bespoke tellings keep their own staged deduction.
      if (probK === 'teddy' && !['museum', 'river'].includes(placeK)) {
        if (placeK === 'beach') {
          const bi162 = parts.findIndex(p => /found a little bed somebody had made/.test(p));
          if (bi162 >= 0) parts[bi162] = parts[bi162].replace(/Then (.+?) found a little bed somebody had made, all soft and snug\./, 'Then, in the shade of a big rock, $1 found a castle that someone had made. It was quite big, made of rocks, pebbles and seaweed. It was too small for a child. But it was just right for a teddy to stand in and defend. Inside it was a little bed somebody had made, all soft and snug.');
          const ci162 = parts.findIndex(p => /I made the little bed for Teddy too\./.test(p));
          if (ci162 >= 0) parts.forEach((p162,k162)=>{ if(/And that little bed was just the right size/.test(p162)) parts[k162]=p162.replace('And that little bed was just the right size.','And that castle and little bed were just the right size.'); });
          parts[ci162] = parts[ci162].replace('I made the little bed for Teddy too.', 'I made the castle and the little bed for Teddy too. He was going to stand in it and defend it.');   // V4.164: Laurence P20 - Sam would not know the bear's name; he says Teddy
        }
        const boat162 = parts.findIndex(p => /continued to follow the footprints|led the way, still chanting the song/.test(p));
        const solve162 = parts.findIndex(p => /giving (?:Mr Buttons|Ellie) a great big hug/.test(p));
        if (boat162 >= 0 && solve162 > boat162) {
          const between162 = parts.slice(boat162 + 1, solve162);
          const datum162 = between162.filter(p => /looked at the (?:shiny pebble|footprints)\./.test(p));
          const tries162 = between162.filter(p => /followed the footprints the wrong way first|looked in every obvious place first|Tiptoe-quiet was the way/.test(p));
          const ask162 = between162.filter(p => /^🤔/u.test(p));
          const rest162 = between162.filter(p => !datum162.includes(p) && !tries162.includes(p) && !ask162.includes(p));
          if (tries162.length || datum162.length) parts.splice(boat162 + 1, solve162 - boat162 - 1, ...rest162);
          const nb162 = parts.findIndex(p => /continued to follow the footprints|led the way, still chanting the song/.test(p));
          parts.splice(nb162, 0, ...datum162, ...tries162);
          const ns162 = parts.findIndex(p => /giving (?:Mr Buttons|Ellie) a great big hug/.test(p));
          if (ask162.length && ns162 > 0) parts.splice(ns162, 0, ...ask162);
          const fs162 = parts.findIndex(p => /giving (?:Mr Buttons|Ellie) a great big hug/.test(p));
          if (fs162 >= 0 && !/looked inside/.test(parts[fs162])) parts[fs162] = (placeK === 'beach' ? 'They looked inside the old rowing boat at once. ' : 'They looked inside at once. ') + parts[fs162];
        }
      }
    }
    { // V4.166: Laurence teddy reader notes (2026-12-15) - dress colour fitted to magic kind: a black dress belongs with a witch, a light-coloured dress with a Fairy, never black dress and Fairy together. V4.164: when they see the signpost is the moment Mum clicks her fingers (the click moves there from the puffing-up, still exactly one, beside the magic sign); Sam says Teddy, never Mr Buttons, because he would not know the bear's name; Sam's parents turn up now bringing an ice cream, the timeline honest.
      if ((probK === 'teddy' || probK === 'treasure') && placeK === 'beach' && papa) {
        if (papa.pron === 'she') {
          const kind166 = papaMagicKind(papa), dress166 = kind166 === 'Witch' ? 'a black dress' : kind166 === 'Fairy' ? 'a light-coloured dress' : '';
          if (dress166) {
            let dressed166 = false;
            parts.forEach((p166, k166) => {
              if (/always wore a (?:black|light-coloured) dress/.test(p166)) {
                parts[k166] = p166.replace(/always wore a (?:black|light-coloured) dress/, 'always wore ' + dress166);
                dressed166 = true;
              }
            });
            if (!dressed166 && !parts.some(p166 => /(?:black|light-coloured) dress/.test(p166))) {
              const gi166 = parts.findIndex(p166 => /(?:was the grown-up who lived with|was a friend of the family)/.test(p166) && /Some people thought/.test(p166));   // V4.173: Gina's friend introduction carries her black dress too
              if (gi166 >= 0) parts[gi166] = parts[gi166].replace('Some people thought', (papa.pron === 'she' ? 'She' : 'He') + ' always wore ' + dress166 + ', whatever the weather was doing outside. Some people thought');
            }
          }
        }
        let moved164 = false;
        if (probK === 'teddy') {
        parts.forEach((p164, k164) => { const m164 = p164.match(new RegExp('(^|\\. )' + tok.papa.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&') + ' clicked (?:her|his) fingers\\. Then he puffed')); if (m164) { parts[k164] = p164.replace(m164[0], m164[1] + 'Then he puffed'); moved164 = true; } });
        if (!parts.some(p164 => /clicked (?:her|his) fingers/.test(p164))) {
          const si164 = parts.findIndex(p164 => /A signpost stood there\./.test(p164));
          if (si164 >= 0) parts[si164] = parts[si164].replace('A signpost stood there.', 'A signpost stood there. ' + tok.papa + ' clicked ' + (papa.pron === 'she' ? 'her' : 'his') + ' fingers.');
        }
        }
      }
    }
    { // V4.163: Laurence teddy reader notes (2026-12-15) - at the town harbour, tied to the harbour wall, floated Mum's motor boat, an unusual way to travel to the beach but fun; the tidy return paragraph is cut in this telling (tidy pays at the horror of the loss); the breathless rest in the sand stands only after the dance at the beach.
      if (probK === 'teddy' && placeK === 'beach') {
        if (transK === 'boat' && papa) parts.forEach((p163, k163) => { if (/At the little harbour stood a little motorboat\. It was an unusual way to travel, and that was half the fun\./.test(p163)) parts[k163] = p163.replace(/At the little harbour stood a little motorboat\. It was an unusual way to travel, and that was half the fun\./, 'At the town harbour, tied to the harbour wall, floated ' + tok.papa + "'s motor boat. It was an unusual way to travel to the beach, but it was fun."); });
        for (let k163 = parts.length - 1; k163 >= 0; k163--) if (/put everything back tidy, just where it belonged\.$/.test(parts[k163].trim())) parts.splice(k163, 1);
        parts.forEach((p163, k163) => { if (/After the dance, breathless, they all sat in the sand for a rest\./.test(p163) && endK !== 'dance') parts[k163] = p163.replace('After the dance, breathless, they all sat in the sand for a rest. ', ''); });
      }
      if (probK === 'teddy' && names.length === 1) parts.forEach((p163, k163) => { parts[k163] = p163.replace('To their horror,', 'To ' + (members[0].pron === 'she' ? 'her' : 'his') + ' horror,'); });
      else if (probK === 'teddy') {
        parts.forEach((p163, k163) => { if (/After the dance, breathless, they all sat in the sand for a rest\./.test(p163)) parts[k163] = p163.replace('After the dance, breathless, they all sat in the sand for a rest.', endK === 'dance' ? 'After the dance, breathless, they all sat down for a rest.' : ''); });
      }
    }
    { // V4.167: Laurence teddy reader notes (2026-12-15) - P23 "This is our rowing boat," said Sam's dad. "I like it," said Mum. She pointed. "And over there is our motor boat." P24 the ice-cream shop was just a short walk away. P25 he finally understood and poured sprinkles all over the ice-cream. P30 the signpost section was confusing: on the way back one sign says Sandy Cove, the other Motor Boat (Home where no boat was arrived by), and the footprints stuff is removed there - no swapped signs in this telling. P31 Mum followed the sign to take them to the motor boat. P34 the children were tired and Mr Buttons was safe; Mum gave them a big hug and put them to bed; Evie cuddled Mr Buttons as she was falling asleep.
      if (probK === 'teddy' && placeK === 'beach' && papa) {
        if (papa.pron === 'she') parts.forEach((p167,k167)=>{ parts[k167]=p167.replace('"I like it," said '+tok.papa+'. '+tok.papa+' pointed.','"I like it," said '+tok.papa+'. She pointed.'); });
        const dest167 = transK === 'boat' ? 'Motor Boat' : 'Home';
        const clear167 = 'On the way back, they came to the signpost again. One sign said Sandy Cove. The other sign said ' + dest167 + '.';
        const swap167 = parts.findIndex(p167=>/signs had swapped round/.test(p167));
        if (swap167 >= 0) parts[swap167] = clear167;
        else {
          const lead167 = parts.findIndex(p167=>/When it was time to set off for home/.test(p167));
          if (lead167 > 0 && !parts.some(p167=>/came to the signpost again/.test(p167))) parts.splice(lead167, 0, clear167);
        }
        parts.forEach((p167,k167)=>{
          if (/When it was time to set off for home/.test(p167)) {
            parts[k167] = p167
              .replace(/When it was time to set off for home, [^.]+\. [^.]+\./, tok.papa + ' followed the sign to take them to the ' + (transK === 'boat' ? 'motor boat' : 'way home') + '.')
              .replace(/ Their (?:bunk|single) beds were waiting at home\./,'');
          }
        });
        let close167 = endK === 'dance' ? parts.findIndex(p167=>/still loved to explore|But tonight, exploring had meant/.test(p167)) : -1; if (endK === 'dance' && close167 < 0) close167 = parts.length - 1;
        if (close167 >= 0) {
          const first167 = names[0], pron167 = members[0] && members[0].pron === 'she' ? 'she' : 'he';
          const q167 = parts[close167].search(/"[^"]+," mumbled/);
          const tail167 = q167 >= 0 ? parts[close167].slice(q167) : (parts[close167].match(/(?:Sweet dreams|Goodnight)[^.]*\.$/)||['Goodnight.'])[0];
          parts[close167] = (names.length>1?names.join(' and ')+' were tired':first167+' was tired') + ' and ' + teddyName + ' was safe. ' + tok.papa + ' gave ' + (names.length>1?'them':(pron167==='she'?'her':'him')) + ' a big hug and put ' + (names.length>1?'them':(pron167==='she'?'her':'him')) + ' to bed. ' + first167 + ' cuddled ' + teddyName + ' as ' + pron167 + ' was falling asleep. ' + tail167;
        }
      }
    }
    { // V4.170: Laurence treasure reader notes + register class (2026-12-15) - too many littles: town harbour and motor boat, Mum's boat tied to the harbour wall at the beach; the say-it-again return misses something real; Clem's dance is a crab song with rapid pincer clicks; mischief in the solve, put right by the child.
      if (placeK === 'beach' && transK === 'boat') parts.forEach((p170, k170) => { if (/At the town harbour stood a motor boat\. It was an unusual way to travel, but it was fun\./.test(p170)) parts[k170] = p170.replace(/At the town harbour stood a motor boat\. It was an unusual way to travel, but it was fun\./, papa ? 'At the town harbour, tied to the harbour wall, floated ' + tok.papa + "'s motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun." : 'At the town harbour, tied to the harbour wall, floated a motor boat. They were going to use it to go to the beach. It was an unusual way to travel, but it was fun.'); });   // V4.179: motor boats do not stand, and the story says they are using it to go to the beach (Laurence, 2026-12-16), grown-up along or not
      if (probK === 'treasure' && placeK === 'beach') {
        const nm170 = names.join(' and '), first170 = names[0];
        parts.forEach((p170, k170) => {
          if (/missed what was said, watching something wonderful/.test(p170)) parts[k170] = p170.replace(new RegExp(nm170.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + " missed what was said, watching something wonderful\. 'Say it again, please,' said " + nm170.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\.'), '"And mind the cliffs," said Clem. "Rocks fall down there." But ' + nm170 + ' missed it, watching two gulls fight over a chip. "Say it again, please," said ' + first170 + '. Clem clicked his claws. "Mind the cliffs. Rocks fall."');
          if (/sang the map song, fast and loud, clapping the beat/.test(p170)) parts[k170] = p170.replace(/Then Clem sang the map song, fast and loud, clapping the beat\./, 'Then Clem sang a crab song, clicking his pincers fast to keep the beat. Clickety-click, clickety-click went his pincers.');
          if (names.length > 1 && /had a chocolate coin each, and listened to the music box/.test(p170)) { const second170 = names[1], he170 = members[1] && members[1].pron === 'she' ? 'She' : 'He'; parts[k170] = p170.replace(/had a chocolate coin each, and listened to the music box\./, 'had a chocolate coin each. ' + second170 + ' slipped an extra coin into ' + (he170 === 'She' ? 'her' : 'his') + ' pocket. ' + first170 + ' held out ' + (members[0] && members[0].pron === 'she' ? 'her' : 'his') + ' hand. ' + he170 + ' grinned and gave the extra coin to ' + (P.helperShort === 'Mr Claws' ? 'Mr Claws' : 'Clem') + '. Then they listened to the music box.'); }
        });
      }
    }
    { // V4.175: Laurence Gina/Mr Claws reader notes (2026-12-15) - the map dots lead them to the signpost, which in turn points to the correct cave, in one merged paragraph; and at the close the child asks what animals Mr Claws has - some animals that are very dear to him, the dear/deer never pointed at. V4.179: Laurence's Hazel telling - the same order for Clem's telling too: the click and the dots stand at the singing, never the dots arriving after the signpost, too late.
      if (probK === 'treasure' && placeK === 'beach') {
        const si175 = parts.findIndex(p175 => /A signpost stood there\./.test(p175) && /One sign said Treasure\./.test(p175));
        const di175 = parts.findIndex(p175 => /line of dots had appeared/.test(p175) && /entrance is shaped like an X/.test(p175));
        if (si175 >= 0 && di175 >= 0 && si175 !== di175) {
          const sign175 = parts[si175], dots175 = parts[di175];
          const signs175 = (sign175.match(/A signpost stood there\. One sign said Treasure\. The other sign said [^.]+\. "Treasure!" said [^.]+\. "That is our way\."/) || [''])[0];
          const tail175 = sign175.split('And that was the way the clues led them.')[1] || '';
          const split175 = dots175.search(/Then [A-Z][^.!?]* looked up and pointed\./);
          if (signs175 && split175 > 0) {
            let head175 = dots175.slice(0, split175).replace(/Step by step, (they|she|he) followed the dots\./, (m175, who175) => who175.charAt(0).toUpperCase() + who175.slice(1) + ' followed the dots along a sandy path until it came to a junction. Here the path split two ways, and pointing the way was a signpost.');   // V4.182: Laurence - followed the dots along a sandy path until it came to a junction; here the path split two ways and pointing the way was a signpost
            if (papa && !parts.some(p175 => /clicked (?:her|his) fingers/.test(p175))) head175 = tok.papa + ' clicked ' + (papa.pron === 'she' ? 'her' : 'his') + ' fingers. ' + head175;   // V4.179: the click stands with the dots, at the singing
            const merged175 = head175 + ' ' + signs175.replace(/^A signpost stood there\. /, '') + (tail175 ? ' ' + tail175.trim() : '') + ' The signpost pointed to one of the caves. ' + dots175.slice(split175);   // V4.182: the signpost is introduced pointing the way at the split, never stood there again
            parts[Math.min(si175, di175)] = merged175;
            parts.splice(Math.max(si175, di175), 1);
          }
        }
        if (claws171 && papa && names.length) {
          const ask175 = '"' + tok.papa + '," mumbled ' + names[0] + '. "What animals does Mr Claws have?" "Some animals that are very dear to him," said ' + tok.papa + '. ';
          for (let k175 = parts.length - 1; k175 >= 0; k175--) {
            if (/Where did the magic come from today\?/.test(parts[k175]) && !/very dear to him/.test(parts[k175])) {
              parts[k175] = parts[k175].replace(/("[^"]+," mumbled [^.]+\. "Where did the magic come from today\?")/, ask175 + '$1');
              break;
            }
          }
        }
      }
    }
    { // V4.176: Laurence's next Gina/Mr Claws reader notes (2026-12-16) - picturesque seaside town, house not far from harbour or beach; boat climbed into and Gina started the engine, sea crashed against the side; chest cleaned of sand, music-box melody to dance to; life jackets and jumped into the boat home, harbour lights and yawns; quick tea, cup with a top full to the top, camp treat and Gina's camps, eyes closing into dear animals and the whisper.
      if (claws171 && probK === 'treasure' && placeK === 'beach' && papa) {
        const pn176 = tok.papa, room176 = (homePlan122 && homePlan122.room) || 'back';
        parts.forEach((p176, k176) => {
          if (/picturesque seaside town/.test(p176) && !/not far from the harbour/.test(p176)) parts[k176] = p176.replace('picturesque seaside town.', 'picturesque seaside town. The house was not far from the harbour and not far from the beach.');
          if (/Then they jumped into the boat\. And the engine started and made a phut phut phut noise\./.test(parts[k176])) parts[k176] = parts[k176].replace('Then they jumped into the boat. And the engine started and made a phut phut phut noise.', 'Then they jumped into the boat and ' + pn176 + ' started the engine.');
          if (/^It was quite noisy/.test(parts[k176])) parts[k176] = parts[k176].replace(/^It was quite noisy[^.]*\. [^.]*waves against the boat\./, 'It was quite noisy in the boat. The engine went phut, phut, phut and the sea crashed against the side as the boat cut through the waves.');
          if (/pulled it out together/.test(parts[k176])) parts[k176] = parts[k176]
            .replace(/[^.]*pulled it out together(?:, and it was|\. It was) a wooden chest, banded with iron\./, 'Whatever it was they pulled it out together. When they cleaned off the sand they found it was a treasure chest!')
            .replace(/it played a fast, clicking tune\./, 'it played a melody that would be great to dance to.');
          if (/motored home in the boat, life jackets on/.test(parts[k176])) parts[k176] = parts[k176]
            .replace(/Then they motored home in the boat, life jackets on\./, 'They walked back to the boat, put on their life jackets and jumped into the boat.')
            .replace(/The harbour lights came nearer and nearer\./, 'The harbour lights came nearer and nearer and ' + (names.length > 1 && members.every(m176 => m176.pron === 'she') ? 'both girls' : names.length > 1 ? 'both children' : names[0]) + ' yawned.');
        });
        let li176 = parts.length - 1; while (li176 > 0 && /^🤔/.test(parts[li176])) li176--;
        if (/very dear to him/.test(parts[li176]) && /Where did the magic come from today\?/.test(parts[li176])) {
          parts[li176] = 'When they got home, ' + pn176 + ' made them a quick tea and gave them their drinks. ' + names[0] + "'s cup had a top and it was full up to the top. Then it was time for bed, and " + pn176 + ' had one last treat for them. They made a camp on the floor of their ' + room176 + ' bedroom. In their camp they could pretend they were outside. ' + pn176 + ' told them a story about a camping trip with Mr Claws. Finally, the girls were falling asleep and their eyes were closing. "' + pn176 + '," mumbled ' + names[0] + '. "What animals does Mr Claws have?" "Some animals that are very dear to him," said ' + pn176 + '. "' + pn176 + '," mumbled ' + (names[1] || names[0]) + '. "Where did the magic come from today?" ' + pn176 + ' put her finger to her lips. "Perhaps it came from a witch," she whispered. But the girls did not hear her. They were fast asleep. Sweet dreams, ' + tok.Name + '. Goodnight.';
        }
      }
    }
    { // V4.177: Laurence's next Gina/Mr Claws reader notes (2026-12-16) - house at the end of a street, had had lots of adventures; second look after cut; cross section cut for loved stories at bedtime; promised guided tour of the beach; nobody would climb aboard without a life jacket, then jumped into the boat; looked to see if Mr Claws had long nails, no name promised; rocks fall down from there, miniature palaces; clues written to the side; Gina looked at the words, Shall I read it, only Gina reads first because the girls cannot know the words yet, then the words on the map, let's sing them; key for the music box, note tucked into the lid of the treasure chest; by this time getting late; walked back to the boat and put on life jackets; camping trip with Mr Claws; two mumbles, one from each girl.
      if (claws171 && probK === 'treasure' && placeK === 'beach' && papa) {
        let read177 = false;
        parts.forEach((p177, k177) => {
          if (/picturesque seaside town/.test(p177)) parts[k177] = p177.replace('in a street in a picturesque seaside town', 'at the end of a street in a picturesque seaside town');
          if (/got cross very quickly/.test(p177)) parts[k177] = p177.replace(/Sometimes [^.]* got cross very quickly\. Little things could feel very big\. But those occasions were very rare, and normally only when [^.]*\./, (names.length > 1 ? 'They' : names[0]) + ' loved to have stories at bedtime.');
          if (/visit him at the beach today/.test(p177)) parts[k177] = p177.replace(/He had asked [^.]* to come and visit him at the beach today\./, 'He had promised them a guided tour of the beach.');
          if (!read177 && /^"X marks the spot," sang /.test(p177)) { parts[k177] = p177.replace(/^"X marks the spot," sang [^.]*\./, '"X marks the spot," read ' + tok.papa + '.'); read177 = true; }
          if (names.length > 1 && /very dear to him/.test(p177)) { let seen177 = 0; parts[k177] = p177.replace(new RegExp('"' + tok.papa + '," mumbled (' + names.join('|') + ')\\.', 'g'), (m177, n177) => '"' + tok.papa + '," mumbled ' + names[seen177++ % names.length] + '.'); }
        });
      }
    }
    { // V4.179: Laurence's Hazel telling - the goodnight names the children only, never the grown-up who put them to bed.
      if (papa && names.length) { let li179 = parts.length - 1; while (li179 > 0 && /^🤔/.test(parts[li179])) li179--;
        if (/ Goodnight\.$/.test(parts[li179]) && !/Sweet dreams,/.test(parts[li179])) parts[li179] = parts[li179].replace(/ Goodnight\.$/, ' Goodnight, ' + andList(names) + '.'); }
    }
    { // V4.162: Laurence - names repeated too often; where there is no doubt who is spoken about, use pronouns, engine-wide and fitted, never an ambiguous pronoun. A name (or the hero group) becomes a pronoun only where that person was mentioned in the sentence just before (the group: in the paragraph just before), no other person of the same pronoun stands in that sentence or before the name in this one, and the name is a plain subject or a plain object - never a speaker tag, never inside speech, never a vocative, a sign, an introduction, a list, or a first mention. Where there is any doubt, the name stands.
      const people162 = [];
      const add162 = (nm, pr) => { nm = String(nm || '').trim(); if (nm && pr && !people162.some(x => x.name === nm)) people162.push({ name: nm, pron: pr === 'she' ? 'she' : 'he' }); };
      members.forEach(m => add162(m.name, m.pron));
      if (papa) add162(cap(String(papa.name).trim()), papa.pron);
      if (!F.none) add162(F.name, F.pron);
      if (P.helperShort) add162(P.helperShort, P.hshe);
      if (probK === 'teddy') { add162('Sam', 'he'); add162(teddyName, teddyName === 'Ellie' ? 'she' : 'he'); }
      const esc162 = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const group162 = names.length > 1 ? names.join(' and ') : '';
      const mentioned162 = (text, person) => new RegExp('\\b' + esc162(person.name) + "(?:'s)?\\b").test(text);
      const sentSplit162 = p => p.match(/[^.!?]+[.!?]+["']?\s*/g) || [p];
      let prevSent162 = '', prevPara162 = '';
      parts.forEach((para162, pi162) => {
        if (/^🤔/u.test(para162)) { prevPara162 = para162; return; }
        const sents162 = sentSplit162(para162);
        const out162 = sents162.map((sent162, sentIx162) => {
          let s162 = sent162;
          const quoteSpans162 = [...s162.matchAll(/"[^"]*"/g)].map(m => [m.index, m.index + m[0].length]);
          const inQuote162 = ix => quoteSpans162.some(([a, b]) => ix >= a && ix < b);
          // hero group -> They/them
          if (group162 && prevPara162.includes(group162)) {
            const gm162 = s162.match(new RegExp('^(\\s*(?:After [^,]+, |Then,? |And |But |So )?)' + esc162(group162) + '\\b'));
            if (gm162 && !inQuote162(gm162[1].length) && !people162.some(x => !names.includes(x.name) && mentioned162(prevSent162, x)))
              s162 = s162.replace(gm162[0], gm162[1] + (/^\s*$/.test(gm162[1]) ? 'They' : 'they'));
            else {
              const om162 = s162.match(new RegExp('\\b(led|followed|showed|kept|watched|helped|thanked) ' + esc162(group162) + '\\b'));
              if (om162 && !inQuote162(om162.index)) s162 = s162.replace(om162[0], om162[1] + ' them');
            }
          }
          // single person -> he/she, him/her, his/her
          for (const person162 of people162) {
            if (sentIx162 === 0 || !mentioned162(prevSent162, person162)) continue;   // same paragraph only: across a paragraph break the name stands, so no pronoun is ever in doubt
            if (people162.some(x => x !== person162 && x.pron === person162.pron && mentioned162(prevSent162, x))) continue;
            const subj162 = s162.match(new RegExp('^(\\s*(?:Then,? |And |But |So |Soon,? )?)' + esc162(person162.name) + ' (was|were|had|did|went|came|looked|said|asked|smiled|laughed|stood|sat|ran|walked|followed|found|took|gave|held|kept|waved|nodded|shook|turned|stepped|peeped|searched|led|showed|hummed|sang|danced|waited|watched|listened|thought|wondered|decided|whispered|shouted|called|tried|began|started|stopped|opened|closed|picked|put|made|saw|heard|felt|knew|wanted|liked|loved|seemed|stayed|arrived|returned|climbed|jumped|pulled|pushed|carried|brought|fetched|gathered|built|counted|read|wrote|drew|played|helped|thanked|forgave|chose|agreed|promised|remembered|forgot|noticed|realised|realized)\\b'));
            if (subj162 && !inQuote162(subj162[1].length) && !people162.some(x => x !== person162 && x.pron === person162.pron && mentioned162(s162.slice(0, subj162[1].length + person162.name.length), x))) {
              s162 = s162.replace(subj162[0], subj162[1] + (person162.pron === 'she' ? 'She' : 'He') + ' ' + subj162[2]);
              continue;
            }
            const obj162 = s162.match(new RegExp('\\b(to|for|with|beside|behind|near|at) ' + esc162(person162.name) + '(?=[.,;:!?]|\\s+(?:and|but|so|then)\\b|$)'));
            if (obj162 && !inQuote162(obj162.index) && !/^(said|asked|shouted|whispered|called)$/.test(obj162[1]))
              s162 = s162.replace(obj162[0], obj162[1] + ' ' + (person162.pron === 'she' ? 'her' : 'him'));
          }
          prevSent162 = sent162;
          return s162;
        });
        parts[pi162] = out162.join('').replace(/\s{2,}/g, ' ').trim();
        prevPara162 = para162;
      });
    }
    { // V4.152: CLASS 9 closing fitted splits - sentences that only run long when a long step, home or route phrase lands in them are split at their own joint, one idea to a sentence. Refrain and chant words are never touched; their carriers were split at source.
      const split152 = t => t
        .replace(/: the last lost note, drifting away, too quick and too quiet to follow/g, '. It was the last lost note, drifting away. It was too quick and too quiet to follow')
        .replace(/, leading towards /g, '. The trail led towards ')
        .replace(/, pointing just the way the map said/g, '. It pointed just the way the map said')
        .replace(/, right in front of (him|her|them)\./g, '. It was right in front of $1.')
        .replace(/\b(the|a) (?:little )?house with (the|a) red front door at the end of a street in (?:the|a) (?:picturesque )?seaside town/g, '$1 house with $2 red front door. It stood at the end of a street in a picturesque seaside town')
        .replace(/\b(the|a) little house with (the|a) red front door in a street in (?:the|a) (?:picturesque )?seaside town/g, '$1 little house with $2 red front door. It stood in a street in a picturesque seaside town')
        .replace(/\b(the|a) little house in a street in (?:the|a) (?:picturesque )?seaside town/g, '$1 little house. It stood in a street in a picturesque seaside town')
        .replace(/( led [^.]* back the way they had come), through (.+?), to ([^.]+)\./, '$1. They went through $2, to $3.');   // V4.154: the threshold lead-back splits at its joint wherever in the paragraph it stands
      for (let i152 = 0; i152 < parts.length; i152++) if (!/^🤔/.test(parts[i152])) parts[i152] = split152(parts[i152]);
    }
    { // V4.180: Laurence read the Hazel telling whole (2026-12-16) - first paragraph appalling, fix all problems not just it. Opening class at source; here the treasure-beach fitted faults: waiting trait and biscuit scene jammed/unused rest in this telling, grown-up starts the engine, grown-up reads the words before the girls sing them, signpost not duplicated with the cave, dig where the arrow points, chest too heavy for one, extra coin named hands, close without the Back home fragment.
      if (parts[0] && /picturesque seaside town/.test(parts[0]) && !/not far from the harbour/.test(parts[0])) parts[0] = parts[0].replace('picturesque seaside town.', 'picturesque seaside town. The house was not far from the harbour and not far from the beach.');
      const pn180 = papa ? cap(String(papa.name).trim()) : names[0]; const firstRefrain180 = parts.findIndex(q180 => /^"X marks the spot," sang /.test(q180));
      for (let k180 = parts.length - 1; k180 >= 0; k180--) {
        let p180 = parts[k180];
        if (probK === 'treasure' && placeK === 'beach') {
          if (/^There was one biscuit left in the tin\./.test(p180)) { parts.splice(k180, 1); continue; }
          p180 = p180.replace(/ [^.]*did not like waiting\. Waiting felt much too slow\. But [^.]*could wait for something worth waiting for\./, '')
            .replace(/ [^.]*waited, even though waiting felt much too slow\./, '')
            .replace(/Then they jumped into the boat\. And the engine started and made a phut phut phut noise\./, 'Then they jumped into the boat. ' + pn180 + ' started the engine.')
            .replace(/a friendly dolphin leapt out of the water to say hello\./, 'a dolphin leapt out of the water.')
            .replace(/The sand was pale and smooth\. The waves broke in a long white line\. The whole shore smelled of salt\. /, '')
            .replace(/The signpost pointed to one of the caves\. Then ([^.]+) looked up and pointed\. "Look!" [^.]*\. "We are heading to one of the caves\. That one over there\. And the entrance is shaped like an X!"/, 'Then $1 looked up and pointed. "Look! The signpost is pointing to that cave, the one that has an entrance like an X!"')   // V4.181: Laurence (2026-12-16) - one noticing joins signpost, cave and X in the child's own words, never narration pointing then a separate entrance line
            .replace(/So they dug with their hands\./, 'So they dug in the sand where the arrow pointed, with their hands.')
            .replace(/until ([^.]+) felt something hard\./, 'until $1 felt something hard. It was too heavy for one pair of hands.')
            .replace(/Whatever it was they pulled it out together\./, 'They pulled it out together.')
            .replace(/They pulled it out together, and it was a wooden chest, banded with iron\./, 'They pulled it out together. When they cleaned off the sand they found it was a treasure chest!')
            .replace(/They pulled it out together\. It was a wooden chest, banded with iron\./, 'They pulled it out together. When they cleaned off the sand they found it was a treasure chest!')
            .replace(/The key was the key for the music box! ([^.]+) wound it up/, 'The key was the key for the music box. It was shimmering in the light. $1 wound it up')
            .replace(/\. The golden key was shimmering in the light\./, '.')
            .replace(/, and ([A-Z][a-z]+) slipped an extra coin into her pocket\. ([A-Z][a-z]+) held out her hand\. She grinned and gave the extra coin to ([^.]+)\./, '. $1 gave an extra coin to $3.')
            .replace(/But now it was time to go home\. The light was going\. /, 'But now it was time to go home. ')
            .replace(/^Back home\. /, 'When they got home, ')
            .replace(/put ([^.]+) to bed, and gave them a goodnight cuddle\. ([^.]+) snuggled into their ([^.]+)\./, 'put $1 to bed. ' + (papa && papa.pron === 'he' ? 'He' : 'She') + ' gave them a goodnight cuddle. They snuggled into their $3.');
          if (k180 === firstRefrain180 && papa) p180 = pn180 + ' read the words aloud. Then ' + p180.replace(/^"X marks the spot," sang /, '"X marks the spot," sang ');
          p180 = p180.replace(/ [A-Z][a-z]+ said she would come along too\. She would look after [^.]+ on the way\./, '')
            .replace(/, and nobody would climb aboard without one\./, '. Nobody would climb aboard without one.')
            .replace(/ "Somebody hid this map for a reason\."/, '')
            .replace(/stood an old rowing boat\./, 'sat an old rowing boat.')
            .replace(/\. ([A-Z][a-z]+) slipped an extra coin into her pocket\. ([A-Z][a-z]+) held out her hand\. She grinned and gave the extra coin to ([^.]+)\./, '. $1 gave an extra coin to $3.')
            .replace(/, and it played a melody/, '. It played a melody')
            .replace(/jumped into the boat\. Then they motored home\./, 'jumped into the boat. ' + pn180 + ' started the engine. Then they motored home.');
          if (!claws171) p180 = p180.replace(/It played a melody that would be great to dance to\./, 'It played a melody.');   // V4.182: in Clem's telling the dance is Clem's crab song; a dance melody listened to only was a promise unpaid (Gina's telling keeps it, her made-up song pays it)
          if (/Shall I read it/.test(p180)) p180 = p180.replace(/"Shall I read it\?" [^.]*\./, '"Shall I read it?" she said.');
        }
        parts[k180] = p180;
      }
    }
    { // V4.171: SENTENCE MUSIC at age eight (Laurence, 2026-12-15) - some sentences were too short; variation is the music. Short sentences stand at tension and discovery; description, humour and grown-up talk run longer. The 22-word cap is a cap, not a target. Adjacent short narrative sentences in calm paragraphs join with a conjunction, at most twice a paragraph, never across dialogue, refrain, question or exclamation, never in a tension paragraph, never past 20 words.
      const tense171 = /suddenly|to their horror|was gone|peep|dug|digging|footprints|signpost|whispered|goodnight|asleep|clue|found it|there it was|look out|behind you/i;
      const words171 = s => (String(s).match(/[A-Za-z']+/g) || []).length;
      parts.forEach((para171, pi171) => {
        if (pi171 <= 1 || (probK === 'treasure' && placeK === 'beach') || /^\u{1F914}/u.test(para171) || /"/.test(para171) || /\s'[A-Z]/.test(para171) || /missed what people said/.test(para171) || tense171.test(para171)) return;
        const sents171 = para171.match(/[^.!?]+[.!?]+\s*/g) || [para171];
        if (sents171.length < 3) return;
        const out171 = []; let joins171 = 0;
        for (let i171 = 0; i171 < sents171.length; i171++) {
          const a171 = sents171[i171].trim(), b171 = (sents171[i171 + 1] || '').trim();
          const joinable171 = joins171 < 2 && b171 && /\.$/.test(a171) && /\.$/.test(b171) && words171(a171) >= 4 && words171(a171) <= 10 && words171(b171) >= 4 && words171(b171) <= 10 && words171(a171) + words171(b171) <= 19 && !/^(And|But|So|Then|First|Next|Last|Now|When|After|Before|Inside|Outside|Nearby|Close|Back|Home)\b/.test(b171) && !/\b(sang|sing|chant|song|refrain)\b/i.test(a171 + b171) && !/^(?:It stood in a street|Gina had curly brown hair)/.test(b171);
          if (joinable171) {
            const cast171 = names.concat(papa ? [cap(String(papa.name).trim())] : [], !F.none && F.name ? [F.name] : [], P.helperShort ? [P.helperShort] : [], ['Sam', 'Mr', 'Mrs', 'Miss', 'Dr']); const bLow171 = cast171.some(nm171 => b171.startsWith(nm171 + ' ') || b171.startsWith(nm171 + "'")) || /^[A-Z][a-z]+'s\b/.test(b171) ? b171 : b171.replace(/^[A-Z]/, m => m.toLowerCase());
            out171.push(a171.replace(/\.$/, '') + ', and ' + bLow171);
            joins171++; i171++;
          } else out171.push(a171);
        }
        parts[pi171] = out171.join(' ');
      });
    }
    const out = { stepText: fill(String(tok.step || '')), id: newId('s'), kind: 'kit', title, emoji: SE ? SE.emoji : sh.fiction ? H.emoji : '⭐', paras: parts, segs, setAside: tok.setAside || [], heroKind: heroKindOf(sh), child: kids[0] || (child() ? child().id : null), forKids: kids,
             plan: { ver: APP_VERSION, secWords, quirk: quirkPlan ? quirkPlan.key : '', strength: strengthPlan ? strengthPlan.key : '', learn: segInfo, heroes: allNames, place: placeK, problem: probK, plot: PL ? 2 : 1, friend: F.name, papa: papa ? tok.papa : '', keeper: gateOn && keeper && !keeperIn ? keeper.name : '', transport: transK, naughty: naughtyK, conflict: conflictK, ending: endK, deferredEnding: deferredFestiveK || '', home: homePlan122 ? homePlan122.kind : '', seaside: !!(homePlan122 && homePlan122.seaside), life: life127 && lifeDone127 ? life127.kind + ':' + life127.key : '', diary: !!(fwRead && fwRead.item === 'diary'), worry128: life128 && life128.worry && worryDone128 ? life128.worry.key + (life128.worry.payoff ? (payoffDone128 ? '+payoff' : '+nopayoff') : '') : '', parent128: life128 && life128.parent && parentDone128 ? life128.parent.key : '', close128: life128 && life128.close ? life128.close.key : '', life130: life130 && life130Done ? life130.kind + ':' + life130.key + (life130.payoffText ? (life130PayoffDone ? '+payoff' : '+nopayoff') : '') : '', powers: powerPlan, worry: worryPlan, themes, helper: P.helperShort, wax: !!wax107, land: P.make ? { place: P.place, inPlace: P.inPlace } : undefined, cast, changed, season: seasonK, join: joinLine, object: objK, tell: tellK, asks },
             choice: Object.assign({}, o, { length: len }), time: Date.now() };
    out.paras = bodyMend(formMend(out.paras), out.plan, out.heroKind, ((kit.heroSwap || {})[out.heroKind]) || []);   // V3.48
    return out;
}
/** The family's own join-in words: plain text, a sensible length, ending with ! if it has no ending of its own. */
function cleanJoin(v) { let t = String(v || '').replace(/[{}<>"]/g, '').replace(/\s+/g, ' ').trim().slice(0, 120); if (t && !/[.!?]$/.test(t)) t += '!'; return t; }
function storyMins(paras) { const w = paras.join(' ').split(/\s+/).length; return Math.max(1, Math.round(w / (145 * S.rate) + paras.length * 0.03)); }


// ---------------------------------------------------------------------
// Screens
// ---------------------------------------------------------------------
let screen = 'home', cur = null, choice = Object.assign({ heroes: [], themes: [], length: 'short' }, LS.get('choice', {})), pinOk = false, pinNext = null;
function go(s) { paused = false; stopReading(); nightOffQuiet(); if (screen === 'record' && s !== 'record') recClose(); screen = s; render(); window.scrollTo(0, 0); if (s === 'saved' || s === 'home' || s === 'grown') bkCopySoon(); }
const TAB_SCREENS = ['home', 'saved', 'build', 'classics', 'grown', 'who', 'story', 'allset', 'people', 'world'];
function tabsHtml() {
    const on = { story: ['story'], build: ['build'], saved: ['saved', 'home', 'classics'], grown: ['grown', 'who'], people: ['people'], world: ['world'] };
    const t = (scr, icon, label, fn) => `<button class="${on[scr].includes(screen) ? 'on' : ''}" onclick="${fn}"><span class="e">${icon}</span>${label}</button>`;
    return `<nav class="tabs"><div class="in">${t('saved', '📚', 'Stories', "libFolder=null;go('saved')")}${t('build', '✨', 'Make', 'openBuild()')}${t('story', '📖', 'Story', "go('story')")}${t('world', '🌍', 'World', 'openWorld()')}${t('grown', '⚙️', 'More', 'openGrown()')}</div></nav>`;
}
function render() {
    if (screen === 'build' && !remakeFrom) saveChoice();
    const f = { who: whoHtml, home: savedHtml, build: buildHtml, story: storyHtml, classics: classicsHtml, saved: savedHtml, grown: grownHtml, limit: limitHtml, record: recordHtml, edit: editHtml, welcome: welcomeHtml, allset: allsetHtml, improve: improveHtml, people: peopleHtml, world: worldHtml }[screen] || homeHtml;
    const tabs = TAB_SCREENS.includes(screen) && !(screen === 'grown' && pinThen) && !(screen === 'story' && cur && cur.reviewing);
    document.getElementById('app').innerHTML = f() + (tabs ? tabsHtml() : ''); document.body.classList.toggle('withtabs', tabs); document.body.classList.toggle('onstory', screen === 'story'); document.body.classList.toggle('onbuild', screen === 'build'); document.body.classList.toggle('playing', screen === 'story' && playing());   /* V3.01: room to scroll the last lines clear of the player (Muse: option a) */
    if (screen === 'build') applyParts();
    if (screen === 'story') applyFont();
    if (screen === 'edit') document.querySelectorAll('textarea.edit').forEach(autoH);
    fillPics();
    if (screen === 'improve') { const b = document.getElementById('imp-save'); if (b) impSaveBtn(b); }
}
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }
function badge(c, size) { const i = S.children.indexOf(c); const p = (c.pics || [])[0]; if (p) return `<img class="kid kidpic" data-pk="${p.k}" data-v="${p.t}" style="width:${size}px;height:${size}px" alt="">`; return `<span class="kid" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .46)}px;background:${CHILD_COLOURS[i % CHILD_COLOURS.length]}">${esc(c.name.trim().charAt(0).toUpperCase())}</span>`; }
function whoHtml() {
    return `<div class="hero"><div class="moon">🧚</div><h1>Story Fairy</h1><p>Who's listening tonight?</p></div>
      <div class="grid g2" style="margin-top:18px">${kidsList().map(c => `<button class="tile who ${whoPicks.includes(c.id) ? 'on' : ''}" onclick="toggleWho('${c.id}')">${whoPicks.includes(c.id) ? '<span class="tick">✓</span>' : ''}${badge(c, 74)}<span>${esc(c.name)}</span></button>`).join('')}
        <button class="tile who" onclick="pickChildren([])"><span class="kid" style="width:74px;height:74px;font-size:34px;background:#3b4490">✨</span><span>Someone else</span></button></div>
      <button class="go" ${whoPicks.length ? '' : 'disabled style="opacity:.45"'} onclick="pickChildren(whoPicks)">${whoPicks.length ? "Let's go, " + esc(andList(whoPicks.map(id => childById(id).name))) : 'Select everyone who is listening'}</button>
      <div style="text-align:center"><button class="small" onclick="openGrown()">🔒 Grown-ups</button></div>`;
}
function toggleWho(id) { whoPicks = whoPicks.includes(id) ? whoPicks.filter(x => x !== id) : whoPicks.concat(id); render(); }
function pickChildren(ids) { LS.set('who', ids); activeIds = ids.slice(); starId = ids[0] || null; whoPicks = ids.slice(); choice.friend = null; choice.heroes = []; go('saved'); }
function openWho() { whoPicks = activeIds.slice(); go('who'); }
function tonightStories() {
    // Every listening child's story for tonight (a story ready for two children shows once).
    const out = [];
    listeners().forEach(c => { const s = saved.find(x => x.id === tonight[c.id]); if (s && !s.pending) { const o = out.find(x => x.s === s); if (o) o.kids.push(c.name); else out.push({ s, kids: [c.name] }); } });
    return out;
}
// =====================================================================
// V0.19: a first-time welcome, a one-tap story, fewer choices up front, and a guided "Improve with AI".
// =====================================================================
let wz = null;   // the welcome: { step, name, inStory, pron, pin, pin2, kids: [{name, pron}] }
function welcomeStart() { wz = { step: 0, name: '', inStory: true, pron: 'he', pin: '', pin2: '', kids: [] }; screen = 'welcome'; }
function welcomeHtml() {
    const w = wz, dots = `<div class="wzdots">${[0, 1, 2, 3, 4].map(i => `<i class="${i === w.step ? 'on' : ''}"></i>`).join('')}</div>`;
    const next = (label, fn) => `<button class="go" onclick="${fn}">${label}</button>`;
    const nav = (prev, fn) => `<div style="display:flex;gap:10px;align-items:stretch;margin-top:22px"><button class="btn" style="flex:1;margin:0;font-size:20px;font-weight:800;white-space:nowrap;padding:16px 8px;border-radius:24px" onclick="wzGo(${prev})">◀ Previous</button><button class="go" style="flex:1;margin:0;font-size:20px;white-space:nowrap;padding:16px 8px" onclick="${fn}">Next ▶</button></div>`;   // V1.54: Previous and Next side by side
    if (w.step === 0) return `<div class="hero"><div class="moon">🧚</div><h1>Story Fairy</h1><p>Original stories, just like magic</p></div>
      <div class="card wz"><p>Story Fairy's story engine makes up a brand-new story every time, with your children as the heroes, and Story Fairy reads it aloud. You can record your own voice reading them, and send them to your children wherever they are: at home, in hospital, or while you're away.</p>
      <p>It only takes a minute to set up. You'll add your name, choose a PIN, and add the children's names.</p></div>
      ${next("Let's set up", 'wzGo(1)')}<div style="text-align:center"><button class="small" onclick="wzSkip()">Skip for now</button></div>${dots}`;
    if (w.step === 1) return `<div class="card wz"><h3>What do the children call you?</h3><p>For example Papa, Nanna, Grandad or Mummy.</p>
      <input class="inp" id="wz-name" maxlength="20" value="${esc(w.name)}" placeholder="Type a name here" oninput="wz.name=cleanName(this.value)">
      <p>In stories, say:</p>${seg([['he', 'he / him'], ['she', 'she / her']], w.pron, 'wzPron')}
      <p>Would you like to be in the stories too? Whenever you choose, you can come along on the children's adventures.</p>${seg([['yes', 'Yes please'], ['no', 'No thanks']], w.inStory ? 'yes' : 'no', 'wzIn')}</div>
      ${nav(0, 'wzGo(2)')}${dots}`;
    if (w.step === 2) return `<div class="card wz"><h3>Choose a 4-number PIN</h3><p>Only grown-ups can change settings, edit stories or open stories sent from other people. Choose 4 numbers you'll remember, and type them twice.</p>
      <input class="inp pinin" id="wz-pin" type="text" autocomplete="off" style="letter-spacing:.4em;font-size:26px" inputmode="numeric" maxlength="4" value="${esc(w.pin)}" oninput="wz.pin=this.value.replace(/\D/g,'').slice(0,4);this.value=wz.pin;wzRefresh()">
      <p>Type it again</p><input class="inp pinin" id="wz-pin2" type="text" autocomplete="off" style="letter-spacing:.4em;font-size:26px" inputmode="numeric" maxlength="4" value="${esc(w.pin2)}" oninput="wz.pin2=this.value.replace(/\D/g,'').slice(0,4);this.value=wz.pin2;wzRefresh()">
      <p class="hint" id="wz-pinmsg">${w.pin2.length === 4 ? (w.pin !== w.pin2 ? "The two PINs don't match" : '✓ The PINs match. Remember it!') : ''}</p></div>
      ${nav(1, 'wzGo(3)')}${dots}`;
    if (w.step === 3) return `<div class="card wz"><h3>Who are the stories for?</h3><p>Add each child. They'll be the heroes of their stories.</p>
      ${w.kids.map((k, i) => `<div class="mini"><span class="kid" style="width:36px;height:36px;font-size:17px;background:${CHILD_COLOURS[i % CHILD_COLOURS.length]}">${esc(k.name.charAt(0))}</span><span class="t"><b>${esc(k.name)}</b><br><span style="color:var(--soft)">${k.pron === 'he' ? 'he / him' : 'she / her'}</span></span><button class="btn red" onclick="wz.kids.splice(${i},1);render()">✕</button></div>`).join('')}
      ${w.kids.length ? `<h3 style="margin-top:16px">Would you like to add another child?</h3><p>Type their name and tap Add, or tap Next if that's everyone.</p>` : ''}
      <input class="inp" id="wz-kid" maxlength="20" placeholder="${w.kids.length ? "Another child's name" : "A child's name"}">
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;margin:0" onclick="wzKid('she')">Add (she)</button><button class="btn" style="flex:1;margin:0" onclick="wzKid('he')">Add (he)</button></div></div>
      ${nav(2, 'wzGo(4)')}${dots}`;
    return `<div class="hero"><div class="moon">🎉</div><h1>All set!</h1><p>${esc(andList(w.kids.map(k => k.name)))} ${w.kids.length > 1 ? 'are' : 'is'} ready for a story.</p></div>
      <div class="card wz"><p>When you start, you'll see five tabs along the bottom of the screen. To make a story, tap the <b>Make</b> tab. The stories you save are kept in the <b>Stories</b> tab, and you can record your own voice reading any story.</p>
      <p>Friends, pets and your own characters can be added any time in the <b>More</b> tab.</p>
      <p>New to Story Fairy? A short tour shows you round the app, one tab at a time. It takes about a minute.</p></div>
      ${next('🧭 Start with the tour', "wzFinish();setTimeout(()=>tourStart('start'),300)")}<div style="text-align:center"><button class="small" onclick="wzFinish()">Start, without the tour</button></div><div style="text-align:center"><button class="small" onclick="wzGo(3)">◀ Previous</button></div>${dots}`;
}
// =====================================================================
// V0.33: backup and restore. One file with everything: settings, stories, folders, characters,
// recordings and pictures. Restoring is behind the PIN, because a backup is a file from outside.
// =====================================================================
async function allFiles() {   // every recording and picture, as [key, blob]
    const d = await db();
    return new Promise(res => { const out = []; const r = d.transaction('audio').objectStore('audio').openCursor();
        r.onsuccess = e => { const c = e.target.result; if (c) { out.push([c.key, c.value]); c.continue(); } else res(out); }; r.onerror = () => res(out); });
}
const backupAge = () => { const t = LS.get('lastBackup', 0); return t ? Math.floor((Date.now() - t) / 86400000) : null; };
function backupNote() {
    const a = backupAge(), n = saved.length;
    if (a === null) return n ? `<p class="warn">⚠ Never backed up. Your stories and recordings are only on this phone.</p>` : `<p>Never backed up.</p>`;
    return a > 14 && n ? `<p class="warn">⚠ Last backup ${a} days ago. Time for a new one.</p>` : `<p class="okay">✓ Last backup ${a === 0 ? 'today' : a === 1 ? 'yesterday' : a + ' days ago'}.</p>`;
}
async function backupNow() {
    toast('Making the backup...');
    try {
        const ls = {}; Object.keys(localStorage).filter(k => k.startsWith('st_') && k !== 'st_lastBackup' && !k.startsWith('st_mirror_')).forEach(k => { ls[k] = localStorage.getItem(k); });
        const files = await allFiles(), parts = [`{"app":"StoryTime","backup":1,"version":${JSON.stringify(APP_VERSION)},"made":${Date.now()},"ls":${JSON.stringify(ls)},"files":[`];
        let size = 0;
        for (let i = 0; i < files.length; i++) { const [k, b] = files[i]; size += b.size || 0;
            parts.push((i ? ',' : '') + JSON.stringify({ k, t: b.type || '', d: await blobToB64(b) })); }
        parts.push(']}');
        const day = new Date().toISOString().slice(0, 10);
        const file = new File(parts, `Story Fairy backup ${day}.json`, { type: 'application/json' });
        const recs = saved.filter(s => s.voice).length, pics = saved.filter(s => s.pic).length;
        await shareFile(file, 'Story Fairy backup', `Story Fairy backup, ${day}: ${saved.length} stories, ${recs} with recordings, ${pics} with pictures.`);
        LS.set('lastBackup', Date.now()); bkLog('Backup', '', file.name, saved.length + ' stories', file.size, 'one-file backup made'); render();
        toast(`Backup made (${(file.size / 1048576).toFixed(1)} MB). Keep it somewhere safe, like Google Drive.`);
    } catch (e) { toast("Couldn't make the backup: " + (e && e.message ? e.message : 'unknown problem')); }
}
function restoreAsk() {
    requirePin(() => { pinOk = true; go('grown');
        const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json';
        i.onchange = () => { const f = i.files && i.files[0]; if (f) restoreFrom(f); }; i.click(); }, 'Type your PIN to restore from a backup');
}
async function restoreFrom(f) {
    let pack; try { pack = JSON.parse(await f.text()); } catch (e) { pack = null; }
    if (!pack || pack.app !== 'StoryTime' || !pack.backup || !pack.ls || !Array.isArray(pack.files)) { toast("That isn't a Story Fairy backup"); return; }
    const st = (() => { try { return JSON.parse(pack.ls.st_saved || '[]'); } catch (e) { return []; } })();
    const when = new Date(pack.made || 0).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    sheet('Restore this backup?', `Made on <b>${esc(when)}</b>, with ${st.length} stor${st.length === 1 ? 'y' : 'ies'} and ${pack.files.length} recordings and pictures.<br><br><b>Everything in Story Fairy on this phone now will be replaced</b> by the backup.`, 'Restore', async () => {
        toast('Restoring...'); stopReading();
        try {
            Object.keys(localStorage).filter(k => k.startsWith('st_')).forEach(k => localStorage.removeItem(k));
            Object.keys(pack.ls).filter(k => k.startsWith('st_')).forEach(k => localStorage.setItem(k, String(pack.ls[k])));
            const d = await db();
            await new Promise(res => { const t = d.transaction('audio', 'readwrite'); t.objectStore('audio').clear(); t.oncomplete = res; t.onerror = res; });
            for (const x of pack.files) { if (x && typeof x.k === 'string' && typeof x.d === 'string') await audioPut(x.k, b64ToBlob(x.d, x.t || '')); }
            ['st_bkcopied', 'st_bkknown', 'st_bkremoved'].forEach(k => localStorage.removeItem(k)); localStorage.setItem('st_lastBackup', JSON.stringify(pack.made || Date.now()));
            toast('Restored'); setTimeout(() => location.reload(), 600);
        } catch (e) { toast("Couldn't restore: " + (e && e.message ? e.message : 'unknown problem')); }
    }, true);
}
function resetAsk() {
    sheet('Wipe Story Fairy and start again?', 'Everything in Story Fairy on this phone will be deleted: the children, settings, saved stories, <b>your recordings</b> and pictures. This can’t be undone.<br><br>Copies in the backup folder in Downloads are <b>not</b> deleted. Choose that folder again afterwards and Repair can bring things back.', 'Wipe and start again', async () => {
        stopReading();
        Object.keys(localStorage).filter(k => k.startsWith('st_')).forEach(k => localStorage.removeItem(k));
        try { if (_db) { _db.close(); _db = null; } } catch (e) {}
        try { await new Promise(res => { const r = indexedDB.deleteDatabase('storytime'); r.onsuccess = r.onerror = r.onblocked = () => res(); }); } catch (e) {}
        try { await new Promise(res => { const r = indexedDB.deleteDatabase('story-fairy-backup-folder'); r.onsuccess = r.onerror = r.onblocked = () => res(); }); } catch (e) {}
        location.reload();
    }, true);
}

// =====================================================================
// V4.108: the backup folder (Laurence, 2026-12-11, after Detekta lost
// every photo when Chrome cleared website storage on a nearly full
// phone; Claude's Detekta V3.27 pattern, proved on Laurence's phone).
// One tap chooses Downloads/Story Fairy; recordings, story text files,
// pictures and family settings are copied there, each copy read back
// and size-checked. A log is kept on the phone first and written to
// the folder when it can be. Deleting in the app never touches the
// folder; Repair puts back what is lost, and deleted things only with
// an explicit tick. No folder API: the app behaves exactly as before.
// =====================================================================
const BK_SUBS = ['Recordings', 'Stories', 'Settings', 'Log'];
const BK_SUPPORT = 'support.fairystory@gmail.com';
let bkDir = null, bkState = 'unknown', bkBusy = false, bkLastError = '', bkPending = null, bkLost = 0, bkPersisted = null, bkStarted = false;
const bkSupported = () => typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';
const bkSafe = s => String(s == null ? '' : s).replace(/[\\/:*?"<>|[\]]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60) || 'Story';
const bkDay = t => { const d = new Date(t || Date.now()); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const bkStamp = t => { const d = new Date(t || Date.now()); return bkDay(d) + ' ' + [d.getHours(), d.getMinutes(), d.getSeconds()].map(x => String(x).padStart(2, '0')).join(':'); };
function bkHash(s) { let h = 5381; s = String(s); for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36) + ':' + s.length; }
async function bkBlobHash(b) { try { const u = new Uint8Array(await b.arrayBuffer()); let h = 5381; const step = Math.max(1, Math.floor(u.length / 4096)); for (let i = 0; i < u.length; i += step) h = ((h * 33) ^ u[i]) >>> 0; return h.toString(36) + ':' + b.size; } catch (e) { return 'size:' + (b && b.size || 0); } }
const bkCopied = () => LS.get('bkcopied', {});
const bkRemoved = () => LS.get('bkremoved', { stories: {}, keys: {} });
const bkExt = b => /png/.test((b && b.type) || '') ? '.png' : /wav/.test((b && b.type) || '') ? '.wav' : '.jpg';

// ---- the log: kept on the phone first, written to Log/ when allowed ----
function bkLog(type, folder, file, what, size, note) {
    try {
        const lines = LS.get('bklog', []);
        lines.push([bkStamp(), type, folder || '', file || '', what || '', size == null ? '' : size, note || ''].map(v => { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','));
        while (lines.length > 3000) lines.shift();
        LS.set('bklog', lines); LS.set('bklogunsent', (LS.get('bklogunsent', 0) || 0) + 1);
        bkFlushLog();
    } catch (e) {}
}
let bkLogChain = Promise.resolve();
function bkFlushLog() {
    bkLogChain = bkLogChain.then(async () => {
        if (bkState !== 'ok' || !bkDir) return;
        const unsent = LS.get('bklogunsent', 0) || 0; if (!unsent) return;
        const lines = LS.get('bklog', []), fresh = lines.slice(-unsent);
        const byDay = {}; fresh.forEach(l => { const d = l.slice(0, 10); (byDay[d] = byDay[d] || []).push(l); });
        try {
            const logDir = await bkDir.getDirectoryHandle('Log', { create: true });
            for (const day of Object.keys(byDay)) {
                const name = 'Story Fairy-' + day.slice(8, 10) + '.csv';
                const fh = await logDir.getFileHandle(name, { create: true });
                const old = await fh.getFile(); let head = '';
                if (old.size) head = (await old.slice(0, 400).text()).split('\n')[1] || '';
                const w = await fh.createWritable({ keepExistingData: true });
                if (!old.size || head.slice(0, 10) !== day) { await w.truncate(0); await w.write('Date,Type,Folder,File,What,Size (bytes),Note\n'); }
                else await w.seek(old.size);
                await w.write(byDay[day].join('\n') + '\n'); await w.close();
            }
            LS.set('bklogunsent', Math.max(0, (LS.get('bklogunsent', 0) || 0) - unsent));
        } catch (e) { if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) bkState = 'prompt'; }
    }).catch(() => {});
    return bkLogChain;
}
let bkErrors = 0;
function bkError(msg) { if (++bkErrors > 30) return; bkLog('Error', '', '', '', '', String(msg || '').slice(0, 300)); }
function bkSendLogAsk() {
    requirePin(async () => {
        bkLog('Log sent', '', '', '', '', 'to ' + BK_SUPPORT);
        const csv = 'Date,Type,Folder,File,What,Size (bytes),Note\n' + LS.get('bklog', []).join('\n') + '\n';
        const file = new File([csv], 'Story Fairy log ' + bkDay() + '.csv', { type: 'text/csv' });
        await shareFile(file, 'Story Fairy log', 'Story Fairy log. Please send this to ' + BK_SUPPORT + ' so the problem can be looked at.');
    }, 'Type your PIN to send the log');
}

// ---- the folder handle lives in its own tiny database (it cannot go in localStorage) ----
function bkHandleDb() { return new Promise((res, rej) => { const r = indexedDB.open('story-fairy-backup-folder', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
async function bkLoadHandle() {
    if (bkDir) return bkDir;
    try { const d = await bkHandleDb(); bkDir = await new Promise(res => { const r = d.transaction('h').objectStore('h').get('dir'); r.onsuccess = () => res(r.result || null); r.onerror = () => res(null); }); } catch (e) { bkDir = null; }
    return bkDir;
}
async function bkSaveHandle(dir) { try { const d = await bkHandleDb(); await new Promise(res => { const t = d.transaction('h', 'readwrite'); t.objectStore('h').put(dir, 'dir'); t.oncomplete = res; t.onerror = res; }); } catch (e) {} }
async function bkRefreshState() {
    if (!bkSupported()) { bkState = 'unsupported'; return bkState; }
    await bkLoadHandle();
    if (!bkDir) { bkState = 'none'; return bkState; }
    try { bkState = (await bkDir.queryPermission({ mode: 'readwrite' })) === 'granted' ? 'ok' : 'prompt'; }
    catch (e) { bkState = 'prompt'; }
    if (bkState === 'ok') bkFlushLog();
    return bkState;
}
async function bkWriteVerified(sub, name, blob) {
    const dir = await bkDir.getDirectoryHandle(sub, { create: true });
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable(); await w.write(blob); await w.close();
    const back = await fh.getFile();
    return { ok: back.size === blob.size, size: back.size };
}
function bkChooseAsk() { requirePin(() => bkChooseFolder(), 'Type your PIN to choose the backup folder'); }
async function bkChooseFolder() {
    if (!bkSupported()) { toast('This browser cannot use a backup folder. The backup file still works.'); return; }
    let picked;
    try { picked = await window.showDirectoryPicker({ id: 'story-fairy-backup', mode: 'readwrite', startIn: 'downloads' }); }
    catch (e) { if (e && e.name !== 'AbortError') toast("Couldn't open the folder picker: " + (e.message || e.name)); return; }
    try {
        bkDir = picked.name === 'Story Fairy' ? picked : await picked.getDirectoryHandle('Story Fairy', { create: true });
        for (const sub of BK_SUBS) await bkDir.getDirectoryHandle(sub, { create: true });
        await bkSaveHandle(bkDir); bkState = 'ok'; bkLastError = '';
        try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
        const test = new Blob(['Story Fairy backup folder test\n'], { type: 'text/plain' });
        const v = await bkWriteVerified('Log', 'folder-test.txt', test);
        bkLog('Backup folder', 'Log', 'folder-test.txt', '', v.size, v.ok ? 'chosen and tested' : 'chosen, test size did not match');
        toast(v.ok ? 'Backup folder ready. Copies will be kept in Downloads, in Story Fairy.' : 'Folder chosen, but the test copy did not check out.');
        bkCopyPending(true);
    } catch (e) { bkLastError = String(e && e.message || e); bkLog('Failed', '', '', 'choose backup folder', '', bkLastError); toast("Couldn't set up the backup folder: " + bkLastError); }
    render();
}
// V4.110: Allow and Repair carry no PIN (Laurence's ruling, 2026-12-11: "Everything saved should have been approved by an adult. Does it need a pin?"). The PIN's job is stopping a child sending things off the phone - Report, Customise, sending the log - and choosing the folder the first time, which writes family data into Downloads. Allow only lets waiting copies through, and Repair only puts things back; friction there protects nothing, and friction on Allow is what loses copies. With no folder chosen yet there is nothing to allow, so that path still goes through the PIN'd first choice.
function bkAllowAsk() { if (!bkDir) return bkChooseAsk(); bkAllow(); }
async function bkAllow() {
    if (!bkDir) return bkChooseAsk();
    try {
        if ((await bkDir.requestPermission({ mode: 'readwrite' })) === 'granted') {
            bkState = 'ok'; bkLastError = ''; bkLog('Backup folder', '', '', '', '', 'allowed again');
            toast('Thank you. Copies can be made again.'); bkCopyPending(true);
        } else { bkState = 'prompt'; bkLog('Backup folder', '', '', '', '', 'allow refused'); toast('The folder was not allowed, so nothing can be copied yet.'); }
    } catch (e) { bkLog('Failed', '', '', 'allow backup folder', '', String(e && e.message || e)); toast('Tap Allow again, or choose the folder in More, then Backup.'); }
    render();
}

// ---- what there is to copy, and what is still waiting ----
async function bkAudioKeys() {
    try { const d = await db(); return await new Promise(res => { const r = d.transaction('audio').objectStore('audio').getAllKeys(); r.onsuccess = () => res(r.result || []); r.onerror = () => res([]); }); }
    catch (e) { return []; }
}
function bkSnapshot() {
    const ls = {};
    ['settings', 'saved', 'folders', 'tonight', 'hidden', 'choice', 'who', 'welcomed'].forEach(k => { const v = localStorage.getItem('st_' + k); if (v != null) ls['st_' + k] = v; });
    return { app: 'StoryTime', settingsSnapshot: 1, version: APP_VERSION, ls };
}
function bkStoryText(s) {
    return s.title + '\n' + (s.voice && s.voice.by ? 'Read by ' + s.voice.by + '\n' : '') + '\n' + (s.paras || []).join('\n\n') + '\n';
}
async function bkItems() {
    const keys = new Set(await bkAudioKeys()), items = []; bkLost = 0;
    const dayOf = s => bkDay((s.hist && (s.hist.recorded || s.hist.saved || s.hist.made)) || s.time);
    for (const s of saved) {
        const text = bkStoryText(s);
        const details = JSON.stringify(s);
        items.push({ key: 'story:' + s.id, kind: 'story', folder: 'Stories', name: dayOf(s) + ' ' + bkSafe(s.title) + ' [story~' + s.id + '].txt', hash: bkHash(text + details), size: new Blob([text]).size, blob: () => new Blob([text], { type: 'text/plain' }), what: s.title,
            extra: { folder: 'Stories', name: dayOf(s) + ' ' + bkSafe(s.title) + ' - details [details~' + s.id + '].json', blob: () => new Blob([details], { type: 'application/json' }) } });
        if (s.voice && Array.isArray(s.voice.parts)) {
            const by = bkSafe(s.voice.by || 'Grown-up');
            for (const p of s.voice.parts) {
                const k = s.id + '|' + p;
                if (!keys.has(k)) { bkLost++; continue; }
                const b = await audioGet(k); if (!b) { bkLost++; continue; }
                items.push({ key: 'rec:' + k, kind: 'recording', folder: 'Recordings', name: dayOf(s) + ' ' + bkSafe(s.title) + ' - ' + by + ' - ' + (p === -1 ? 'title' : 'part ' + (p + 1)) + ' [rec~' + s.id + '~' + p + '].wav', hash: await bkBlobHash(b), size: b.size, blob: () => b, what: s.title });
            }
            const need = [-1].concat((s.paras || []).map((_, i) => i));
            if (need.every(p => s.voice.parts.includes(p) && keys.has(s.id + '|' + p))) {
                const partHashes = items.filter(x => x.key.startsWith('rec:' + s.id + '|')).map(x => x.hash).join(',');
                items.push({ key: 'whole:' + s.id, kind: 'recording', folder: 'Recordings', name: dayOf(s) + ' ' + bkSafe(s.title) + ' - read by ' + by + ' [rec~' + s.id + '~whole].wav', hash: bkHash(partHashes), size: 0, whole: s, what: s.title });
            }
        }
        const pics = [];
        if (s.pic) pics.push([s.id + '|pic', 'picture']);
        (s.morePics || []).forEach((p, i) => pics.push([p.k, 'picture ' + (i + 2)]));
        for (const [k, label] of pics) {
            if (!keys.has(k)) { bkLost++; continue; }
            const b = await audioGet(k); if (!b) { bkLost++; continue; }
            items.push({ key: 'pic:' + k, kind: 'picture', folder: 'Stories', name: dayOf(s) + ' ' + bkSafe(s.title) + ' - ' + label + ' [pic~' + k.replace(/\|/g, '~') + ']' + bkExt(b), hash: await bkBlobHash(b), size: b.size, blob: () => b, what: s.title });
        }
    }
    const holders = [].concat(S.children || [], S.chars || [], Object.values(S.placePics || {}));
    for (const h of holders) for (const p of (h.pics || [])) {
        if (!keys.has(p.k)) { bkLost++; continue; }
        const b = await audioGet(p.k); if (!b) { bkLost++; continue; }
        items.push({ key: 'pic:' + p.k, kind: 'picture', folder: 'Stories', name: bkDay(p.t) + ' ' + bkSafe(h.name || 'Picture') + ' - picture [pic~' + p.k.replace(/\|/g, '~') + ']' + bkExt(b), hash: await bkBlobHash(b), size: b.size, blob: () => b, what: h.name || 'Picture' });
    }
    const snap = JSON.stringify(bkSnapshot());
    items.push({ key: 'settings', kind: 'settings', folder: 'Settings', name: 'Story Fairy settings.json', hash: bkHash(snap), size: new Blob([snap]).size, blob: () => new Blob([JSON.stringify(Object.assign({ made: Date.now() }, bkSnapshot()), null, 1)], { type: 'application/json' }), what: 'Family settings' });
    return items;
}
async function bkJoinedWav(s) {   // the whole recording in one file, for listening; the parts are the repair copies
    const parts = [-1].concat((s.paras || []).map((_, i) => i)), pcm = [];
    for (const p of parts) {
        const b = await audioGet(s.id + '|' + p); if (!b) return null;
        const buf = await b.arrayBuffer(), dv = new DataView(buf);
        let off = 12, data = null;
        while (off + 8 <= buf.byteLength) { const id = String.fromCharCode(dv.getUint8(off), dv.getUint8(off + 1), dv.getUint8(off + 2), dv.getUint8(off + 3)), n = dv.getUint32(off + 4, true); if (id === 'data') { data = new Int16Array(buf, off + 8, Math.floor(Math.min(n, buf.byteLength - off - 8) / 2)); break; } off += 8 + n + (n % 2); }
        if (!data) return null;
        pcm.push(data, new Int16Array(8000));   // half a second of quiet between parts
    }
    const total = pcm.reduce((a, x) => a + x.length, 0), buf = new ArrayBuffer(44 + total * 2), d = new DataView(buf);
    const w = (p, t) => { for (let k = 0; k < t.length; k++) d.setUint8(p + k, t.charCodeAt(k)); };
    w(0, 'RIFF'); d.setUint32(4, 36 + total * 2, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, 16000, true); d.setUint32(28, 32000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, total * 2, true);
    const out = new Int16Array(buf, 44); let o = 0; pcm.forEach(x => { out.set(x, o); o += x.length; });
    return new Blob([buf], { type: 'audio/wav' });
}
function bkTrackRemovals() {   // deleting in the app never touches Downloads; remember what went, so Repair knows deleted from lost
    try {
        const storyIds = saved.map(s => s.id), keys = [];
        saved.forEach(s => { if (s.voice) (s.voice.parts || []).forEach(p => keys.push(s.id + '|' + p)); if (s.pic) keys.push(s.id + '|pic'); (s.morePics || []).forEach(p => keys.push(p.k)); });
        [].concat(S.children || [], S.chars || [], Object.values(S.placePics || {})).forEach(h => (h.pics || []).forEach(p => keys.push(p.k)));
        const known = LS.get('bkknown', null), removed = bkRemoved();
        if (known) {
            (known.stories || []).forEach(id => { if (!storyIds.includes(id) && !removed.stories[id]) { removed.stories[id] = { at: Date.now() }; bkLog('Deleted', '', '', 'story ' + id, '', bkState === 'ok' ? 'copy kept in Downloads' : 'deleted in the app'); } });
            (known.keys || []).forEach(k => { if (!keys.includes(k) && !removed.keys[k]) removed.keys[k] = Date.now(); });
        }
        storyIds.forEach(id => delete removed.stories[id]);
        keys.forEach(k => delete removed.keys[k]);
        LS.set('bkremoved', removed); LS.set('bkknown', { stories: storyIds, keys });
    } catch (e) {}
}
async function bkPendingItems() {
    bkTrackRemovals();
    const items = await bkItems(), copied = bkCopied();
    const pending = items.filter(x => !copied[x.key] || copied[x.key].h !== x.hash);
    const count = k => pending.filter(x => x.kind === k).length;
    bkPending = { total: pending.length, recordings: count('recording'), stories: count('story'), pictures: count('picture'), settings: count('settings') };
    return { items, pending };
}
const bkWaitingWords = () => {
    if (!bkPending || !bkPending.total) return '';
    const bits = [];
    if (bkPending.recordings) bits.push(bkPending.recordings + ' recording' + (bkPending.recordings === 1 ? '' : 's'));
    if (bkPending.stories) bits.push(bkPending.stories + ' stor' + (bkPending.stories === 1 ? 'y' : 'ies'));
    if (bkPending.pictures) bits.push(bkPending.pictures + ' picture' + (bkPending.pictures === 1 ? '' : 's'));
    if (bkPending.settings) bits.push('the family settings');
    return andList(bits) + ' not yet copied';
};
/** V3.24 class fix, carried over: background work never redraws while somebody is typing, recording, or a sheet is open. */
function bkSoftRender() {
    try {
        if (screen !== 'saved' && screen !== 'home' && screen !== 'grown') return;
        if (document.querySelector('#sheet.show')) return;
        const ae = document.activeElement;
        if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
        if (typeof rec !== 'undefined' && rec && rec.on) return;
        render();
    } catch (e) {}
}
/** V3.24 class fix, carried over: any redraw keeps typed values, ticked boxes and open sections (same screen only). */
function lgKeepForms() {
    const orig = window.render; if (typeof orig !== 'function' || orig._kf) return;
    const w = function (...args) {
        const scr = screen, vals = {}, open = [];
        try {
            document.querySelectorAll('#app input[id], #app textarea[id], #app select[id], #sheet input[id], #sheet textarea[id]').forEach(el => { if (el.type !== 'file') vals[el.id] = (el.type === 'checkbox' || el.type === 'radio') ? el.checked : el.value; });
            document.querySelectorAll('#app details').forEach(d => open.push(d.open));
        } catch (e) {}
        const ae = document.activeElement, actId = ae && ae.id, sel = ae && ae.selectionStart;
        const r = orig.apply(this, args);
        if (screen !== scr) return r;
        try {
            for (const [id, v] of Object.entries(vals)) { const el = document.getElementById(id); if (!el || el.type === 'file') continue; if (el.type === 'checkbox' || el.type === 'radio') el.checked = v; else if (el.value !== v) el.value = v; }
            document.querySelectorAll('#app details').forEach((d, i) => { if (i < open.length) d.open = open[i]; });
            if (actId && document.getElementById(actId)) { const el = document.getElementById(actId); el.focus({ preventScroll: true }); try { el.setSelectionRange(sel, sel); } catch (e) {} }
        } catch (e) {}
        return r;
    };
    w._kf = true; window.render = w;
}
let bkSoonTimer = null;
function bkCopySoon() { clearTimeout(bkSoonTimer); bkSoonTimer = setTimeout(() => bkCopyPending(), 600); }
async function bkCopyPending(announce) {
    if (bkBusy) { bkCopySoon(); return; }
    bkBusy = true;
    try {
        const { pending } = await bkPendingItems();
        await bkRefreshState();
        if (bkState !== 'ok') { bkSoftRender(); return; }
        let done = 0;
        for (const item of pending) {
            try {
                const blob = item.whole ? await bkJoinedWav(item.whole) : item.blob();
                if (!blob) { bkLog('Failed', item.folder, item.name, item.what, '', 'could not be read in the app'); continue; }
                const v = await bkWriteVerified(item.folder, item.name, blob);
                if (!v.ok) { bkLastError = 'A copy did not check out (' + item.name + ')'; bkLog('Failed', item.folder, item.name, item.what, v.size, 'size did not match'); continue; }
                if (item.extra) { const v2 = await bkWriteVerified(item.extra.folder, item.extra.name, item.extra.blob());
                    if (!v2.ok) { bkLastError = 'A copy did not check out (' + item.extra.name + ')'; bkLog('Failed', item.extra.folder, item.extra.name, item.what, v2.size, 'size did not match'); continue; } }
                const copied = bkCopied(); copied[item.key] = { h: item.hash, s: v.size, n: item.name, f: item.folder }; LS.set('bkcopied', copied);
                bkLog('Copied', item.folder, item.name, item.what, v.size, 'written and checked');
                done++;
            } catch (e) {
                bkLastError = String(e && e.message || e);
                bkLog('Failed', item.folder, item.name, item.what, '', bkLastError);
                if (e && (e.name === 'NotAllowedError' || e.name === 'SecurityError')) { bkState = 'prompt'; break; }
            }
        }
        if (done) bkLastError = bkPending && bkPending.total - done > 0 ? bkLastError : '';
        await bkPendingItems();
        if (announce && done) toast(done + ' cop' + (done === 1 ? 'y' : 'ies') + ' made in Downloads, in Story Fairy.');
        bkFlushLog(); bkSoftRender();
    } catch (e) { bkError(e && e.message || e); }
    finally { bkBusy = false; }
}

// ---- Repair: scan the folder, match by the ID in brackets ----
function bkRepairAsk() {   // V4.110: no PIN - Repair only puts things back (see bkAllowAsk)
    document.getElementById('sheet-in').innerHTML = `<h3>🛠️ Repair from the backup folder</h3>
      <p>This looks in <b>Downloads, in Story Fairy</b>, and puts back anything that has been lost from the app: recordings, stories, pictures and settings.</p>
      <p>Things you deleted on purpose stay deleted, unless you tick this box:</p>
      <label style="display:flex;gap:10px;align-items:center;font-size:16px"><input type="checkbox" id="bk-del" style="width:24px;height:24px"> Also bring back stories and recordings I deleted</label>
      <div class="acts"><button onclick="sheetClose()">Not now</button><button class="ok" onclick="bkRepairGo()">Repair</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
async function bkScanFolder() {
    const found = {};
    for (const sub of BK_SUBS) {
        let dir; try { dir = await bkDir.getDirectoryHandle(sub); } catch (e) { continue; }
        for await (const entry of dir.values()) {
            if (entry.kind !== 'file') continue;
            const m = entry.name.match(/\[([^\]]+)\]\.[^.]+$/);
            if (m) found[m[1]] = { sub, name: entry.name, handle: entry };
            else if (sub === 'Settings' && entry.name === 'Story Fairy settings.json') found.settings = { sub, name: entry.name, handle: entry };
        }
    }
    return found;
}
async function bkRepairGo() {
    const withDeleted = !!(document.getElementById('bk-del') || {}).checked;
    sheetClose();
    await bkRefreshState();
    if (bkState === 'prompt') { await bkAllow(); if (bkState !== 'ok') return; }
    if (bkState !== 'ok') { toast('Choose the backup folder first, in More, then Backup.'); bkLog('Repair', '', '', '', '', 'stopped: no folder allowed'); return; }
    toast('Looking in the backup folder...');
    let storiesBack = 0, recsBack = 0, picsBack = 0, settingsBack = false, notFound = 0;
    try {
        const found = await bkScanFolder(), removed = bkRemoved(), keys = new Set(await bkAudioKeys());
        let snap = null;
        if (found.settings) { try { snap = JSON.parse(await (await found.settings.handle.getFile()).text()); } catch (e) {} }
        const snapSaved = snap && snap.ls ? (() => { try { return JSON.parse(snap.ls.st_saved || '[]'); } catch (e) { return []; } })() : [];
        const have = new Set(saved.map(s => s.id));
        for (const s of snapSaved) {
            if (!s || !s.id || have.has(s.id)) continue;
            if (removed.stories[s.id] && !withDeleted) continue;
            saved.push(s); have.add(s.id); storiesBack++; delete removed.stories[s.id];
            bkLog('Repair', 'Settings', 'Story Fairy settings.json', s.title || s.id, '', 'story put back');
        }
        for (const tag of Object.keys(found)) {   // each story's details file carries the whole story, deleted or not
            if (!tag.startsWith('details~')) continue;
            const id = tag.slice(8);
            if (have.has(id) || (removed.stories[id] && !withDeleted)) continue;
            try {
                const s = JSON.parse(await (await found[tag].handle.getFile()).text());
                if (!s || s.id !== id || !Array.isArray(s.paras)) continue;
                saved.push(s); have.add(id); storiesBack++; delete removed.stories[id];
                bkLog('Repair', 'Stories', found[tag].name, s.title || id, '', 'story put back from its details file');
            } catch (e) {}
        }
        for (const tag of Object.keys(found)) {   // no settings snapshot: the readable text files still carry the story
            if (!tag.startsWith('story~')) continue;
            const id = tag.slice(6);
            if (have.has(id) || (removed.stories[id] && !withDeleted)) continue;
            try {
                const text = await (await found[tag].handle.getFile()).text(), lines = text.split('\n');
                const title = (lines[0] || 'A story').trim(), by = /^Read by /.test(lines[1] || '') ? lines[1].slice(8).trim() : '';
                const paras = text.slice(text.indexOf('\n\n') + 2).trim().split(/\n\n+/).filter(Boolean);
                if (!paras.length) continue;
                const parts = Object.keys(found).filter(t => t.startsWith('rec~' + id + '~') && t !== 'rec~' + id + '~whole').map(t => Number(t.split('~')[2])).filter(n => !isNaN(n)).sort((a, b) => a - b);
                saved.push({ id, title, emoji: '📖', paras, kind: 'made', child: null, time: Date.now(), folder: 'f_main', hist: { made: Date.now(), saved: Date.now() }, voice: parts.length ? { by: by || 'Grown-up', parts } : undefined, pic: found['pic~' + id + '~pic'] ? Date.now() : undefined });
                have.add(id); storiesBack++; delete removed.stories[id];
                bkLog('Repair', 'Stories', found[tag].name, title, '', 'story put back from its text file');
            } catch (e) {}
        }
        for (const s of saved) {
            if (s.voice && Array.isArray(s.voice.parts)) for (const p of s.voice.parts) {
                const k = s.id + '|' + p;
                if (keys.has(k)) continue;
                if (removed.keys[k] && !withDeleted) continue;
                const f = found['rec~' + s.id + '~' + p];
                if (!f) { notFound++; continue; }
                await audioPut(k, await f.handle.getFile()); keys.add(k); recsBack++; delete removed.keys[k];
                bkLog('Repair', 'Recordings', f.name, s.title, '', 'recording put back');
            }
            const picKeys = [].concat(s.pic ? [s.id + '|pic'] : [], (s.morePics || []).map(p => p.k));
            for (const k of picKeys) {
                if (keys.has(k)) continue;
                if (removed.keys[k] && !withDeleted) continue;
                const f = found['pic~' + k.replace(/\|/g, '~')];
                if (!f) { notFound++; continue; }
                await audioPut(k, await f.handle.getFile()); keys.add(k); picsBack++; delete removed.keys[k];
                bkLog('Repair', 'Stories', f.name, s.title, '', 'picture put back');
            }
        }
        if (withDeleted) for (const k of Object.keys(removed.keys)) {   // deleted recordings of stories still here
            const id = k.split('|')[0], part = k.split('|')[1];
            const s = saved.find(x => x.id === id);
            if (!s || keys.has(k) || isNaN(Number(part))) continue;
            const f = found['rec~' + id + '~' + part];
            if (!f) continue;
            await audioPut(k, await f.handle.getFile()); keys.add(k); recsBack++;
            if (s.voice && !s.voice.parts.includes(Number(part))) s.voice.parts.push(Number(part));
            delete removed.keys[k];
            bkLog('Repair', 'Recordings', f.name, s.title, '', 'deleted recording brought back');
        }
        if (snap && snap.ls && !(S.children || []).length) {
            const st = (() => { try { return JSON.parse(snap.ls.st_settings || '{}'); } catch (e) { return {}; } })();
            if ((st.children || []).length) {
                ['settings', 'folders', 'tonight', 'hidden', 'choice', 'who', 'welcomed'].forEach(k => { if (snap.ls['st_' + k] != null) localStorage.setItem('st_' + k, snap.ls['st_' + k]); });
                S = Object.assign({}, DEFAULTS, LS.get('settings', {})); settingsBack = true;
                bkLog('Repair', 'Settings', 'Story Fairy settings.json', '', '', 'family settings put back');
            }
        }
        LS.set('saved', saved); LS.set('bkremoved', removed);
        folderSetup(); bkTrackRemovals();
        const bits = [];
        if (storiesBack) bits.push(storiesBack + ' stor' + (storiesBack === 1 ? 'y' : 'ies'));
        if (recsBack) bits.push(recsBack + ' recording' + (recsBack === 1 ? '' : 's'));
        if (picsBack) bits.push(picsBack + ' picture' + (picsBack === 1 ? '' : 's'));
        if (settingsBack) bits.push('the family settings');
        bkLog('Repair', '', '', '', '', (bits.length ? 'put back ' + andList(bits) : 'nothing was missing') + (notFound ? ' · ' + notFound + ' not found in the folder' : '') + (withDeleted ? ' · deleted things included' : ''));
        toast(bits.length ? 'Put back: ' + andList(bits) + '.' : 'Nothing was missing. Everything in the app is already here.');
        if (notFound) setTimeout(() => toast(notFound + ' thing' + (notFound === 1 ? ' was' : 's were') + ' not found in the backup folder.'), 2600);
        bkCopyPending();
    } catch (e) { bkLog('Failed', '', '', 'repair', '', String(e && e.message || e)); toast("Couldn't repair: " + (e && e.message || e)); }
    render();
}

// ---- what the family sees ----
function bkBannerHtml() {
    if (!bkSupported() || bkState === 'unsupported' || bkState === 'unknown') return '';
    const waiting = bkWaitingWords();
    if (bkState === 'prompt') return `<div class="card" style="border:2px solid #ffc46b"><p style="margin:0 0 8px"><b>⚠ Grown-ups: the backup folder needs allowing.</b><br>${waiting ? cap(waiting) + ', so they are only in the app for now.' : 'Copies cannot be made until it is allowed.'} The phone asks again after the app has been closed.</p><button class="btn" onclick="bkAllowAsk()">Allow the backup folder</button></div>`;
    if (bkState === 'none' && waiting) return `<div class="card" style="border:2px solid #ffc46b"><p style="margin:0 0 8px"><b>⚠ Grown-ups: ${esc(waiting)}.</b><br>They are only in the app. A backup folder keeps copies safe in Downloads, even if the phone clears the app.</p><button class="btn" onclick="bkChooseAsk()">Choose backup folder</button></div>`;
    if (bkState === 'ok' && bkLastError && waiting) return `<div class="card" style="border:2px solid #ffc46b"><p style="margin:0 0 8px"><b>⚠ Grown-ups: copying to the backup folder hit a problem.</b><br>${esc(cap(waiting))}. ${esc(bkLastError)}</p><button class="btn" onclick="bkCopyPending(true)">Try copying again</button></div>`;
    if (bkState === 'ok' && bkLost) return `<div class="card" style="border:2px solid #ffc46b"><p style="margin:0 0 8px"><b>⚠ Grown-ups: ${bkLost} recording${bkLost === 1 ? ' or picture is' : 's or pictures are'} missing from the app.</b><br>Repair can put ${bkLost === 1 ? 'it' : 'them'} back from the backup folder.</p><button class="btn" onclick="bkRepairAsk()">Repair from the backup folder</button></div>`;
    return '';
}
function bkCardHtml() {
    if (!bkSupported()) return `<p>This browser cannot use a backup folder, so Story Fairy keeps everything in the app, as before. The backup file below still keeps everything safe.</p>`;
    const waiting = bkWaitingWords(), copied = Object.values(bkCopied());
    const mb = copied.reduce((a, c) => a + (c.s || 0), 0) / 1048576;
    let status = '';
    if (bkState === 'ok') status = waiting ? `<p class="warn">⚠ Copying to <b>Downloads, in Story Fairy</b>. ${esc(cap(waiting))}.</p>` : `<p class="okay">✓ Copies are kept in <b>Downloads, in Story Fairy</b>: ${copied.length} file${copied.length === 1 ? '' : 's'} (${mb < 0.1 ? 'under 0.1' : mb.toFixed(1)} MB), each one checked after it is written.</p>`;
    else if (bkState === 'prompt') status = `<p class="warn">⚠ The backup folder needs allowing before copies can be made.${waiting ? ' ' + esc(cap(waiting)) + '.' : ''} The phone asks again after the app has been closed.</p>`;
    else if (bkState === 'none') status = `<p>Choose a backup folder once, and Story Fairy will keep copies of every recording, story and picture in <b>Downloads</b>, where the phone cannot clear them. Nothing leaves the phone.</p>${waiting ? `<p class="warn">⚠ ${esc(cap(waiting))}.</p>` : ''}`;
    else status = `<p>Checking the backup folder...</p>`;
    if (bkLost) status += `<p class="warn">⚠ ${bkLost} recording${bkLost === 1 ? ' or picture is' : 's or pictures are'} missing from the app. Repair can put ${bkLost === 1 ? 'it' : 'them'} back from the folder.</p>`;
    if (bkPersisted === false) status += `<p class="warn">⚠ The phone has not promised to protect Story Fairy's own storage. Installing Story Fairy as an app, keeping some space free, and using the backup folder all help.</p>`;
    const steps = bkState === 'none' ? `<details><summary style="font-weight:700">How choosing the folder goes</summary>
        <p>1. Tap <b>Choose backup folder</b>.<br>2. Tap <b>Download</b>. The phone will say <b>"Can't use this folder"</b> - that is expected.<br>3. Tap <b>Create new folder</b> and call it <b>Story Fairy</b> (or tap the Story Fairy folder if it is already there).<br>4. Inside it, tap <b>Use this folder</b>, then <b>Allow</b>.</p>
        <p>Story Fairy makes four folders inside: Recordings, Stories, Settings and Log. The phone may ask you to Allow again next time the app opens.</p></details>` : '';
    return status + steps + `<div style="display:flex;flex-wrap:wrap;gap:8px">
        ${bkState === 'prompt' ? `<button class="btn" onclick="bkAllowAsk()">Allow the backup folder</button>` : ''}
        <button class="btn" onclick="bkChooseAsk()">${bkState === 'none' ? 'Choose backup folder' : 'Choose a different folder'}</button>
        ${bkState === 'ok' || bkState === 'prompt' ? `<button class="btn" onclick="bkRepairAsk()">🛠️ Repair from the backup folder</button>` : ''}
        <button class="btn" onclick="bkSendLogAsk()">Send log to Story Fairy support</button></div>
        <p style="font-size:14px">Deleting a story or recording in the app never deletes its copy in Downloads. The log says what was copied, changed and deleted; it stays on the phone unless you send it to ${BK_SUPPORT}.</p>`;
}
function bkInit() {
    if (bkStarted) return; bkStarted = true;
    try { lgKeepForms(); } catch (e) {}
    window.addEventListener('error', e => bkError((e.message || 'error') + (e.filename ? ' @' + String(e.filename).split('/').pop() + ':' + e.lineno : '')));
    window.addEventListener('unhandledrejection', e => bkError('Unhandled: ' + (e.reason && (e.reason.message || e.reason.name) || e.reason)));
    document.addEventListener('visibilitychange', () => { if (!document.hidden) bkCopySoon(); });
    let st = 'browser'; try { if (matchMedia('(display-mode: standalone)').matches) st = 'installed app'; } catch (e) {}
    bkLog('App started', '', 'V' + APP_VERSION, saved.length + ' stories', '', st + ' · ' + (navigator.userAgent.match(/Android [\d.]+|iPhone OS [\d_]+|Windows NT [\d.]+|Mac OS X [\d_]+/) || [''])[0] + ' · ' + (navigator.userAgent.match(/Chrome\/\d+/) || [''])[0]);
    try { if (navigator.storage && navigator.storage.persisted) navigator.storage.persisted().then(p => { bkPersisted = p; if (!p) bkLog('Storage', '', '', '', '', 'NOT protected - the phone could clear it'); }); } catch (e) {}
    bkRefreshState().then(state => {
        bkLog('Backup folder', '', '', '', '', state === 'ok' ? 'allowed' : state === 'prompt' ? 'needs allowing' : state === 'none' ? 'not set up' : 'not supported by this browser');
        setTimeout(() => bkCopyPending(), 2500);
    }).catch(() => {});
}

function wzRefresh() { const m = document.getElementById('wz-pinmsg'); if (m) m.textContent = wz.pin2.length === 4 ? (wz.pin !== wz.pin2 ? "The two PINs don't match" : '✓ The PINs match. Remember it!') : ''; }
function wzPron(v) { wz.pron = v; render(); }
function wzIn(v) { wz.inStory = v === 'yes'; render(); }
function wzKid(pron) {
    const i = document.getElementById('wz-kid'), n = cap(cleanName(i ? i.value : '').trim());
    if (!n) { toast('Type a name first'); return; }
    if (wz.kids.some(k => k.name.toLowerCase() === n.toLowerCase())) { toast(n + ' is already added'); return; }
    wz.kids.push({ name: n, pron }); render(); setTimeout(() => { const j = document.getElementById('wz-kid'); if (j) j.focus(); }, 50);
}
function wzGo(step) {
    if (step > wz.step) {   // moving on: check this step first, and say plainly what's missing
        const nm = document.getElementById('wz-name'); if (nm) wz.name = cleanName(nm.value);
        const kid = document.getElementById('wz-kid');
        const say = (msg, el) => { toast(msg); const e = el && document.getElementById(el); if (e) e.focus(); };
        if (wz.step === 1 && !wz.name.trim()) return say('Please type the name the children call you, for example Papa', 'wz-name');
        if (wz.step === 2 && wz.pin.length < 4) return say('Please type a 4-number PIN', 'wz-pin');
        if (wz.step === 2 && wz.pin !== wz.pin2) return say(wz.pin2.length < 4 ? 'Please type the PIN again, to be sure' : "The two PINs don't match. Please try again", 'wz-pin2');
        if (wz.step === 3 && kid && kid.value.trim()) return say('Tap Add (she) or Add (he) to add ' + cap(kid.value.trim()) + ', or clear the box', 'wz-kid');
        if (wz.step === 3 && !wz.kids.length) { if (kid && kid.value.trim()) return say('Tap Add (she) or Add (he) to add ' + cap(kid.value.trim()), 'wz-kid'); return say("Please type a child's name, then tap Add", 'wz-kid'); }
    }
    if (step === 4) { wzSave(); wz.step = 4; screen = 'allset'; render(); window.scrollTo(0, 0); return; }   // V1.65: saved now, so the tabs can show
    wz.step = step; render(); window.scrollTo(0, 0); setTimeout(() => { const i = document.querySelector('.wz .inp'); if (i && step !== 4) i.focus(); }, 60); }
function wzSkip() { LS.set('welcomed', true); wz = null; go('home'); }
/** V1.65: save the setup (again, if they came back to change it) without leaving the All set screen. */
function wzSave() {
    const name = cap(wz.name.trim());
    S.reader = name; S.papaMerged = true;
    { let g = wz.papaId && childById(wz.papaId);   // V3.25: the grown-up is a person in World, ticked to come along
      if (wz.inStory) { if (!g) { g = newGrownUp(name, wz.pron); S.children.push(g); wz.papaId = g.id; } g.name = name; g.pron = wz.pron; S.children.forEach(c => { c.along = c === g; }); }
      else if (g) { S.children = S.children.filter(c => c !== g); wz.papaId = null; } } S.devTools = false; S.carnMarth = false;   // V1.52: new families start without the testing tools
    LS.set('pin', hashPin(wz.pin)); pinFreshUntil = 0;
    if (wz.savedIds) S.children = S.children.filter(c => !wz.savedIds.includes(c.id));
    const ids = wz.kids.map(k => { const id = newId('k'); S.children.push({ id, name: k.name, pron: k.pron, pet: { name: '', kind: 'puppy', pron: 'he' }, limit: 0, powers: [], friends: [] }); return id; });
    wz.savedIds = ids; saveSettings(); LS.set('welcomed', true);
    LS.set('who', ids); activeIds = ids.slice(); starId = ids[0] || null; whoPicks = ids.slice(); choice.friend = null; choice.heroes = [];
}
function wzFinish() { if (wz && !wz.savedIds) wzSave(); wz = null; go('saved'); }
function allsetHtml() {
    const kids = S.children.filter(c => activeIds.includes(c.id)).map(c => c.name);
    return `<div class="hero"><div class="moon">🎉</div><h1>All set!</h1><p>${esc(andList(kids))} ${kids.length > 1 ? 'are' : 'is'} ready for a story.</p></div>
      <div class="card wz"><p>Along the bottom of the screen are five tabs: <b>Stories</b>, <b>Make</b>, <b>Story</b>, <b>World</b> and <b>More</b>. To make a story, tap the <b>Make</b> tab. The stories you save are kept in the <b>Stories</b> tab, and you can record your own voice reading any story.</p>
      <p>Friends, pets and your own characters can be added any time in the <b>More</b> tab.</p>
      <p>New to Story Fairy? A short tour shows you round the app, one tab at a time. It takes about a minute.</p></div>
      <button class="go" onclick="wz=null;tourStart('start')">🧭 Start with the tour</button>
      <div style="text-align:center"><button class="small" onclick="wz=null;openBuild()">✨ Make a story now</button></div>
      ${wz ? `<div style="text-align:center"><button class="small" onclick="screen='welcome';wz.step=3;render()">◀ Previous</button></div>` : ''}`;
}

// --- 2. One tap for a story ---
function storyNow() {
    if (limitReached()) return go('limit');
    const len = choice.length; surprise(); choice.length = len;   // shows the story; it doesn't start reading by itself
}
function homeHtml() {
    const m = MODES[S.mode], ls = listeners(), ts = tonightStories();
    return `<div class="hero"><div class="moon">🧚</div><h1>Story Fairy</h1><p>${greeting()}${ls.length ? ', ' + esc(listenerNames()) : ''}</p>
        ${kidsList().length > 1 || (kidsList().length === 1 && !ls.length) ? `<button class="chip" onclick="openWho()">${ls.length ? ls.map(c => badge(c, 22)).join('') + ' ' + esc(listenerNames()) : '✨ Someone else'} · change</button>` : `<span class="chip">${m.emoji} ${m.label} · ages ${m.ages}</span>`}</div>
      ${ts.map(({ s, kids }) => `<button class="big tonight" onclick="openSaved('${s.id}', true)">${s.pic ? `<img class="tpic" data-pic="${s.id}" alt="">` : '<span class="e">🎙️</span>'}<span><b>Tonight's story${ls.length > 1 && kids.length < ls.length ? ' for ' + esc(andList(kids)) : ''}</b><span>${esc(s.title)}${s.voice ? ', read by ' + esc(s.voice.by) : ''}</span></span></button>`).join('')}
      <button class="big main" onclick="openBuild()"><span class="e">✨</span><span><b>Make a story</b><span>Choose who, where and what happens</span></span></button>
      <button class="big" onclick="storyNow()"><span class="e">🎲</span><span><b>Surprise story</b><span>Everything picked for you. Tap Read to me when you're ready</span></span></button>
      <button class="big" onclick="go('classics')"><span class="e">📖</span><span><b>Classic Tales</b><span>Gentle fairy tales and fables</span></span></button>
      <button class="big" onclick="go('saved')"><span class="e">❤️</span><span><b>My Stories</b><span>${myStories().length ? myStories().length + ' saved' : 'Stories you keep'}</span></span></button>
      <div style="text-align:center"><button class="small" onclick="openGrown()">🔒 Grown-ups</button></div>
      `;
}
function openBuild() { if (limitReached()) return go('limit'); if (screen !== 'build') makeStep = makePart = 0; go('build'); }
// ---------------------------------------------------------------------
// The Make a story screen
// ---------------------------------------------------------------------
function tiles(group, obj, cls, greyKeys) {
    return `<div class="grid ${cls}">${Object.keys(obj).map(k => { const o = obj[k];
        const badgeHtml = o.pal ? `<span class="kid" style="width:44px;height:44px;font-size:20px;background:#c7c2e8">${esc(o.name.charAt(0))}</span>` : '';
        const on = choice[group] === k || (!choice[group] && (k === 'auto' || (k === 'none' && (group === 'naughty' || group === 'conflict'))));   // V1.64: the first option is selected until another is chosen
        const grey = (greyKeys || []).includes(k);   // V4.112: an unselectable stands greyed with its reason beside it, never silently removed (the cast sections' pattern)
        return `<button class="tile ${on ? 'on' : ''}" ${grey ? 'disabled style="opacity:.45"' : ''} onclick="choose('${group}','${k}')">${badgeHtml ? `<span class="e">${badgeHtml}</span>` : `<span class="e">${o.emoji}</span>`}<span>${esc(o.label)}</span></button>`; }).join('')}</div>`;
}
/** V3.62: where an adventure can happen (Muse's table), and the two-extras limit (Laurence: simplify instead of patch). */
const PLACE_FOLK = {"Subject": "folk names for each place", "garden": "the garden birds", "park": "the people in the park", "forest": "the forest animals", "river": "the river animals", "beach": "the people on the beach", "farm": "the farm animals", "zoo": "the zoo animals", "mountain": "the mountain animals", "castle": "the people in the castle", "palace": "the people in the palace", "desert": "the desert animals", "jungle": "the jungle animals", "sea": "the sea creatures", "northpole": "the polar animals", "france": "the people in the town", "australia": "the Australian animals", "kenya": "the safari animals", "japan": "the people in the village", "usa": "the people in the town", "moon": "the moon folk", "space": "the space folk", "planet": "the planet folk", "faraway": "the people of the faraway land", "dino": "the dinosaurs", "toyshop": "the toys in the shop", "museum": "the people in the museum", "fairyland": "the fairies", "giantland": "the giants", "witchland": "the witches", "pudding": "the pudding folk"};   // V3.64: who "everyone" is, when it means the place's own folk (Muse)
const NEAR_PLACES = ['garden', 'park', 'forest', 'river', 'beach', 'farm', 'zoo'];   // V3.66: only near places can start with no journey (the extinct rule: no missing journeys)
const bertramWet = place => ((MODES[S.mode].kit.bertramPlaces || []).includes(place));   // V4.112: Bertram stays where it is wet (Laurence's ruling, 2026-12-11)
const fitsPlace = (prob, place, naughty) => { const AP = (MODES[S.mode].kit.adventurePlaces || {})[prob]; if (!prob || !place || !AP) return true; if (!AP.includes(place)) return false; if (prob !== 'trick') return true; return bertramWet(place) || (!!naughty && naughty !== 'none' && baddyFits(naughty, place)); };   // V4.112: the wet rule binds Bertram only - a chosen baddy's own native places govern, so the trick can happen in a dry place with them as blocker, and never with Bertram there
const EXTRA_KEYS = ['season', 'quirk', 'object', 'naughty'], MAX_EXTRAS = 2;
const extrasOf = c => EXTRA_KEYS.reduce((n, k) => n + (c[k] && c[k] !== 'none' && c[k] !== 'own' ? 1 : 0), 0);
function choose(g, k) {
    if (g === 'heroes') return chooseHero(k);
    if (g === 'themes') { let t = (choice.themes || []).slice(); if (t.includes(k)) t = t.filter(x => x !== k); else { if (t.length >= 2) { toast('Up to two themes at once'); return; } if (extrasOf(choice) >= MAX_EXTRAS) { toast('Two extras is the most for one story. Take one away first.'); return; } t.push(k); } choice.themes = t; render(); return; }
    const noneRows = { naughty: 'none', conflict: 'none' }, TR = MODES[S.mode].kit.transport;
    if (k === 'auto' || k === 'own') { choice[g] = null; render(); return; }   // V1.64: picked for you, or their own
    if (g === 'papa') { if (!choice.papa) { const ci = castInfo(choice); if (ci.companion) { toast('A companion is coming, so the grown-up stays home. Take the companion off first.'); return; } if (ci.humans >= MAX_PEOPLE) { toast('Three people is the most for one story. Take someone off first.'); return; } } choice.papa = !choice.papa; render(); return; }   // V4.87: the trade-off and the three-people rule
    if (g === 'gate') { choice.transport = choice.transport === 'secret' ? null : 'secret'; render(); return; }   // the gatekeeper and the Secret Way go together
    if (g === 'keeper') { choice.keeper = choice.keeper === k ? null : k; render(); return; }   // V4.88: a pick from the place's keeper pool (only shown where several keepers belong to the place)
    if (g === 'place' && choice.transport === 'secret' && !keeperFor(k)) { choice.transport = null; toast('No gatekeeper there, so they\'ll travel another way'); }
    if (g === 'place' && choice.keeper && !keepersFor(k).some(x => x.key === choice.keeper)) { choice.keeper = null; setTimeout(() => toast('That gatekeeper belongs to the old place, so this place\'s own gatekeeper will meet them'), 60); }   // V4.88: the keeper belongs to the place — changing the place re-fits the Gatekeeper section

    const before = choice[g];
    choice[g] = choice[g] === k && g !== 'length' ? (noneRows[g] || null) : k;
    if (EXTRA_KEYS.includes(g) && extrasOf(choice) > MAX_EXTRAS) { choice[g] = before; toast('Two extras is the most for one story. Take one away first.'); return; }   // V3.62
    if (g === 'place' && choice.problem && !fitsPlace(choice.problem, choice[g], choice.naughty)) { const trickDry = choice.problem === 'trick'; choice.problem = null; toast(trickDry ? 'Bertram only lives where it is wet, so that adventure is picked for you now' : 'That adventure doesn\'t happen there, so it is picked for you now'); }   // V3.62   // V4.112: the reason is named, not gestured at (Laurence's wet rule)
    if (g === 'place' && choice.naughty && choice.naughty !== 'none') { const nn = naughtyAll()[choice.naughty]; if (nn && !baddyFits(choice.naughty, choice.place)) { choice.naughty = 'none'; setTimeout(() => toast(`${nn.label || 'That baddy'} can't be ${(MODES[S.mode].kit.places[choice.place] || {}).inPlace || 'there'}, so that choice is taken off`), 60); } }   // V4.87: the baddy belongs to the place — changing the place re-fits the Baddy section   // V4.88: the fit is the native list
    if (g === 'place' && choice.transport && choice.transport !== 'secret' && !vehicleFits(choice.transport, choice.place)) { const tl = (TR[choice.transport] || {}).label || 'That way of travelling'; choice.transport = null; setTimeout(() => toast(`${tl} can't go there, so the journey is picked for you now`), 60); }   // V4.87: the journey belongs to the place too
    if (g === 'problem' && choice.place && !fitsPlace(choice[g], choice.place, choice.naughty)) { const trickDry = choice[g] === 'trick'; choice.place = null; toast(trickDry ? 'Bertram only lives where it is wet, so the place is picked for you now' : 'That adventure doesn\'t happen there, so the place is picked for you now'); }
    if (g === 'naughty' && choice.problem === 'trick' && choice.place && !fitsPlace('trick', choice.place, choice.naughty)) { choice.problem = null; setTimeout(() => toast('Bertram only lives where it is wet, so that adventure is picked for you now'), 60); }   // V4.112: taking the baddy off in a dry place takes the trick off too - Bertram may not stand there
    render();
}
const rowNote = t => `<p style="color:var(--soft);font-size:15px;margin:8px 2px 0">${t}</p>`;
function whoRowHtml() {
    const kit = MODES[S.mode].kit, p = peopleList(), chosen = choice.heroes || [], HA = heroesAll(), fl = friendList(), FR = allFriends();
    const info = castInfo(choice), DIS = 'disabled style="opacity:.45"', full = info.humans >= MAX_PEOPLE;
    const rule = t => `<p style="color:var(--soft);font-size:15px;margin:2px 2px 6px">${t}</p>`;
    const sec = (t, r, inner, extra) => `<p class="subhead">${t}</p>${rule(r)}${inner ? `<div class="grid g4">${inner}</div>` : ''}${extra || ''}`;
    const tile = (label, inner, on, grey, onclick) => `<button class="tile ${on ? 'on' : ''}" ${grey ? DIS : ''} onclick="${onclick}">${on ? '<span class="tick small">✓</span>' : ''}<span class="e">${inner}</span><span>${esc(label)}</span></button>`;
    const personInner = x => x.kid ? badge(x.kid, 44) : `<span class="kid" style="width:44px;height:44px;font-size:20px;background:#c7c2e8">${esc(x.name.charAt(0))}</span>`;
    const personTile = id => { const x = p[id]; return tile(x.name, personInner(x), chosen.includes(id), !chosen.includes(id) && full, `chooseHero('${id}')`); };
    const adultId = id => { const c = (S.children || []).find(k => 'kid:' + k.id === id); return !!(c && c.adult); };
    // V4.88 (Laurence): the place has its own step now - the Where step, first and only (V4.87 put a second picker here, so the place was chosen twice). This page carries people only.
    const kidsT = Object.keys(p).filter(id => id.startsWith('kid:') && !adultId(id)).map(personTile).join('') + Object.keys(p).filter(id => id.startsWith('pal:')).map(personTile).join('');
    const childSec = sec('Children', 'The heroes of the story. Three people is the most in one story altogether.', kidsT,
        (!Object.keys(p).length ? rowNote('Add your children (and their friends) in 🌍 World, under People, and they can be the heroes.') : '')
        + (full && kidsT ? rowNote('Three people are in the story already, so nobody else can come. Take someone off to choose another.') : ''));
    const pn = S.papa && String(S.papa.name || '').trim() ? cap(String(S.papa.name).trim()) : '';
    const grownT = Object.keys(p).filter(id => id.startsWith('kid:') && adultId(id)).map(personTile).join('')
        + (pn ? tile(pn, grownEmoji(), !!choice.papa, !choice.papa && (!!info.companion || full), `choose('papa')`) : '');
    const grownSec = sec('The Grown-up', 'One grown-up can come along.', grownT,
        (pn ? '' : rowNote('Add a grown-up, like Papa, in 🌍 World, under People, and tick Comes along. Then they can come too.'))
        + (!choice.papa && info.companion ? rowNote('A companion is coming, so the grown-up stays home.') : '')
        + (!choice.papa && !info.companion && full ? rowNote('Three people are in the story already.') : ''));
    const compTile = c => {
        const id = c.id, on = castOn(id), friendRoute = !id.startsWith('char:') && (!!FR[id] || id.startsWith('pet:'));
        let grey = false;
        if (!on) {
            if (info.companion && (friendRoute || (info.people.length && charKindOf(id) !== 'animal'))) grey = true;
            else if (choice.papa && (friendRoute || (info.people.length && charKindOf(id) !== 'animal'))) grey = true;
        }
        return tile(c.label, c.emoji, on, grey, `companionTap('${id}')`);
    };
    const compT = Object.keys(fl).filter(k => k.startsWith('pet:')).map(k => compTile({ id: k, label: fl[k].label, emoji: fl[k].emoji })).join('') + castList().map(compTile).join('');
    const compSec = sec('Companion', 'One magical friend can come.', compT,
        (info.companion ? rowNote('One companion is the most. Take the companion off to choose another.') : '')
        + (!info.companion && choice.papa ? rowNote('The grown-up is coming, so no companion can come. Take the grown-up off to choose one.') : ''));
    // V4.88 (Laurence): no Helper section - the guide is decided by the place, so he is not a choice, and a choosing screen shows only choices. He still appears in stories exactly as before.
    const kPool = keepersFor(choice.place), kEff = choice.keeper && kPool.some(k => k.key === choice.keeper) ? choice.keeper : (kPool.find(k => k.key !== 'kit') || kPool[0] || {}).key;
    let gateT = '', gateNote = '';
    if (!choice.place) gateNote = rowNote('Choose the place first (on the Where step), and the gatekeeper who belongs there will be here.');
    else if (!kPool.length) gateNote = rowNote('There is no gatekeeper here.');
    else if (kPool.length === 1) { gateT = tile(kPool[0].name, '🗝️', true, true, ''); gateNote = rowNote(`${esc(kPool[0].name)} keeps the gate here, so there is nothing to choose. Choose the Secret Way on the Journey step, and ${esc(kPool[0].name)} will meet them.`); }   // V4.88: one fitting keeper is automatic, and is shown as information, not presented as a choice (Laurence's ruling)
    else { gateT = kPool.map(k => tile(k.name, '🗝️', kEff === k.key, false, `choose('keeper','${k.key}')`)).join(''); gateNote = rowNote('More than one gatekeeper belongs here, so you can choose. Choose the Secret Way on the Journey step, and the gatekeeper will meet them.'); }
    const gateSec = sec('The Gatekeeper', 'One gatekeeper, who readies the journey.', gateT, gateNote);
    const NL = naughtyList(), NA = naughtyAll(), inPlace = choice.place ? (kit.places[choice.place] || {}).inPlace || 'there' : '';
    const badT = Object.keys(NL).map(k => { const cant = k !== 'none' && !!choice.place && !baddyFits(k, choice.place); return tile(NL[k].label, NL[k].emoji, (choice.naughty || 'none') === k && !cant, cant, `choose('naughty','${k}')`); }).join('');
    const badNote = Object.keys(NL).filter(k => k !== 'none' && choice.place && !baddyFits(k, choice.place)).map(k => rowNote(`${NL[k].label} can't be ${inPlace}, so this choice is set aside.`)).join('')
        + (choice.place && !Object.keys(NL).some(k => k !== 'none' && baddyFits(k, choice.place)) ? rowNote('This place has no baddy. The problem is the baddy here.') : '');   // V4.88: Laurence's own words for a place where no baddy is native
    const badSec = sec('Baddy', 'One baddy, if this adventure has one.', badT, badNote);
    const who = whoNames() || '';
    return `<h2 class="lab">Who's in this story?</h2>${childSec}${grownSec}${compSec}${gateSec}${badSec}
      <div class="whosum">${(choice.heroes || []).length ? '' : `<b>Nobody chosen yet</b>, so the story will be about ${esc(andList(uiHeroIds().map(id => (peopleList()[id] || {}).name).filter(Boolean)) || 'the children')}. Select the ones you want.<br>`}In this story: <b>${esc(who)}</b>. Nobody else comes along, apart from the people who live there.</div>`;
}
/** V0.75: storybook characters in one row: everyone who can be a hero or a friend, once each. */
function castList() {
    const HA = heroesAll(), FR = allFriends(), seen = new Set(), out = [];
    const add = (id, x) => { const n = String(x.name || x.label).toLowerCase(); if (seen.has(id) || seen.has(n)) return; seen.add(id); seen.add(n); out.push({ id, label: x.label, emoji: x.emoji }); };
    Object.keys(HA).filter(k => k.startsWith('char:')).forEach(k => add(k, HA[k]));   // your own characters first
    Object.keys(FR).filter(k => k.startsWith('char:')).forEach(k => add(k, FR[k]));
    Object.keys(HA).filter(k => !k.startsWith('char:')).forEach(k => add(k, HA[k]));
    Object.keys(FR).filter(k => !k.startsWith('char:') && !k.startsWith('pet:') && !k.startsWith('pal:')).forEach(k => add(k, FR[k]));
    return out;
}
/** Every storybook friend, whoever the heroes are (friendList leaves out the ones who are heroes). */
function allFriends() {
    const kit = MODES[S.mode].kit, out = {};
    charsAll().filter(c => !c.spell).forEach(c => { out['char:' + c.id] = charFriend(c); });
    Object.keys(kit.friends).forEach(k => { out[k] = kit.friends[k]; });
    return out;
}
const castOn = id => (choice.heroes || []).includes(id) || choice.friend === id;
/** V4.87: tap a companion — a magical friend, a pet, or a storybook character who comes along.
 *  One companion only, and if a companion comes, the grown-up stays home. */
function companionTap(id) {
    const HA = heroesAll(), FR = allFriends();
    if (castOn(id)) { choice.heroes = (choice.heroes || []).filter(x => x !== id); if (choice.friend === id) choice.friend = null; choice.power = null; choice.worry = null; render(); return; }
    const before = castInfo(choice), friendRoute = !id.startsWith('char:') && (!!FR[id] || id.startsWith('pet:'));
    if (friendRoute && !choice.friend) {
        if (choice.papa) { toast('The grown-up is coming, so no companion can come. Take the grown-up off first.'); return; }
        choice.friend = id;
    } else if (HA[id]) {
        if ((choice.heroes || []).length >= MAX_HEROES) { toast(`Up to ${MAX_HEROES} heroes at once`); return; }
        if (before.people.length && charKindOf(id) !== 'animal') {
            if (before.companion) { toast('One companion is the most. Take the companion off to choose another.'); return; }
            if (choice.papa) { choice.papa = false; setTimeout(() => toast('A companion is coming, so the grown-up stays home.'), 60); }
        }
        choice.heroes = (choice.heroes || []).concat(id);
    } else if (friendRoute) {   // a companion is already coming, and this one cannot be a hero instead: swap
        if (choice.papa) { toast('The grown-up is coming, so no companion can come. Take the grown-up off first.'); return; }
        const nm = (FR[choice.friend] || friendList()[choice.friend] || {}).label || 'The other companion';
        choice.friend = id; setTimeout(() => toast(`Only one companion can come, so ${nm} stays at home this time`), 60);
    }
    choice.power = null; choice.worry = null; render();
}
/** Who's coming, as the children will hear it: "Frankie, Flora, Papa and Biscuit". */
function whoNames() {
    const p = peopleList(), HA = heroesAll(), fl = friendList(), NL = naughtyList();
    const out = uiHeroIds().map(id => p[id] ? p[id].name : HA[id] ? HA[id].name : '').filter(Boolean);
    if (choice.papa && S.papa && String(S.papa.name || '').trim()) out.push(cap(String(S.papa.name).trim()));
    const FR = Object.assign({}, allFriends(), fl);
    if (choice.friend && FR[choice.friend]) out.push(FR[choice.friend].name);
    if (choice.transport === 'secret') out.push(keeperFor(choice.place, choice.keeper) || 'the Gatekeeper');
    if (choice.naughty && choice.naughty !== 'none' && NL[choice.naughty]) out.push(NL[choice.naughty].name || NL[choice.naughty].label);
    return andList(out);
}
/** V4.88: the gatekeepers who belong to a place, as a small pool (Laurence's ruling) - the land's own keeper, plus any of your own characters who guard that place. A name that stands in both (Mr Spider is Fairy Land's keeper and a startChar) stands once. */
function keepersFor(place) {
    const kit = MODES[S.mode].kit; if (!place) return [];
    const G = kit.gates && kit.gates[place]; if (!G) return [];
    const out = [{ key: 'kit', name: G.keeper.name }];
    if (G.keeper2) out.push({ key: 'kit2', name: G.keeper2.name });   // V4.88: a land may carry a second keeper of its own (space: the robot as well as the alien - Laurence's example)
    charsAll().filter(c => !c.spell && c.gate && c.place === place).forEach(c => { if (!out.some(k => k.name.trim().toLowerCase() === c.name.trim().toLowerCase())) out.push({ key: 'char:' + c.id, name: c.name }); });
    return out;
}
/** The gatekeeper of a place: the family's pick from the pool where they made one (sel is a pool key), else your own gatekeeper if you have one there, else the land's own - or '' if the place has none. */
function keeperFor(place, sel) {
    const pool = keepersFor(place); if (!pool.length) return '';
    if (sel) { const hit = pool.find(k => k.key === sel); if (hit) return hit.name; }
    const own = pool.find(k => k.key !== 'kit'); return (own || pool[0]).name;
}
function powerRowHtml() {
    const kit = MODES[S.mode].kit, hp = uiHeroPeople(), own = [...new Set(hp.flatMap(x => (x.powers || []).filter(k => kit.powers[k])))];
    const keys = own.concat(Object.keys(kit.powers).filter(k => !own.includes(k)));
    const list = own.length ? { own: { label: 'Their own powers', emoji: '⭐' }, none: { label: 'None', emoji: '🚫' } } : { none: { label: 'None', emoji: '🚫' } }; keys.forEach(k => { list[k] = Object.assign({}, kit.powers[k], own.includes(k) ? { mine: true } : {}); });
    const withPowers = hp.filter(x => (x.powers || []).some(k => kit.powers[k])).map(x => x.name);
    const note = choice.power ? (hp.length > 1 && choice.power !== 'none' ? 'They all share this power.' : '')
        : withPowers.length ? `Leave it, and ${esc(andList(withPowers))} ${withPowers.length > 1 ? 'each use one of their own powers' : 'uses one of their own powers'}.` : 'Leave it for a story with no special power.';
    return `<h2 class="lab">Special power</h2><div class="grid g3">${Object.keys(list).map(k => `<button class="tile ${choice.power === k || (!choice.power && k === (own.length ? 'own' : 'none')) ? 'on' : ''} ${list[k].mine ? 'mine' : ''}" onclick="choose('power','${k}')">${list[k].mine ? '<span class="tick small">★</span>' : ''}<span class="e">${list[k].emoji}</span><span>${esc(list[k].label)}</span></button>`).join('')}</div>${choice.power === 'shrink' && choice.place && choice.place !== 'fairyland' ? rowNote('Shrinking only happens in Fairy Land, so this choice is set aside here.') : ''}${note ? rowNote(note) : ''}${Object.keys(list).some(k => list[k].mine) ? `${rowNote('★ = set for them in their own profile (🌍 World, People).')}` : ''}`;
}
/** V4.88: the growth themes a World entry may offer (Laurence): only themes with live story machinery behind them - an introduction, a wobble and an overcoming the engine actually spends. A theme whose arc is extinct (stubborn, fibs and their fellows, deleted from the little kit at load) is not offered: a selection that cannot be honoured is a fake choice. The filter is structural, so a theme whose machinery is removed in future drops out of the offer by itself. */
const liveWorries = kit => Object.keys(kit.worries || {}).filter(k => { const w = kit.worries[k]; return !!(w.intro && (w.wobble || []).length && (w.overcome || []).length); });
/** V4.88: the strengths a World entry may offer, on the same rule as the growth themes (Laurence): only strengths with live machinery - an introduction and a moment the engine spends. The extinct ones (patient, honest) are already deleted from the little kit at load; the filter keeps the offer honest if a strength's machinery ever goes. */
const liveStrengths = kit => Object.keys(kit.strengths || {}).filter(k => { const st = kit.strengths[k]; return !!(st.intro && (st.moment || []).length); });
/** V3.55: quirks that contradict another choice (Muse: no shy chatterbox, no super-fast slowcoach). The quirk is set aside, with a note. */
const QUIRK_CLASH = { chatterbox: { worry: ['shy'] }, slowcoach: { power: ['fast'] }, loud: { worry: ['shy'] } };
const quirkClash = c => { const q = QUIRK_CLASH[c.quirk]; if (!q) return ''; for (const k of Object.keys(q)) if (q[k].includes(c[k])) return k; return ''; };
/** V0.81: a little quirk that turns out to help, and who has it. */
function quirkRowHtml() {
    const kit = MODES[S.mode].kit; if (!kit.quirks) return '';
    const list = Object.assign({ none: { label: 'None', emoji: '😊' } }, kit.quirks), hp = uiHeroPeople();
    const tile = (k, x) => `<button class="tile ${(choice.quirk || 'none') === k ? 'on' : ''}" onclick="choose('quirk','${k}')"><span class="e">${x.emoji}</span><span>${esc(x.label)}</span></button>`;
    const who = choice.quirk && hp.length > 1 ? `<p class="subhead">Who has it?</p><div class="grid g4">${hp.map(x => `<button class="tile ${choice.quirkWho === x.id ? 'on' : ''}" onclick="choice.quirkWho=choice.quirkWho==='${x.id}'?null:'${x.id}';render()"><span class="e">${x.kid ? badge(x.kid, 40) : '🙂'}</span><span>${esc(x.name)}</span></button>`).join('')}</div>${rowNote(choice.quirkWho ? '' : 'Leave it, and one is picked for you.')}` : '';
    return `<h2 class="lab">A little quirk</h2><div class="grid g3">${Object.keys(list).map(k => tile(k, list[k])).join('')}</div>
      ${quirkClash(choice) ? rowNote(`This doesn't go with the ${quirkClash(choice)} you chose, so this choice is set aside.`) : ''}${rowNote(choice.quirk ? 'It gets them into a little trouble, and then it saves the day.' : 'Something that usually gets them into trouble, and this time saves the day.')}${who}`;
}
function strengthRowHtml() {
    const kit = MODES[S.mode].kit; if (!kit.strengths) return '';
    const list = Object.assign({ none: { label: 'None', emoji: '🙂' } }, kit.strengths), hp = uiHeroPeople();
    const tile = (k, x) => `<button class="tile ${(choice.strength || 'none') === k ? 'on' : ''}" onclick="choose('strength','${k}')"><span class="e">${x.emoji}</span><span>${esc(x.label)}</span></button>`;
    const who = choice.strength && hp.length > 1 ? `<p class="subhead">Who is it? (leave it for all of them)</p><div class="grid g4">${hp.map(x => `<button class="tile ${choice.strengthWho === x.id ? 'on' : ''}" onclick="choice.strengthWho=choice.strengthWho==='${x.id}'?null:'${x.id}';render()"><span>${esc(x.name)}</span></button>`).join('')}</div>` : '';
    return `<h2 class="lab">A strength to celebrate</h2><div class="grid g3">${Object.keys(list).map(k => tile(k, list[k])).join('')}</div>
      ${rowNote(choice.strength ? 'Something good the hero already is, with a moment in the story where it really matters. (A theme, below, is what the whole story is about.)' : 'Something good the hero already is, like kind or honest, with a moment where it matters. (A theme, below, is what the whole story is about.)')}${who}`;
}
function worryRowHtml() {
    const kit = MODES[S.mode].kit, hp = uiHeroPeople();
    const set = hp.filter(x => kit.worries[x.worry]);
    const list = set.length ? { own: { label: 'Their own', emoji: '💛' }, none: { label: 'None', emoji: '😌' } } : { none: { label: 'None', emoji: '😌' } }; Object.keys(kit.worries).forEach(k => { list[k] = kit.worries[k]; });
    const mine = new Set(set.map(x => x.worry));
    const note = choice.worry ? '' : hp.length ? (set.length ? `Leave it, and ${esc(set[0].name)} grows through "${esc(kit.worries[set[0].worry].label.toLowerCase())}", as set by a grown-up.` : 'Leave it for a story with nothing to grow through.')
                                         : 'Leave it, and the hero has a little worry, picked at random.';
    return `<h2 class="lab">Something to grow through</h2><div class="grid g3">${Object.keys(list).map(k => `<button class="tile ${choice.worry === k || (!choice.worry && hp.length && k === (set.length ? 'own' : 'none')) ? 'on' : ''} ${mine.has(k) ? 'mine' : ''}" onclick="choose('worry','${k}')">${mine.has(k) ? '<span class="tick small">★</span>' : ''}<span class="e">${list[k].emoji}</span><span>${esc(list[k].label)}</span></button>`).join('')}</div>${note ? rowNote(note) : ''}${Object.keys(list).some(k => mine.has(k)) ? `${rowNote('★ = set for them in their own profile (🌍 World, People).')}` : ''}`;
}
/** V0.69: Make is a few short pages, one at a time, with Back, Next and Make it on every page. */
let makeStep = 0, makePart = 0, makeParts = 1;   // V3.07: a long step is shown in parts, packed by how tall its sections really are
const MAKE_STEPS = [
    { t: 'Where', s: 'Where', e: '🗺️' }, { t: 'Journey and magic', s: 'Journey', e: '🪄' }, { t: "Who's in it", s: 'Who', e: '👥' }, { t: 'Adventure', s: 'Adventure', e: '🧭' },
    { t: 'Feelings', s: 'Feelings', e: '💛' }, { t: 'The ending', s: 'Ending', e: '🌙' }];   // V4.88: ONE Where, at the start (Laurence: "Where is at the start and in the middle" - V4.87's place-first Who page duplicated the old Where step, so the place was chosen twice); the Journey step comes second, straight after the place it belongs to (Laurence, later the same day: the journey belongs to the place, like the guide and the baddy fitting); the Telling step is cut entirely (Laurence: "They can do this using Improve" - the feature now named Customise), so six steps remain
function makeGo(n, part) { makeStep = Math.max(0, Math.min(MAKE_STEPS.length - 1, n)); makePart = part || 0; render(); window.scrollTo(0, 0); }
function makeNext() { if (makePart < makeParts - 1) { makePart++; applyParts(); window.scrollTo(0, 0); } else makeGo(makeStep + 1); }
function makePrev() { if (makePart > 0) { makePart--; applyParts(); window.scrollTo(0, 0); } else if (makeStep > 0) makeGo(makeStep - 1, 99); }
/** V3.07: split the step's page into parts. Sections start at each heading; they are packed into parts of about the same height, and a step that fits on about two and a half screens is not split at all, so no part is ever nearly empty. */
function applyParts() {
    const pg = document.getElementById('mkpage'); if (!pg) return;
    const kids = [...pg.children]; kids.forEach(e => { e.style.display = ''; delete e.dataset.part; });
    const secs = []; kids.forEach((e, i) => { const head = e.matches('h2.lab, p.subhead'), prevHead = i > 0 && kids[i - 1].matches('h2.lab'); if (!secs.length || (head && !prevHead)) secs.push([]); secs[secs.length - 1].push(e); });
    const hOf = sec => sec.reduce((a, e) => a + e.getBoundingClientRect().height + 12, 0), hs = secs.map(hOf), total = hs.reduce((a, b) => a + b, 0), screenH = Math.max(320, innerHeight - 260);
    let parts = [secs.map((x, i) => i)];
    const budget = screenH * 2.7, glue = i => /^Theme/.test((secs[i][0].textContent || '').trim());   // strength and theme point at each other, so they stay together
    if (total > budget && secs.length > 1) {
        parts = [[]]; let acc = 0;
        hs.forEach((h, i) => { if (acc > 0 && acc + h > budget && !glue(i)) { parts.push([]); acc = 0; } parts[parts.length - 1].push(i); acc += h; });
        const sz = p => p.reduce((a, i) => a + hs[i], 0);
        for (let k = parts.length - 1; k > 0; k--) if (sz(parts[k]) < screenH * 0.9 || sz(parts[k - 1]) < screenH * 0.9) { if (sz(parts[k]) + sz(parts[k - 1]) <= budget * 1.25) { parts[k - 1].push(...parts[k]); parts.splice(k, 1); } }   // never a nearly empty part
    }
    makeParts = parts.length; makePart = Math.max(0, Math.min(makePart, makeParts - 1));
    parts.forEach((p, k) => p.forEach(i => secs[i].forEach(e => { e.dataset.part = k; if (k !== makePart) e.style.display = 'none'; })));
    const lab = document.getElementById('mkpart'); if (lab) lab.textContent = makeParts > 1 ? `, part ${makePart + 1} of ${makeParts}` : '';
    const rem = document.getElementById('mkrem'); if (rem) { const sum = document.querySelector('#mkpage .whosum'); const show = makeStep === 2 && sum && sum.style.display === 'none' && makePart > 0; rem.style.display = show ? '' : 'none'; if (show) rem.innerHTML = (sum.innerHTML.match(/In this story:[\s\S]*?<\/b>/) || [''])[0]; }
    const last = MAKE_STEPS.length - 1, pv = document.getElementById('mkprev'), nx = document.getElementById('mknext');
    if (pv) pv.disabled = makeStep === 0 && makePart === 0;
    if (nx) nx.style.display = makeStep === last && makePart === makeParts - 1 ? 'none' : '';
}
/** V3.07: a tour light on a choice in a hidden part shows that part first. */
function partFor(el) { const sec = el && el.closest && el.closest('#mkpage > [data-part]'); if (sec && sec.style.display === 'none') { makePart = +sec.dataset.part; applyParts(); } }
/** V4.88: the Telling step is cut from Make (Laurence) - the way of telling, the join-in line and the listener questions are no longer chosen. Everything that step controlled defaults to the normal way of telling: the usual telling, no join-in line (the refrain itself carries the joining in, as Laurence noted), and no listener questions. Customise does the rest, as he said. A saved choice that still carries a telling, a join-in line or questions opens migrated to the normal way, harmlessly - the engine keeps the machinery (old stories keep their plans, and Customise still reads them), Make simply offers it no more. Applied where Make opens a choice, never in the engine: a build that is handed a telling directly still honours it. */
function normalTelling(c) { const out = Object.assign({}, c); if (out.asks) LS.set('asks', false); out.tell = null; out.join = null; out.asks = false; out.power = null; out.powers = null; out.worry = null; out.strength = null; out.strengthWho = null; out.conflict = null; out.themes = []; return out; }   // V4.88: saved theme picks migrate harmlessly too - the lead child's growth theme governs the story's theme from now on   // V4.88: saved strength and conflict picks migrate the same way - the strength is a World fact now, and conflict is the adventure's own   // V4.88: a saved per-story growth-theme pick is dropped harmlessly - the theme is a fact about the child now, read from the lead hero's World entry, and the engine ignores the field in any case   // V4.88: a saved special-power choice migrates harmlessly too - the power is killed, and the story is simply made without one (the engine ignores the field in any case)
function buildHtml() {
    const kit = MODES[S.mode].kit;
    choice = normalTelling(legalCast(choice));   // V4.87: saved choices that break the cast rules open on the nearest legal cast — what was dropped stays visible, greyed, never vanished   // V4.88: and on the normal way of telling
    if (choice.friend && !friendList()[choice.friend]) choice.friend = null;
    const trans = Object.assign(!choice.place || NEAR_PLACES.includes(choice.place) ? { none: { label: 'None', emoji: '🚫' } } : {}, kit.transport);
    const transList = Object.assign({ auto: { label: 'Picked for you', emoji: '🎲' } }, trans);   // V4.87: vehicles that can't go to the chosen place are greyed, with the reason
    const transTiles = Object.keys(transList).map(k => { const x = transList[k], cant = k !== 'auto' && k !== 'none' && !vehicleFits(k, choice.place); return `<button class="tile ${k === 'auto' ? (!choice.transport ? 'on' : '') : (choice.transport === k && !cant ? 'on' : '')}" ${cant ? 'disabled style="opacity:.45"' : ''} onclick="choose('transport','${k}')"><span class="e">${x.emoji}</span><span>${esc(x.label)}</span></button>`; }).join('');
    const transGrey = Object.keys(trans).filter(k => k !== 'none' && !vehicleFits(k, choice.place));
    const transNote = choice.place ? transGrey.map(k => rowNote(`${esc(trans[k].label)} can't go ${(kit.places[choice.place] || {}).inPlace || 'there'}, so this choice is set aside.`)).join('') : '';   // V4.88: every greyed vehicle carries its own reason, in the cast sections' style (Laurence: the fitting made systematic) - one note per vehicle that cannot go to the place, not one note for the lot
    const conf = Object.assign({ none: { label: 'None', emoji: '😊' } }, kit.conflicts);
    const rs = remakeFrom && saved.find(s => s.id === remakeFrom);
    if (remakeFrom && !rs) remakeFrom = null;
    const st = makeStep, last = MAKE_STEPS.length - 1;
    const done = [!!choice.place, !!(choice.transport || (!seasonTop() && choice.season)), true, !!choice.problem, !!choice.ending];   // V4.88: the ticks follow the step order - Where, Journey, Who, Adventure, Feelings, Ending (the magic object leaves the Journey tick: it is the Treasure Hunt's, and lives on the Adventure step now)
    const page = [
        () => `<h2 class="lab">Where?</h2>${placeTilesHtml(kit)}${choice.problem === 'shrinkgiant' && choice.place !== 'fairyland' ? rowNote('The Shrinking Giant lives in Fairy Land, so this story goes there.') : ''}${choice.problem === 'trick' ? rowNote(choice.naughty && choice.naughty !== 'none' ? 'Bertram only lives where it is wet. With a baddy chosen, the trick can happen in their places too.' : 'Bertram only lives where it is wet, so only wet places are shown.') : ''}${seasonTop() ? seasonRowHtml() : ''}`,   // V4.112: the wet reason stands wherever the trick is in play (Laurence's ruling)
        () => `<h2 class="lab">Getting there</h2><div class="grid g3">${transTiles}</div>${transNote}${choice.transport === 'none' && choice.place && !NEAR_PLACES.includes(choice.place) ? rowNote('A faraway place needs a journey, so one is picked for you.') : ''}${choice.transport ? (choice.transport === 'none' ? rowNote('No journey: the story starts there.') : choice.transport === 'secret' ? rowNote('The Secret Way: the gatekeeper meets them.') : '') : rowNote('Leave it, and they travel a way that suits the place.')}
      ${seasonTop() ? '' : seasonRowHtml()}
      `,
        () => whoRowHtml(),
        () => `<h2 class="lab">The adventure</h2>${tiles('problem', { auto: { label: 'Picked for you', emoji: '🎲' } }, 'g3')}${(kit.problemGroups || [['', Object.keys(kit.problems)]]).map(([g, ks]) => { const trickGrey = k => k === 'trick' && !!choice.place && (kit.adventurePlaces.trick || []).includes(choice.place) && !fitsPlace(k, choice.place, choice.naughty); const ok = ks.filter(k => kit.problems[k] && probOk(k, audienceOf({ heroes: choice.heroes })) && (fitsPlace(k, choice.place, choice.naughty) || trickGrey(k))); return ok.length ? `<p class="subhead">${g}</p>` + tiles('problem', Object.fromEntries(ok.map(k => [k, kit.problems[k]])), 'g3', ok.filter(trickGrey)) : ''; }).join('')}${choice.place && (kit.adventurePlaces.trick || []).includes(choice.place) && !fitsPlace('trick', choice.place, choice.naughty) ? rowNote('Bertram the toad only lives where it is wet. The Clever Trick needs a stream, a river or a pond, so it can\'t happen here. Choose a baddy on the Who step, and the trick can happen here with them instead.') : ''}${choice.problem === 'treasure' ? `<h2 class="lab">Magic object</h2>${tiles('object', Object.assign({ auto: { label: 'None', emoji: '🚫' } }, kit.objects || {}), 'g3')}${choice.object && kit.objects[choice.object] && (kit.objects[choice.object].clash || []).includes(choice.problem) ? rowNote('The Treasure Hunt has a map of its own, so this choice is set aside.') : rowNote('The Treasure Hunt is the one adventure with a magic object, and there it is found in the story, with the treasure. Leave it for no magic object.')}` : ''}`,   // V4.88: the Magic object section lives here now, under the adventure it belongs to, and appears only for the Treasure Hunt (Laurence) - it stood on the Journey step until this build
        () => `${quirkRowHtml()}`,
        () => `<h2 class="lab">The ending</h2>${tiles('ending', Object.assign({ auto: { label: 'Picked for you', emoji: '🎲' } }, kit.endingsList), 'g3')}${choice.ending ? '' : rowNote('Leave it, and an ending is picked for you. Every story finishes calm and sleepy.')}`][st];
    return `<div class="top"><h1 style="font-size:22px;white-space:nowrap">${rs ? 'Change the choices' : 'Make a story'}</h1></div>
      ${rs ? `<div class="remake">✏️ Changing the choices for <b>"${esc(rs.title)}"</b>. Change anything below, then tap <b>✨ Make it</b>: you can keep the old story or replace it. <button class="small" style="margin:8px 0 0" onclick="remakeCancel()">Cancel</button></div>` : ''}
      <div class="msteps">${MAKE_STEPS.map((m, k) => `<button class="${k === st ? 'on' : ''}" onclick="makeGo(${k})" aria-label="${m.t}"><span class="e">${m.e}</span><span>${m.s}</span></button>`).join('')}</div>
      <p class="mstep">Step ${st + 1} of ${MAKE_STEPS.length}<span id="mkpart"></span>: <b>${MAKE_STEPS[st].t}</b>${st >= 3 ? ' <span>(you can skip this)</span>' : ''}</p>
      <div style="text-align:center;margin:-2px 0 10px"><span style="display:inline-block;background:#0c1230;border:1px solid rgba(255,255,255,.18);border-radius:16px;padding:5px 14px;font-size:15px;color:#fff">⏱ About <b>${storyMinutes()}</b> to read aloud</span></div>${extrasOf(choice) >= 2 ? '<p class="hint" style="text-align:center;margin:-4px 0 10px">Two extras is the most for one story. Take one away to choose another.</p>' : ''}
      <p id="mkrem" class="whosum" style="display:none;margin:0 0 10px"></p>
      <div id="mkpage">${page()}</div>
      ${st === last ? `<p style="text-align:center;color:var(--soft);font-size:15px;margin-top:14px">Anything you don't choose is picked for you. Select a choice again to take it off.</p>` : ''}
      ${rs ? `<button class="alt" style="margin-top:14px" onclick="remakeCancel()">Cancel: leave the story as it is</button>` : ''}
      ${rs ? '' : `<div style="text-align:center;margin-top:18px"><button class="small" style="margin:0 auto;display:block" onclick="startFresh()">🧹 Clear all choices</button></div>`}
      <div class="mknav"><div class="in">
        <button class="mb" id="mkprev" onclick="makePrev()">◀ Previous</button>
        <button class="mb" id="mknext" onclick="makeNext()">Next ▶</button>
        <button class="mb mk" onclick="${rs ? 'remakeAsk()' : 'tellStory()'}">✨ Make it</button>
      </div></div>`;
}
/** V2.12: how long the story will take to read aloud, from a few quiet test builds of the current choices (nothing is remembered from them). */
let minutesKey = '', minutesText = '';
function storyMinutes() {
    const key = JSON.stringify(choice) + S.mode;
    if (key === minutesKey) return minutesText;
    const keepU = usedSegs.slice(), keepC = choice; let words = 0, n = 0;
    try { for (let i = 0; i < 6; i++) { try { const st = buildStory(Object.assign({}, choice)); words += st.paras.join(' ').split(/\s+/).length; n++; } catch (e) { } } }
    finally { usedSegs = keepU; LS.set('used', usedSegs); choice = keepC; }
    const m = n ? Math.max(2, Math.round(words / n / 130)) : 0;
    minutesKey = key; minutesText = m ? m + ' minutes' : 'a few minutes';
    return minutesText;
}
let moreOpen = false;
/** Where: in groups, near to far, then magical. */
function placeTilesHtml(kit) {
    return tiles('place', { auto: { label: 'Picked for you', emoji: '🎲' } }, 'g3') + (kit.placeGroups || [['', Object.keys(kit.places)]]).map(([g, ks]) => (g ? `<p class="subhead">${g}</p>` : '') + tiles('place', Object.fromEntries(ks.filter(k => kit.places[k] && !placeOff(k) && fitsPlace(choice.problem, k, choice.naughty)).map(k => [k, kit.places[k]])), 'g3')).join('');
}
/** In December, the special day sits with the main choices (Christmas is first in the list). */
function isSeasonNow(k) { const d = new Date(window.__now || Date.now()), m = d.getMonth(), day = d.getDate(); return k === 'christmas' ? (m === 11 && day <= 26) : k === 'easter' ? (m === 2 && day >= 15) || (m === 3 && day <= 30) : false; }   // V1.47: special-day adventures are only picked at random near the day
function seasonTop() { const d = new Date(window.__now || Date.now()); return d.getMonth() === 11 && d.getDate() <= 26; }
function seasonRowHtml() {
    const SE = MODES[S.mode].kit.seasons || {};
    return `<h2 class="lab">Season or special day</h2>${tiles('season', Object.assign({ auto: { label: 'None', emoji: '📅' } }, SE), 'g3')}${['christmas', 'easter'].includes(choice.problem) ? rowNote(`The ${choice.problem === 'christmas' ? 'Christmas Eve' : 'Easter Egg Hunt'} adventure brings its own special day, so this choice is set aside.`) : choice.season ? '' : rowNote('Leave it for an ordinary day.')}`;   // V3.30: say so, rather than drop it silently
}
function joinRowHtml() {
    const JN = MODES[S.mode].kit.joins || {}, own = choice.join === 'own';
    const line = choice.join ? (own ? cleanJoin(choice.joinOwn) : JN[choice.join].line) : '';
    return `<h2 class="lab">Join-in line</h2>${tiles('join', Object.assign({ auto: { label: 'None', emoji: '🤐' } }, JN), 'g3')}
      ${own ? `<input class="inp" id="joinOwn" maxlength="120" placeholder="Your own words" value="${esc(choice.joinOwn || '')}" oninput="setJoinOwn(this.value)" style="margin-top:10px">` : ''}
      ${rowNote(!choice.join ? 'Leave it for no join-in line. Choose one, and everyone says it together a few times in the story, so the children can join in.'
        : own && !line ? 'Type your own special words above.' : `Said together a few times in the story: <b>"${esc(line)}"</b>`)}`;
}
function setJoinOwn(v) { choice.joinOwn = String(v).slice(0, 120); LS.set('joinOwn', choice.joinOwn); }
/** V3.37: the story's extras (Muse): worry, quirk, strength, each theme, falling-out, naughty one, power, magic object, season. */
const extrasCount = () => ['quirk', 'object', 'season'].filter(k => choice[k] && choice[k] !== 'none').length + (choice.themes || []).length + (choice.naughty && choice.naughty !== 'none' ? 1 : 0);
const moreCount = () => ['transport', 'object', 'ending'].concat(seasonTop() ? [] : ['season']).filter(k => choice[k]).length;   // V4.88: 'tell', 'join' and 'asks' leave the count with the Telling step they belonged to; themes leave it with the Theme section
function surprise() {
    const kit = MODES[S.mode].kit, nk = Object.keys(kit.naughty), ck = Object.keys(kit.conflicts);
    const fk = Object.keys(friendList()).filter(k => !k.startsWith('pal:'));   // a surprise: who comes is picked too, and shown under the title
    choice = { heroes: [], themes: [], friend: Math.random() < .65 ? rnd(fk) : null, papa: Math.random() < .4, place: null, transport: Math.random() < .4 ? 'secret' : null, naughty: Math.random() < .5 ? rnd(nk) : 'none', conflict: Math.random() < .3 ? rnd(ck) : 'none',
               problem: null, power: null, worry: null, ending: null, season: null, object: null, tell: null, asks: choice.asks, join: null, joinOwn: choice.joinOwn, length: choice.length };
    choice = legalCast(choice);   // V4.87: even a surprise keeps the cast rules (a companion still sends the grown-up home)
    { // V3.36: an extras budget for Surprise (Muse): what the listening children already bring (a power, a worry), plus the random naughty one and falling-out, at most four. The falling-out goes first.
      const own = listeners().reduce((n, c) => n + ((c.powers || []).length ? 1 : 0) + (c.worry ? 1 : 0), 0), EXTRAS = 2;   // V3.62: two
      if (own + (choice.naughty !== 'none' ? 1 : 0) + (choice.conflict !== 'none' ? 1 : 0) > EXTRAS) choice.conflict = 'none';
      if (own + (choice.naughty !== 'none' ? 1 : 0) > EXTRAS) choice.naughty = 'none'; }
    tellStory();
}

function tellStory() {
    if (limitReached()) return go('limit');
    cur = buildStoryChecked(choice); countStory(); remember(cur);
    if (cur.plan) { const keep = makeStep; choiceFromStory(cur); makeStep = keep; }   // V0.85: Make now holds exactly what this story used
    saveChoice(); go('story');
}
/** V0.85: the choices are kept, even after the app is closed, until you start fresh. */
const CHOICE0 = () => ({ heroes: [], themes: [], strength: null, strengthWho: null, friend: null, place: null, transport: null, naughty: 'none', conflict: 'none', problem: null, power: null, worry: null, ending: null, season: null, object: null, tell: null, asks: LS.get('asks', false), join: null, joinOwn: LS.get('joinOwn', ''), length: 'short' });
function saveChoice() { try { LS.set('choice', choice); } catch (e) { } }
/** V3.13: asks first, as it can't be undone. */
function startFresh() {
    if (JSON.stringify(choice) === JSON.stringify(CHOICE0())) { toast('Nothing is chosen yet'); return; }
    sheet('Clear all choices?', 'Everything you have chosen for this story is taken off, and you start again from step 1.', 'Clear them', clearChoices);
}
function clearChoices() { choice = CHOICE0(); makeStep = makePart = 0; saveChoice(); render(); window.scrollTo(0, 0); toast('All choices cleared'); }
let recentFull = LS.get('recentFull', []);
function remember(st) {
    const copy = { id: st.id, title: st.title, emoji: st.emoji, paras: st.paras, kind: st.kind, from: st.from || '', cid: st.cid || null, child: st.child, forKids: st.forKids, plan: st.plan, segs: st.segs, choice: st.choice, time: Date.now() };
    recentFull = [copy].concat(recentFull.filter(r => r.id !== st.id)).slice(0, 5); LS.set('recentFull', recentFull); LS.set('open', st.id);
    recent = [{ id: st.id, title: st.title, emoji: st.emoji, kind: st.kind, segs: st.segs || [], cid: st.cid || null, time: Date.now() }]
        .concat(recent.filter(r => r.id !== st.id)).slice(0, 10);
    LS.set('recent', recent);
}
// =====================================================================
// V0.16: copy a story, copy it for an AI, edit it, or paste an improved version back.
// =====================================================================
const storyText = s => s.title + '\n\n' + s.paras.join('\n\n');
/** V4.128: the parent note (Laurence, 2026-12-12) - a brief note for the grown-up, fitted to the adventure, shown above the story. It is computed here at render from the story's plan and is never part of the story itself: it is not in s.paras, so the phone's voice (readFrom, which speaks the title and the paragraphs), the recording script (recText, the title and the paragraphs) and every saved or sent copy of the story text (storyText, keepStory, remember - title and paragraphs) cannot carry it. A customised or classic story rests it, since its words may no longer match the plan. V4.157 (research C): the note ends with one recall or distancing prompt for tomorrow's reread, fitted to the adventure; tonight's first reading is not interrupted with questions, and the prompt never mentions an Easy. */
function parentNote(s) {
    if (!s || !s.plan || s.edited || s.kind === 'classic') return '';
    const notes = (MODES[S.mode].kit.lifeStock || {}).notes128; if (!notes) return '';
    const bits = [s.plan.problem === 'teddy' && s.plan.place === 'beach' ? 'Chant the searching words very loudly together. Pause, and let them chant with you.' : notes[s.plan.problem] || notes.generic];   // V4.163: Laurence - fun to chant it very loudly
    if (s.plan.join) bits.push(notes.join);
    if (s.plan.asks) bits.push(notes.asks);
    if (s.plan.papa) bits.push(notes.whisper);
    if (notes.predict) bits.push(notes.predict);
    const tomorrow = notes['tomorrow_' + s.plan.problem] || notes.tomorrow_generic;
    if (tomorrow) bits.push('Save questions for tomorrow. If you read it again then, ask: "' + tomorrow + '"');
    return bits.filter(Boolean).join(' ');
}
async function copyText(t, done) {
    let ok = false;
    try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
        try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); ok = document.execCommand('copy'); a.remove(); } catch (e2) {}
    }
    toast(ok ? (done || 'Copied') : "Couldn't copy on this phone");
}
const wordCount = s => (s.title + ' ' + s.paras.join(' ')).split(/\s+/).filter(Boolean).length;
function aiRules(s) {
    const wc = wordCount(s), lo = Math.floor(wc * 4 / 5), hi = Math.ceil(wc * 6 / 5), n = s.paras.length;
    return `- Quality comes before length, but the story's length is part of its shape: keep it between about ${lo} and ${hi} words (within a fifth of the original length, either way). A longer story is not a better one. Don't pad, repeat yourself, or explain what the story has already shown; and don't squeeze out an introduction, a link between scenes, or the mending of a mistake just to save words.
- Use about ${n} paragraphs. Keep speech inside the paragraph it belongs to: don't give each line of speech its own paragraph.
- Keep the closing lines exactly as they stand, word for word: "And they all lived happily ever after." where the story has it, and the final goodnight, which must stay the very last line of all. Never mend, move or reword them. (If someone is missing a goodnight or a way home, give it to them in a paragraph before those lines.)
- If two characters disagree or fall out, the same two must make up again. Keep the story's own time of day consistent, and fit farewells to it: no goodnight in the middle of a day trip, and a day that ends in bed shows the light going first.
- It is read aloud by a phone's speech engine, so: no sentence may end with the word "to", and do not use "Shhh".
- Where an opening trait, a friend's horn, mane, rainbows or bow tie, a hero's nose or lights, bunk beds, a red front door or charity-shop toys return later in the story, keep that return where it stands; never cut it as repetition.
- The friend who comes along does real work fitted to her body and is present at the find and thanked at the goodbye: keep her stamped hooves, wagging tail, patted paws, flapped wings, tiny hands or soft arms exactly as written, and never give her hands, clapping, crawling or gathering she has no means for.
- Keep every sentence fitted: no sentence over 22 words, and one idea to a sentence. Vary the lengths on purpose, short at tension and at a discovery, longer only where one idea honestly needs its clause. Split a long sentence at its own joint rather than cutting ideas. Refrain and chant words stay exactly as written, with the words that introduce them as a separate sentence. Read it aloud in your head as you go: short at tension and at a discovery, slower and shorter towards the close, no tongue-twister clusters a tired grown-up would stumble on, and the first line and the last line landing cleanly.
- Fit every verb to its subject: she was and they were, one bike was and the bikes were, the palm trees are. Never write she were, was armfuls, or two children was.
- Keep the story's two planted rich words where they stand, each shown by what is happening and repeated later; never cut them as repetition or explain them like a dictionary. Keep the closing echo of the opening, changed by the adventure, before the goodnight cluster, and never explain why anything is called an Easy. Never add a grown-up's note or questions for tomorrow into the story; those live outside it. Keep the jeopardy shape whole: the want named early in the child's own terms, the cost personal and visible, two failed tries each teaching the datum the solve uses, a low point shown and not announced, the child solving by their own idea from fair-play clues the listener could have spotted, and the happy outcome earned. The grown-up steps back at the low point and may be wrong - where the signpost signs have swapped on the way home, the Home sign stays true, both ways are safe, the grown-up starts the wrong way and the child works it out from their own footprints; never make anyone truly lost at bedtime, and never let the grown-up or guide solve it. Keep four planted rich words a telling, each exemplified in its scene and repeated in a different context, and keep the humour callback that names the first failure as the thing that taught the solve.
- Use British spelling. Never write Mama: in the UK she is Mum, and where the grown-up has a name of her own, use that name. Register (Laurence, 2026-12-15): the stories were too goodie-goodie - everything small, gentle, calm and nice is boring. Do not shrink things with little and tiny, do not soften every action with gently and softly, and never end a dance with hearts full or a gentle swaying tune. Keep concrete scale, speed, noise, mischief, friction and jokes; children may be cross, greedy, stubborn or wrong and put it right themselves. Warmth is shown by what people do, never announced. Nothing frightening.`;
}
const aiNote = s => `Please smooth the wording of this bedtime story for young children, so that it flows well when read aloud.
- Keep the same names, places and events. Only improve the wording and how it flows.
${aiRules(s)}
- Reply with only the story: the title on the first line, then each paragraph, with a blank line between paragraphs. No headings, notes or bold text.

`;
/** V1.94: a story is for grown-ups when every hero is a grown-up. */
const storyIsAdult = s => { const hs = (s && s.plan && s.plan.heroes) || []; return hs.length > 0 && hs.every(n => (S.children || []).some(c => c.adult && c.name.trim().toLowerCase() === String(n).trim().toLowerCase())); };
const FEELS = [['funny', 'Funny', '😄'], ['exciting', 'Exciting', '⚡'], ['naughty', 'Naughty', '😈'], ['spooky', 'Spooky', '👻'], ['mysterious', 'Mysterious', '🔍']];
const FEEL_TEXT = {
    kid: { funny: ['Make it a little calmer and less silly.', 'Make it funnier: more silly moments and playful jokes that a young child will giggle at.'],
        exciting: ['Make it gentler and less exciting: cosy and calm all the way through.', 'Make it more exciting: a bit more suspense, or a race against time, but never real danger.'],
        naughty: ['Make it less naughty: any mischief stays small and is quickly put right.', 'Make the naughty moments naughtier: cheeky mischief, never unkind or hurtful, and always put right with a proper sorry before the end.'],
        spooky: ['Take out anything even slightly spooky.', 'Make it a little spooky: shadows, creaks and whispers that turn out to be friendly. A little shivery, never scary.'],
        mysterious: ['Make it simpler and clearer, with no puzzles.', 'Add a little more mystery: a puzzle or a secret that is solved by the end.'] },
    adult: { funny: ['Make it gentler, with fewer jokes.', 'Make it much funnier for grown-ups: witty, with affectionate teasing about their real habits and traits.'],
        exciting: ['Make it calmer and cosier.', 'Make it more thrilling, with real suspense.'],
        naughty: ['Make it less naughty.', 'Make them properly naughty: mischievous and cheeky, still affectionate, never cruel.'],
        spooky: ['Take out anything spooky.', 'Make it properly spooky, in a fun ghost-story way.'],
        mysterious: ['Make it simpler, with no puzzles.', 'Add a proper mystery, with a twist at the end.'] } };
const feelSummary = i => i ? FEELS.filter(f => (i.dials || {})[f[0]]).map(f => (i.dials[f[0]] > 0 ? 'more ' : 'less ') + f[0]).concat((i.extra || '').trim() ? ['"' + i.extra.trim() + '"'] : []).join(', ') : '';
const feelText = (s, i) => {
    const T = FEEL_TEXT[storyIsAdult(s) ? 'adult' : 'kid'], d = (i && i.dials) || {}, ex = ((i && i.extra) || '').replace(/[<>{}]/g, '').trim();
    const lines = FEELS.filter(f => d[f[0]]).map(f => '- ' + T[f[0]][d[f[0]] > 0 ? 1 : 0]);
    if (ex) lines.push('- The person asking also says: ' + ex);
    if (!lines.length) return '';
    // V4.69 (the Customise rebrand): a chosen feel or a written wish is the AI's FIRST job. It outranks the polish-only defaults (polish only, invent nothing, keep the length) where they conflict; the polish rules still govern everything the wish does not touch, and the bedtime rails below stay absolute whatever is asked. With no wish, feelText is '' as before, so the assembled prompt is unchanged.
    return 'FIRST, THE CHANGES ASKED FOR. The person asking has chosen the changes below on purpose, and they come before the polish-only instruction above: where a change conflicts with "polish only, invent nothing, keep it about the same length", follow the change instead - making the story different in the ways asked for IS the job. Three rails hold, whatever is asked: the closing lines stay exactly as they stand and the final goodnight stays the very last line; the story stays recognisably the story that was made, with the same heroes, the same adventure and the facts in the fact sheet kept; and nothing frightening or grown-up comes in unless the person asking has asked for it.\n' + 'The person asking would like these changes:\n' + lines.join('\n') + '\n' + (storyIsAdult(s) ? '- Whatever they ask, keep it affectionate, never cruel, and nothing rude or crude: it must be safe to show anyone.\n' : '- Whatever they ask, it is still a bedtime story for a young child: never frightening, never unkind, and the ending stays calm and sleepy.\n') + '\n';
};
const ADULT_INTRO = 'Please improve this story for grown-ups to enjoy. It is a light-hearted, affectionate story about a real adult friend, made with a children\'s story app, so rewrite it for an adult reader: witty and warm, gently teasing their real traits, and good to read aloud.';
const forAdult = (s, t) => !storyIsAdult(s) ? t : t.replace('Please improve this bedtime story for young children, so that it is a better story and flows smoothly when read aloud.', ADULT_INTRO)
    .replace('a calm, sleepy ending', 'a happy, cosy ending').replace(" Don't make it longer: it's a bedtime story.", " Don't make it longer.")
    .replace(/- Keep the closing lines exactly as they stand[^\n]*\n/, '- You may rework the goodnight ending to suit a grown-up.\n').replace('Keep the story\'s own time of day consistent, and fit farewells to it: no goodnight in the middle of a day trip, and a day that ends in bed shows the light going first.', 'Keep the time of day consistent.').replace('Keep the gentle tone and use British spelling.', 'Keep it warm and affectionate, and use British spelling.');
const storyAge = s => { const hs = (s && s.plan && s.plan.heroes) || []; const ks = hs.map(n => (S.children || []).find(c => c.name.trim().toLowerCase() === String(n).trim().toLowerCase())).filter(Boolean); return ks.length ? AGES[Math.min(...ks.map(k => AGES.indexOf(ageOf(k))))] : 'little'; };
const forAge = (s, t) => { const a = storyAge(s); if (a !== 'junior' && a !== 'older') return t; return t.replace('Please improve this bedtime story for young children, so that it is a better story and flows smoothly when read aloud.', a === 'junior' ? 'Please improve this story for children aged 7 to 10, so that it is a better story and reads well aloud: livelier words, a little gentle peril, humour, and a clever twist, with a kind ending.' : 'Please improve this story for children aged 11 and over, so that it is a better story and reads well aloud: a proper plot, real suspense, wit, and a satisfying ending.').replace(" Don't make it longer: it's a bedtime story.", " Don't make it much longer."); };
const aiImprove = s => forAdult(s, forAge(s, aiImprove0(s)));
const aiImprove0 = s => `Please improve this bedtime story for young children, so that it is a better story and flows smoothly when read aloud.
- Polish the wording only. Keep every character, every event and every fact exactly as the story has them: invent nothing (no new people, places, objects, events or explanations) and reverse nothing, however odd a fact may seem. A name the story gives a character before they are met — in narration, or in another character's words — is one of those facts: never replace it with a bare job or description, and never strike it because the character has not appeared yet; the story may be planting who they are. Making the story different is not improving it. A linking sentence may only join scenes the story already has: never stage a new scene, a new errand or a new answering event to make a join.
- You may cut or rework any parts that feel pointless, repetitive, or don't lead anywhere, and tighten the plot so that each part leads to the next.
- Keep the heroes, the friend, the place, the main adventure and a calm, sleepy ending.${whoList(s).length ? ' Everyone in this story must still be in it: ' + andList(whoList(s)) + '.' : ''} Don't add new main characters, and don't change where anyone lives.
- If the story has them, always keep these family traditions: the Secret Way and its gatekeeper's chant (word for word), the big door that everyone pushes, Papa tripping over and being a hero, and animals learning to talk.
- Don't describe anyone as fat.\n- Only the people (the children, their friends and the grown-up) change into fairies, Martians and so on, and they change back on the way home. Giants, animals and other characters usually stay themselves. But if the story shrinks or changes anyone, keep that size or form all the way through until the story changes them back. If the whole party shrinks or changes, everyone stays that way together: never shrink only some of them, and never leave the hero at their usual size for convenience. Don't put anyone back to their usual size or form just because it seems more normal.
- Keep every character's species, home and friendships as the story sets them. Don't give an animal or storybook character a child's bedroom, clothes, school or bedtime routine unless the story already has them.
- When a character first appears, make clear who they are to the heroes and why they are there, using only what the story tells you. Don't leave a named person as a bare name. If the relationship isn't stated, use a plain description such as "the grown-up who had come along", rather than inventing one. Add a linking sentence when the scene changes. A grown-up who comes along leads and looks after the children from the journey's start; never leave them following behind or merely riding alongside where leading is their job. A helper joins for a stated purpose, never with a bare "came along with them".
- If the story seems to contradict itself, follow the fact sheet if there is one; otherwise keep the version the story establishes first and builds on, and mend the later slip to match it. Never resolve a contradiction by reversing an established fact — above all a fact of size, form or scale — and don't invent new magic, places, objects or side-plots to explain it away. Keep sequence and senses honest: a sound is heard before its maker is found where the story stages it so, nothing smells a colour, a worry names the actual feared thing and its reassurance answers that worry, and an unexplained gesture stands beside visible magic, never bare on an arrival. A signpost's signs read as a signpost reads, not as a mechanical list. A destination the story promises before a bridge, a gate or a blocker must still be reached after it, and the guide who promised to show the party around gives that tour and leads them back to the way out, with the goodbye said there in person; never give the tour, the showing-around or the pointing out of the sights to the grown-up who came along, whose work is leading the way there and looking after the children. A Wizard is what the grown-up used to be; a Fairy or a witch is what she might be — never mend "used to be a Wizard" into "might be", and never restore "used to be a Fairy". A blocker who is a chosen baddy keeps that baddy's own name, shape and trait all the way through: never rename him back to the adventure's usual blocker, and never tidy his trait, his laugh or his changed refrain into a straighter version. Bertram the toad thinks he is pantomime: every loud NO throws his arms wider and his grin bigger, a child heckles him for a twirl, he lifts one foot and puts it down because nobody is clapping, and only when the party claps him on does he twirl, eyes shut and still grinning, fall off the bridge into the water, come up covered in weed (custard in Pudding Land) and carry on with the show while they cross, with a child calling that the water is behind him — keep the escalation, the heckle, the withheld twirl, the clapping, the fall, the weed and the behind-you line exactly in that order, and keep his bow in the water, his "You looked. You all looked! And you clapped!!", the encore bow with his whole face in the water, the bit of weed (custard in Pudding Land) hanging out of his smiling mouth, the heckling child turning as they walk away to shout "Encore!" and Bertram answering with one distant bow in the water, and his climbing back onto the bridge. Pling the little alien\'s antennae dance to the song and turn to the star her ship is asking for, and at the end they wiggle so fast they tie in a bow, which a child unties gently: keep the dance, the turning and the bow, and keep the wish jar a wish jar until the child thinks of catching starlight in it. In that story they had been looking for the big red button all the while, and the story reminds the listener of that search once, when the button is found; Pling is said goodbye to before she climbs in, and where no grown-up came along Pling herself hums and teaches her song; the star keeps blinking and Pling's ship blinks back, trying to answer the star — never tidy that into a floating \'it\' answering nothing; the second singing is introduced (sung again, to cheer Pling up) and the third rhymes, blink and wink, never restored to match the others; and the homecoming runs finally home, tired, teeth brushed, jumped into bed, in that order. Where a book falls open at a songs page, it is a songs page, never the song's page. Where a signpost's signs name Home and the grown-up beside tonight's way, both safe signs are facts: never tidy them into one sign or explain them. Tonight's sign names the way the story actually travels - Treasure where the clues lead, Mr Buttons, Mummy, Lost Note - never a place the party takes a sign for and then never visits; and no trait, feature or home detail introduced early is left unused, and none returns orphaned after the favourite-part question: it returns woven into the tour, the search, the celebration or the journey home itself. A tree does not speak in words before magic has been shown; leaves may rustle like a voice comforting a lost note. A character who is a bit deaf, or a grown-up with a build-up of wax in his ears, and the names he mishears, are facts of the story: never correct a misheard name into the right one, never let him hear a faint sound he has said he cannot pick out, never cure or explain away the wax, and keep the children's shouting and laughing as they stand. The joke keeps running: in every line he speaks to the children, from the meeting until his goodbye, he uses the misheard names, while the narration keeps the right ones — never tidy either into the other. Where he gets the names of places wrong on a tour and the children shout the right words back, those wrong names and corrections are facts too: keep every one, in his speech and theirs — including his summary at the tour's end, where he gets them all wrong again, and any pantomime line the children shout back at him. Where the story's final whispered answer bends with that joke — "Perhaps it came from a lizard" (or "a dairy" where the straight whisper would name a fairy, or "a sandwich" where it would name a witch) — that wrong word is a fact of the story too: never correct it back to wizard, fairy or witch, and never explain it; a grown-up suspected of being a witch is a fact of that story too: never tidy her into a fairy, and never confirm or deny it; where the children ask how long the grown-up has known Mr Claws, he seems very old, and she answers right back to when I was a maybe - maybe, not baby, and never He has always been grown up, the maybe carries it - keep the confusion exactly, nobody explains, story moves swiftly on, and never explain how old Mr Claws is; where Mr Claws takes lots of holidays but was always busy in December, never add Nobody ever said why; where she wears a black dress, fancy rings, or a leather jacket never the same twice, and answers how many jackets she has with small elephants in a teapot, or tells of a friend who turned elephants into teapots, ears on the inside, keep every line exactly and never say the friend was a witch, never count the jackets, and never explain the teapot; where she is introduced as pretty and slim with curly brown hair, very clever especially when counting, always spotting mistakes in children's homework, loving children even when they are as old as thirty, keep that gentle touch exactly and never fawn over her or name her job; Gina is a friend of the family looking after the children today, never their mum and never living in their house - keep that exactly; the children do not hear it, and the goodnight still comes last. Where the opening puts the children in a front or back bedroom, in bunk or single beds, making a camp on the bedroom floor when they get home, or sleeping in the grown-up's big white van tonight, that bedroom and that bed are facts: the close lands in the same bedroom, camp or van, and never tidies the camp made at homecoming or the van night back into ordinary beds. Where the opening remembers staying with Papa in Cornwall and the Animal Hospital charity shop - Papa's alone, never a mum the children live with - two toys each, choosing taking ages, the grown-up waiting on a sofa that was for sale and once gently snoring in public - keep it kind and keep it as memory, never a scene the adventure must then visit. In a Lost Lullaby story where a festive ending was chosen, the celebration does not happen after the sleep song: as they fall asleep a child names what was missed (the party, the dance, the presents, the picnic, the fireworks or the sing-song), another child may ask for it another day, and a grown-up along promises another day in the same unheard whisper as the magic answer — keep the naming, the deferring and the unheard promise exactly there; never wake the children for the celebration, never let them hear the promise, and never invent a guide in the bedroom to make it where no grown-up came along. Where an ordinary vehicle stops at the edge of a magical land and the party goes through its door or gate, whole party named, with the den guide waiting there as arranged, and comes back through to the vehicle waiting outside, keep that threshold exactly: never pedal, drive or land anyone straight inside a magical land. Where snow has fallen all day and evening is coming, keep that clock whole and keep the snowman the children built standing to be waved goodnight to. A taught song is sung at every appearance, softly where the story needs softness, never said or whispered instead. Presents are found in the place before they are given, fitted to the place and the season: never a present ready from nowhere, and never a daisy chain in snow or in Pudding Land. Nobody is asleep or snoring first and then answers a question: in the van and in every close, the grown-up answers the half-asleep question awake, and sleep comes after. Where a child wanders a little way down the signpost's promise arm, head full of curiosity and not listening, and is noticed at once and called back, keep her curiosity, the noticing and the quick return exactly: never make her truly lost, never add fright, and never swap the signpost's signs. Where a child's description carries a real fault - stubborn, cross, noisy, impatient, bossy, shy, not always listening - followed by "But..." and the redeeming truth, keep that order exactly: the But negates what went before it, and the redeeming truth is what stands; never tidy the child back into a one-dimensional angel, never let the fault stand as a label that sticks, and never move the fault after the But. Where the heckling child shouts "Encore!" and the second child turns too and yells "Yeah, more!", keep both shouts, in that order, before Bertram's answering bow. In a Lost Lullaby story the premise promises the Lullaby Bird's song, the guide's tour shows where her song reaches, her home at the cosiest place and the perch she sings from, and only then does the silence come: keep that order and those plants exactly, never tidy the tour back into a bare list of places, never move the Bird's first mention to after the silence, and never let the cosiest place read as a den site or a building place. In that story every tour stop's wonder is told, the Bird herself is met sitting at her perch on the tour (in a faraway land, in the whispering tree that tells secrets and stories about pirates and puddings when an ear is put to it, her home its hollow), and the silence finds her still sitting there; the children look all around, see a path and decide to follow it to a signpost whose signs name Lost Note and the promise place, and they take the Lost Note way; the first three notes are searched for and listened for before each is found; the guide stops and listens and hears the last note go past them, heading back the way they came - never saw it after listening - and a child names the cosiest place from the tour; back at the home, a gentle voice (the tree's own, or the place's soft sounds like a voice) is telling the lost note that everything would be alright in the morning; and the guide leads them back to the transport they came by, named, with the goodbye said there. The refrain rhymes low and go - "La, laa, laaa, soft and low" answered "Where did the last note go?", third "La, laa, laaa, laaaa, soft and low" answered "Home again, home we go" - never restore "Sing them back to me, la", "Now they are home, la, laaaa" or "Where can the lost notes be?"; after the counting the guide tucks the three notes back where they are kept warm and takes them out again at the solve, and the refrain is introduced by "Three notes were safe and warm. One note was still missing.", never by a humming paragraph that repeats the singing; the guide is greeted with hello all round (Grandpa Vole bows and raises his hat), the little boats nod and smile and seem to say hello as people walk by, the guide points to the Bird's home and names it himself, the river flows past and never sings past (singing is the Bird's job, and she is not singing), and each found note is kept warm where the guide honestly keeps things - under Grandpa Vole's hat, a pocket, a bag, under a wing - and taken out again for the counting, which the child does while a witch-kind grown-up, clever at counting, watches; never move the counting to the grown-up. Never restore 'another friend' with no first friend, a sparkly branch or path appearing from nowhere, or the cosiest place announced on the tour before the child earns it. Where a small danger stands on the way - a snake that only hisses, a ditch, a puddle, a barking dog, curious cows, a car too fast and too close, rubbish bike brakes, a fall from a low branch, a small cut knee - keep the grown-up's work exactly: catching, lifting out of the way, getting between the children and the danger, mending the brakes, antiseptic cream then a plaster, a second plaster for the child who wants one too cut or no cut, two boxes of plasters bought at the shop not one, and the plaster shown with pride; never make the danger bite, sting or truly hurt, and never move it into the guide's tour or the solve. Where something lost is found somewhere silly and is said to be travelling into the future, keep the rushed leaving, the searching and retracing, and the silly finding place exactly; where Papa names it an Easy, keep that name and never explain it, never say what it is short for, and never add a reason; a finger click or a spell practised far away beside its return is never stated as the cause - do not connect them. Where the close ends with a half-asleep child asking why it is called an Easy, the finger to the lips, no answer, and the grown-up quietly leaving the room, keep those lines plain and in that order before the goodnight, and explain nothing. Where Friday swimming has left water in a child's ears and rhymes are shouted between floors - keys, fleas, knees, breeze and their families - keep every mishearing, every shouted real word and the ear's pop exactly; never correct a misheard rhyme into the right word. Where a book's cover says My Magic Diary and a child reads it as My Magic Dairy and asks about the cows, keep the cover, the misreading and the cows exactly; never correct Dairy into Diary in the child's mouth, and never explain the joke. Where a child's worry stands - needing a wee, being boasted about, hating the food given, wanting a best friend - keep it shown at its cause and handled kindly exactly as written: no fuss, no shame, nobody made to perform or to eat, the boasting stopped with a sorry, and a best friend answered only by being chosen and choosing back, never handed over or promised. Where Sam took Mr Buttons because he had no friends and wanted a cuddle, left his shiniest pebble and made the little bed, and was forgiven, keep that order exactly: never make Sam help search for the teddy he took, never give the taking to the guide's cousin in that telling, never restore listening for a lullaby there, and keep Sam in the middle of the dance, the guide humming a different, lively song (never the tiptoe song slowed down), everyone bumping into each other and laughing, the second child laughing so much he struggles to stop, and Sam's goodbye before they leave; the tiptoed-away paragraph is cut and never restored; the rowing boat stands right way up, introduced once, and Sam sleeps in it; the footprints are a child's size, never tiny or button-sized; on the beach the grown-up along is the guide - the tour of rock pool, cliffs and cave, the tiptoe song, the lively hum, the search and the lead home are hers - and Clem the crab is a real crab in his rock pool, walking sideways with his claws up and never speaking a word: never give Clem words, a song or the tour there; the children live with their mum in that telling and the only worry is wanting a best friend, answered kindly - you do lots of stuff, swimming club, cubs, holidays, the park, one day you will find a best friend - never a singing worry and never singing to the gate anywhere; where the grown-up buys ice creams at the shop just over there and the shopkeeper, who is a bit deaf and says so kindly, mishears every flavour - vanilla as Manilla, a place not an ice cream; strawberry as a straw hat; sprinkles as wrinkles; mango as Tango, a dance; chocolate as a clock; a flake as a lake; blueberry as Blue Dairy, no such place, then blue cherry, and cherries are red not blue; mint as skint; a cone as a phone, and you cannot eat ice cream out of a phone - keep every mishearing, each staged bigger than the last, the children shouting the real word each time, the shopkeeper grinning and getting each one right, never mocked and never cured; Sam's own ice cream is still to come because his parents are buying his, and towards the end they turn up saying they had difficulty buying the flavour Sam wanted, would he mind having this one, they think it is raspberry nipple - Mum asks "Raspberry ripple?" gently, never a child shouting at Sam's parents as they turn up, Sam licks it and says just right, everyone eats together, and the grown-ups arrange for the children to meet the very next day; never correct nipple into ripple in the parents' mouths, and never give Sam a second ice cream from the grown-up's round. Where the children are tidy children who look after their things, do not like anyone moving their toys and books, and are very unhappy if something gets lost, keep that. Where they live in a street in a seaside town and travel by boat from the little harbour, keep that home and never move them back to a country lane; where the dolphin made a big splash and the water soaked Mr Buttons, the boat bumped gently to a stop against the sandy beach, and he was left in the boat to dry before the tour and found gone after it, keep that order; at the cave the children wondered if pirates had ever hidden treasure there, keep that wondering; in the shade of a big rock they found a castle of rocks, pebbles and seaweed, too small for a child and just right for a teddy to stand in and defend, with the little bed Sam made inside it, and Sam meant him to defend it - keep the castle, the bed inside it and the defending; where the footprints lead to the old rowing boat they look inside it at once, the failed tries standing before the boat is reached - never move a try or a deduction between finding the boat and looking in; where a name is repeated and there is no doubt who is spoken about, a pronoun stands instead - never make a pronoun ambiguous, and never restore a repeated name where the pronoun was clear; and none of the forlorn stuff stands anywhere in the teddy telling - never restore a forlorn feeling, a forlorn part, or a however-kind-everyone-tries-to-be cost sentence there. In the beach teddy telling as Laurence last shaped it: tidy children, and if something got lost they were very unhappy, with no But before it, because but negates what went before; he only has one button eye; the grown-up had noticed the second child had been a bit quiet in the last few days, and as they were leaving he stopped at the gate; at the town harbour, tied to the harbour wall, floated Mum's motor boat, an unusual way to travel to the beach but fun; the dolphin made a big splash as it re-entered the water; to their horror Mr Buttons was gone, in his place was a shiny pebble, and the footprints were small, childlike footprints; she called it a tiptoe song, but it was fun to chant it very loudly, and they chant it very loudly, the grown-up leading the way still chanting the song - never soften the chant back to singing very softly there; nobody peeps into the castle bed; there are no added failed tries in the teddy telling, because jeopardy must arise from the story itself and text added just to get the jeopardy up does not work - never restore following the footprints the wrong way, calling for Mr Buttons, or a callback about either; they look inside the boat, the child tells them his name during the apology and is not named before it, his breathing goes in and out, and none of the cherished stuff stands; to celebrate getting Mr Buttons back Mum starts to sing a happy dance song and all the children get up to dance, Sam in the middle, bumping and laughing; no tidy paragraph follows the dance; after the dance, breathless, they all sit in the sand for a rest before will-you-be-my-friend; Sam would not know the bear's name, so in his own speech he says Teddy, never Mr Buttons - a character only uses names they could know; dress colour is fitted to magic kind - Mum always wore a light-coloured dress, and people thought she might be a Fairy; a black dress belongs with a witch, never with a Fairy, and a light-coloured dress with a Fairy; he had only one eye; so they decided to leave him in the little boat to dry out; when they see the signpost is the moment Mum clicks her fingers, once, there and nowhere else in that telling; the castle is a castle that someone had made; and Sam's parents turn up straight after the dance and the choosing, bringing an ice cream for him, because they cannot abandon him for such a long time - their delay explained honestly - a long queue at the ice-cream place, and the queue was long because it is hard to get the ice cream you want there, hard to make themselves understood with the deaf shopkeeper - the rowing boat is theirs, Mum and they start talking about boats, then Mum buys ice creams for the others at the deaf shopkeeper's counter and everyone eats together, tomorrow arranged; never leave Sam's parents gone a long time, and never send them for more ice creams after Mum's round. In the Gina and Mr Claws beach telling: she always wore a black dress, some people thought that she might be a witch, she would not say - pronouns where there is no doubt; the children slept in the back bedroom in their single beds; cross occasions were very rare, normally when they got tired or hungry; no purse paragraph; visit him at the beach; the engine started and made a phut phut phut noise, it was quite noisy, the water splattered over the boat, then the children stepped onto the beach; Mr Claws explained the gulls had nests high up on the cliffs and it helped keep their eggs safe, mind the cliffs stands with the gulls, and in one rock pool they found a crab - I call this fellow Clem, do you think it suits him; the map dots lead them to the signpost, which points to the correct cave, in one paragraph; the chest note says Well done, you are the best, please share what's in my treasure chest; it was getting late and Mr Claws needed to go home to feed the animals; at the close, what animals does Mr Claws have, some animals that are very dear to him - keep dear exactly and never point at deer. Laurence's next reader notes on that telling: no and in the first sentence, a picturesque seaside town, the house not far from the harbour and not far from the beach; they liked to explore and have adventures and often made up songs to sing in the bath afterwards; Gina had promised to come along on any adventure to look after them, full stop after slim and Gina starts the next sentence; cross occasions normally only when tired or hungry; they climbed into the boat and Gina started the engine, quite noisy in the boat, phut phut phut, sea crashed against the side as the boat cut through the waves; Mr Claws took lots of holidays; nobody heard him, they were watching two gulls, I am sorry, what did you say; huge rocks containing colourful rock pools, green seaweed, grey brown limpets, red anemones, looking for tiny fish, in that one there is a crab, I call him Clem, do you think the name suits him, Clem walked; dots shimmering; whatever it was pulled out together, cleaned off the sand, a treasure chest, melody great to dance to, made-up song went with the music-box melody; when you come back we will dig somewhere else, only please don\'t come in December; life jackets on and jumped into the boat, harbour lights nearer and both girls yawned; home to quick tea and drinks, Frankie's cup had a top and was full up to the top, last treat a camp on the bedroom floor pretending outside while Gina told a story about camping with Mr Claws, girls falling asleep, eyes closing, then dear animals and the whisper. Laurence's next notes again: house at the end of a street, liked to explore and had had lots of adventures; Gina looking after them said once, never a second look after them; no cross section there, they loved to have stories at bedtime; Mr Claws had promised them a guided tour of the beach; nobody would climb aboard without a life jacket, then they jumped into the boat and Gina started the engine; they looked to see if Mr Claws had long nails, never his name promised; rocks fall down from there, sand castles like miniature palaces; clues written to the side of the map; Gina looked at the words, Shall I read it, only Gina reads them first because the girls cannot know the words yet, and only then the words on the map, let's sing them; the key was the key for the music box, the note tucked into the lid of the treasure chest; by this time it was getting late; they walked back to the boat, put on their life jackets and jumped in; Gina told a story about a camping trip with Mr Claws; two half-asleep mumbles, one from each girl. Parents are people: where the grown-up takes the wrong way and says sorry, gives away the last biscuit, counts coins and puts his own postcard back, or finds the planned cafe shut and makes bench hot chocolate instead, keep the mistake, the mending, the small sacrifice and the kindly failed plan exactly; never tidy the grown-up into someone infallible, never announce the sacrifice, and never let limited time, money or patience turn unkind. Where the close is overtired - a blanket kicked off, a cross "I can't sleep!", the grown-up not getting cross back, settled at last - keep it before the half-asleep question, in that order. Where a child wakes hours later and wakes the deeply asleep grown-up, keep the waking shown before any answer, and the walking back to bed or the squeezing in exactly. Where the grown-up sits a little longer after the children are asleep, thinking of a cross word or a hurried morning and whispering "Tomorrow, I shall do better", keep it after the sleep and before the goodnight, unheard by the children; never move it earlier, never let a child answer it, and the goodnight still comes last. Where an adult person is in the story with the children - Hazel, say, possibly a witch - she is the grown-up who came along, never a third child: introduced as the adult, some people thought she might be a witch and magic seemed to follow her, one finger click beside the magic, the whispered answer at the close, she puts the children to bed, and the goodnight names the children only; Gina's own stock - pretty and slim, curly brown hair, counting, homework, black dress, rings, leather jackets, elephants - is Gina's alone, never another witch's. Motor boats do not stand: tied to the harbour wall, a motor boat floated, and the story says they were going to use it to go to the beach; the boat bumped against the sand, never the sandy beach repeated. In Clem's beach telling the crabs hid under the stones and Clem says he used to live there when he was young; inside the cave the only noise was the splash of the water as it dripped from the ceiling; the click and the shimmering dots stand at the singing, the dots lead to the signpost and the signpost points to the correct cave, never the dots arriving after the signpost; Clem's farewell is come back and we'll dig somewhere else next time; and the clouds-looking-down trait does not stand in that telling, it is one idea too many there. Openings never say lived twice, little twice or loved twice, and who and where stand in separate sentences: once upon a time there were two girls called Frankie and Flora; they lived in a small house in a picturesque town that was close to the sea; liked to explore and had had lots of adventures, loved to have stories at bedtime; one idea to a sentence in the opening and the grown-up introduction, never welded with ', and', and never the house at the end of a street in a picturesque seaside town with a harbour sentence after it. At the beach treasure signpost, they followed the dots along a sandy path until it came to a junction; here the path split two ways, and pointing the way was a signpost; then a child joins signpost, cave and X in one noticing - Look, the signpost is pointing to that cave, the one that has an entrance like an X - never step by step to a junction with a signpost stood there, and never narration saying the signpost pointed to a cave and then a separate line about the entrance. The dots were shimmering, on and off, never glowing and shimmering both; unusual stands once in that telling; the bottle was green and cloudy with a cork in the top, turned round and looked at more closely, no loose hands; in Clem's telling the music box played a melody and they listened, the dance is Clem's crab song, while Gina's telling keeps the dance melody her made-up song pays; and Clem's farewell is waved back to.
- Every named character who goes on the adventure needs a goodnight, a farewell or a way home before the final goodnight. Don't invent unnamed people or "new faces" to carry a feeling: give it to someone already in the story, or cut it. Introduce each helper once only.
- Don't explain the problem, the answer or the lesson twice. The helper brings useful information; the hero has the key idea, and the helper never confirms it in the hero's place: credit the hero's method in words.
${aiRules(s)}
- Keep any paragraph starting with 🤔 (a question for the listener) exactly as it is, as its own paragraph.
- If the story has a short rhyming refrain, keep it exactly as it stands, word for word, at all three of its appearances: at the start, at the hardest moment, and with a happy twist at the end. The third appearance is MEANT to be different — new words that grow out of the first two (a happy echo, not a copy). Keep each appearance exactly as written, including the different one: never 'restore' the third to match the others. Don't reword it, shorten it, thin it out or drop any appearance, and don't reduce it to a greeting or a goodbye. Keep each appearance in its own paragraph, where the story has it so. In a Lost Lullaby story every note is LA, differing only in pitch and duration — high short La, lower longer Laa, lower longer still Laaa, and the lost note the lowest, longest Laaaa. Keep those spellings exactly; never turn them into Loo, Lee or Hmmm, and never explain them.
- Good writing, mending mistakes and saying goodnight to everyone matter more than keeping any particular original wording, and more than saving words.
- Before you reply, check silently: the length; who is there; each character's size and form; where everyone is, and where each important thing has been left; who has each important object; who knows what; whether anyone is introduced twice or disappears; and whether the final goodnight comes last. Fix anything wrong first.
- Reply with the story only: the title on the first line, then each paragraph, with a blank line between paragraphs. No headings or bold text. After the story, add one last line starting "Changes:" that says briefly what you changed, including any mistakes you mended. Only claim changes you really made. Changing who is in the story, anyone's size or form, or the order of the solution is not an improvement: don't do it, and never present it as one.
- Write nothing before the title and nothing after the "Changes:" line: your whole reply is pasted straight back into the app, so any other words would end up in the story.

`;
const aiRhyme = s => `Please retell this bedtime story for young children in gentle rhyming verse, like a classic picture book that is lovely to read aloud.
- Use rhyming couplets with a steady, bouncy rhythm. Keep the words simple, and the rhymes natural, never forced.
- Keep everything that happens, in the same order, with the same names: the heroes, the friend, the helper, the place and the calm, sleepy ending.
- If the story has them, keep these family traditions: the Secret Way and its gatekeeper's chant (word for word: it already rhymes), the big door that everyone pushes, Papa tripping over and being a hero, and animals learning to talk.
- Keep any special words that everyone says together (the join-in line) word for word, each time they come.
- If the story has a short rhyming refrain, keep it word for word at all three of its appearances (it already rhymes): don't reword it, shorten it or drop an appearance, and keep each appearance in its own paragraph where the story has it so.
- Keep any paragraph starting with 🤔 (a question for the listener) exactly as it is, as its own paragraph.
- Make each verse a paragraph of four to eight lines, with the lines of a verse together and a blank line between verses.
${aiRules(s)}
- Reply with the story only: the title on the first line, then the verses. No headings or bold text. After the story, add one last line starting "Changes:" that says briefly what you did.
- Write nothing before the title and nothing after the "Changes:" line: your whole reply is pasted straight back into the app, so any other words would end up in the story.

`;
/** The right request for the AI: a rhyme, if this story is to be told in rhyme. */
const aiAgeLine = s => 'Age group: ' + AGE_LABEL[storyAge(s)].replace(/^\S+\s/, '').replace('–', ' to ') + '.\n\n';   // V3.12: so the AI can pitch the sentence length
const aiFor = s => aiAgeLine(s) + (s && s.plan && s.plan.tell === 'rhyme' && !s.edited ? aiRhyme(s) : aiImprove(s));
function storyDetails(s) {
    const p = s.plan || {}, kit = MODES[S.mode].kit, lab = (o, k) => k && o && o[k] ? o[k].label : k || 'none';
    const lines = [`Story Fairy ${APP_VERSION}`, ...(s.plan && s.plan.ver ? [`Made with: Story Fairy ${s.plan.ver}`] : []), `Kind: ${s.kind === 'classic' ? 'Classic Tale' : s.edited ? 'made, then edited' : 'made by Story Fairy'}`];
    if (s.plan) lines.push(`Heroes: ${(p.heroes || []).join(', ')}`, `Friend: ${p.friend}`, `Where: ${lab(kit.places, p.place)}`, `Getting there: ${lab(kit.transport, p.transport)}`,
        `Adventure: ${lab(kit.problems, p.problem)}`, `Naughty one: ${p.naughty ? lab(naughtyAll(), p.naughty) : 'none'}`, `Conflict: ${lab(kit.conflicts, p.conflict)}`,
        `Themes: ${(p.themes || []).map(k => lab(kit.themes, k)).join(', ') || 'none'}`, `Ending: ${lab(kit.endingsList, p.ending)}`, `Season: ${lab(kit.seasons, p.season)}`, `Magic object: ${lab(kit.objects, p.object)}`, `Join-in line: ${p.join || 'none'}`, `Way of telling: ${lab(kit.tellings, p.tell)}`, `Questions: ${p.asks ? 'yes' : 'no'}`, `Helper: ${p.helper || ''}`, `Length: ${(s.choice || {}).length || ''}`, `Life: ${p.life || 'none'}`, `Worry: ${p.worry128 || 'none'}`, `Parents are people: ${p.parent128 || 'none'}`, `Close: ${p.close128 || 'none'}`, `Life 3c: ${p.life130 || 'none'}`);   // V4.128: the life-stock draws travel in the report details, so a reported story can be rebuilt as drawn; the parent note never travels - it is not story text
    if (s.segs && s.segs.length) lines.push(`Pieces: ${s.segs.join(' ')}`);
    return lines.join('\n');
}
/** V4.31: Report to Muse. At the end of a story, a grown-up can send the story to the support address, so a fault they spotted can be fixed in the app itself. Behind the PIN, like sending to an AI: it leaves the phone. */
const REPORT_TO = 'support.fairystory@gmail.com';
/** The report itself: room at the top for the reader's own words, then the story exactly as it was told, then the choices it was made from, so the very same story can be built again. */
const reportText = s => '\n\n' + storyText(s) + '\n\n— — —\n' + storyDetails(s) + '\n';
const reportUrl = s => { const subj = 'Story Fairy report: ' + s.title, body = reportText(s); return { url: 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body), short: 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent(subj) }; };
function reportToMuse() {
    if (!cur) return;
    const s = cur, back = screen, { url, short } = reportUrl(s), long = url.length >= 18000;   // V3.11's limit: past this, a link may not carry the words, so they are copied instead
    requirePin(() => {
        if (screen !== back) { screen = back; render(); }   // back to the story first, as aiGate does
        copyText(reportText(s), long ? 'Report copied: the story is too long for the email to carry itself, so paste it into the email' : 'Report copied too: if the email opens empty, paste it in');
        location.href = long ? short : url;
    }, 'Type your PIN to report this story to Muse.');
}
/** V4.70: Customise by email (Laurence's design, customise-protocol.md). The family sets the feel, then taps "Send it to the Story Fairy": the wishes, the story and the same rebuild footer as a report go to the support address, and the customised story is emailed back. Behind the PIN, like reporting: it leaves the phone. No other AI is involved. */
const customiseWishes = () => {
    const d = (imp && imp.dials) || {}, w = FEELS.filter(f => d[f[0]]).map(f => (d[f[0]] > 0 ? 'More ' : 'Less ') + f[1].toLowerCase()), x = ((imp && imp.extra) || '').trim();
    const lines = ['Our wishes for this story: ' + (w.length ? w.join(', ') + '.' : 'none in particular: the story just as it is, made even better.')];
    if (x) lines.push('Anything else: ' + x);
    return lines.join('\n');
};
const customiseDetails = s => { const d = (imp && imp.dials) || {}, flags = {}; FEELS.forEach(f => flags[f[0]] = d[f[0]] || 0); const x = ((imp && imp.extra) || '').trim(); return storyDetails(s) + '\nFeel flags: ' + JSON.stringify(flags) + (x ? '\nAnything else: ' + x : ''); };
const customiseText = s => customiseWishes() + '\n\n' + storyText(s) + '\n\n— — —\n' + customiseDetails(s) + '\n';
const customiseUrl = s => { const subj = 'Story Fairy customise: ' + s.title, body = customiseText(s); return { url: 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body), short: 'mailto:' + REPORT_TO + '?subject=' + encodeURIComponent(subj) }; };
/** V4.71: the Customise ration — one send a day (customise-protocol.md: every run costs tokens, so the feature is rationed by design). The local date of the last send is kept with the app's other saved things; while it is today, the Send button rests. */
const custDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const custSentToday = () => LS.get('custSent', '') === custDay();
function sendToStoryFairy() {
    if (!cur) return;
    if (custSentToday()) return;   // V4.71: the day's one send is already used — the button rests, and so does this
    const s = cur, back = screen, { url, short } = customiseUrl(s), long = url.length >= 18000;   // the same limit as reporting: past this, a link may not carry the words, so they are copied instead
    requirePin(() => {
        LS.set('custSent', custDay());   // V4.71: the send counts from the tap, as a report does
        if (screen !== back) { screen = back; render(); }   // back to the Customise screen first, as reportToMuse does
        copyText(customiseText(s), long ? 'Copied: the story is too long for the email to carry itself, so paste it into the email' : 'Copied too: if the email opens empty, paste it in');
        location.href = long ? short : url;
    }, 'Type your PIN to send the story to the Story Fairy.');
}
function aiWaiting() { return saved.filter(s => s.aiAt && Date.now() - s.aiAt < 3 * 86400000).sort((a, b) => b.aiAt - a.aiAt)[0] || null; }
function aiWaitingBanner(s) {
    const w = s || aiWaiting(); if (!w) return '';
    return `<div class="aiwait"><div><b>Back from the AI?</b><span>"${esc(w.title)}"</span></div>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" style="flex:1;margin:0" onclick="aiPasteBack('${w.id}')">📥 Paste the customised story</button><button class="btn" style="flex:1;margin:0" onclick="choosePicture('${w.id}')">🖼️ Add the picture</button></div></div>`;
}
function aiSendCur(to) { const s = saved.find(x => x.id === (cur && cur.id)); if (!s) return; sheetClose(); aiGate(() => sendToAI(to, aiFor(s) + aiFacts(s.plan ? s : cur) + storyText(s))); }
function improveWithAI() {
    if (!cur) return;
    let s = saved.find(x => x.id === cur.id);
    if (!s) s = keepStory(cur, { plan: cur.plan, segs: cur.segs, choice: cur.choice });   // keep it, so it's easy to find again
    s.aiAt = Date.now(); LS.set('saved', saved); cur = Object.assign({}, s, { fromSaved: true });
    copyText(aiFor(s) + storyText(s), 'Story copied');
    document.getElementById('sheet-in').innerHTML = `<h3>✨ Customise with AI</h3>
      <p>The story is copied, with instructions for the AI. It's also kept in My Stories.</p>
      <ol class="steps"><li>Choose where to send it below (<b>Claude</b> is best for the words). If the message box is empty, <b>press and hold</b> in it and tap <b>Paste</b>. Send it.</li>
        <li>When the new story appears, <b>copy the whole reply</b> (the copy button under it).</li>
        <li>Come back here and tap <b>📥 Paste the customised story</b>.</li>
        <li>For a picture too: tap <b>🎨 Copy picture request</b> under the story, paste it into <b>ChatGPT</b> (Claude can't draw), then save the picture and tap <b>🖼️ Add the picture</b>.</li></ol>
      <div style="margin:12px 0">${aiButtons('aiSendCur')}</div>
      <div class="acts"><button onclick="sheetClose();render()">OK</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
async function aiPasteBack(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    stopReading();
    noPin(async () => {
        cur = Object.assign({}, s, { fromSaved: true });
        editDraft = { mode: 'paste', title: s.title, paras: s.paras.slice(), paste: '', origWords: wordCount(s), origParts: s.paras.length, fromAI: true };
        let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) {}
        const r = parseStory(t, s.title);
        if (t && r.paras.length >= 2) {   // looks like a story: use it straight away
            if (tooChoppy({ paras: r.paras })) r.paras = joinParts(r.paras, Math.max(s.paras.length, Math.ceil(r.paras.join(' ').split(/\s+/).length / 90)));
            editDraft.title = r.title; editDraft.paras = r.paras; editDraft.changes = r.changes || '';
            await editSave(true);
            if (r.changes) sheet('Customised version saved', `<b>What the AI changed:</b> ${esc(r.changes)}<br><br>To check or change it, tap 📋 and then Edit.`, 'Read it now', () => readFrom(0));
            else toast('Customised version saved');
        } else { go('edit'); toast(t ? "That doesn't look like a story: paste it below" : 'Press and hold in the box, then tap Paste'); }
    }, 'Type your PIN to add the customised version');
}
/** How someone looks, for pictures: what a grown-up wrote, or a built-in description. */
function lookOf(name, friendObj) {
    const kit = MODES[S.mode].kit, low = String(name || '').toLowerCase();
    const plus = (base, looks) => [String(base || '').trim(), looksPhrase(looks)].filter(Boolean).join(', ');
    const kid = S.children.find(c => c.name.trim().toLowerCase() === low); if (kid) return plus((kid.look || '').trim() || (kid.adult ? (kid.pron === 'he' ? 'a man' : 'a woman') : (kid.pron === 'he' ? 'a boy' : 'a girl')), kid.looks);   // V4.36: the picture prompt too - a grown-up is drawn as a man or a woman
    const ch = (S.chars || []).find(c => c.name.trim().toLowerCase() === low); if (ch) return plus((ch.look || '').trim() || ctype(ch).look || '', traitsFor('char', null, ch).looks);
    const hk = Object.keys(kit.heroes).find(k => kit.heroes[k].name.toLowerCase() === low); if (hk) return plus(kit.looks[hk] || kit.heroes[hk].a_hero, traitsFor('hero', hk).chosenLooks);
    if (friendObj) { if (friendObj.pal) return (palsAll().find(f => f.name.toLowerCase() === low) || {}).look || kit.looks.pal; if (friendObj.charType) return ''; const fk2 = friendObj.petKind || Object.keys(kit.friends).find(k => kit.friends[k].name === friendObj.name); return plus(kit.looks[fk2] || friendObj.kind || '', fk2 ? traitsFor('friend', fk2).chosenLooks : []); }
    const fk = Object.keys(kit.friends).find(k => kit.friends[k].name.toLowerCase() === low); if (fk) return plus(kit.looks[fk] || kit.friends[fk].kind, traitsFor('friend', fk).chosenLooks);
    const pal = palsAll().find(f => f.name.toLowerCase() === low); if (pal) return kit.looks.pal;
    return '';
}
function picturePrompt(s) {
    const kit = MODES[S.mode].kit, p = s.plan || {}, pl = p.land || (p.place && kit.places[p.place]);
    const cast = (p.cast || (p.heroes || []).map(n => ({ name: n, look: lookOf(n) }))).filter(c => c.name);
    const heroes = p.heroes || [];
    const lines = [`Please draw one picture for this bedtime story, "${s.title}".`].concat(pictureRules(s));
    lines.push(``, `Here is the story:`, ``, storyText(s));
    return lines.join('\n');
}
function pictureRules(s) {
    const kit = MODES[S.mode].kit, p = s.plan || {}, pl = p.land || (p.place && kit.places[p.place]);
    const cast = (p.cast || (p.heroes || []).map(n => ({ name: n, look: lookOf(n) }))).filter(c => c.name);
    const heroes = p.heroes || [];
    const lines = [`- Style: soft, gentle watercolour, like a classic children's picture book. Warm evening colours. Calm, cosy and happy: nothing scary.`,
        `- No words, letters or titles anywhere in the picture.`,
        `- Show a happy moment from the story${pl ? ', ' + pl.inPlace : ''}.`];
    if (s.kind === 'classic' && /Milne/.test(s.from || '')) lines.push(`- Draw the characters in your own original style. Don't copy E. H. Shepard's drawings or Disney's versions: no red T-shirt on the bear.`);
    if (p.season && kit.seasons && kit.seasons[p.season]) lines.push(`- It is ${kit.seasons[p.season].label === 'Birthday' ? 'a birthday' : kit.seasons[p.season].label}: show a little of that too.`);
    if (cast.length) lines.push(`- Who is in it, and what they look like. Keep them looking exactly like this:`, ...cast.map(c => `  • ${c.name}${c.look ? ': ' + c.look : ''}`));
    if (heroes.length > 1) lines.push(`- ${andList(heroes)} are equally important: show them the same size, side by side, and all clearly visible.`);
    if (p.changed) lines.push(`- In this part of the story, ${p.changed.who} have turned into ${p.changed.many}, ${p.changed.look}, but you can still tell who is who.`);
    lines.push(`- A square picture.`);
    return lines;
}
const picCache = {};
async function picURL(s) {
    if (!s || !s.pic) return '';
    const k = s.id + '@' + s.pic; if (picCache[k]) return picCache[k];
    const b = await audioGet(s.id + '|pic'); if (!b) return '';
    return (picCache[k] = URL.createObjectURL(b));
}
async function picKeyURL(key, ver) {
    const c = key + '@' + ver; if (picCache[c]) return picCache[c];
    const b = await audioGet(key); if (!b) return '';
    return (picCache[c] = URL.createObjectURL(b));
}
function fillPics() {
    document.querySelectorAll('img[data-pk]').forEach(async img => { const u = await picKeyURL(img.dataset.pk, img.dataset.v || ''); if (u) { img.src = u; img.classList.add('ok'); } });
    document.querySelectorAll('img[data-pic]').forEach(async img => { const s = saved.find(x => x.id === img.dataset.pic) || (cur && cur.id === img.dataset.pic ? cur : null); const u = await picURL(s); if (u) { img.src = u; img.classList.add('ok'); } });
}
/** Shrink a picture to about 100 KB, so hundreds of stories fit easily. */
async function shrinkPicture(blob) {
    const url = URL.createObjectURL(blob);
    try {
        const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
        const max = 1024, k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        return await new Promise(res => c.toBlob(res, 'image/jpeg', 0.8));
    } finally { URL.revokeObjectURL(url); }
}
function keepCur() {   // make sure the open story is kept, so a picture can be saved with it
    let s = saved.find(x => x.id === cur.id);
    if (!s) { s = keepStory(cur, { plan: cur.plan, segs: cur.segs, choice: cur.choice }); toast('Kept in My Stories'); }
    return s;
}
/** Add a picture to a saved story: the first is the cover, the rest go through the story. */
async function addPicture(id, small) {
    const s = saved.find(x => x.id === id); if (!s || !small) return;
    if (!s.pic) { await audioPut(id + '|pic', small); s.pic = Date.now(); }
    else { const k = id + '|p' + Date.now(); await audioPut(k, small); s.morePics = (s.morePics || []).concat({ k, t: Date.now() }); }
    touched(s); if (cur && cur.id === id) cur = Object.assign({}, cur, { pic: s.pic, morePics: s.morePics });
}
async function makeCover(id, key) {
    const s = saved.find(x => x.id === id); if (!s || !s.pic) return;
    const a = await audioGet(id + '|pic'), b = await audioGet(key); if (!a || !b) return;
    await audioPut(id + '|pic', b); await audioPut(key, a); const t = Date.now(); s.pic = t; (s.morePics || []).forEach(p => { if (p.k === key) p.t = t; });
    LS.set('saved', saved); if (cur && cur.id === id) cur = Object.assign({}, cur, { pic: s.pic, morePics: s.morePics }); sheetClose(); render(); toast('That picture is now the cover');
}
function removePicKey(id, key) {
    const s = saved.find(x => x.id === id); if (!s) return;
    sheet('Remove this picture?', 'Only the picture is removed, not the story.', 'Remove', async () => {
        if (key === id + '|pic') {
            const next = (s.morePics || [])[0];
            if (next) { const b = await audioGet(next.k); if (b) await audioPut(id + '|pic', b); await audioDel(next.k); s.morePics = s.morePics.slice(1); s.pic = Date.now(); }
            else { await audioDel(id + '|pic'); delete s.pic; }
        } else { await audioDel(key); s.morePics = (s.morePics || []).filter(p => p.k !== key); }
        LS.set('saved', saved); if (cur && cur.id === id) cur = Object.assign({}, cur, { pic: s.pic, morePics: s.morePics }); render();
    }, true);
}
function picMenu(id, key) {
    const s = saved.find(x => x.id === id); if (!s) return; const isCover = key === id + '|pic';
    document.getElementById('sheet-in').innerHTML = `<h3>${isCover ? '⭐ The cover picture' : 'A picture in the story'}</h3>
      ${isCover ? '' : `<button class="row" style="margin:6px 0" onclick="makeCover('${id}','${key}')"><span class="e">⭐</span><span><b>Make it the cover</b><span>Shown in the list and at the top of the story</span></span></button>`}
      <button class="row" style="margin:6px 0" onclick="sheetClose();removePicKey('${id}','${key}')"><span class="e">🗑️</span><span><b>Remove the picture</b></span></button>
      <div class="acts"><button onclick="sheetClose()">Close</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function addPicFor(id, how) {
    const go2 = async blob => { const small = await shrinkPicture(blob).catch(() => null); if (!small) { toast("Couldn't open that picture"); return; } await addPicture(id, small); render(); toast('Picture added'); };
    if (how === 'paste') { (async () => { try { for (const it of await navigator.clipboard.read()) { const t = it.types.find(x => /^image\//.test(x)); if (t) return go2(await it.getType(t)); } toast('No picture copied'); } catch (e) { toast("Your phone didn't allow that. Use Choose instead."); } })(); return; }
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { const f = i.files && i.files[0]; if (f) go2(f); }; i.click();
}
async function savePicture(blob, id) {
    if (!blob || !/^image\//.test(blob.type || '')) { toast("That isn't a picture"); return; }
    toast('Adding the picture...');
    const small = await shrinkPicture(blob).catch(() => null); if (!small) { toast("Couldn't open that picture"); return; }
    const s = saved.find(x => x.id === id); if (!s) return;
    await audioPut(id + '|pic', small); s.pic = Date.now(); LS.set('saved', saved);
    if (cur && cur.id === id) cur = Object.assign({}, cur, { pic: s.pic });
    render(); toast('Picture added');
}
function choosePicture(id) {
    if (id && cur && cur.id !== id) { const s = saved.find(x => x.id === id); if (s) cur = Object.assign({}, s, { fromSaved: true }); }
    const s = keepCur(), inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => { const f = inp.files && inp.files[0]; if (f) savePicture(f, s.id); };
    inp.click();
}
async function pastePicture() {
    const s = keepCur();
    try { const items = await navigator.clipboard.read();
        for (const it of items) { const t = it.types.find(x => /^image\//.test(x)); if (t) { await savePicture(await it.getType(t), s.id); return; } }
        toast('No picture on the clipboard: try Choose a picture');
    } catch (e) { toast("This phone can't paste pictures: try Choose a picture"); }
}
function removePicture() {
    const s = saved.find(x => x.id === cur.id); if (!s || !s.pic) return;
    sheet('Remove the picture?', 'The story stays; only the picture is removed.', 'Remove', async () => { await audioDel(s.id + '|pic'); delete s.pic; LS.set('saved', saved); cur = Object.assign({}, cur); delete cur.pic; render(); }, true);
}
function pictureHelp() {
    const s = keepCur();
    copyText(picturePrompt(s), 'Picture request copied');
    document.getElementById('sheet-in').innerHTML = `<h3>🎨 Get a picture</h3>
      <p>The picture request is copied. It describes everyone in the story, so they look the same in every picture.</p>
      <ol class="steps"><li>Open ChatGPT (or Gemini), then <b>press and hold</b> in the message box, tap <b>Paste</b>, and send.</li>
        <li>When the picture appears, <b>press and hold</b> it and tap <b>Save image</b> (or Download).</li>
        <li>Come back here and tap <b>🖼️ Add the picture</b>.</li></ol>
      <div style="display:flex;gap:8px;margin:12px 0"><a class="btn" style="flex:1;margin:0;text-align:center" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT</a><a class="btn" style="flex:1;margin:0;text-align:center" href="https://gemini.google.com/" target="_blank" rel="noopener">Open Gemini</a></div>
      <div class="acts"><button onclick="sheetClose();render()">OK</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function pictureBox(s) {   // under the story: get a picture, or add one
    return `<div class="picbox"><b>🖼️ ${s && s.pic ? 'The picture' : 'Add a picture'}</b>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;margin:0" onclick="pictureHelp()">🎨 Copy picture request</button><button class="btn" style="flex:1;margin:0" onclick="choosePicture()">📷 Choose a picture</button></div>
      <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;margin:0" onclick="pastePicture()">📋 Paste a picture</button>${s && s.pic ? `<button class="btn red" style="flex:1;margin:0" onclick="removePicture()">Remove it</button>` : ''}</div></div>`;
}
// =====================================================================
// V0.23: one Improve page: Copy for AI, the story, the picture, Save or Cancel.
// =====================================================================
let imp = null;   // { text, pic (a new picture), picUrl, noPic (remove it), changes }
function openImprove() { if (!cur) return; stopReading(); imp = { text: '', pic: null, picUrl: '', noPic: false, changes: '', copied: false, dials: {}, extra: '' }; go('improve'); }
const impStory = () => { const r = parseStory(imp.text, cur.title); return { title: r.title, paras: r.paras }; };
/** V3.11: send the words to an AI or a WhatsApp chat. The text is always copied too, in case the link can't carry it. */
const AI_TO = [['claude', 'Claude', '🟠'], ['chatgpt', 'ChatGPT', '🟢'], ['gemini', 'Gemini', '🔷'], ['whatsapp', 'WhatsApp', '💬']];
function aiUrl(to, t) {
    const q = encodeURIComponent(t), fits = q.length < 18000;
    return to === 'claude' ? 'https://claude.ai/new' + (fits ? '?q=' + q : '')
        : to === 'chatgpt' ? 'https://chatgpt.com/' + (fits ? '?q=' + q : '')
        : to === 'gemini' ? 'https://gemini.google.com/app'
        : 'https://wa.me/' + (fits ? '?text=' + q : '');
}
function sendToAI(to, t) {
    LS.set('aiTo', to);
    const long = to !== 'gemini' && encodeURIComponent(t).length >= 18000;
    copyText(t, long ? "Too long to send itself, but it's copied: paste it in" : to === 'gemini' ? "Copied: paste it into Gemini's box" : to === 'whatsapp' ? 'Copied. Choose the chat, then send' : 'Copied. If the box is empty, press and hold in it and tap Paste');
    window.open(aiUrl(to, t), '_blank', 'noopener');
}
/** V3.12: the last one used comes first; the others keep their order. */
const aiOrder = () => { const l = LS.get('aiTo', ''), f = AI_TO.find(a => a[0] === l); return f ? [f].concat(AI_TO.filter(a => a !== f)) : AI_TO; };
const aiButtons = fn => `<div class="grid g2" style="gap:8px;margin:8px 0 0">${aiOrder().map(([k, l, e]) => `<button class="btn" style="margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center" onclick="${fn}('${k}')"><span>${e} ${l}</span>${k === 'gemini' ? '<span style="font-size:12px;font-weight:400;color:var(--soft)">opens empty: paste in</span>' : ''}</button>`).join('')}</div>`;
/** V3.40: a fact sheet from the story's plan, so the AI is told what to keep rather than guessing it from the prose (Muse). */
function aiFacts(s) {
    const p = s && s.plan; if (!p || !s.paras) return '';
    const kit = MODES[S.mode].kit, T = s.paras.join(' '), L = [], HA = heroesAll(), says = n => n && T.includes(n);
    const heroes = (p.heroes || []).map(n => { const c = (p.cast || []).find(x => x.name === n), h = Object.values(HA).find(x => x.name === n); return n + (c && c.look ? ` (${c.look}${h && h.home ? ', who lives in ' + h.home : ''})` : h && h.home ? ` (who lives in ${h.home})` : ''); });
    if (heroes.length) L.push('Heroes: ' + andList(heroes) + '.');
    if (says(p.friend)) L.push('Friend who comes along: ' + p.friend + '.');
    if (says(p.papa)) L.push('The grown-up who comes along: ' + p.papa + '.');
    if (p.naughty && p.naughty !== 'none') { const N = naughtyAll()[p.naughty]; if (N) L.push('The naughty one: ' + (N.spell ? `${N.name}, under a spell, who becomes ${N.spell.name} once it breaks` : N.name) + '.'); }
    if (says(p.helper)) L.push('The helper: ' + p.helper + ', met once, in the adventure.');
    if (p.problem === 'treasure' && p.place === 'beach') L.push(p.helper === 'Mr Claws' ? 'Beach Treasure Hunt, exactly as drawn: Mr Claws gives the tour - Papa or Gina\'s very old friend, on his summer holiday, big tummy, huge white beard, Ho ho ho, no long nails to be seen, lots of holidays and always very busy in December, and December is never explained and who he is is never confirmed; Gina herself says, "Right back to when I was a maybe. He has always been grown up" - maybe, never baby, and Mr Claws was not young then - and the children are confused, nobody explains it, and the story moves swiftly on; Clem is a real crab in the rock pool, sideways, claws up, no words; after the rock pools they came to the ice-cream place; Gina\'s promised sentence and her dress sentence stand apart, one idea each, a bit of text added rather than the two joined into one sentence; no counting steps backwards, no pulling the chest out alone, no added text just to get the jeopardy up - the map, the clue and the four caves are jeopardy enough; the child finds the hard thing in the digging; hands wind the music box and the children eat the chocolate coins. Keep all of that.' : 'Beach Treasure Hunt, exactly as drawn: Clem talks because this is the magic beach, where crabs could talk - never silence him here and never move him to the real beach; no counting steps backwards, no pulling the chest out alone, no added text just to get the jeopardy up - the map, the clue and the four caves are jeopardy enough; the child finds the hard thing in the digging; hands wind the music box and the children eat the chocolate coins; Clem walks home to his rock pool. Keep all of that.');   // V4.168 treasure corner reader pass
    if (p.problem === 'teddy' && p.place === 'beach') L.push('Beach teddy, exactly as drawn: Sam\'s dad says this is our rowing boat and the grown-up points out their motor boat; the ice-cream shop is just a short walk away; the shopkeeper finally understands and pours sprinkles all over the ice-cream; on the way back the signpost says Sandy Cove one way and Motor Boat (or Home) the other, with no swapped signs and no footprints business there, and the grown-up follows the sign to the motor boat; at the close the children are tired, the teddy is safe, the grown-up gives them a big hug and puts them to bed, and the first child cuddles the teddy falling asleep. Keep all of that; never restore a swapped-signpost or footprints ending here.');   // V4.167 Laurence teddy notes
    const back = T.search(/turned back into themselves|grew to their usual sizes|set off for home|on the way home/i), pre = back > 0 ? T.slice(0, back) : T;
    const sz = (pre.match(/[^.!?"]*\b(shrank|turned into|as small as|began to shrink|stayed just the same)\b[^.!?"]*[.!?]/g) || []).map(x => x.trim().replace(/^(He|She) /, m => (p.heroes || []).length === 1 ? p.heroes[0] + ' ' : m));
    if (sz.length) L.push('Size and form, exactly as the story has them: ' + sz.join(' ') + ' They stay that way together until the story changes them back. Never change only some of them.');
    const Q = kit.problems[p.problem], rq = Q && Q.refrain ? (String(Q.refrain[0]).match(/"([^"]+)"/g) || []) : [], rf = rq.length ? rq.slice().sort((a, b) => b.length - a.length)[0].slice(1, -1) : '';   // the chant is the longest quote
    if (rf && T.includes(rf)) L.push(`The refrain: "${rf}" It comes at the start, at the hardest moment, and with a happy twist at the end. Keep every appearance word for word, exactly as written, and in its own paragraph where the story has it so. The last appearance is a deliberate variation; keep it as it stands.`);   // V4.48: the refrain line is emitted only when the FULL quoted refrain appears verbatim in the story - it was taken from the base adventure and fired on a 12-character prefix match, so a plot-2 story's fact sheet quoted plot 1's refrain ("Mr Buttons, Mr Buttons, where can you be?...", matched on "Mr Buttons, ") and instructed the improver to keep a refrain that never appears; an improver might 'restore' the phantom into the story (V4.47 Improve comparison). Option (a) of the comparison's draft fix; (b) (reading the refrain from the merged telling) was not cleanly available here - aiFacts sees only the plan, not the built telling - and (a) alone makes a phantom impossible
    if (s.stepText && s.stepText.length > 6) { const key = s.stepText.replace(/^(a|an|the|some) /i, '').slice(0, 20).toLowerCase(), k = s.paras.findIndex(t => t.toLowerCase().includes(key)); if (k >= 0) L.push(`The goal: ${s.stepText}. It is first found or named in paragraph ${k + 1}: don't reveal or use it any earlier.`); }
    const close = (p.heroes || []).concat(says(p.friend) ? [p.friend] : []).concat(says(p.papa) ? [p.papa] : []);
    if (p.life130) L.push('This story carries a piece of family life exactly as drawn - a wrong proverb, a bad joke, a nursery game, a child\'s insistence, the journey-not-the-destination line, party or scruffy clothes, or a mirror that does not behave. Keep it exactly as it stands: never correct a wrong proverb or a wrong name into the right one, never explain the mirror, never mock an insistence, and keep "I can blow my nose with both hands" word for word wherever it stands, even said to sleeping children.');   // V4.130: the improver is told the life stock is deliberate, so it never mends the joke away
    if (close.length > 1) L.push('Each of these needs a goodnight or a clear way home before the end: ' + andList(close) + '.');
    L.push('The final goodnight is the last line.');
    return 'FACT SHEET (from the app). Preserve every fact in this fact sheet exactly. Improve the writing, transitions and continuity, but do not change who is present, their kind, home, size or form, the refrain\'s appearances, the order in which things are discovered, or who gets a goodnight. A name the story gives a character before they are met is a fact of the story too: keep it exactly as the story gives it, never a bare job or description in its place. If the story seems to contradict the fact sheet, follow the fact sheet and mend the prose.\n' + L.map(x => '- ' + x).join('\n') + '\n\n';
}
const impText = st => aiFor(st) + aiFacts(st) + feelText(st, imp) + `Here is the story:\n\n` + storyText(st);
/** V3.27: sending to an AI or a chat is a grown-up's decision, so it sits behind the PIN (asked at most once in five minutes). */
function aiGate(fn) { const back = screen; requirePin(() => { if (screen !== back) { screen = back; render(); const g = document.querySelector('.grid.g2'); if (g) g.scrollIntoView({ block: 'center' }); } fn(); }, 'Type your PIN to send the story to an AI or a chat.'); }
function impSend(to) { aiGate(() => { sendToAI(to, impText(cur)); imp.copied = true; render(); }); }
function copyForAI() {
    const st = cur;
    const text = impText(st);   // the words only: the picture is a separate step, in ChatGPT
    copyText(text, 'Story copied for the AI'); imp.copied = true; render();
}
async function impPasteStory() {
    let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) {}
    if (!t) { toast("Your phone didn't allow that. Tap the empty box, press and hold, then tap Paste."); const b = document.getElementById('imp-text'); if (b) b.focus(); return; }
    impTake(t); render();
}
function impTake(t) {   // tidy what was pasted: no "Changes:" line, no stray symbols, tiny paragraphs joined
    const r = parseStory(t, cur.title);
    if (r.paras.length >= 2 && tooChoppy({ paras: r.paras })) r.paras = joinParts(r.paras, Math.max(cur.paras.length, Math.ceil(r.paras.join(' ').split(/\s+/).length / 90)));
    imp.text = r.paras.length >= 2 ? r.title + '\n\n' + r.paras.join('\n\n') : t; imp.changes = r.changes || '';
}
function impTyped(v) { imp.text = v; const s = document.getElementById('imp-status'); if (s) s.innerHTML = impStatus(); const b = document.getElementById('imp-save'); if (b) impSaveBtn(b); }
function impStatus() {
    if (!imp.text.trim()) return '';
    const st = impStory(); if (st.paras.length < 2) return `<span class="warn">⚠ This doesn't look like a whole story yet.</span>`;
    const m = storyMins(st.paras);
    return `<span class="okay">✓ Looks good: ${st.paras.length} paragraphs, about ${m} minute${m > 1 ? 's' : ''}.</span>${imp.changes ? `<br>What the AI changed: ${esc(imp.changes)}` : ''}`;
}
const impHasStory = () => { if (!imp.text.trim()) return false; const st = impStory(); return st.paras.length >= 2 && (st.title !== cur.title || st.paras.join('\n') !== cur.paras.join('\n')); };
const impHasPic = () => !!imp.pic;
function impSaveBtn(b) {
    const s = impHasStory(), p = impHasPic();
    b.disabled = !(s || p); b.textContent = s && p ? 'Save the story and picture' : s ? 'Save the customised story' : p ? 'Save the picture' : 'Save';
}
function impMyself() { imp.text = storyText(cur); imp.changes = ''; render(); setTimeout(() => { const b = document.getElementById('imp-text'); if (b) b.focus(); }, 50); }
async function impSetPic(blob) {
    if (!blob || !/^image\//.test(blob.type || '')) { toast("That isn't a picture"); return; }
    const small = await shrinkPicture(blob).catch(() => null); if (!small) { toast("Couldn't open that picture"); return; }
    if (imp.picUrl) URL.revokeObjectURL(imp.picUrl);
    imp.pic = small; imp.picUrl = URL.createObjectURL(small); imp.noPic = false; render();
}
function impChoosePic() { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => { const f = i.files && i.files[0]; if (f) impSetPic(f); }; i.click(); }
async function impPastePic() {
    try { for (const it of await navigator.clipboard.read()) { const t = it.types.find(x => /^image\//.test(x)); if (t) { await impSetPic(await it.getType(t)); return; } }
        toast('No picture copied. In ChatGPT, press and hold the picture and tap Copy, or use Choose a picture.'); } catch (e) { toast("Your phone didn't allow that. Use Choose a picture instead."); }
}
function impRemovePic() { if (imp.picUrl) URL.revokeObjectURL(imp.picUrl); imp.pic = null; imp.picUrl = ''; imp.noPic = true; render(); }
function improveHtml() {
    if (!cur || !imp) return homeHtml();
    const showOld = false, nPics = (cur.pic ? 1 : 0) + (cur.morePics || []).length;
    const step = (n, t) => `<h2 class="step"><span>${n}</span>${t}</h2>`;
    return `<div class="top"><button class="back" onclick="impCancel()" aria-label="Back">←</button><h1>Customise the story</h1></div>
      ${cur.plan && cur.plan.tell === 'rhyme' && !cur.edited ? `<div class="remake">🎵 This story is to be told in rhyme: the AI will turn it into verse.</div>` : ''}
      ${step(1, 'Choose the feel (optional)')}
      <p class="hint" style="margin-top:0">Leave these alone and you get the story just as it was made. ${storyIsAdult(cur) ? 'This story is about a grown-up, so the AI writes it for adults.' : 'Even on More, it stays a gentle bedtime story.'}</p>
      ${FEELS.map(([k, l, e]) => `<div class="feel"><span>${e} ${l}</span>${seg([[-1, 'Less'], [0, 'As it is'], [1, 'More']], (imp.dials || {})[k] || 0, `impDial.bind(null,'${k}')`)}</div>`).join('')}
      <input class="inp" maxlength="140" placeholder="Anything else? (optional)" value="${esc(imp.extra || '')}" oninput="imp.extra=this.value;imp.copied=false">
      ${step(2, 'Your story')}
      <div class="impbox">${esc(storyText(cur))}</div>
      ${step(3, 'Send it to the Story Fairy')}
      <p class="hint" style="margin-top:0">The Story Fairy will email your customised story back tomorrow, in time for bedtime. The story in the app is always there for tonight.</p>
      <p class="hint">Do have a quick read before bedtime.</p>
      ${custSentToday() ? `<button class="btn wide" disabled>Sent. You can send another tomorrow.</button>` : `<button class="btn wide" onclick="sendToStoryFairy()">📮 Send it to the Story Fairy</button>`}
      ${step(4, 'Paste the customised story')}
      <p class="hint" style="margin-top:0">⚠️ The AI rewrites the story. Please read it ${storyIsAdult(cur) ? 'before sharing it' : 'before reading it aloud'}.</p>
      <button class="btn wide" onclick="impPasteStory()">📥 Paste the AI's reply here</button>
      <textarea class="inp" id="imp-text" rows="10" placeholder="The customised story will appear here." oninput="impTyped(this.value)">${esc(imp.text)}</textarea>
      <p class="hint" id="imp-status">${impStatus()}</p>
      <button class="small" style="margin-top:2px" onclick="impMyself()">✏️ Or edit the story myself</button>
      ${step(5, 'Add the picture')}
      <p class="hint" style="margin-top:0"><b>ChatGPT is best for the picture.</b> Tap the button below to copy the picture request, paste it into ChatGPT and send. When it has drawn the picture, press and hold it and tap Save (or Copy), then come back here.</p>
      <button class="btn wide" onclick="copyText(picturePrompt(cur),'Picture request copied')">🎨 Copy the picture request</button>
      <a class="btn wide" href="https://chatgpt.com/" target="_blank" rel="noopener">Open ChatGPT</a>
      <p class="hint">${nPics ? `This story has ${nPics} picture${nPics > 1 ? 's' : ''}. A new one is added, ${cur.pic ? 'to appear in the story' : 'as the cover'}. To change the cover or remove pictures, open the story in Stories and tap ▸.` : 'The first picture becomes the cover.'}</p>
      <div class="impframe">${imp.picUrl ? `<img src="${imp.picUrl}" alt="">` : '<span>No new picture yet</span>'}</div>
      <button class="btn wide" onclick="impPastePic()">📥 Paste the AI's picture here</button>
      <button class="btn wide" onclick="impChoosePic()">📷 Choose a picture from my phone</button>
      ${imp.picUrl ? `<button class="small" style="margin-top:8px" onclick="impRemovePic()">Don't add this picture</button>` : ''}
      ${step(6, 'Save')}
      <button class="go" id="imp-save" onclick="impSave()">Save</button>
      <button class="alt" onclick="impCancel()">Cancel: keep the story as it was</button>`;
}
function impDial(k, v) { imp.dials = imp.dials || {}; imp.dials[k] = v; imp.copied = false; render(); }
function impCancel() { if (imp && imp.picUrl) URL.revokeObjectURL(imp.picUrl); imp = null; go('story'); }
function impSave() {
    const textChanged = impHasStory(), picChanged = impHasPic(), st = textChanged ? impStory() : cur;
    if (!textChanged && !picChanged) { impCancel(); return; }
    const kept = saved.find(s => s.id === cur.id);
    const lost = textChanged && kept && kept.voice ? kept.voice.parts.filter(k => !(k === -1 ? st.title === kept.title : st.paras[k] === kept.paras[k])).length : 0;
    const go2 = () => noPin(async () => {
        if (textChanged) { editDraft = { mode: 'edit', title: st.title, paras: st.paras, fromAI: true, changes: imp.changes || '' }; await editSave(true); }
        else { cur = Object.assign({}, keepCur(), { fromSaved: true }); }
        const s = saved.find(x => x.id === cur.id);
        if (imp && imp.pic) await addPicture(s.id, imp.pic);
        LS.set('saved', saved); if (imp && imp.picUrl) URL.revokeObjectURL(imp.picUrl); imp = null;
        cur = Object.assign({}, s, { fromSaved: true }); go('story');
        toast(lost ? `Saved. ${lost} part${lost > 1 ? 's' : ''} to record again: tap 🎙️` : 'Saved');
    }, 'Type your PIN to save the changes');
    if (lost) sheet('Some parts need recording again', `${lost} part${lost > 1 ? 's' : ''} of ${esc(kept.voice.by)}'s recording will need recording again, because the words have changed. The rest keep the voice.`, 'Save anyway', go2);
    else go2();
}
function copyDetailsForClaude() { const s = cur || saved[0]; if (!s) { toast('Open a story first'); return; } copyText(storyText(s) + '\n\n---\n' + storyDetails(s), 'Copied, with the details'); }
function storyTools() {
    if (!cur) return;
    document.getElementById('sheet-in').innerHTML = `<h3>More for this story</h3>
      <div class="tsize"><span>Text size</span><button onclick="fontStep(-2)" aria-label="Smaller text">A−</button><button onclick="fontStep(2)" aria-label="Bigger text">A+</button></div>
      <button class="row" style="margin:8px 0" onclick="sheetClose();editStory('edit')"><span class="e">✏️</span><span><b>Edit the story</b><span>Change any words. Needs your PIN.</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();editStory('paste')"><span class="e">📥</span><span><b>Paste a customised version</b><span>For example, the AI's reply. Needs your PIN.</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();copyText(storyText(cur),'Story copied')"><span class="e">📋</span><span><b>Copy the story</b><span>The words, ready to paste anywhere.</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();copyText(aiImprove(cur)+storyText(cur),'Copied, asking the AI to customise it')"><span class="e">🤖</span><span><b>Copy for an AI: customise the story</b><span>The AI may cut or rework parts that feel pointless, but keeps the heroes, the adventure and your family traditions. Paste its reply back in here.</span></span></button>
      <button class="row" style="display:none" onclick=""><span class="e">🪶</span><span><b>Copy for an AI: smooth the wording</b><span>Lighter: the same story and events, just better wording.</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();copyText(storyText(cur)+'\\n\\n---\\n'+storyDetails(cur),'Copied, with the details')"><span class="e">🧩</span><span><b>Copy with details</b><span>Adds the choices and story pieces, so a rough patch can be fixed in the app itself.</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();pictureHelp()"><span class="e">🎨</span><span><b>Copy picture request</b><span>For ChatGPT (best for pictures): describes everyone, so pictures stay the same.</span></span></button>
      <div class="acts stick"><button onclick="sheetClose()">Close</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
let editDraft = null;
function editStory(mode) {
    if (!cur) return;
    const base = cur;
    noPin(() => { cur = base; editDraft = { mode, title: base.title, paras: base.paras.slice(), paste: '', origWords: wordCount(base), origParts: base.paras.length }; go('edit'); }, mode === 'paste' ? 'Type your PIN to paste a new version' : 'Type your PIN to edit this story');
}
const endsWithTo = t => /\bto[.!?…"'”’]*\s*$/i.test(t.trim()) || /\bto[.!?]["'”’]?\s/i.test(t);
function editHtml() {
    if (!cur || !editDraft) return homeHtml();
    const d = editDraft, v = cur.voice;
    const head = `<div class="top"><button class="back" onclick="editCancel()" aria-label="Back">←</button><h1>${d.mode === 'paste' ? 'Paste a new version' : 'Edit the story'}</h1></div>`;
    const voiceNote = v ? `<p class="hint">🎙️ This story has ${esc(v.by)}'s voice. Parts you change will need recording again; the rest keep the voice.</p>` : '';
    if (d.mode === 'paste') return head + voiceNote + `
      <p class="hint">Paste the customised story below: the title on the first line, then the paragraphs with a blank line between them.</p>
      <button class="btn" onclick="pasteFromClipboard()">📋 Paste from the clipboard</button>
      <textarea class="inp edit" id="paste-box" rows="14" placeholder="Paste the story here" oninput="editDraft.paste=this.value">${esc(d.paste)}</textarea>
      <button class="go" onclick="pasteUse()">Use this version</button>
      <button class="alt" onclick="editCancel()">Cancel</button>`;
    return head + voiceNote + `
      ${d.changes ? `<p class="hint" style="background:rgba(255,255,255,.06);border-radius:12px;padding:10px 12px">🤖 <b>What the AI changed:</b> ${esc(d.changes)}</p>` : ''}
      ${(() => { const w = d.paras.join(' ').split(/\s+/).filter(Boolean).length, m = storyMins(d.paras), long = d.origWords && w > d.origWords * 1.3;
          return `<p class="hint">${w.toLocaleString()} words · about ${m} minute${m > 1 ? 's' : ''} · ${d.paras.length} parts${long ? ` <span class="warn">· much longer than before (${d.origWords.toLocaleString()} words)</span>` : ''}</p>`; })()}
      ${tooChoppy(d) ? `<div class="hint" style="background:rgba(255,196,107,.12);border-radius:12px;padding:10px 12px">Lots of very short parts. That reads fine, but each part is recorded separately. <button class="btn" style="margin:8px 0 0" onclick="editJoin()">Join into ${joinParts(d.paras, joinTarget(d)).length} proper paragraphs</button></div>` : ''}
      <p class="hint">Tap any part to change it. Empty a part to remove it.</p>
      <p class="lab2">Title</p><input class="inp" id="ed-title" maxlength="80" value="${esc(d.title)}" oninput="editDraft.title=this.value">
      ${d.paras.map((p, i) => `<p class="lab2">Part ${i + 1}${endsWithTo(p) ? ' <span class="warn">· a sentence ends with "to": the voice may say "ta"</span>' : ''}</p>
        <textarea class="inp edit" rows="4" oninput="editDraft.paras[${i}]=this.value;autoH(this)">${esc(p)}</textarea>
        <button class="small addp" onclick="editAdd(${i})">+ Add a part here</button>`).join('')}
      <button class="go" onclick="editSave()">Save the changes</button>
      <button class="alt" onclick="editCancel()">Cancel</button>`;
}
function autoH(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
function editAdd(i) { editDraft.paras.splice(i + 1, 0, ''); render(); setTimeout(() => { const t = document.querySelectorAll('textarea.edit')[i + 1]; if (t) t.focus(); }, 50); }
function editCancel() { editDraft = null; go('story'); }
async function pasteFromClipboard() {
    try { const t = await navigator.clipboard.readText(); if (t) { editDraft.paste = t; render(); return; } } catch (e) {}
    toast('Press and hold in the box, then tap Paste');
}
/** Turn pasted text into a title and paragraphs. */
function parseStory(text, oldTitle) {
    let t = String(text || '').replace(/\r/g, '').replace(/\\([^\w\s])/g, '$1').replace(/\\/g, '').replace(/^[ \t]*#+[ \t]*/gm, '').replace(/\*\*|__/g, '').replace(/[ \t]+$/gm, '').trim();
    let blocks = t.split(/\n\s*\n/).map(b => /^🤔/.test(b.trim()) ? b.trim().split(/\s*\n\s*/).join('\n') : b.replace(/\s*\n\s*/g, ' ').trim()).filter(Boolean);   // a question keeps its answers on their own lines
    if (blocks.length < 3) blocks = t.split(/\n/).map(b => b.trim()).filter(Boolean);   // single line breaks only
    let changes = '';
    const ci = blocks.findIndex(b => /^(changes|what i changed|notes?)\s*:/i.test(b));   // the AI's note about what it changed, and anything after it (like a "Create image" button)
    if (ci >= 0) { changes = blocks[ci].replace(/^[^:]*:\s*/, ''); blocks = blocks.slice(0, ci); }
    blocks = blocks.filter(b => !/^[✨*\s]*the end[.!✨*\s]*$/i.test(b));
    let title = oldTitle;
    if (blocks.length > 1 && blocks[0].length <= 90 && !/[.!?]["'”’]?$/.test(blocks[0])) title = blocks.shift().replace(/^title:\s*/i, '');
    return { title, paras: blocks, changes };
}
function pasteUse() {
    const box = document.getElementById('paste-box'); if (box) editDraft.paste = box.value;
    const r = parseStory(editDraft.paste, cur.title);
    if (r.paras.length < 2) { toast('That doesn’t look like a whole story yet'); return; }
    editDraft.title = r.title; editDraft.paras = r.paras; editDraft.changes = r.changes; editDraft.mode = 'edit'; editDraft.pasted = true; render(); window.scrollTo(0, 0);
    toast('Check it over, then tap Save');
}
async function editSave(quiet) {
    const d = editDraft, title = String(d.title || '').trim() || cur.title, paras = d.paras.map(p => String(p).replace(/\s+/g, ' ').trim()).filter(Boolean);
    if (!paras.length) { toast('A story needs at least one part'); return; }
    const old = cur, kept = saved.find(s => s.id === old.id);
    if (d.fromAI && !old.edited) learnFrom(old, title, paras, d.changes || '');   // V0.68: see what the AI changed, the first time a story is improved
    let s;
    if (kept) {   // keep everything about the saved story, and the voice for parts that haven't changed
        s = Object.assign({}, kept, { title, paras, edited: true, changed: Date.now() });
        if (kept.voice) {
            const keep = kept.voice.parts.filter(k => k === -1 ? title === kept.title : paras[k] === kept.paras[k]);
            for (const k of kept.voice.parts.filter(k => !keep.includes(k))) await audioDel(kept.id + '|' + k);
            if (keep.length) s.voice = Object.assign({}, kept.voice, { parts: keep }); else delete s.voice;
        }
        saved = [s].concat(saved.filter(x => x.id !== s.id)); LS.set('saved', saved);
    } else s = keepStory(Object.assign({}, old, { title, paras }), { edited: true, plan: old.plan, segs: old.segs, choice: old.choice });
    stamp(s, d.fromAI || d.mode === 'paste' || d.pasted ? 'improved' : 'edited');   // V1.22
    if (s.aiAt && (quiet || editDraft.fromAI || d.mode === 'paste' || editDraft.pasted)) { delete s.aiAt; LS.set('saved', saved); }
    cur = Object.assign({}, s, { fromSaved: true }); editDraft = null; go('story');
    if (quiet) return;
    const changedVoice = kept && kept.voice ? kept.voice.parts.length - ((s.voice || {}).parts || []).length : 0;
    const toBad = paras.filter(endsWithTo).length;
    toast(changedVoice ? `Saved. ${changedVoice} part${changedVoice > 1 ? 's' : ''} to record again: tap 🎙️` : toBad ? 'Saved. A sentence ends with "to": the voice may say "ta"' : 'Saved in My Stories');
}
/** Join very short parts (often one line of speech each) into proper paragraphs, keeping the order. */
function joinParts(paras, target) {
    const total = paras.join(' ').split(/\s+/).length, size = total / Math.max(1, target), out = [];
    let cur = '';
    paras.forEach((p, i) => {
        cur = cur ? cur + ' ' + p : p;
        const left = paras.length - 1 - i, words = cur.split(/\s+/).length;
        if (words >= size * 0.85 || left === 0) { out.push(cur); cur = ''; }
    });
    return out;
}
const tooChoppy = d => d.paras.length > 24 && d.paras.join(' ').split(/\s+/).length / d.paras.length < 30;
const joinTarget = d => Math.max(d.origParts || 0, Math.ceil(d.paras.join(' ').split(/\s+/).length / 90));
function editJoin() { editDraft.paras = joinParts(editDraft.paras, joinTarget(editDraft)); render(); window.scrollTo(0, 0); toast('Joined into ' + editDraft.paras.length + ' parts'); }
async function audioDel(key) { const d = await db(); return new Promise(res => { const t = d.transaction('audio', 'readwrite'); t.objectStore('audio').delete(key); t.oncomplete = res; t.onerror = res; }); }

function storyHtml() {
    if (!cur) return `<div class="top"><h1>Story</h1></div>
      <div class="empty" style="margin-top:30px"><span class="e">📖</span>No story is open yet.</div>
      <button class="go" onclick="openBuild()">✨ Make a story</button>
      <button class="alt" onclick="libFolder=null;go('saved')">📚 Choose one from Stories</button>`;
    const isSaved = saved.some(s => s.id === cur.id), v = cur.voice;
    if (cur.reviewing) return `<div class="top"><button class="back" onclick="cur=null;pinOk=true;go('grown')" aria-label="Back">←</button><h1 style="font-size:18px;color:var(--soft)">Check before the children hear it</h1></div>
      <div class="review">📩 Sent${cur.forName ? ' for ' + esc(cur.forName) : ''}${v ? ', read by <b>' + esc(v.by) + '</b>' : ''}. Only approve stories from people you know. Play it all the way through: the children will hear exactly this.</div>
      <div class="story" id="story">${cur.pic ? `<img class="spic" data-pic="${cur.id}" alt="">` : ''}<h1 class="t">${esc(cur.title)}</h1><div class="meta">${v ? '🎙️ Read by ' + esc(v.by) + ' · ' : ''}about ${storyMins(cur.paras)} minute${storyMins(cur.paras) > 1 ? 's' : ''}</div>
        ${cur.paras.map((p, i) => `<p id="p${i}"${/^🤔/.test(p) ? ' class="ask"' : ''}>${esc(p)}</p>`).join('')}<div class="end">✨ The End ✨</div></div>
      <div class="bar" id="bar">${playing() ? playerBar() : reviewBar()}</div>`;
    return `<div class="top"><h1 style="font-size:18px;color:var(--soft)">${cur.kind === 'classic' && !saved.some(s => s.id === cur.id) ? '📖 Classic Tale' : saved.some(s => s.id === cur.id) ? '📁 ' + esc((folders.find(f => f.id === (saved.find(s => s.id === cur.id) || {}).folder) || {}).name || 'Saved') : '🕘 Not saved'}</h1>
</div>
      <div class="sbar4">
        <button class="sb${isSaved ? ' on' : ''}" onclick="${isSaved ? 'savedInfo()' : 'toggleSave()'}"><span class="e">${isSaved ? '✅' : '❤️'}</span><span>${isSaved ? 'Saved ▾' : 'Save'}</span></button>
        <button class="sb${needsImprove(cur) ? ' glow' : ''}" onclick="openImprove()"><span class="e">✨</span><span>${cur.edited ? 'Customise again' : 'Customise'}</span></button>
        <button class="sb" onclick="startRecord()"><span class="e">🎙️</span><span>${cur.voice && cur.voice.parts.length >= cur.paras.length + 1 ? 'Record again' : cur.voice ? 'Finish recording' : 'Record'}</span></button>
        <button class="sb" onclick="sendFromStory()"><span class="e">📤</span><span>Send</span></button>
        <button class="sb play" id="readbtn" onclick="paused ? resumeReading() : reading ? 0 : readFrom(0)" aria-label="${cur.voice ? 'Play ' + esc(cur.voice.by) + "'s reading" : 'Read to me'}"><span class="e">▶</span><span>Play</span></button>
      </div>
      ${needsImprove(cur) ? `<p class="shint">✨ Want it funnier, spookier, gentler? Tap <b>Customise</b>.</p>` : ''}
      ${parentNote(cur) ? `<div class="parentnote"><b>For the grown-up — not read aloud.</b> ${esc(parentNote(cur))}</div>` : ''}
      <div class="story" id="story">${cur.pic ? `<img class="spic" data-pic="${cur.id}" alt="">` : ''}<h1 class="t">${esc(cur.title)}</h1><div class="meta">${cur.from ? esc(cur.from) + ' · ' : ''}${cur.edited ? '✏️ Customised · ' : ''}${v ? '🎙️ Read by ' + esc(v.by) + ' · ' : ''}about ${storyMins(cur.paras)} minute${storyMins(cur.paras) > 1 ? 's' : ''}${saved.some(s => s.id === cur.id) ? ' · ' + whenText((saved.find(s => s.id === cur.id) || {}).changed || cur.time) : ''}</div>
        ${cur.plan && cur.plan.tell === 'rhyme' && !cur.edited ? `<div class="remake">🎵 To hear it in rhyme, tap <b>✨ Customise</b> below: the AI turns it into verse, and you paste it back in. Or just read it as it is.</div>` : ''}
        ${whoLine(cur)}
        ${(() => { const more = cur.morePics || [], n = cur.paras.length, at = {};
            more.forEach((pk, j) => { let i = Math.round((j + 1) * n / (more.length + 1)); i = Math.max(1, Math.min(n - 1, i)); while (at[i] && i < n - 1) i++; at[i] = pk; });
            return cur.paras.map((p, i) => (at[i] ? `<img class="spic inline" id="pp${i}" data-pk="${at[i].k}" data-v="${at[i].t}" alt="">` : '') + `<p id="p${i}"${/^🤔/.test(p) ? ' class="ask"' : ''} onclick="readFrom(${i})">${esc(p)}</p>`).join(''); })()}
        <div class="end">✨ The End ✨</div>
        <button class="report" onclick="reportToMuse()">Something wrong with this story? Report it to Muse</button>
</div>
      <div class="bar" id="bar">${playing() ? playerBar() : ''}</div>`;
}
/** The player strip at the bottom of a story: what you'll hear, and one big round play button. */
// ---------------------------------------------------------------------
// V0.68: Story Fairy learns from improvements.
// Each time an AI improves a story for the first time, the app checks which of its own lines the AI kept and which it cut.
// A line the AI keeps cutting (3 times or more, and at least twice as often as it keeps it) is left out of new stories,
// whenever there's another version to use instead. Other phones can share what they learned, by a message.
let learn = LS.get('learn', { me: {}, others: {}, sample: {}, n: 0 });
if (!learn.phone) { learn.phone = Math.random().toString(36).slice(2, 8); LS.set('learn', learn); }
let improvLog = LS.get('improvLog', []);
const LEARN_STOP = ['that', 'this', 'with', 'they', 'them', 'their', 'there', 'then', 'were', 'what', 'when', 'have', 'into', 'said', 'just', 'very', 'from', 'your', 'will', 'would', 'could', 'some', 'like', 'back', 'over', 'down', 'came', 'went', 'again', 'little', 'about', 'which', 'where', 'while', 'everyone', 'other'];
const words4 = t => String(t).toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !LEARN_STOP.includes(w));
function learnTotals() {
    const tot = {}; const addIn = c => Object.keys(c || {}).forEach(k => { const v = c[k]; tot[k] = tot[k] || [0, 0]; tot[k][0] += v[0] || 0; tot[k][1] += v[1] || 0; });
    addIn(learn.me); Object.values(learn.others || {}).forEach(o => addIn(o.c)); return tot;
}
// V0.90: adventures with two storylines take turns, so the same one doesn't come twice in a row
const STAYX = /\b(Let's go this way|hard to keep up|kept going, slowly but surely|nobody could get lost|in the dark, because|on (her|his|\{fhis\}) back|rush on ahead|slowcoach|crosses my bridge|this is my bridge|Halt! Who goes there|nose to the ground|in the way|across the way|see the way|the way ahead|showed everyone the way|show(ed|ing|s)? (everyone |them |\{Name\} )?the way|lighting up the way|lead the way|pointed the way|which way to go|get past|slip past|follow me)\b/i;
// V1.14: the app checks each finished story for the slips the reviews found, and quietly keeps the best of a few tries
const STORY_CHECKS = [
    [10, /\{[a-zA-Z]+\}|§F|\bundefined\b|\bNaN\b/],
    [3, /\b[Ss]omebody (got|was feeling|asked|tripped|bumped|else got)\b/],
    [2, /\b(a lovely, kind child|the best friend anyone could wish for)\b/],
    // V1.21: lines the reviews have already fixed: if one comes back, try again
    [10, /"Slowly, slowly,"|Whenever things felt a little tricky|found a clue to where the hat was hidden|and everything else nearby|drink by accident|was shivering\. Without|a great big thank-you hug\. In return|Giving things away, |underneath, was a soft, sleepy glow|as the sun went down and the first stars came out|Lullaby \w+\. She fluffed|drifted off, feeling loved from far away|found a trail that nobody else had noticed|Kindness is the best medicine|flew round and round the room|old rowing boat is waiting|softest prickles you ever felt|scrambled up high to look around|so happy to have visitors that she sang|next little lantern along the path|said (\w+), folding their arms|minds? was made up|great giant leaps along below|bridge over a [^.,]*, puffing|in the seat alongside\. Beep[^.]*\.[^.]*Papa|"Thump, thump!"|Thump, thump! [A-Z]/] ];
const PLACE_CHECKS = { sea: /\b(tiptoe[ds]?|tiptoeing|bush|bushes)\b/i, northpole: /\b(branch|branches|snail|bush|bushes|beetle)\b/i, moon: /\b(birds? (sang|sing|singing|chirped)|rain|bush|bushes|branch|snail)\b/i,
    space: /\b(birds? (sang|sing|singing|chirped)|rain|bush|bushes|branch|snail)\b/i, planet: /\b(snail|ant|hedgehog|beetle)\b/i, toyshop: /\b(pond|bush|bushes|shore)\b/i, museum: /\b(pond|bush|bushes|shore)\b/i, desert: /\b(snowflake|icicle)\b/i };
// V3.46/V3.48: what each kind of hero has no body for (Muse). Used by the piece gate and by the whole-story check.
const BODY = { animal: 'hair|hands?|wrists?|fingers|pockets?|pyjamas|toothbrush|socks|shoes|boots|coat|mittens|scarf|bedroom', machine: 'hair|toes|heart|heartbeats?|teeth|toothbrush|pockets?|wrists?|tummy|pyjamas|boots|shoes|socks', fairy: 'mittens?|scarf|coat|woolly hat|pyjamas|shoes|socks' };
const BODYFIX = { animal: { hands: 'paws', hand: 'paw', fingers: 'paws', pocket: 'little pouch', pockets: 'little pouches', hair: 'fur' }, machine: { pocket: 'little compartment', pockets: 'little compartments', tummy: 'insides', heart: 'little engine', toes: 'wheels', hair: 'shiny head' } };
/** V3.48: mend the hero's own body words, sentence by sentence, wherever they came from (Muse: the whole story, not only the extras). */
function bodyMend(paras, plan, kind, hsw) {
    const fx = BODYFIX[kind], hs = (plan && plan.heroes) || []; if (!fx || hs.length !== 1) return paras; hsw = hsw || [];
    const nm = hs[0], others = [plan.friend, plan.papa, plan.helper, plan.keeper].filter(Boolean).map(x => String(x).split(',')[0]);
    const re = new RegExp('\\b(his|her|their|' + nm + "'s) (" + Object.keys(fx).join('|') + ')\\b', 'g');
    return paras.map(p => p.split(/(?<=[.!?"])(?=\s)/).map(x => (x.includes(nm) || /^\s*(He|She|They) /.test(x)) && !others.some(o => o && x.includes(o)) ? hsw.reduce((y, [a, b]) => y.replace(a, b), x.replace(re, (m, w, b) => w + ' ' + fx[b])) : x).join(''));   // V3.56: hero-only swaps too
}
/** V3.60: form state (Muse). Between "turned into" and "turned back into", the party has the body of what they became. */
const FORMFIX = [
    [/\b(mermaids?|mermen|merman|merfolk|sea-sprites?)\b/, { feet: 'fins', foot: 'fin', legs: 'tail', leg: 'tail', toes: 'fins' }],
    [/\b(dinosaurs?)\b/, { hands: 'claws', hand: 'claw', fingers: 'claws', finger: 'claw' }, [[/\btiptoed\b/g, 'crept'], [/\btiptoe\b/g, 'creep'], [/\bclapped (their|his|her) (hands|claws)\b/g, 'stomped $1 feet'], [/\bclapped\b/g, 'stomped']]],   // V3.64: dinosaurs creep and stomp (Muse)
    [/\b(mouse|mice|otters?|squirrels?|lion cubs?|kangaroos?|zebras?)\b/, { hands: 'paws', hand: 'paw', fingers: 'paws', finger: 'paw', shoulders: 'back', shoulder: 'back', arms: 'paws' }, [[/\b(both|two|one|little) hands?\b/g, (m, w) => w + (w === 'one' ? ' paw' : ' paws')]]]   // V3.65: hands without a his or her (Muse)
];
function formMend(paras) {
    const a = paras.findIndex(p => /\bturned into\b/.test(p)); if (a < 0) return paras;
    const m = paras[a].match(/\bturned into ([^,.]+)/), ff = m && FORMFIX.find(([re]) => re.test(m[1])), fx = ff && ff[1], vx = (ff && ff[2]) || []; if (!fx) return paras;
    let b = paras.findIndex((p, i) => i > a && /turned back into|back into themselves/.test(p)); if (b < 0) b = paras.length;
    const re = new RegExp("\\b(his|her|their|my|your|our|anybody's|everybody's|[A-Z][a-z]+'s) (" + Object.keys(fx).join('|') + ')\\b', 'g');
    return paras.map((p, i) => i <= a || i >= b ? p : p.split(/("[^"]*")/).map((seg, q) => q % 2 ? seg : vx.reduce((y, [r, b]) => y.replace(r, b), seg.replace(re, (x, w, k) => w + ' ' + fx[k]))).join(''));   // chants and speech stay as they are
}
/** V3.48: the whole story read through for the hero's body: a sentence about the hero alone that gives them something their kind has not got. */
function bodySlips(s) {
    const P = s.plan || {}, k = s.heroKind, hs = P.heroes || []; if (!BODY[k] || hs.length !== 1) return [];
    const nm = hs[0], others = [P.friend, P.papa, P.helper, P.keeper].filter(Boolean).map(x => String(x).split(',')[0]), re = new RegExp('\\b(his|her|their|' + nm + "'s) (" + BODY[k] + ')\\b');
    return (s.paras || []).join(' ').split(/(?<=[.!?"])\s+/).filter(x => x.includes(nm) || /^(He|She|They) /.test(x)).filter(x => !others.some(o => o && x.includes(o)) && re.test(x));
}
function storyFaults(s) {
    const t = (s.paras || []).join(' '), P = s.plan || {}; let f = 0;
    STORY_CHECKS.forEach(([w, re]) => { if (re.test(t)) f += w; });
    if (PLACE_CHECKS[P.place] && PLACE_CHECKS[P.place].test(t)) f += 2;
    const sents = t.split(/(?<=[.!?])\s+/).filter(x => x.length > 40 && !/^"/.test(x)), seen = new Set();   // the same sentence twice (refrains are in speech marks)
    sents.forEach(x => { if (seen.has(x)) f += 3; seen.add(x); });
    if ((P.heroes || []).length > 1 && /\b[Tt]heir (tummy|heart|face|mind)\b/.test(t)) f += 1;
    if ((t.match(/\bspotted\b/g) || []).length > 2) f += 2;   // too many finds
    // V3.46: Muse's lint, so a story that slips is rebuilt before anyone sees it
    if (/[\u0001-\u0004]|\{\w+\}/.test(t)) f += 10;   // a marker left in the words
    if (/everyone else had gone very quiet|everyone else was far too busy|Somebody small had lost/.test(t)) f += 3;   // an unnamed crowd
    { const ps = s.paras || []; for (let j = 1; j < ps.length; j++) if (/^(Back home|When they got home)\b/.test(ps[j]) && /^(Back home|When they got home)\b/.test(ps[j - 1])) f += 2; }   // home said twice
    if ((P.heroes || []).length === 1 && !P.friend && !P.papa && /everyone began to shrink/.test(t)) f += 3;   // one hero is not everyone
    f += 3 * bodySlips(s).length;
    { const pl = s.plan || {}, T = (s.paras || []).join(' '), ppl = [pl.friend, pl.papa].filter(Boolean).map(x => String(x).split(',')[0]);   // V3.56: Muse's lint bans
      ppl.forEach(n => { if (new RegExp('\\b' + n + '\\b[^.!?]*\\b(her|his) paws?\\b').test(T)) f += 5; });   // a person given paws
      f += 3 * (T.match(/\b(look after this|the very first go\.|the next job|fiddly task)/g) || []).length;   // a placeholder with nothing behind it
      if (s.heroKind === 'animal' && /\b(the|his|her) pillow\b/.test(T)) f += 3;   // no pillow in a kennel
      if (s.place === 'garden' || pl.place === 'garden') f += Math.min(6, T.split(/(?<=[.!?"])\s+/).filter(x => /\b(everyone|everybody|somebody|someone)\b/.test(x) && !/\b(beetles?|bees?|ants?|snails?|garden folk)\b/.test(x) && !/[^\w][A-Z][a-z]+/.test(x.slice(1))).length); }   // an unnamed crowd in the garden
    { const ps = s.paras || [], h = ps.findIndex(p => /^Back home\b|\b(set off (for )?home|went (slowly )?home|carried them (all )?home|took them (all )?home)\b/.test(p)); if (h >= 0 && ps.slice(h + 1).some(p => /\b(there it was|found it|spotted|crossed the (finishing )?line|at last, there)\b/i.test(p))) f += 4; }   // V3.53: where we are: once home, the adventure is over (Muse)
    { const pl = s.plan || {}, T = (s.paras || []).join(' ');   // V3.52: each named person gets one goodnight (Muse: cast at the ending)
      [pl.friend, pl.papa].concat(pl.heroes || []).filter(Boolean).forEach(n => { const c = (T.match(new RegExp('Goodnight, ' + n + '\\b|' + n + ' (waved|said|whispered) goodnight', 'g')) || []).length; if (c > 1) f += 2; }); }   // V3.48: the whole story, not only the shared extras (Muse)
    if ((s.paras || []).some(p => /^"[^"]*" (it|he|she|they) (cawed|said|called|squeaked|laughed|squawked)\b/.test(p))) f += 4;   // V3.47: speech with nobody to say it (a beat's opening lost)
    { const ps = s.paras || [], h = ps.findIndex(p => /\b(carried|took|brought) them (all )?home\b|\bset off (for )?home\b|one last goodnight/.test(p)); if (h >= 0 && ps.slice(h + 1).some(p => /crossed the (finishing )?line|gold medal|finishing line/.test(p))) f += 5; }   // V3.47: home before the finish
    return f;
}
// V1.26: the story record. The engine reads the finished story through, in order, keeping a note of what has happened so far:
// what's been found, what's known to be missing, whether anyone is tired, whether it's dark, whether they've set off home,
// whether the den has fallen down, what was started and needs finishing, and where the chosen friend is.
// Small slips are mended on the spot (a carry home moved before the trip home, a squeeze into a fallen den dropped);
// the rest count against the story, and the app makes a few and keeps the one with the fewest.
const REC = {
    reveal: /\b(found the (path|way)|had found the (path|way)|knew (the way|just where to go|exactly where)|showing ([A-Z][a-z]+|them|everyone) the way|showed ([A-Z][a-z]+|them|everyone) the way|brightest glow of all showed them|found a trail|leading towards|I can see|spotted|there, (underneath|behind it), was|trotted off to show them)\b/i,
    guideAgain: /\bknew (the way to|just where to go)\b/i,
    tiredFix: /\b(everyone's tired legs|legs felt as light as feathers|carried (everyone|everybody|everyone else|[A-Z][a-z]+) (up|on (her|his) back), as easily)/,
    tiredSet: /\b(tired|yawn|steep|puffing|weary|long, long way|heavy legs)\b/i,
    light: /\b(so that everyone could see|like a little rainbow torch|lit up all around|as bright as a lantern)\b/i,
    dark: /\b(dark|night|lanterns? (went|flickered) out|lights? went out|moon|stars?|dusk|shadow)/i,
    homeGo: /\b((?<!Before they )set off (for )?home|flew (them )?home|went home|sailed home|chugged home|back home|landed softly in the garden|came gently down in the garden|(?<!skipped |danced |hurried |scampered )all the way home)\b/i,
    carryHome: /\b(for the rest of the way|carried (him|her|them) home|scooped (him|her|them) up and carried (him|her|them) on (his|her) shoulders)\b/i,
    denDown: /\b(came tumbling down|fell (down )?flat|collapsed|fell down with a)\b/i,
    denIn: /\b(squeeze in|wriggle in underneath|lifted one side of the den)\b/i,
    lostAgain: /\bnext little lantern\b/i, lightBack: /\b(light glowed|lanterns? (came|flickered) back|lit up again)\b/i, lightsOut: /\blanterns? (went|flickered) out\b/i,
    missing: /\b(something is (still )?missing|one is missing|one more|needs four)\b/i, lastFind: /\b(softest note|curled up fast asleep|glow, coming from)\b/i,
    opened: [[/WHERE ARE MY SLIPPERS/, /slippers|on my feet/i]],
    twice: [/giggly heap/i, /carried (everyone|everybody|.{0,25}) on (her|his) back|"Climb on my back,"/i, /\bbent the wing (straight|back)/i, /\bknew (the way|just where to go)\b|showing them the way/i, /\b(found|spotted|see) (some )?tiny (webbed )?footprints\b/i, /\bit took a long, long time\b/i],
};
function storyRecord(s) {
    const P = s.plan || {}, paras = s.paras, faults = [];
    const fault = (w, why, i) => faults.push({ w, why, at: i + 1 });
    const isAsk = t => /^🤔/.test(t);
    let wayAt = -1, tired = false, dark = false, homeAt = -1, denDown = false, lightsOut = false, missingKnown = false;
    for (let i = 0; i < paras.length; i++) {
        const t = paras[i]; if (isAsk(t)) continue;
        // a carry "for the rest of the way" after they've already set off home goes just before the trip home
        if (homeAt >= 0 && REC.carryHome.test(t) && !REC.homeGo.test(t) && !/^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(t)) { paras.splice(i, 1); paras.splice(homeAt, 0, t); homeAt++; fault(0, 'mended: Papa\'s carry moved before the trip home', homeAt - 1); continue; }
        // nobody squeezes into a den that has fallen down
        if (denDown && REC.denIn.test(t) && t.length < 260) { paras.splice(i, 1); fault(0, 'mended: no squeezing into a fallen den', i); i--; continue; }
        if (wayAt >= 0 && REC.guideAgain.test(t)) { paras[i] = t.replace(/\bknew (just where to go|the way to [^.]+)\. "Follow me," (he|she) said\. "There's a path that goes all the way up, and I know every twist and turn\."/, (m, a, pr) => `came along to help. "You found the way!" ${pr} said. "Follow me, and I'll help you up."`).replace(/\bknew (just where to go|the way to [^.]+)\./, 'came along to help.'); if (paras[i] !== t) fault(0, 'mended: a second guide now comes along to help', i); else fault(3, 'shown the way twice', i); }
        if (REC.tiredFix.test(t) && !tired && !REC.tiredSet.test(t)) fault(2, 'helped with tired legs before anyone was tired', i);
        if (REC.light.test(t) && !dark) fault(2, 'a light when it isn\'t dark', i);
        if (lightsOut && REC.lostAgain.test(t)) fault(3, 'a lantern seen after the lanterns went out', i);
        if (P.problem === 'lullaby' && REC.lastFind.test(t) && !missingKnown) { const mi = paras.findIndex((x, k) => k > i && REC.missing.test(x));
            if (mi > i) { paras.splice(i, 1); paras.splice(mi, 0, t); fault(0, 'mended: the last note is found after they know it is missing', mi); i--; continue; } else fault(3, 'the last note found before anyone knew one was missing', i); }
        if (REC.reveal.test(t) && wayAt < 0) wayAt = i;
        if (REC.tiredSet.test(t)) tired = true;
        if (REC.dark.test(t)) dark = true;
        if (REC.lightsOut.test(t)) lightsOut = true; if (REC.lightBack.test(t)) lightsOut = false;
        if (REC.missing.test(t)) missingKnown = true;
        if (P.problem === 'den' && REC.denDown.test(t)) denDown = true;
        if (homeAt < 0 && REC.homeGo.test(t)) homeAt = i;
    }
    const all = paras.join(' ');
    // things started must be finished
    REC.opened.forEach(([a, b]) => { const i = all.search(a); if (i >= 0 && !b.test(all.slice(i + 40))) fault(3, 'something started and never finished', paras.findIndex(t => a.test(t))); });
    // the same kind of event twice
    { const g = paras.findIndex(t => /glow, coming from/.test(t)), m = paras.findIndex(t => /One more note is out there/.test(t));   // hear the last note before finding where it's hiding
      if (g >= 0 && m > g) { const x = paras.splice(m, 1)[0]; paras.splice(g, 0, x); } }
    { let bent = false; paras.forEach((t, i) => { if (/\bbent the wing (straight|back)/.test(t)) { if (bent) { paras[i] = t.replace(/gently bent the wing back until it was straight, and /, ''); fault(0, 'mended: the wing is only mended once', i); } bent = true; } }); }
    // pieces that need something set up first: no "wobbly stone" without a stone, no "held everybody steady" without something to stand on
    for (let i = paras.length - 1; i >= 0; i--) { const before = paras.slice(0, i).join(' '), t = paras[i];
        if ((/held the wobbly stone steady/.test(t) && !/\bstone\b/.test(before)) || (/held everybody steady/.test(t) && !/standing on|climb(ed)? onto|stood on|on (his|her) back|tower/i.test(before))) { if (t.length < 220) { paras.splice(i, 1); fault(0, 'mended: a piece with nothing set up for it was taken out', i); } else fault(2, 'a piece with nothing set up for it', i); } }
    // one discovery each: once something red has been spotted, the button is fetched, not spotted again
    { let seen = false; paras.forEach((t, i) => { if (seen && /spotted the big red button/.test(t)) { paras[i] = t.replace(/spotted the big red button/, 'picked up the big red button'); fault(0, 'mended: the button is only found once', i); } if (/something red|big red button/.test(t)) seen = true; }); }
    // a friend who has "gone quiet again" after the magic doesn't speak again
    { const q = paras.findIndex(t => /went quiet again, until the next adventure/.test(t)); if (q >= 0) { const nm = (paras[q].match(/([A-Z][a-z]+) said one last goodnight in words/) || [])[1];   // V4.86: the quiet line now ends "until the next adventure" (Laurence)
        if (nm) paras.slice(q + 1).forEach((t, k) => { if (new RegExp('said ' + nm + '\\b').test(t)) { paras[q + 1 + k] = t.replace(new RegExp('said ' + nm + '\\b', 'g'), 'said ' + nm + "'s shining eyes"); fault(0, 'mended: after the magic, the friend says it with shining eyes', q + 1 + k); }
            else if (new RegExp(nm + ' said\\b').test(t)) fault(2, 'talks after the magic has gone', q + 1 + k); }); } }
    // Papa holds everyone steady just before the climb, not before there's anything to climb
    { const sp = paras.findIndex(t => /held everybody steady/.test(t)), cl = paras.findIndex(t => /stretched up, up, up|climbed up very carefully|for the third try/i.test(t));
      if (sp >= 0 && cl > sp + 1) { const x = paras.splice(sp, 1)[0]; paras.splice(cl - 1, 0, x); fault(0, 'mended: Papa holds everyone steady just before the climb', cl - 1); } }
    // a find that's already made is acted on, not made again: Papa's bed-moving waits for the sunny spot to be found
    { const bd = paras.findIndex(t => /bed over to the window/.test(t)), ss = paras.findIndex(t => /a sunny spot by the window/.test(t) && !/bed over to the window/.test(t));
      if (bd >= 0 && ss > bd) { const x = paras.splice(bd, 1)[0]; paras.splice(ss, 0, x); fault(0, 'mended: the sunny spot is found before the bed is moved', ss); } }
    { const c1 = paras.findIndex(t => /carried (everyone|everybody|everyone else|[A-Z][a-z]+) (up|on (her|his) back), as easily/.test(t)), c2 = paras.findIndex((t, k) => k > c1 && /"Climb on my back,"/.test(t));
      if (c1 >= 0 && c2 > c1 && paras[c2].length < 260) { paras.splice(c2, 1); fault(0, 'mended: only one carrier on the way', c2); } }
    if (P.problem === 'tries') { const sv = paras.findIndex(t => /for the third try/i.test(t)); paras.forEach((t, k) => { if (sv > k && /this time, they did it!/.test(t)) { paras[k] = t.replace(/So they tried just once more, and this time, they did it!.*$/, '').trim(); fault(0, 'mended: nothing is solved before the third try', k); } });
      for (let k = paras.length - 1; k >= 0; k--) if (!paras[k]) paras.splice(k, 1); }
    if (s.stepText && s.stepText.length > 8) { const st = s.stepText.replace(/^(A|An|The) /, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); let first = -1;
      paras.forEach((t, i) => { if (!new RegExp(st, 'i').test(t)) return; if (first < 0) { first = i; return; }
        const t2 = t.replace(new RegExp('(found|spotted) ' + st, 'i'), 'checked that the way was clear'); if (t2 !== t) { paras[i] = t2; fault(0, 'mended: the clue is only found once', i); } }); }
    REC.twice.forEach(re => { const hits = paras.filter(t => re.test(t)); if (hits.length > 1) fault(2, 'the same thing happens twice', paras.indexOf(hits[1])); });
    // something spotted or found should matter later
    // something spotted from up high, or shown by a guide, should matter later
    const STOPW = /^(little|tiny|soft|golden|big|very|something|shining|glinting|coming|from|with|that|over|there|just|cosy|bright|right|by|the)$/;
    paras.forEach((t, i) => { const m = t.replace(/"[^"]*"/g, '').match(/\b(?:From high above[^.]*?spotted|showing them the way to|leading towards) (?:a |an |the |some )?([^.,!]+)/); if (!m) return;
        const words = m[1].toLowerCase().split(/\s+/).filter(w => w.length > 3 && !STOPW.test(w)).map(w => w.replace(/(es|s)$/, '')), later = paras.slice(i + 1).join(' ');
        if (words.length && !words.some(w => new RegExp('\\b' + w, 'i').test(later))) fault(1, 'found something that never matters', i); });
    // the chosen friend is still there in the second half
    if (P.friend && !/^no /.test(P.friend)) { const nm = String(P.friend).trim(); const half = paras.slice(Math.floor(paras.length / 2)).join(' ');
        if (nm.length > 2 && !half.includes(nm)) fault(3, 'the friend disappears in the second half', paras.length - 1); }
    s.record = faults;
    return faults.reduce((n, f) => n + f.w, 0);
}
/** V3.66: does the grown-up who came along stay in the story? Named at the start, in the middle, near the end and at the goodnight (the extinct rule: no vanishing companion). */
function grownUpStays(s) {
    const pn = s.plan && s.plan.papa; if (!pn) return true; const P = s.paras || [], n = P.length, has = (a, b) => P.slice(Math.max(0, a), Math.max(0, b)).some(p => p.includes(pn));
    const i0 = P.findIndex(p => p.includes(pn)); if (i0 < 0) return false;
    const mid = P.slice(i0 + 1, n - 1), gap = mid.reduce((g, p) => p.includes(pn) ? Object.assign(g, { run: 0 }) : Object.assign(g, { run: g.run + 1, max: Math.max(g.max, g.run + 1) }), { run: 0, max: 0 }).max;
    return has(i0 + 2, n - 4) && has(n - 4, n) && gap <= 2;   // V3.88 (Laurence): named at least every third paragraph, or he stays home
}
function buildStoryChecked(o) {
    let best = null, bf = 1e9;
    for (let i = 0; i < 6; i++) { const s = buildStory(o), f = storyRecord(s) + storyFaults(s) + (grownUpStays(s) ? 0 : 6); if (f < bf) { best = s; bf = f; } if (f === 0) break; }   // V1.26: six tries, with the story record
    if (best && o.papa && !grownUpStays(best)) {   // V3.66: if the grown-up would vanish, they stay at home this time, and still say goodnight
        const pn = best.plan.papa; let b2 = null, f2 = 1e9;
        for (let i = 0; i < 4; i++) { const s = buildStory(Object.assign({}, o, { papa: false })), f = storyRecord(s) + storyFaults(s); if (f < f2) { b2 = s; f2 = f; } if (f === 0) break; }
        if (b2 && pn && !(o.heroes || []).some(h => String(h).startsWith('kid:'))) { b2.plan.papaHome = pn; return b2; }   // V3.95: a storybook hero's grown-up is simply not in the story (Laurence)
        if (b2 && pn) { const P = b2.paras, hero = (b2.plan.heroes || []).join(' and ');
            P.splice(1, 0, `${pn} was staying at home tonight, ready for a goodnight hug when the adventure was over.`);
            { const hug = `${pn} gave ${hero} a big goodnight hug.`, L0 = P.length - 1; let f0 = P[L0]; const k0 = f0.search(/[.!?] [A-Z]/), homeB = P.slice(Math.floor(L0 / 2), L0).some(x => /\b(Back home|Home at last|got home)\b/.test(x)) || !/^Then (they|he|she|the [a-z-]+)\b[^.]*\bhome\b/.test(P[L0 - 1] || ''); if (k0 > 0 && !/asleep|Sweet dreams|Goodnight|closed (his|her|their) eyes/.test(f0.slice(0, k0 + 1))) P[L0] = f0.slice(0, k0 + 2) + hug + ' ' + f0.slice(k0 + 2); else { f0 = f0.replace(/^(Home at last|Back home),? (and )?/, ''); P[L0] = (homeB ? '' : 'Back home, ') + hug + ' ' + cap(f0); } }   // V3.73: after arriving home, before sleep (Muse)
            b2.plan.papaHome = pn; return b2; } }
    return best;
}
function pickPlot(k, want) { if (want === 1 || want === 2) return want === 2; const last = LS.get('plots', {}); const two = last[k] ? last[k] === 1 : Math.random() < .5; last[k] = two ? 2 : 1; LS.set('plots', last); return two; }
function learnedAvoid() { const tot = learnTotals(); return new Set(Object.keys(tot).filter(k => tot[k][0] >= 3 && tot[k][0] >= 2 * tot[k][1])); }
function learnFrom(old, title, paras, changes) {
    if (!old || !old.plan || !Array.isArray(old.plan.learn) || !old.plan.learn.length) return;
    const names = new Set(words4((old.plan.heroes || []).concat(old.plan.friend || [], old.plan.papa || []).join(' ')));
    const now = new Set(words4(title + ' ' + paras.join(' '))), cut = [];
    old.plan.learn.forEach(({ k, t }) => {
        const w = [...new Set(words4(t))].filter(x => !names.has(x)); if (w.length < 4) return;   // too short to tell
        const kept = w.filter(x => now.has(x)).length / w.length;
        const c = learn.me[k] = learn.me[k] || [0, 0];
        if (kept < 0.4) { c[0]++; cut.push(t); if (!learn.sample[k]) learn.sample[k] = t.slice(0, 200); } else if (kept >= 0.6) c[1]++;
    });
    learn.n = (learn.n || 0) + 1; LS.set('learn', learn);
    improvLog.push({ at: Date.now(), feel: feelSummary(imp), adult: storyIsAdult(old), ver: (old.plan && old.plan.ver) || '', impVer: APP_VERSION, title: old.title, orig: old.paras, imp: paras, newTitle: title, changes, cut: cut.length });
    improvLog = improvLog.slice(-30); LS.set('improvLog', improvLog);
}
function learnHtml() {
    const avoid = learnedAvoid(), others = Object.values(learn.others || {}), fresh = improvLog.filter(e => !e.sent).length;
    return `<div class="card" id="learn-card"><h3>🧠 Learning from improvements</h3>
      <p>Each time an AI improves a story, Story Fairy's story engine notices which of its own lines the AI cut. Lines it keeps cutting are left out of new stories, so the engine gets better as you use it.</p>
      <p><b>${learn.n || 0}</b> improved stor${learn.n === 1 ? 'y' : 'ies'} on this phone${others.length ? `, and what ${others.length === 1 ? '1 other phone' : others.length + ' other phones'} learned (${others.map(o => esc(o.name)).join(', ')})` : ''}. ${avoid.size ? `<b>${avoid.size}</b> line${avoid.size > 1 ? 's are' : ' is'} now left out.` : 'Nothing is left out yet.'}</p>
      <button class="btn" onclick="learnShare()">📤 Share what this phone learned</button>
      <button class="btn" onclick="learnAddAsk()">📥 Add what another phone learned</button>
      ${S.devTools === false ? '' : `<button class="btn" onclick="learnForClaude()">📋 Copy improvements for Claude${fresh ? ` (${fresh} new)` : ''}</button>
      <h3 style="margin-top:16px">🧪 Test batch for an AI</h3>
      <p>Story Fairy makes ${BATCH_N} test stories with a spread of different choices, for an AI like Claude to check. Paste them into Claude, then paste Claude's reply back here, and Story Fairy learns from it. Then send the same reply to Claude in the Story Fairy chat, for the bigger fixes.${learn.batches ? ` <b>${learn.batches}</b> batch${learn.batches > 1 ? 'es' : ''} checked so far.` : ''}</p>
      <button class="btn" onclick="testBatch()">📋 Make a test batch, and copy it</button>
      <button class="btn" onclick="testReplyAsk()">📥 Paste the AI's reply</button>`}
      <button class="alt" style="margin-top:6px;border:2px solid var(--line)" onclick="learnReset()">Start learning again</button></div>`;
}
// --- V0.68: test batches. The app makes a spread of stories; an AI marks what it would cut or rewrite; the app learns from the cuts.
const BATCH_N = 20;
function testBatch() {
    const kit = MODES[S.mode].kit, b = (learn.batches || 0) + (learn.made || 0);
    const kids = kidsList().filter(c => c.name.trim()).map(c => 'kid:' + c.id);
    const fl = Object.keys(friendList()).filter(k => !k.startsWith('pal:'));
    const places = Object.keys(kit.places), probs = Object.keys(kit.problems), nk = Object.keys(kit.naughty), ck = Object.keys(kit.conflicts);
    const lengths = ['short', 'medium', 'tiny', 'short', 'medium', 'long'];
    const at = (list, i) => list.length ? list[(i * 7 + b * 13) % list.length] : null;   // a different spread each batch
    const stories = [], keep = choice;
    for (let i = 0; i < BATCH_N; i++) {
        // one child on their own, all of them, or two: in turn
        const heroes = !kids.length ? [] : i % 3 === 0 ? [kids[(i / 3) % kids.length]] : i % 3 === 1 ? kids.slice() : kids.slice(0, 2);
        const o = { heroes, themes: [], place: at(places, i), problem: at(probs, i + 3), length: lengths[(i + b) % lengths.length],
            friend: i % 3 === 1 ? null : at(fl, i + 1), papa: i % 2 === 0, transport: i % 3 === 0 ? 'secret' : null,
            naughty: i % 3 === 2 ? at(nk, i) : 'none', conflict: i % 4 === 1 ? at(ck, i) : 'none', asks: i % 3 === 0, quirk: i % 4 === 2 ? at(Object.keys(kit.quirks || {}), i) : null };
        try { choice = Object.assign({}, o); const s = buildStory(o); stories.push({ n: i + 1, title: s.title, paras: s.paras, learn: (s.plan && s.plan.learn) || [], who: andList(whoList(s)), chose: choseText(o, s) }); } catch (e) { console.log('batch story', e); }
    }
    choice = keep;
    LS.set('testBatch', { at: Date.now(), version: APP_VERSION, stories });
    learn.made = (learn.made || 0) + 1; LS.set('learn', learn);
    const text = reviewText(stories);
    copyText(text, `${stories.length} test stories copied: paste them into Claude`);
    render();
}
// V0.92: what the grown-up chose, so the reviewer can check the story against it
function choseText(o, s) {
    const kit = MODES[S.mode].kit, L = (m, k) => k && m && m[k] ? (m[k].label || k) : '', P = s.plan || {};
    return [L(kit.places, o.place), L(kit.problems, o.problem) + (kit.problems[o.problem] && kit.problems[o.problem].plot2 ? ` (storyline ${P.plot || 1} of 2)` : ''),
        P.friend ? 'friend: ' + P.friend : 'no friend', P.papa ? P.papa + ' comes too' : '', ((tk, pk) => tk === 'secret' ? 'the Secret Way' + pk : tk && kit.transport[tk] ? 'going by ' + (kit.transport[tk].label || tk).toLowerCase() + pk : '')(o.transport || P.transport, !o.transport && P.transport ? ' (picked by the app)' : ''), (o.ending || P.ending) && kit.endingsList[o.ending || P.ending] ? 'ending: ' + kit.endingsList[o.ending || P.ending].label + (o.ending ? '' : ' (picked by the app)') : '',
        o.naughty && o.naughty !== 'none' ? 'naughty one: ' + L(kit.naughty, o.naughty) : '', P.conflict ? 'falling out: ' + L(kit.conflicts, P.conflict) : '',
        P.quirk ? 'quirk: ' + L(kit.quirks, P.quirk) : '', P.strength ? 'strength: ' + L(kit.strengths, P.strength) : '', o.worry && o.worry !== 'none' ? 'worry: ' + L(kit.worries, o.worry) : '', o.asks ? 'questions for the listener' : ''].filter(Boolean).join(', ');
}
// V0.92: the review instructions, with "does it make sense?" first
function reviewText(stories) {
    return `I'm testing a children's bedtime story app called Story Fairy. It builds stories from hand-written pieces chosen by a story engine, so the same sentences come up again and again, and sometimes a piece lands somewhere it doesn't fit. Please check these ${stories.length} stories, so the pieces and the engine can be improved. Each story starts with what the grown-up chose in the app: check the story against those choices too.

What to look for, most important first:
1. SENSE: anything that doesn't make sense, or couldn't happen. For example: something that doesn't belong in that place (birds or rain on the Moon, a boulder in a toyshop); someone speaking or acting before they've been introduced; someone in the story who wasn't chosen, or someone chosen who disappears; a problem that is never solved; a thing or person appearing from nowhere; events in the wrong order; two sentences that contradict each other; a moment that doesn't fit this adventure (like "finding the way" when nobody is going anywhere); the wrong name, he or she, or one or more.
2. CUT: sentences that are pointless, repetitive, or lead nowhere.
3. REWRITE: sentences that are clumsy, unclear, or hard to read aloud. Flag an adverb that only repeats its verb ("whispered quietly", "said kindly" when the words are already kind), and prefer a strong verb an eight-year-old knows (tiptoed, giggled, mumbled). Keep soothing, rhythmic ones like "gently, gently" or "softly, softly": at bedtime they help.

Use exactly this format, one per line, quoting the original sentence word for word:
SENSE [3.4] "the exact original sentence" | what's wrong -> how to fix it
CUT [3.4] "the exact original sentence" | the reason
REWRITE [3.5] "the exact original sentence" -> "your better version" | the reason
[3.4] means story 3, paragraph 4.

To keep it short and useful:
- Leave out sentences that are fine. Don't rewrite whole stories.
- If the same sentence has the same problem in several stories, note it once and add "also in 5, 9, 12".
- No more than 8 notes per story: the most important ones.
- End each story with one line: SCORE 4/5 | the one change that would most improve this story. Use this scale:
  5 = ready to read tonight: makes sense throughout, sounds lovely aloud, nothing to change.
  4 = good, with one or two small slips a child wouldn't notice.
  3 = fine, but a grown-up reading aloud would stumble or wonder (something out of order, out of place, or found twice).
  2 = muddled: things a child would notice and ask about.
  1 = doesn't work: confusing, contradictory, or wrong for bedtime.

After all the stories, add:
BEST BITS: up to 5 moments that work really well, so they are kept.
PATTERNS: the problems you saw again and again, across the stories.
SUGGESTED FIXES: the 10 changes to the pieces or the engine that would help most, most important first.

Things that are deliberate, and should stay:
- The stories are for children aged 3 to 6, read aloud at bedtime by a phone's speech engine or a grown-up. No sentence may end with the word "to", and "Shhh" is never used.
- Family traditions: the Secret Way and its gatekeeper's chant, the big door that everyone pushes, Papa tripping over and being a hero, animals and toys learning to talk, and people changing into fairies, elves, Martians and so on, then back again on the way home.
- Each adventure has a short rhyming refrain that comes three times (at the start, at the hardest moment, and with a happy twist at the end), so children can join in. Please judge whether it sounds good, but don't count it as repetition.
- The goodnight is always the very last line. When the ending is "Happily ever after", that line comes just before the goodnight, on purpose.
- Paragraphs starting with 🤔 are questions for the listener: the reading pauses for an answer.
- A calm, sleepy goodnight ending. British spelling.
- Please don't suggest making the stories longer.

` + stories.map(s => `=== STORY ${s.n}: ${s.title} ===\n(Chosen: ${s.chose || '?'}. In it: ${s.who || 'the children'})\n` + s.paras.map((p, j) => `[${s.n}.${j + 1}] ${p}`).join('\n\n')).join('\n\n') + '\n';
}
function testReplyAsk() {
    const tb = LS.get('testBatch', null); if (!tb) { toast('Make a test batch first'); return; }
    document.getElementById('sheet-in').innerHTML = `<h3>📥 Paste the AI's reply</h3>
      <p>Copy the AI's whole reply to the test batch, and paste it here. Story Fairy learns which of its sentences the AI would cut.</p>
      <textarea id="tb-in" rows="6" style="width:100%" placeholder="Paste the reply here"></textarea>
      <button class="go" style="margin-top:8px" onclick="testReply(document.getElementById('tb-in').value)">Learn from it</button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function testReply(text) {
    const tb = LS.get('testBatch', null); if (!tb || tb.done) { toast(tb ? 'That batch has been learned from already: make a new one' : 'Make a test batch first'); return; }
    // CUT [3.4] "the sentence" | reason   (the sentence may have speech marks of its own, so take everything up to the | )
    const cuts = [...String(text || '').matchAll(/^[\s*\-•]*\**CUT\**\s*\[(\d+)\.(\d+)\]\s*(.+)$/gim)].map(m => ({ n: +m[1], q: m[3].split(/\s+\|\s+|\s+[—–]\s+/)[0].trim().replace(/^["“'‘]|["”'’]$/g, '') })).filter(c => c.q.length >= 8);
    const rewrites = (String(text || '').match(/REWRITE\**\s*\[\d+\.\d+\]/gi) || []).length;
    if (!cuts.length && !rewrites) { toast("That doesn't look like the AI's reply to a test batch"); return; }
    let matched = 0;
    tb.stories.forEach(s => {
        const mine = cuts.filter(c => c.n === s.n);
        s.learn.forEach(({ k, t }) => {
            const w = [...new Set(words4(t))]; if (w.length < 4) return;
            const isCut = mine.some(c => { const q = new Set(words4(c.q)); return t.includes(c.q.slice(0, 30)) || (q.size >= 3 && w.filter(x => q.has(x)).length / Math.min(w.length, q.size) >= 0.7); });
            const c = learn.me[k] = learn.me[k] || [0, 0];
            if (isCut) { c[0]++; matched++; if (!learn.sample[k]) learn.sample[k] = t.slice(0, 200); } else c[1]++;
        });
    });
    tb.done = true; LS.set('testBatch', tb);
    learn.batches = (learn.batches || 0) + 1; LS.set('learn', learn);
    sheetClose(); render();
    sheet('Learned from the reply', `The AI would cut ${cuts.length} sentence${cuts.length === 1 ? '' : 's'} and rewrite ${rewrites}. ${matched} of the cuts matched Story Fairy's own lines, and were counted.<br><br>Now paste the same reply to Claude in the Story Fairy chat, for the rewrites and the bigger fixes. Then make another batch whenever you like.`, 'OK', () => {});
}
const b64e = s => btoa(unescape(encodeURIComponent(s))), b64d = s => decodeURIComponent(escape(atob(s)));
async function learnShare() {
    if (!(learn.n > 0)) { toast('Nothing learned yet: improve a story first'); return; }
    const who = (S.reader || '').trim() || 'a phone';
    const pack = { p: learn.phone, nm: who, n: learn.n, at: Date.now(), c: learn.me };
    const text = `✨ What Story Fairy learned on ${who}'s phone, from ${learn.n} improved stor${learn.n === 1 ? 'y' : 'ies'}.\nTo add it: copy this whole message, then in Story Fairy tap More, then "Add what another phone learned".\nSFL1:${b64e(JSON.stringify(pack))}`;
    try { if (navigator.share) { await navigator.share({ text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    copyText(text, 'Copied: paste it into WhatsApp');
}
function learnAddAsk() {
    document.getElementById('sheet-in').innerHTML = `<h3>📥 Add what another phone learned</h3>
      <p>In WhatsApp, press and hold the message from Story Fairy, tap Copy, then paste it here.</p>
      <textarea id="learn-in" rows="5" style="width:100%" placeholder="Paste the message here"></textarea>
      <button class="go" style="margin-top:8px" onclick="learnAdd(document.getElementById('learn-in').value)">Add it</button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function learnAdd(text) {
    const m = String(text || '').match(/SFL1:([A-Za-z0-9+/=]+)/); let pack = null;
    try { pack = m && JSON.parse(b64d(m[1])); } catch (e) { pack = null; }
    if (!pack || !pack.p || typeof pack.c !== 'object') { toast("That isn't a Story Fairy learning message"); return; }
    if (pack.p === learn.phone) { toast("That's what this phone learned already"); return; }
    learn.others[pack.p] = { name: String(pack.nm || 'another phone').slice(0, 40), n: pack.n || 0, at: pack.at || Date.now(), c: pack.c };   // a newer message from the same phone replaces the older one
    LS.set('learn', learn); sheetClose(); render(); toast(`Added what ${learn.others[pack.p].name}'s phone learned`);
}
function learnForClaude() {
    let list = improvLog.filter(e => !e.sent); const again = !list.length; if (again) list = improvLog.slice(-3);
    if (!list.length) { toast('No improved stories yet'); return; }
    const tot = learnTotals(), top = Object.keys(tot).filter(k => tot[k][0] >= 2).sort((a, b) => tot[b][0] - tot[a][0]).slice(0, 20);
    let out = `Story Fairy improvements for Claude (version ${APP_VERSION}, ${(S.reader || '').trim() || 'this phone'}).\n`;
    if (top.length) out += `\nLINES THE AI KEEPS CUTTING (cut / kept):\n` + top.map(k => `- ${tot[k][0]}/${tot[k][1]} [${k}] ${learn.sample[k] || ''}`).join('\n') + '\n';
    const used = [];
    for (const e of list) {
        const one = `\n=== ${e.title} ===${e.ver ? ' (made with V' + e.ver + ')' : ''}${e.adult ? ' (grown-up)' : ''}${e.feel ? '\nFEEL ASKED FOR: ' + e.feel : ''}\nORIGINAL:\n${e.orig.join('\n\n')}\n\nIMPROVED (${e.newTitle}):\n${e.imp.join('\n\n')}\n${e.changes ? '\nAI CHANGES: ' + e.changes + '\n' : ''}`;
        if (used.length && out.length + one.length > 55000) break;   // a WhatsApp message can't be much longer than this
        out += one; used.push(e);
    }
    used.forEach(e => { e.sent = true; }); LS.set('improvLog', improvLog); render();
    const left = improvLog.filter(e => !e.sent).length;
    copyText(out, `Copied ${used.length} stor${used.length === 1 ? 'y' : 'ies'}${left ? `. ${left} more: paste these first, then tap again` : ''}`);
}
function learnReset() { sheet('Start learning again?', 'Story Fairy forgets what it learned, on this phone and from other phones, and uses all its lines again.', 'Start again', () => { learn = { me: {}, others: {}, sample: {}, n: 0, phone: learn.phone }; improvLog = []; LS.set('learn', learn); LS.set('improvLog', improvLog); render(); toast('Learning started again'); }, true); }

/** V0.66: who's in the story, so the children can see they got who they asked for. */
function whoList(s) {
    const P = s && s.plan; if (!P || !P.heroes || s.kind === 'classic') return [];
    const NA = naughtyAll(), nn = P.naughty && NA[P.naughty] ? (NA[P.naughty].spell ? NA[P.naughty].spell.name : NA[P.naughty].name) : '';
    return [...new Set(P.heroes.concat(P.papa || [], P.friend || [], P.keeper || [], nn || []).filter(Boolean))];
}
/** Is this person still in the words? (After an AI has improved a story, someone may have been left out.) "The Cheeky Magpie" counts if "magpie" is there. */
function stillIn(s, name) {
    const t = (s.title + ' ' + s.paras.join(' ')).toLowerCase(), n = String(name).toLowerCase().replace(/^the /, '');
    return t.includes(n) || t.includes(n.split(' ').pop());
}
function whoLine(s) {
    const who = whoList(s); if (!who.length) return '';
    const inIt = s.edited ? who.filter(n => stillIn(s, n)) : who, out = who.filter(n => !inIt.includes(n));
    return `<div class="wholine">👥 ${esc(andList(inIt))}${out.length ? `<br><span class="leftout">The AI left out ${esc(andList(out))}. If the children want them, customise it again.</span>` : ''}</div>`;
}
/** A story Story Fairy made that hasn't been through an AI yet (classic tales and stories people send are already finished). */
const needsImprove = s => !!s && s.kind !== 'classic' && !s.edited && !s.from && !s.reviewing && !!s.plan;
/** Before recording or sending: a gentle tip, shown once only (Muse: Send should send). */
function improveFirst(s, go) {
    let seen = false; try { seen = localStorage.getItem('sf_improveTip') === '1'; localStorage.setItem('sf_improveTip', '1'); } catch (e) { }
    if (seen || !needsImprove(s)) return go();
    document.getElementById('sheet-in').innerHTML = `<h3>A little tip</h3>
      <p>You can customise a story with an AI first if you like. ${s.voice ? 'You would need to record it again afterwards.' : 'If you do, it is best before you record or send it.'} This tip won't show again.</p>
      <button class="go" onclick="sheetClose();improveGo()">Carry on</button>
      <div class="acts"><button onclick="sheetClose();openImprove()">✨ Customise first</button></div>`;
    window.improveGo = go;
    document.getElementById('sheet').classList.add('show');
}
function idleBar() {
    const m = storyMins(cur.paras);
    return `<div class="in mini"><div class="mt"><b>${cur.voice ? 'Read by ' + esc(cur.voice.by) : 'Read to me'}</b><span>About ${m} minute${m > 1 ? 's' : ''}</span></div>
        <button class="read" id="readbtn" onclick="readFrom(0)" aria-label="${cur.voice ? 'Play ' + esc(cur.voice.by) + "'s reading" : 'Read to me'}">▶</button></div>`;
}
/** While reading (or paused): standard player buttons. */
const playing = () => reading || paused;
function playerBar() {
    const rv = cur && cur.reviewing;
    return `<div class="in mini player">
        ${rv ? '' : `<button onclick="skipPara(-1)" aria-label="Back a part">⏮</button>`}
        <button class="read" onclick="${paused ? 'resumeReading()' : 'pauseReading()'}" aria-label="${paused ? 'Play' : 'Pause'}">${paused ? '▶' : '⏸'}</button>
        <button onclick="stopAll()" aria-label="Stop">⏹</button>
        ${rv ? '' : `<button onclick="skipPara(1)" aria-label="Next part">⏭</button>`}
      </div>`;
}
function updateBar() {
    document.body.classList.toggle('playing', screen === 'story' && playing());   // V3.01
    const b = document.getElementById('bar'); if (!b || screen !== 'story' || !cur) return;
    b.innerHTML = playing() ? playerBar() : cur.reviewing ? reviewBar() : '';
}
function reviewBar() {
    return `<div class="in mini"><button class="read" id="readbtn" onclick="readFrom(0)" aria-label="Play it">▶</button>
        <button class="pill" onclick="approveAsk()" style="${cur.heardToEnd ? 'background:#2f7d5b' : 'opacity:.55'}">✅ Approve</button>
        <button class="pill" onclick="rejectStory()">🗑️ Delete</button></div>`;
}
function readBtnInner() { return (cur && cur.voice ? `<span class="e">▶️</span>${esc(cur.voice.by)}` : '<span class="e">🔊</span>Read to me'); }
function leaveStory() { go(cur && (cur.fromSaved || cur.fromLib) ? 'saved' : cur && cur.kind === 'classic' ? 'classics' : 'build'); }   // a classic goes back to its shelves (under Stories)
function newStory() {
    if (cur.kind === 'classic') return go('classics');
    if (limitReached()) return go('limit');
    cur = buildStoryChecked(cur.choice || choice); countStory(); remember(cur); go('story');
}
function applyFont() { const s = document.getElementById('story'); if (s) s.style.fontSize = S.fontSize + 'px'; }
function fontStep(d) { S.fontSize = Math.max(16, Math.min(34, S.fontSize + d)); saveSettings(); applyFont(); const e = document.getElementById('tsz-demo'); if (e) e.style.fontSize = S.fontSize + 'px'; }
function keepStory(st, extra) {
    const was = saved.find(x => x.id === st.id), h = Object.assign({}, st.hist, was && was.hist);   // V1.22: the history carries on
    if (!h.made) h.made = st.time || Date.now(); if (!h.saved) h.saved = was && was.time || Date.now();
    const s = Object.assign({ hist: h,  id: st.id, title: st.title, emoji: st.emoji, paras: st.paras, kind: st.kind, from: st.from || '', cid: st.cid || null, child: st.child !== undefined ? st.child : (child() ? child().id : null), time: Date.now(), folder: (saved.find(x => x.id === st.id) || {}).folder || 'f_main', plan: st.plan || (was && was.plan), stepText: st.stepText || (was && was.stepText) }, extra || {});   // V3.40: the plan and goal travel with the story, for the fact sheet
    saved = [s].concat(saved.filter(x => x.id !== s.id)); LS.set('saved', saved); bkLog('Story saved', '', '', s.title, '', s.voice ? 'with ' + s.voice.by + "'s recording" : ''); bkCopySoon(); return s;
}
/** Save the open story: choose which folder it goes in. */
function saveInto() {
    folderSetup();
    const put = fid => { const s = keepStory(cur, { plan: cur.plan, segs: cur.segs, choice: cur.choice, folder: fid }); s.folder = fid; LS.set('saved', saved);
        cur = Object.assign({}, cur, { fromSaved: true }); sheetClose(); render(); toast('Saved in ' + folders.find(f => f.id === fid).name); };
    window.__saveTo = put;
    if (folders.length === 1) return put(folders[0].id);
    document.getElementById('sheet-in').innerHTML = `<h3>Save into which folder?</h3>
      ${folders.map(f => `<button class="row" style="margin:6px 0" onclick="__saveTo('${f.id}')"><span class="e">📁</span><span><b>${esc(f.name)}</b></span></button>`).join('')}
      <button class="btn wide" onclick="askText('New folder','','',n=>{const f={id:newId('f'),name:n,words:[]};folders.push(f);LS.set('folders',folders);__saveTo(f.id);})">➕ A new folder</button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
// V1.15: the Story screen's buttons
function savedInfo() {
    const s = saved.find(x => x.id === cur.id), f = s && folders.find(x => x.id === s.folder);
    document.getElementById('sheet-in').innerHTML = `<h3>✅ Saved</h3><p>This story is in ${f ? 'the <b>' + esc(f.name) + '</b> folder in ' : ''}<b>Stories</b>, so you can find it again any time.</p>
      <div class="acts stick"><button onclick="sheetClose()">OK</button><button class="red" onclick="sheetClose();toggleSave()">Remove it</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function sendFromStory() {
    if (!cur) return;
    if (!saved.some(s => s.id === cur.id)) { keepStory(cur); toast('Saved in Stories ❤️'); render(); }
    sendStory(cur.id);
}
function toggleSave() {
    if (!saved.some(s => s.id === cur.id)) return saveInto();
    if (false) {   // (old)
        if (folders.length) { document.getElementById('sheet-in').innerHTML = `<h3>❤️ Saved in My Stories</h3><p>Put it in a folder too?</p>
            ${folders.map(f => `<button class="row" style="margin:6px 0" onclick="sheetClose();const sid=cur.id;noPin(()=>{go('story');moveTo(sid,'${f.id}')},'Type your PIN to put it in the folder')"><span class="e">📁</span><span><b>${esc(f.name)}</b></span></button>`).join('')}
            <div class="acts"><button onclick="sheetClose()">No thanks</button></div>`; document.getElementById('sheet').classList.add('show'); }
        else toast('Saved in My Stories');
        return;
    }
    const i = saved.findIndex(s => s.id === cur.id);
    if (i >= 0) {
        if (saved[i].voice) return askRemoveSaved(cur.id);
        saved.splice(i, 1); LS.set('saved', saved); toast('Removed from My Stories');
    } else { keepStory(cur); toast('Saved in My Stories ❤️'); }
    render();
}
/** The Classic Tales on the shelf: not turned off, and not waiting for their date (A. A. Milne: 1 January 2027). */
function classicsOn() {
    const now = window.__now || Date.now();
    return MODES[S.mode].classics.filter(c => !hidden.classics.includes(c.id) && (!c.after || now >= new Date(c.after + 'T00:00:00').getTime()));
}
/** The shelf, in groups: fairy tales and fables, then each author. */
function classicRowsHtml() {
    const list = classicsOn(), shelves = [];
    list.forEach(c => { const s = c.shelf || 'Fairy tales and fables'; if (!shelves.includes(s)) shelves.push(s); });
    return shelves.map(s => `<p class="subhead">${esc(s)}</p>` + list.filter(c => (c.shelf || 'Fairy tales and fables') === s)
        .map(c => `<button class="row" onclick="openClassic('${c.id}')"><span class="e">${c.emoji}</span><span><b>${esc(c.title)}</b><span>${esc(c.from)} · about ${storyMins(c.paras)} minutes</span></span></button>`).join('')).join('');
}
function classicsHtml() {
    return `<div class="top"><button class="back" onclick="go('saved')" aria-label="Back">←</button><h1>Classic Tales</h1></div>
      ${classicRowsHtml()}
      <p style="text-align:center;color:var(--soft);font-size:15px;margin-top:16px">Old stories, gently retold for bedtime.</p>`;
}
function openClassic(id) {
    if (limitReached()) return go('limit');
    const c = classicsOn().find(x => x.id === id); if (!c) return;
    cur = { id: newId('c'), cid: c.id, kind: 'classic', title: c.title, emoji: c.emoji, from: c.from, paras: c.paras.slice(), child: child() ? child().id : null };
    countStory(); remember(cur); go('story');
}
const myStories = () => saved.filter(s => !s.pending && (!s.child || !activeIds.length || activeIds.includes(s.child)));
const pendingStories = () => saved.filter(s => s.pending);
let folders = LS.get('folders', []), libFolder = null, libSort = LS.get('libSort', 'new'), libSel = null;   // libSel: ids ticked for export
/** A short line of the choices behind a story, like the details of a find. */
function choicesLine(s) {
    if (s.kind === 'classic') return 'Classic Tale' + (s.from ? ' · ' + s.from : '');
    const p = s.plan; if (!p) return s.from || '';
    const kit = MODES[S.mode].kit, lab = (o, k) => k && o && o[k] ? o[k].label : '';
    return [lab(kit.places, p.place), p.transport ? lab(kit.transport, p.transport) : '', lab(kit.problems, p.problem), andList((p.heroes || []).concat(p.friend ? [p.friend] : []))].filter(Boolean).join(' · ');
}
function sortList(list) {
    const l = list.slice();
    if (libSort === 'title') l.sort((a, b) => a.title.localeCompare(b.title));
    else if (libSort === 'stars') l.sort((a, b) => (b.stars || 0) - (a.stars || 0) || (b.fav ? 1 : 0) - (a.fav ? 1 : 0) || b.time - a.time);
    else l.sort((a, b) => (b.changed || b.time) - (a.changed || a.time));
    return l;
}
function rowsHtml(list, from) {
    const recent = from === 'recent';
    return list.map(s => { const sel = libSel && libSel.includes(s.id);
        const open = !recent && !libSel && libOpen === s.id;
        return `<div class="sitem ${open ? 'open' : ''}"><div class="srow ${sel ? 'sel' : ''}">
        ${libSel ? `<button class="tickbox" onclick="libTick('${s.id}')" aria-label="Choose">${sel ? '✓' : ''}</button>` : ''}
        <button class="thumb" onclick="${libSel ? `libTick('${s.id}')` : `openSaved('${s.id}')`}">${s.pic ? `<img data-pic="${s.id}" alt="">` : `<span>${esc(s.emoji || '📖')}</span>`}</button>
        <button class="sinfo" onclick="${libSel ? `libTick('${s.id}')` : `openSaved('${s.id}')`}"><b>${esc(s.title)}</b><span class="sch">${esc(choicesLine(s))}</span>
          <span class="smeta">${s.voice ? '🎙️ ' + esc(s.voice.by) + ' · ' : ''}${s.edited ? '✏️ · ' : ''}${whenText(s.changed || s.time)}</span></button>
        ${recent ? `<div class="sact"><button class="btn" style="margin:0;padding:8px 10px;font-size:14px" onclick="cur=Object.assign({},recentFull.find(x=>x.id==='${s.id}'));saveInto()">Save</button><button class="more3" onclick="storyHold('${s.id}')" aria-label="More">⋯</button></div>` : libSel ? '' : `<div class="sact"><button class="fav" onclick="setFav('${s.id}')" aria-label="Favourite">${s.fav ? '❤️' : '🤍'}</button>
          <div class="stars">${[1, 2, 3, 4, 5].map(n => `<button class="${(s.stars || 0) >= n ? 'on' : ''}" onclick="setStars('${s.id}',${n})" aria-label="${n} stars">★</button>`).join('')}</div>
          <button class="more3" onclick="libOpen=libOpen==='${s.id}'?null:'${s.id}';render()" aria-label="${open ? 'Contract' : 'Expand'}">${open ? '▾' : '▸'}</button></div>`}
      </div>${open ? expandHtml(s) : ''}</div>`; }).join('');
}
let libOpen = null;   // the story expanded in the list
function choicesFull(s) {
    if (s.kind === 'classic') return [['Classic Tale', s.from || '']];
    const p = s.plan; if (!p) return [['Made from', s.from || 'a story file']];
    const kit = MODES[S.mode].kit, lab = (o, k) => k && o && o[k] ? o[k].label : '', hs = p.heroes || [];
    const NA = naughtyAll();
    return [['Who', andList(hs)], ['Friend', p.friend || ''], ['Where', lab(kit.places, p.place)], ['Getting there', p.transport ? lab(kit.transport, p.transport) : 'No journey'],
        ['Adventure', lab(kit.problems, p.problem)], ['Naughty one', p.naughty ? lab(NA, p.naughty) : 'Nobody'], ['Conflict', p.conflict ? lab(kit.conflicts, p.conflict) : 'None'],
        ['Theme', (p.themes || []).map(k => lab(kit.themes, k)).join(', ') || 'None'],
        ['Special power', (p.powers || []).map(q => lab(kit.powers, q.key) + (q.who != null && hs[q.who] ? ` (${hs[q.who]})` : '')).join(', ') || 'None'],
        ['To grow through', p.worry ? lab(kit.worries, p.worry.key) + (p.worry.who != null && hs[p.worry.who] ? ` (${hs[p.worry.who]})` : '') : 'None'],
        ['Season or special day', p.season ? lab(kit.seasons, p.season) : ''], ['Magic object', p.object ? lab(kit.objects, p.object) : ''], ['Ending', lab(kit.endingsList, p.ending)], ['Join-in line', p.join || ''], ['Way of telling', p.tell ? lab(kit.tellings, p.tell) : ''], ['Questions', p.asks ? 'Yes' : ''], ['Reading time', s.paras && s.paras.length ? 'About ' + Math.max(2, Math.round(s.paras.join(' ').split(/\s+/).length / 130)) + ' minutes' : ''], ['Helper', p.helper || '']].filter(r => r[1]);
}
function expandHtml(s) {
    const pics = (s.pic ? [{ k: s.id + '|pic', t: s.pic, cover: true }] : []).concat((s.morePics || []).map(p => Object.assign({}, p)));
    const canRemake = s.kind !== 'classic' && s.plan && s.choice;
    return `<div class="sexp">
      <label class="lab2">Title</label><input class="inp" maxlength="100" value="${esc(s.title)}" onchange="setTitle('${s.id}',this.value)">
      <label class="lab2">How it was made</label>
      <div class="chtable">${choicesFull(s).map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
      ${s.edited ? `<p class="hint">✏️ The words were changed after it was made (customised or edited).</p>` : ''}
      ${canRemake ? `<button class="btn wide" onclick="startRemake('${s.id}')">✏️ Change the choices</button>` : ''}
      <label class="lab2">Pictures${pics.length ? ` (${pics.length})` : ''}</label>
      <div class="picstrip">${pics.map(p => `<button onclick="picMenu('${s.id}','${p.k}')">${p.cover ? '<i>Cover</i>' : ''}<img data-pk="${p.k}" data-v="${p.t}" alt=""></button>`).join('')}
        <button class="addpic" onclick="addPicFor('${s.id}','choose')">📷<span>Choose</span></button><button class="addpic" onclick="addPicFor('${s.id}','paste')">📋<span>Paste</span></button></div>
      <p class="hint" style="margin-top:2px">${pics.length > 1 ? 'The cover shows first; the others appear through the story as it is read.' : 'The first picture is the cover. More pictures appear through the story as it is read.'}</p>
      <label class="lab2">Notes</label><textarea class="inp" rows="2" maxlength="600" placeholder="Your own notes, for example: the girls loved the tunnel bit" onchange="setNotes('${s.id}',this.value)">${esc(s.notes || '')}</textarea>
      <label class="lab2">History</label>
      <div class="chtable">${historyRows(s).map(([k, v]) => `<div><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>
      <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" style="flex:1;margin:0" onclick="openSaved('${s.id}')">📖 Open</button><button class="btn" style="flex:1;margin:0" onclick="moveAsk('${s.id}')">📁 Move</button><button class="btn red" style="flex:1;margin:0" onclick="askRemoveSaved('${s.id}')">🗑️ Delete</button></div>
      ${(s.segs || []).length || s.kind === 'classic' ? `<button class="small" style="margin-top:10px" onclick="hideStory('${s.id}')">👎 ${s.kind === 'classic' ? 'Take off the Classic Tales shelf' : "Don't use these story pieces again"}</button>` : ''}
    </div>`;
}
function setNotes(id, v) { const s = saved.find(x => x.id === id); if (!s) return; s.notes = String(v).replace(/[<>]/g, '').slice(0, 600); touched(s); }
async function setTitle(id, v) {
    const s = saved.find(x => x.id === id); const t = String(v || '').replace(/[<>{}]/g, '').trim(); if (!s || !t || t === s.title) return;
    s.title = t; s.changed = Date.now(); let note = '';
    if (s.voice && s.voice.parts.includes(-1)) { s.voice.parts = s.voice.parts.filter(k => k !== -1); await audioDel(id + '|-1'); note = ' The recording of the old title was removed.'; }
    LS.set('saved', saved); if (cur && cur.id === id) cur = Object.assign({}, cur, { title: t, voice: s.voice }); render(); toast('Title changed.' + note);
}
// --- remaking a story with changed choices: a new version (keeps the old one), or replace it ---
let remakeFrom = null;
/** V0.85: the choices a story was made with, including everything the app picked: so changing one thing keeps the rest. */
function choiceFromStory(s) {
    const p = s.plan, c = Object.assign({ heroes: [], themes: [] }, JSON.parse(JSON.stringify(s.choice || {})));
    c.place = c.place || p.place; c.problem = c.problem || p.problem; c.transport = c.transport || p.transport || 'none';
    c.naughty = c.naughty && c.naughty !== 'none' ? c.naughty : (p.naughty || 'none'); c.conflict = c.conflict && c.conflict !== 'none' ? c.conflict : (p.conflict || 'none');
    c.ending = c.ending || p.ending; c.season = c.season || p.season || null; c.object = c.object || p.object || null; c.tell = c.tell || p.tell || null; c.asks = c.asks != null ? c.asks : !!p.asks; c.themes = c.themes && c.themes.length ? c.themes : (p.themes || []); c.length = c.length || 'medium';
    choice = c; if (!choice.friend) { const fl = friendList(); choice.friend = Object.keys(fl).find(k => fl[k].name === p.friend) || null; }
    if (choice.papa == null) choice.papa = !!p.papa;
    return choice;
}
function startRemake(id) {
    const s = saved.find(x => x.id === id); if (!s || !s.plan) return;
    choiceFromStory(s);
    remakeFrom = id; makeStep = makePart = 0; go('build');
}
function remakeCancel() { const id = remakeFrom; remakeFrom = null; libFolder = (saved.find(s => s.id === id) || {}).folder || null; libOpen = id; go('saved'); }
function remakeAsk() {   // always ask: keep the old one, or replace it
    const old = saved.find(s => s.id === remakeFrom); if (!old) return remakeNew();
    const warn = [old.voice ? `${esc(old.voice.by)}'s recording will be deleted` : '', old.edited ? 'the customised words and edits will be lost' : '', old.pic ? 'the pictures are kept' : ''].filter(Boolean);
    document.getElementById('sheet-in').innerHTML = `<h3>✨ New choices for "${esc(old.title)}"</h3><p>What would you like to do with the old story?</p>
      <button class="row" style="margin:6px 0" onclick="sheetClose();remakeNew()"><span class="e">📚</span><span><b>Keep it, and make a new version</b><span>Both stories will be in "${esc((folders.find(f => f.id === old.folder) || {}).name || 'My Stories')}"</span></span></button>
      <button class="row" style="margin:6px 0" onclick="sheetClose();remakeReplace()"><span class="e">🔁</span><span><b>Replace the old story</b><span>The old words are gone for good${warn.length ? ': ' + warn.join(', ') : ''}</span></span></button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function remakeNew() {
    const old = saved.find(s => s.id === remakeFrom); if (!old) { remakeFrom = null; return tellStory(); }
    if (limitReached()) return go('limit');
    const st = buildStoryChecked(choice); countStory();
    const s = keepStory(st, { plan: st.plan, segs: st.segs, choice: st.choice, folder: old.folder });
    remakeFrom = null; cur = Object.assign({}, s, { fromSaved: true }); remember(cur); go('story');
    toast('New version saved in ' + ((folders.find(f => f.id === old.folder) || {}).name || 'the folder') + '. The old one is kept too.');
}
function remakeReplace() {
    const old = saved.find(s => s.id === remakeFrom); if (!old) return;
    const warn = [old.voice ? `<b>${esc(old.voice.by)}'s recording will be deleted</b>, because the words will be different.` : '',
        old.edited ? '<b>The customised words and edits will be lost.</b>' : '', old.pic ? 'The pictures are kept, but they may not match the new story.' : ''].filter(Boolean).join('<br>');
    sheet(`Replace "${esc(old.title)}"?`, `The story will be written again with the new choices. The old words can't be got back.${warn ? '<br><br>' + warn : ''}<br><br>To keep the old one, choose "Make a new version" instead.`, 'Replace it', async () => {
        const st = buildStoryChecked(choice); countStory();
        if (old.voice) { for (const k of old.voice.parts) await audioDel(old.id + '|' + k); delete old.voice; }
        Object.assign(old, { title: st.title, emoji: st.emoji, paras: st.paras, plan: st.plan, segs: st.segs, choice: st.choice, edited: false, changed: Date.now() });
        old.hist = Object.assign({}, old.hist, { remade: Date.now() }); delete old.hist.improved; delete old.hist.edited; delete old.hist.recorded;
        LS.set('saved', saved); remakeFrom = null; cur = Object.assign({}, old, { fromSaved: true }); remember(cur); go('story'); toast('Story replaced');
    }, true);
}
function whenText(t) { const d = new Date(t || Date.now()); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }); }
function touched(s) { if (s) { s.changed = Date.now(); LS.set('saved', saved); } }
// V1.22: each saved story keeps its own history: made, saved, improved, edited, read, recorded, sent, received; "backed up" comes from the last backup
function stamp(s, key, v) { if (!s) return; s.hist = Object.assign({}, s.hist, { [key]: v === undefined ? Date.now() : v }); LS.set('saved', saved); }
function niceWhen(t) {
    const d = new Date(t), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day(now) - day(d)) / 86400000), hm = d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    if (diff === 0) return 'Today ' + hm;
    if (diff === 1) return 'Yesterday ' + hm;
    if (d.getFullYear() === now.getFullYear()) return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '') + ', ' + hm;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
const niceWhenIn = t => niceWhen(t).replace(/^(Today|Yesterday)/, m => m.toLowerCase());   // inside a sentence: "last today 19:42"
const timesText = n => n === 1 ? 'once' : n === 2 ? 'twice' : n + ' times';
function historyRows(s) {
    const h = s.hist || {}, rows = [], savedAt = h.saved || s.time;
    if (h.received) rows.push(['Received', (h.received.from ? 'from ' + h.received.from + ', ' : '') + niceWhenIn(h.received.at)]);
    else if (h.made && savedAt && Math.abs(savedAt - h.made) > 5 * 60000) rows.push(['Created', niceWhen(h.made)]);
    if (savedAt && !s.pending) rows.push(['Saved', niceWhen(savedAt)]);
    if (h.remade) rows.push(['Choices changed', niceWhen(h.remade)]);
    if (h.improved) rows.push(['Customised', niceWhen(h.improved)]);
    if (h.edited) rows.push(['Edited', niceWhen(h.edited)]);
    if (s.edited && !h.improved && !h.edited) rows.push(['Customised or edited', 'Yes (before dates were kept)']);
    if (s.voice) rows.push(['Recorded', 'by ' + s.voice.by + (h.recorded ? ', ' + niceWhenIn(h.recorded) : '')]);
    if (h.read) rows.push(['Read', `${timesText(h.read.n)}, last ${niceWhenIn(h.read.at)}${h.read.how ? ' (' + h.read.how + ')' : ''}`]);
    if (h.sent) rows.push(['Sent', `${h.sent.how}, ${niceWhenIn(h.sent.at)}${h.sent.n > 1 ? ' (' + timesText(h.sent.n) + ')' : ''}`]);
    const lb = LS.get('lastBackup', 0), last = Math.max(savedAt || 0, h.improved || 0, h.edited || 0, h.remade || 0, h.recorded || 0, h.received ? h.received.at : 0, s.changed || 0);
    rows.push(['Backed up', !lb ? 'Not yet' : lb >= last ? '✓ ' + niceWhen(lb) : 'Not since it was changed']);
    return rows;
}
function countRead(c) {   // counted once most of the story has been read, so a quick test doesn't count
    const s = saved.find(x => x.id === c.id && !x.pending); if (!s) return;
    const old = (s.hist || {}).read || {}, rec = s.voice && s.voice.parts.length > s.paras.length / 2;
    stamp(s, 'read', { n: (old.n || 0) + 1, at: Date.now(), how: rec ? 'read by ' + s.voice.by : 'phone voice' });
}
function markSent(id, how) { const s = saved.find(x => x.id === id); if (!s) return; const old = (s.hist || {}).sent || {}; stamp(s, 'sent', { n: (old.n || 0) + 1, at: Date.now(), how }); }
const cleanHist = h => {   // for stories coming in from a file
    if (!h || typeof h !== 'object') return undefined; const o = {}, num = v => +v > 0 ? +v : 0, str = (v, n) => String(v || '').slice(0, n);
    ['made', 'saved', 'improved', 'edited', 'remade', 'recorded'].forEach(k => { if (num(h[k])) o[k] = num(h[k]); });
    ['read', 'sent'].forEach(k => { if (h[k] && num(h[k].at)) o[k] = { at: num(h[k].at), n: Math.max(1, Math.min(9999, +h[k].n || 1)), how: str(h[k].how, 40) }; });
    if (h.received && num(h.received.at)) o.received = { at: num(h.received.at), from: str(h.received.from, 30) };
    return o;
};
function setFav(id) { const s = saved.find(x => x.id === id); if (!s) return; s.fav = !s.fav; LS.set('saved', saved); render(); }
function setStars(id, n) { const s = saved.find(x => x.id === id); if (!s) return; s.stars = s.stars === n ? 0 : n; LS.set('saved', saved); render(); }
function libTick(id) { libSel = libSel.includes(id) ? libSel.filter(x => x !== id) : libSel.concat(id); render(); }
function setSort(k) { libSort = k; LS.set('libSort', k); render(); }   // folders: [{ id, name, words }] ('words' for searching later)
const isSaved = id => saved.some(s => s.id === id && !s.pending);
const inFolder = f => f === 'recent' ? recentFull.filter(r => !isSaved(r.id)) : f === 'fav' ? saved.filter(s => !s.pending && s.fav) : saved.filter(s => !s.pending && s.folder === f);
function folderSetup() {   // there's always a "My Stories" folder, and every saved story is in a folder
    if (!folders.some(f => f.id === 'f_main')) { folders.unshift({ id: 'f_main', name: 'My Stories', words: [] }); LS.set('folders', folders); }
    let ch = false; saved.forEach(s => { if (!s.pending && !folders.some(f => f.id === s.folder)) { s.folder = 'f_main'; ch = true; } }); if (ch) LS.set('saved', saved);
}
function shelfHtml(list, from) {
    return `<div class="shelf">${list.map(s => `<div class="book"><button class="cover" onclick="openSaved('${s.id}')" oncontextmenu="event.preventDefault();storyHold('${s.id}')">${s.pic ? `<img data-pic="${s.id}" alt="">` : `<span class="e">${s.voice ? '🎙️' : esc(s.emoji || '📖')}</span>`}</button>
          <button class="bt" onclick="openSaved('${s.id}')" oncontextmenu="event.preventDefault();storyHold('${s.id}')"><b>${esc(s.title)}</b><span>${s.voice ? '🎙️ ' + esc(s.voice.by) : new Date(s.time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span></button>
          ${from === 'recent' || !saved.some(x => x.id === s.id) ? '' : `<button class="x" onclick="storyHold('${s.id}')" aria-label="More">⋯</button>`}</div>`).join('')}</div>`;
}
// ---------------------------------------------------------------------
// V0.63: search the saved stories: titles, the choices they were made from, the words, notes, and who read them.
// Every word typed must match somewhere (so "Japan Spike" finds stories with both).
// ---------------------------------------------------------------------
let libQuery = '';
const normText = t => String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, "'");
function storySearchText(s) {
    const kit = MODES[S.mode].kit, p = s.plan || {}, lab = (o, k) => (k && o && o[k] ? o[k].label : '');
    const bits = [s.title, (s.paras || []).join(' '), s.notes, s.from, s.voice && s.voice.by, (folders.find(f => f.id === s.folder) || {}).name, s.kind === 'classic' ? 'classic tale' : ''];
    if (s.plan) bits.push((p.heroes || []).join(' '), p.friend, p.helper, p.land && p.land.place, lab(kit.places, p.place), lab(kit.problems, p.problem), lab(kit.transport, p.transport),
        p.naughty && lab(naughtyAll(), p.naughty), lab(kit.conflicts, p.conflict), lab(kit.endingsList, p.ending), lab(kit.seasons, p.season), lab(kit.objects, p.object), lab(kit.tellings, p.tell),
        (p.themes || []).map(k => lab(kit.themes, k)).join(' '), p.worry && lab(kit.worries, p.worry.key), p.join, (p.powers || []).map(q => lab(kit.powers, q.key)).join(' '));
    if (s.voice) bits.push('recorded recording voice');
    if (s.fav) bits.push('favourite');
    return normText(bits.filter(Boolean).join(' '));
}
function searchList(q) {
    const words = normText(q).split(/\s+/).filter(Boolean); if (!words.length) return [];
    return sortList(saved.filter(s => !s.pending && (t => words.every(w => t.includes(w)))(storySearchText(s))));
}
function searchResultsHtml() {
    if (!libQuery.trim()) return '';
    const list = searchList(libQuery);
    return list.length ? `<p class="hint" style="margin:8px 0">${list.length} stor${list.length === 1 ? 'y' : 'ies'} found</p>${rowsHtml(list, 'search')}`
        : `<div class="empty" style="margin:10px 0"><span class="e">🔍</span>No stories found for "${esc(libQuery.trim())}".</div>`;
}
function libSearch(v) { libQuery = String(v).slice(0, 60); const r = document.getElementById('lib-res'); if (r) r.innerHTML = searchResultsHtml(); fillPics && fillPics(); }
function savedHtml() {
    folderSetup();
    const ls = listeners(), ts = tonightStories();
    const tonightHtml = ts.map(({ s, kids }) => `<button class="big tonight" onclick="openSaved('${s.id}', true)">${s.pic ? `<img class="tpic" data-pic="${s.id}" alt="">` : '<span class="e">🎙️</span>'}<span><b>Tonight's story${ls.length > 1 && kids.length < ls.length ? ' for ' + esc(andList(kids)) : ''}</b><span>${esc(s.title)}${s.voice ? ', read by ' + esc(s.voice.by) : ''}</span></span></button>`).join('');
    if (libFolder) {
        const f = libFolder === 'recent' ? { name: 'Recently heard' } : libFolder === 'fav' ? { name: 'Favourites' } : folders.find(x => x.id === libFolder);
        if (!f) { libFolder = null; return savedHtml(); }
        const list = libFolder === 'recent' ? inFolder('recent') : sortList(inFolder(libFolder)), own = libFolder !== 'recent' && libFolder !== 'fav', icon = libFolder === 'recent' ? '🕘' : libFolder === 'fav' ? '❤️' : '📁';
        return `<div class="top"><button class="back" onclick="libFolder=null;libSel=null;render()" aria-label="Back">←</button><h1>${icon} ${esc(f.name)}</h1></div>
          ${libFolder === 'recent' ? `<p class="hint">Stories you've heard but not saved. Only the last 5 are kept, so <b>save a story</b> to keep it.</p>` : `
          <div class="sortbar">${libSel ? `<b>${libSel.length} chosen</b><button class="btn" onclick="libSel=list2ids();render()">All</button><button class="btn" onclick="libSel=null;render()">Cancel</button>`
            : `Sort: ${[['new', 'Latest'], ['title', 'A to Z'], ['stars', 'Stars']].map(([k, l]) => `<button class="${libSort === k ? 'on' : ''}" onclick="setSort('${k}')">${l}</button>`).join('')}${list.length ? `<button class="selb" onclick="libSel=[];render()">Select</button>` : ''}`}</div>`}
          ${list.length ? rowsHtml(list, libFolder) : `<div class="empty"><span class="e">${icon}</span>${libFolder === 'recent' ? 'Nothing here: every story you’ve heard is saved.' : libFolder === 'fav' ? 'No favourites yet. Tap 🤍 on a story to make it a favourite.' : 'Nothing in this folder yet.'}</div>`}
          ${libSel ? `<div class="selbar"><span>${libSel.length ? `${libSel.length} chosen` : 'Tick the stories you want'}</span>
            <button ${libSel.length ? '' : 'disabled'} onclick="exportStories(libSel)">📤<b>Export</b></button><button ${libSel.length ? '' : 'disabled'} onclick="moveMany(libSel)">📁<b>Move</b></button><button class="del" ${libSel.length ? '' : 'disabled'} onclick="deleteMany(libSel)">🗑️<b>Delete</b></button></div>` : ''}
          ${own && !libSel ? `<div style="display:flex;gap:8px;margin-top:18px"><button class="btn" style="flex:1" onclick="folderRename('${f.id}')">Rename folder</button>${f.id === 'f_main' ? '' : `<button class="btn red" style="flex:1" onclick="folderDelete('${f.id}')">Delete folder</button>`}</div>` : ''}`;
    }
    window.list2ids = () => (libFolder === 'recent' ? [] : inFolder(libFolder).map(s => s.id));
    const tile = (id, icon, name, n) => `<button class="folder" onclick="libFolder='${id}';render();window.scrollTo(0,0)"><span class="e">${icon}</span><span><b>${esc(name)}</b><span>${n} stor${n === 1 ? 'y' : 'ies'}</span></span></button>`;
    return `<div class="top"><h1>Stories</h1></div>${bkBannerHtml()}${tonightHtml}
      <button class="big" style="margin-bottom:14px" onclick="go('classics')"><span class="e">📖</span><span><b>Classic Tales</b><span>Fairy tales, fables and Beatrix Potter, retold for bedtime</span></span></button>
      ${saved.some(s => !s.pending) ? `<div class="libsearch"><input class="inp" id="lib-q" type="search" autocomplete="off" placeholder="🔍 Search your stories" value="${esc(libQuery)}" oninput="libSearch(this.value)">
        ${libQuery ? `<button class="small" onclick="libQuery='';render()">Clear</button>` : ''}</div>
      <div id="lib-res">${searchResultsHtml()}</div>` : ''}
      <div class="folders">${tile('recent', '🕘', 'Recently heard', inFolder('recent').length)}${tile('fav', '❤️', 'Favourites', inFolder('fav').length)}${folders.map(f => tile(f.id, '📁', f.name, inFolder(f.id).length)).join('')}
        <button class="folder add" onclick="folderNew()"><span class="e">➕</span><span><b>New folder</b></span></button></div>
      ${saved.some(s => s.voice) && (backupAge() === null || backupAge() > 14) ? `<button class="btn wide" style="margin-top:18px" onclick="backupNow()">💾 ${backupAge() === null ? 'Your recordings have never been backed up: back up now' : 'Not backed up for ' + backupAge() + ' days: back up now'}</button>` : ''}
      `;
}
// ---------------------------------------------------------------------
// V0.35: Export and Import stories (some stories, with recordings and pictures). Import adds; it never replaces.
// ---------------------------------------------------------------------
function moveMany(ids) {
    document.getElementById('sheet-in').innerHTML = `<h3>Move ${ids.length} stor${ids.length === 1 ? 'y' : 'ies'} to...</h3>
      ${folders.map(f => `<button class="row" style="margin:6px 0" onclick="moveManyTo('${f.id}')"><span class="e">📁</span><span><b>${esc(f.name)}</b></span></button>`).join('')}
      <button class="btn wide" onclick="sheetClose();askText('New folder','','',n=>{const f={id:newId('f'),name:n,words:[]};folders.push(f);LS.set('folders',folders);moveManyTo(f.id);})">➕ A new folder</button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function moveManyTo(fid) { (libSel || []).forEach(id => { const s = saved.find(x => x.id === id); if (s) s.folder = fid; }); LS.set('saved', saved); const n = (libSel || []).length; libSel = null; sheetClose(); render(); toast(`Moved ${n} to ${(folders.find(f => f.id === fid) || {}).name}`); }
function deleteMany(ids) {
    const list = saved.filter(s => ids.includes(s.id)), rec = list.filter(s => s.voice);
    sheet(`Delete ${list.length} stor${list.length === 1 ? 'y' : 'ies'}?`, rec.length ? `<b>${rec.length === 1 ? 'One of them has a recording' : rec.length + ' of them have recordings'}, which will be deleted too.</b> They can't be got back unless you've made a backup (More, then Backup). Copies in the backup folder are never deleted, and Repair can bring them back.` : 'They will be taken out of their folders.', 'Delete', () => {
        list.forEach(s => audioDeleteStory(s.id)); saved = saved.filter(s => !ids.includes(s.id)); LS.set('saved', saved);
        Object.keys(tonight).forEach(k => { if (ids.includes(tonight[k])) delete tonight[k]; }); LS.set('tonight', tonight);
        if (cur && ids.includes(cur.id)) { cur = null; LS.set('open', null); }
        libSel = null; render(); toast(`Deleted ${list.length}`);
    }, true);
}
function exportAsk() {
    const all = saved.filter(s => !s.pending); if (!all.length) { toast('No saved stories to export yet'); return; }
    document.getElementById('sheet-in').innerHTML = `<h3>📤 Export which stories?</h3>
      <button class="row" style="margin:6px 0" onclick="sheetClose();exportStories(saved.filter(s=>!s.pending).map(s=>s.id))"><span class="e">📚</span><span><b>All stories</b><span>${all.length}</span></span></button>
      ${folders.filter(f => inFolder(f.id).length).map(f => `<button class="row" style="margin:6px 0" onclick="sheetClose();exportStories(inFolder('${f.id}').map(s=>s.id))"><span class="e">📁</span><span><b>${esc(f.name)}</b><span>${inFolder(f.id).length}</span></span></button>`).join('')}
      <p class="hint">To choose particular stories: open a folder and tap Select.</p>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
async function exportStories(ids) {
    const list = saved.filter(s => ids.includes(s.id) && !s.pending); if (!list.length) return;
    toast('Getting the stories ready...');
    const usedF = folders.filter(f => list.some(s => s.folder === f.id)).map(f => ({ id: f.id, name: f.name }));
    const parts = [`{"app":"StoryTime","export":1,"version":${JSON.stringify(APP_VERSION)},"made":${Date.now()},"folders":${JSON.stringify(usedF)},"stories":${JSON.stringify(list)},"files":[`];
    let first = true;
    for (const [k, b] of await allFiles()) { if (!list.some(s => k.startsWith(s.id + '|'))) continue;
        parts.push((first ? '' : ',') + JSON.stringify({ k, t: b.type || '', d: await blobToB64(b) })); first = false; }
    parts.push(']}');
    const day = new Date().toISOString().slice(0, 10), name = list.length === 1 ? list[0].title : `${list.length} stories`;
    const file = new File(parts, `Story Fairy - ${name.replace(/[^\p{L}\p{N} ,'\-]/gu, '')} ${day}.json`, { type: 'application/json' });
    await shareFile(file, 'Story Fairy stories', `${list.length} Story Fairy ${list.length === 1 ? 'story' : 'stories'}. Open in Story Fairy: Stories, then Import.`);
    libSel = null; render(); toast(`Exported ${list.length} stor${list.length === 1 ? 'y' : 'ies'}`);
}
function importAsk() {
    requirePin(() => {
        const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json,.storytime';
        i.onchange = () => { const f = i.files && i.files[0]; if (f) importFile(f); }; i.click(); }, 'Type your PIN to import stories');
}
async function importFile(f) {
    let pack; try { pack = JSON.parse(await f.text()); } catch (e) { pack = null; }
    if (pack && pack.app === 'StoryTime' && pack.story) return importStory({ files: [f], value: '' });   // a story someone sent: the usual listen-and-approve
    if (pack && pack.app === 'StoryTime' && pack.backup) { toast('That is a full backup: use More, then Restore'); return; }
    if (!pack || pack.app !== 'StoryTime' || !pack.export || !Array.isArray(pack.stories)) { toast("That isn't a Story Fairy stories file"); return; }
    const fresh = pack.stories.filter(s => s && s.id && Array.isArray(s.paras) && !saved.some(x => x.id === s.id));
    const dup = pack.stories.length - fresh.length;
    if (!fresh.length) { toast('All of these stories are already here'); return; }
    const go2 = async own => {
        sheetClose(); toast('Importing...');
        const fmap = {};   // folders matched by name
        (pack.folders || []).forEach(pf => { let f = folders.find(x => x.name.trim().toLowerCase() === String(pf.name || '').trim().toLowerCase());
            if (!f) { f = { id: newId('f'), name: cap(String(pf.name || 'Imported').slice(0, 30)), words: [] }; folders.push(f); } fmap[pf.id] = f.id; });
        LS.set('folders', folders);
        const clean = t => String(t || '').slice(0, 4000);
        for (const s of fresh) {
            const n = { id: String(s.id).slice(0, 40), title: clean(s.title).slice(0, 120), emoji: [...String(s.emoji || '📖')].slice(0, 2).join(''), paras: s.paras.slice(0, 120).map(clean), kind: s.kind === 'classic' ? 'classic' : 'kit',
                from: clean(s.from).slice(0, 60), plan: s.plan, choice: s.choice, segs: s.segs, edited: !!s.edited, fav: !!s.fav, stars: Math.max(0, Math.min(5, +s.stars || 0)), time: +s.time || Date.now(), folder: fmap[s.folder] || 'f_main', hist: cleanHist(s.hist) };
            if (s.voice && Array.isArray(s.voice.parts)) n.voice = { by: clean(s.voice.by).slice(0, 20) || 'Someone special', parts: s.voice.parts.map(Number).filter(k => k >= -1) };
            if (s.pic) n.pic = Date.now();
            if (Array.isArray(s.morePics)) n.morePics = s.morePics.filter(p => p && typeof p.k === 'string' && p.k.startsWith(n.id + '|p')).map(p => ({ k: p.k, t: Date.now() }));
            if (!own) { n.pending = true; n.forName = ''; }
            saved.push(n);
        }
        for (const x of pack.files || []) { if (x && typeof x.k === 'string' && typeof x.d === 'string' && fresh.some(s => x.k.startsWith(s.id + '|')) && /^(audio|image)\//.test(x.t || 'audio/'))
            try { await audioPut(x.k, b64ToBlob(x.d, x.t || '')); } catch (e) {} }
        LS.set('saved', saved); render();
        toast(own ? `Added ${fresh.length} stor${fresh.length === 1 ? 'y' : 'ies'}${dup ? ` (${dup} already here)` : ''}` : `${fresh.length} stor${fresh.length === 1 ? 'y' : 'ies'} waiting: listen to each in More, under Moving stories, then approve`);
    };
    window.__imp = go2;
    document.getElementById('sheet-in').innerHTML = `<h3>📥 Import ${fresh.length} stor${fresh.length === 1 ? 'y' : 'ies'}?</h3>
      <p>${dup ? `${dup} ${dup === 1 ? 'is' : 'are'} already on this phone and will be skipped. ` : ''}Nothing here will be replaced.</p><p><b>Are these your own stories?</b></p>
      <button class="row" style="margin:6px 0" onclick="__imp(true)"><span class="e">✅</span><span><b>Yes, they're mine</b><span>They go straight into their folders</span></span></button>
      <button class="row" style="margin:6px 0" onclick="__imp(false)"><span class="e">🎧</span><span><b>No, someone else's</b><span>Listen to each one and approve it first, in More, under Moving stories</span></span></button>
      <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function folderNew() {
    noPin(() => { go('saved'); askText('New folder', 'A name for the folder, for example Fairyland, Christmas or Recorded by Papa.', '', name => {
        folders.push({ id: newId('f'), name, words: [] }); LS.set('folders', folders); render(); toast('Folder made: ' + name); }); }, 'Type your PIN to make a folder');
}
function folderRename(id) {
    const f = folders.find(x => x.id === id); if (!f) return;
    noPin(() => { go('saved'); askText('Rename the folder', '', f.name, name => { f.name = name; LS.set('folders', folders); render(); }); }, 'Type your PIN to rename the folder');
}
function folderDelete(id) {
    const f = folders.find(x => x.id === id); if (!f) return;
    noPin(() => { go('saved'); sheet(`Delete the folder "${esc(f.name)}"?`, `The stories in it are not deleted: they move to "${esc(folders.find(x => x.id === 'f_main').name)}".`, 'Delete folder', () => {
        saved.forEach(s => { if (s.folder === id) s.folder = 'f_main'; }); LS.set('saved', saved);
        folders = folders.filter(x => x.id !== id); LS.set('folders', folders); libFolder = null; render(); }, true); }, 'Type your PIN to delete the folder');
}
function askText(title, text, value, then) {
    document.getElementById('sheet-in').innerHTML = `<h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}<input class="inp" id="ask-in" maxlength="30" value="${esc(value)}">
      <div class="acts"><button onclick="sheetClose()">Cancel</button><button class="ok" id="ask-ok">OK</button></div>`;
    document.getElementById('sheet').classList.add('show');
    const i = document.getElementById('ask-in'); setTimeout(() => i.focus(), 80);
    const ok = () => { const v = cleanName(i.value).trim(); if (!v) { toast('Type a name first'); return; } sheetClose(); then(cap(v)); };
    document.getElementById('ask-ok').onclick = ok; i.onkeydown = e => { if (e.key === 'Enter') ok(); };
}
/** Press and hold a story (or tap ⋯): move it to a folder, or remove it. */
function storyHold(id) {
    const s = saved.find(x => x.id === id);
    const dont = r => r.kind === 'classic' || (r.segs || []).length ? `<button class="row" style="margin:8px 0" onclick="sheetClose();hideStory('${r.id}')"><span class="e">👎</span><span><b>${r.kind === 'classic' ? 'Take off the Classic Tales shelf' : "Don't use these story pieces again"}</b><span>${r.kind === 'classic' ? '' : 'For new stories, if something in this one wasn\'t right'}</span></span></button>` : '';
    if (!s) { const r = recentFull.find(x => x.id === id); if (!r) return;
        document.getElementById('sheet-in').innerHTML = `<h3>${esc(r.title)}</h3><p>Not saved yet.</p>
          <button class="row" style="margin:8px 0" onclick="sheetClose();cur=Object.assign({},recentFull.find(x=>x.id==='${id}'));saveInto()"><span class="e">❤️</span><span><b>Save it into a folder</b></span></button>
          ${dont(r)}<div class="acts"><button onclick="sheetClose()">Close</button></div>`;
        document.getElementById('sheet').classList.add('show'); return; }
    document.getElementById('sheet-in').innerHTML = `<h3>${esc(s.title)}</h3>
      <p>Folder: <b>${esc((folders.find(f => f.id === s.folder) || {}).name || 'none')}</b></p>
      <button class="row" style="margin:8px 0" onclick="sheetClose();moveAsk('${id}')"><span class="e">📁</span><span><b>Move to another folder</b></span></button>
      ${dont(s)}
      <button class="row" style="margin:8px 0" onclick="sheetClose();askRemoveSaved('${id}')"><span class="e">🗑️</span><span><b>Delete</b>${s.voice ? `<span>Also deletes ${esc(s.voice.by)}'s recording</span>` : ''}</span></button>
      <div class="acts"><button onclick="sheetClose()">Close</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function moveAsk(id) {
    noPin(() => { go(cur && cur.id === id && screen === 'story' ? 'story' : 'saved'); const s = saved.find(x => x.id === id); if (!s) return;
        document.getElementById('sheet-in').innerHTML = `<h3>Move "${esc(s.title)}" to...</h3>
          ${folders.map(f => `<button class="row" style="margin:6px 0" onclick="moveTo('${id}','${f.id}')"><span class="e">📁</span><span><b>${esc(f.name)}</b>${s.folder === f.id ? '<span>It is here now</span>' : ''}</span></button>`).join('')}
          <button class="btn wide" onclick="sheetClose();askText('New folder','','',n=>{const f={id:newId('f'),name:n,words:[]};folders.push(f);LS.set('folders',folders);moveTo('${id}',f.id);})">➕ A new folder</button>
          <div class="acts"><button onclick="sheetClose()">Cancel</button></div>`;
        document.getElementById('sheet').classList.add('show'); }, 'Type your PIN to move the story');
}
function moveTo(id, fid) { const s = saved.find(x => x.id === id); if (!s) return; s.folder = fid || 'f_main'; LS.set('saved', saved); sheetClose(); render(); toast('Moved to ' + (folders.find(f => f.id === s.folder) || {}).name); }
function openSaved(id, fromTonight) {
    if (limitReached()) return go('limit');
    const s = saved.find(x => x.id === id) || recentFull.find(x => x.id === id); if (!s) return;
    cur = Object.assign({}, s, { fromSaved: saved.some(x => x.id === id), fromLib: true, fromTonight: !!fromTonight }); countStory(); remember(cur); go('story');
    if (fromTonight) setTimeout(() => readFrom(0), 300);   // the tap on "Tonight's story" starts it straight away
}
function askRemoveSaved(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    sheet(`Delete "${esc(s.title)}"?`, s.voice ? `<b>This also deletes ${esc(s.voice.by)}'s recording.</b> It can't be got back unless you've made a backup (More, then Backup). Copies in the backup folder are never deleted, and Repair can bring it back.` : 'It will be taken out of its folder.', 'Delete', () => {
        saved = saved.filter(x => x.id !== id); LS.set('saved', saved); audioDeleteStory(id);
        if (cur && cur.id === id) { cur = null; LS.set('open', null); }
        Object.keys(tonight).forEach(k => { if (tonight[k] === id) delete tonight[k]; }); LS.set('tonight', tonight);
        if (screen === 'story') go('saved'); else render();
    }, true);
}
function limitHtml() {
    const nm = listenerNames();
    return `<div class="top"><button class="back" onclick="go('home')" aria-label="Back">←</button><h1></h1></div>
      <div class="empty" style="padding-top:60px"><span class="e" style="font-size:80px">🌙</span>
      <h2 style="color:var(--gold);font-size:28px;margin:10px 0">That's all the stories for tonight</h2>
      <p style="font-size:20px">Time to close your eyes and dream your own story.<br>Sleep tight${nm ? ', ' + esc(nm) : ''}!</p></div>
      <div style="text-align:center"><button class="small" onclick="openGrown()">🔒 Grown-ups</button></div>`;
}

// ---------------------------------------------------------------------
// Reading aloud. A grown-up's recording is used wherever there is one;
// anything not recorded is read by the phone's own voice.
// ---------------------------------------------------------------------
let reading = false, readGen = 0, wakeLock = null, nightTimer = null, player = null;
function voices() { try { return speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); } catch (e) { return []; } }
function pickVoice() {
    const vs = voices(); if (!vs.length) return null;
    return vs.find(v => v.voiceURI === S.voice) || vs.find(v => /en[-_]GB/i.test(v.lang) && /female|libby|sonia|serena|kate|martha/i.test(v.name)) || vs.find(v => /en[-_]GB/i.test(v.lang)) || vs[0];
}
function speak(text, g, done, startK) {
    if (!('speechSynthesis' in window)) { done(); return; }
    text = String(text).replace(/^🤔\s*/, '').replace(/^•\s*/gm, '');   // a question: the emoji isn't read out
    const sentences = text.match(/[^.!?]+[.!?]+["”’]?|[^.!?]+$/g) || [text]; let k = Math.min(startK || 0, sentences.length);
    const next = () => {
        if (g !== readGen) return;
        if (k >= sentences.length) { done(); return; }
        readAt.k = k;   // remember the sentence, for Pause
        const u = new SpeechSynthesisUtterance(sentences[k++].trim());
        const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
        u.rate = S.rate; u.pitch = 1;
        u.onend = () => setTimeout(next, 120); u.onerror = () => setTimeout(next, 120);
        speechSynthesis.speak(u);
    };
    next();
}
async function playPart(key, g, fallbackText, done, startK) {
    const blob = cur && cur.voice ? await audioGet(key) : null;
    if (g !== readGen) return;
    if (!blob) { speak(fallbackText, g, done, startK); return; }
    const url = URL.createObjectURL(blob); player = new Audio(url);
    const fin = () => { URL.revokeObjectURL(url); if (g === readGen) done(); };
    player.onended = fin; player.onerror = () => { URL.revokeObjectURL(url); if (g === readGen) speak(fallbackText, g, done); };
    player.play().catch(() => { if (g === readGen) speak(fallbackText, g, done); });
}
function toggleRead() { reading ? stopAll() : readFrom(0); }
let paused = false, readAt = { n: -1, k: 0 }, pausedMode = '';
/** Read from part i (0 = the start, with the title first), or from part n at sentence k when resuming. */
function readFrom(i, resumeK) {
    if (!cur) return;
    if (cur.reviewing && resumeK == null && !paused) { if (i !== 0) return; cur.playedFromStart = true; }
    if (!('speechSynthesis' in window) && !cur.voice) { toast('This phone has no reading voice'); return; }
    stopReading(); paused = false; reading = true; const g = ++readGen; wake(true); nightOffQuiet();
    const sayPara = (n, k) => {
        if (g !== readGen) return;
        document.querySelectorAll('.story p.now').forEach(p => p.classList.remove('now'));
        if (n >= cur.paras.length) { finished(g); return; }
        readAt = { n, k: k || 0 };
        if (!cur.reviewing && !cur.readCounted && n >= Math.ceil(cur.paras.length * 0.75) - 1) { cur.readCounted = true; countRead(cur); }   // V1.22
        const el = document.getElementById('p' + n);
        const pic = document.getElementById('pp' + n);   // a picture comes up as the story reaches it
        if (el) { el.classList.add('now'); (pic || el).scrollIntoView({ behavior: 'smooth', block: pic ? 'start' : 'center' }); }
        playPart(cur.id + '|' + n, g, cur.paras[n], () => setTimeout(() => sayPara(n + 1), /^🤔/.test(cur.paras[n]) ? 8000 : 700), k);   // after a question, time for an answer
    };
    try { speechSynthesis.cancel(); } catch (e) {}
    updateBar();
    // Like a proper storyteller, the title is read first.
    if (i === 0 && resumeK == null || i === -1) { cur.readCounted = false; readAt = { n: -1, k: 0 }; setTimeout(() => playPart(cur.id + '|-1', g, cur.title + '.', () => setTimeout(() => sayPara(0), 900)), 150); }
    else setTimeout(() => sayPara(i, resumeK), 150);
}
function pauseReading() {
    if (!reading) return;
    if (player && !player.paused && !player.ended) { player.pause(); pausedMode = 'audio'; }   // a recorded voice pauses exactly where it is
    else { readGen++; try { speechSynthesis.cancel(); } catch (e) {} pausedMode = 'voice'; }   // the phone's voice carries on from the same sentence
    reading = false; paused = true; wake(false); updateBar();
}
function resumeReading() {
    if (!paused) return readFrom(0);
    if (pausedMode === 'audio' && player) { paused = false; reading = true; wake(true); player.play().catch(() => {}); updateBar(); return; }
    const at = readAt; paused = false; readFrom(at.n, at.k);
}
function stopAll() { paused = false; pausedMode = ''; readAt = { n: -1, k: 0 }; stopReading(); updateBar(); }   // Stop: next time, it starts from the beginning
function skipPara(d) { const n = Math.max(-1, Math.min(cur.paras.length - 1, readAt.n + d)); paused = false; readFrom(n, n === -1 ? null : 0); }
function stopReading() {
    readGen++; reading = false; try { speechSynthesis.cancel(); } catch (e) {} if (player) { try { player.pause(); } catch (e) {} player = null; } wake(false);
    document.querySelectorAll('.story p.now').forEach(p => p.classList.remove('now'));
    if (!paused) updateBar();
}
function finished(g) {
    if (g !== readGen) return;
    paused = false; readAt = { n: -1, k: 0 }; stopReading();
    if (cur && cur.reviewing) { if (cur.playedFromStart) { cur.heardToEnd = true; render(); toast('Heard it all. You can approve it now.'); } return; }
    const end = document.querySelector('.story .end'); if (end) end.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // The story is over: the screen fades gently to black, so the room goes dark.
    nightTimer = setTimeout(nightOn, 6000);
}
function nightOn() {
    if (screen !== 'story' || reading) return;
    const n = document.getElementById('night'), nm = listenerNames();
    document.getElementById('night-msg').textContent = 'Sleep tight' + (nm ? ', ' + nm : '');
    n.classList.add('show'); requestAnimationFrame(() => requestAnimationFrame(() => { n.style.opacity = 1; }));
}
function nightOff() { const n = document.getElementById('night'); n.style.transition = 'opacity .4s'; n.style.opacity = 0; setTimeout(() => { n.classList.remove('show'); n.style.transition = ''; }, 400); }
function nightOffQuiet() { clearTimeout(nightTimer); const n = document.getElementById('night'); n.classList.remove('show'); n.style.opacity = 0; }
async function wake(on) {
    try {
        if (on && 'wakeLock' in navigator && !wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
        if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; }
}
document.addEventListener('visibilitychange', () => { if (document.hidden && reading) stopReading(); if (document.hidden && rec && rec.on) recStop(); });

// ---------------------------------------------------------------------
// Recording a grown-up reading the story, one paragraph at a time.
// Saved as plain WAV (16,000 samples a second), which every phone can
// play, so a story recorded on an Android phone plays on an iPhone too.
// ---------------------------------------------------------------------
let rec = null;   // { story, i, on, have:{}, stream, ctx, node, chunks }
function startRecord() {
    if (!cur) return;
    if (needsImprove(cur) && !window.__skipImp) { window.__skipImp = false; return improveFirst(cur, () => { window.__skipImp = true; startRecord(); }); }
    window.__skipImp = false;
    noPin(() => { screen = 'story'; startRecordNow(); }, 'Type your PIN to record your voice.');
}
function startRecordNow() {
    if (!cur) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { toast("This phone can't record here"); return; }
    stopReading();
    // Recording a story keeps it, so it needs its own copy with its own id.
    const isSaved = saved.find(s => s.id === cur.id);
    rec = { story: Object.assign({}, cur), i: -1, on: false, have: {}, by: S.reader || '', wasSaved: !!isSaved };
    if (isSaved && isSaved.voice) { (isSaved.voice.parts || []).forEach(k => { rec.have[k] = true; }); rec.by = isSaved.voice.by;
        const first = [-1, ...rec.story.paras.map((p, k) => k)].find(k => !rec.have[k]); rec.i = first == null ? -1 : first; }
    screen = 'record'; render(); window.scrollTo(0, 0);
}
function recText(i) { return i === -1 ? rec.story.title : rec.story.paras[i]; }
function recordHtml() {
    if (!rec) return homeHtml();
    const n = rec.story.paras.length, i = rec.i, done = Object.keys(rec.have).length;
    return `<div class="top"><button class="back" onclick="recExit()" aria-label="Back">←</button><h1 style="font-size:20px">Record your voice</h1></div>
      ${i === -1 && !done ? `<div class="card"><h3>Your name, as the children know you</h3><p>For example Grandad, Nanna or Mummy. It shows on the story.</p>
        <input class="inp" maxlength="20" placeholder="Grandad" value="${esc(rec.by)}" oninput="rec.by=cleanName(this.value)"></div>` : ''}
      <div class="recprog">${[-1, ...rec.story.paras.map((p, k) => k)].map(k => `<i class="${rec.have[k] ? 'f' : ''} ${k === i ? 'c' : ''}" onclick="recGoto(${k})"></i>`).join('')}</div>
      <div class="rectext"><div class="recstep">${i === -1 ? 'First, read the title' : 'Part ' + (i + 1) + ' of ' + n}</div>${esc(recText(i))}</div>
      <div class="recbtns">
        <button class="recbig ${rec.on ? 'on' : ''}" onclick="${rec.on ? 'recStop()' : 'recStart()'}"><span>${rec.on ? '■' : '●'}</span>${rec.on ? 'Stop' : rec.have[i] ? 'Read again' : 'Record'}</button>
        ${done >= n + 1 && !rec.on ? `<button class="recstop fin" onclick="recFinish()">✓ Finished<small>keep this story</small></button>`
          : `<button class="recstop" ${done && !rec.on ? '' : 'disabled'} onclick="recFinish()">Stop for now<small>and finish later</small></button>`}
      </div>
      <div class="recrow">
        <button class="btn" ${i === -1 ? 'disabled' : ''} onclick="recGoto(${i - 1})">◀ Previous</button>
        <button class="btn" ${rec.have[i] && !rec.on ? '' : 'disabled'} onclick="recListen()">▶ Listen</button>
        <button class="btn" ${i >= n - 1 || rec.on ? 'disabled' : ''} onclick="recGoto(${i + 1})">Next ▶</button>
      </div>
      <p class="recdone">${done >= n + 1 ? '🎉 Every part is recorded' : `${done} of ${n + 1} parts recorded`}</p>
      <p style="text-align:center;color:var(--soft);font-size:15px;margin-top:12px">Tap Record, read the words, then tap Stop. It moves on by itself. Any part you haven't recorded yet is read by the phone's voice.</p>`;
}
async function recStart() {
    if (rec.i === -1 && !rec.by.trim()) { toast('Please add your name first'); return; }
    try {
        if (!rec.stream) {
            rec.stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
            try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
        }
        const AC = window.AudioContext || window.webkitAudioContext;
        rec.ctx = new AC(); const src = rec.ctx.createMediaStreamSource(rec.stream);
        rec.node = rec.ctx.createScriptProcessor(4096, 1, 1); rec.chunks = [];
        rec.node.onaudioprocess = e => { if (rec && rec.on) rec.chunks.push(new Float32Array(e.inputBuffer.getChannelData(0))); };
        src.connect(rec.node); rec.node.connect(rec.ctx.destination);
        rec.on = true; render();
    } catch (e) { toast('The microphone is not allowed. Check the phone settings.'); }
}
async function recStop() {
    if (!rec || !rec.on) return;
    rec.on = false; const rate = rec.ctx.sampleRate, chunks = rec.chunks, i = rec.i;
    try { rec.node.disconnect(); rec.ctx.close(); } catch (e) {}
    const blob = toWav(chunks, rate, 16000);
    if (blob.size > 2000) { await audioPut(rec.story.id + '|' + i, blob); rec.have[i] = true; bkLog('Recording saved', '', '', rec.story.title, blob.size, i === -1 ? 'title part' : 'part ' + (i + 1)); bkCopySoon(); }
    if (screen !== 'record') return;
    if (i < rec.story.paras.length - 1) rec.i = i + 1;
    render();
}
function toWav(chunks, inRate, outRate) {
    let len = chunks.reduce((a, c) => a + c.length, 0); const all = new Float32Array(len); let o = 0; chunks.forEach(c => { all.set(c, o); o += c.length; });
    // Trim the silence at each end (the tap on Record and Stop), keeping a little breath.
    let s = 0, e = all.length - 1; const th = 0.015;
    while (s < e && Math.abs(all[s]) < th) s++; while (e > s && Math.abs(all[e]) < th) e--;
    s = Math.max(0, s - Math.round(inRate * .25)); e = Math.min(all.length - 1, e + Math.round(inRate * .4));
    const ratio = inRate / outRate, n = Math.max(0, Math.floor((e - s) / ratio)), pcm = new Int16Array(n);
    for (let k = 0; k < n; k++) { const a = s + k * ratio, i0 = Math.floor(a), f = a - i0, v = all[i0] * (1 - f) + (all[i0 + 1] || 0) * f; pcm[k] = Math.max(-1, Math.min(1, v)) * 0x7fff; }
    const buf = new ArrayBuffer(44 + pcm.length * 2), d = new DataView(buf), w = (p, t) => { for (let k = 0; k < t.length; k++) d.setUint8(p + k, t.charCodeAt(k)); };
    w(0, 'RIFF'); d.setUint32(4, 36 + pcm.length * 2, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, outRate, true); d.setUint32(28, outRate * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, pcm.length * 2, true);
    new Int16Array(buf, 44).set(pcm);
    return new Blob([buf], { type: 'audio/wav' });
}
function recGoto(k) { if (!rec || rec.on) return; if (k < -1 || k >= rec.story.paras.length) return; rec.i = k; render(); }
async function recListen() {
    const b = await audioGet(rec.story.id + '|' + rec.i); if (!b) return;
    const u = URL.createObjectURL(b), a = new Audio(u); a.onended = () => URL.revokeObjectURL(u); a.play().catch(() => {});
}
function recClose() { if (rec) { try { if (rec.on) { rec.on = false; rec.ctx.close(); } } catch (e) {} if (rec.stream) rec.stream.getTracks().forEach(t => t.stop()); } }
function recExit() {
    if (!rec) return go('home');
    if (Object.keys(rec.have).length && !rec.kept) {
        sheet('Leave without keeping?', 'What you have recorded so far will be lost.', 'Leave', () => { if (!rec.wasSaved) audioDeleteStory(rec.story.id); recClose(); rec = null; go('story'); }, true);
    } else { recClose(); rec = null; go('story'); }
}
function recFinish() {
    if (!rec) return;
    const by = cap((rec.by || 'Grown-up').trim()); S.reader = by; saveSettings();
    const parts = Object.keys(rec.have).map(Number).sort((a, b) => a - b);
    const s = keepStory(rec.story, { voice: { by, parts }, child: rec.story.child !== undefined ? rec.story.child : (child() ? child().id : null), forKids: (listeners().length ? listeners() : [childById(rec.story.child)].filter(Boolean)).map(k => k.id) });
    stamp(s, 'recorded'); rec.kept = true; recClose(); const story = s; rec = null;
    cur = Object.assign({}, story, { fromSaved: true });
    const kids = (story.forKids || []).map(childById).filter(Boolean), names = andList(kids.map(k => k.name));
    const ask = () => sheet('Send it to another phone?', `If ${kids.length ? esc(names) + (kids.length > 1 ? ' listen' : ' listens') : 'the children listen'} on someone else's phone, send them the recording by WhatsApp. It plays straight from the message, on any phone.`, '📤 Send it', () => sendStory(story.id));
    kids.forEach(k => { tonight[k.id] = story.id; }); LS.set('tonight', tonight);
    screen = 'story'; render();
    toast(kids.length ? `Ready for ${names} tonight 🌙` : 'Kept in My Stories ❤️');
    bkCopySoon();
    if (bkState === 'ok') setTimeout(ask, 900);
    else setTimeout(() => sheet('💾 Back up your recording?', 'Your voice is only in the app. A backup folder keeps a copy in Downloads, where the phone cannot clear it. It takes a moment to choose, once.', 'Choose backup folder', () => bkChooseAsk()), 900);
}

// ---------------------------------------------------------------------
// Sending a story (with its recording) to another phone, and opening one.
// The file is ordinary JSON: the words, plus the recordings as text.
// ---------------------------------------------------------------------
const blobToB64 = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(b); });
const b64ToBlob = (b64, type) => { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type }); };
/** Sending: a choice between the full story (for Story Fairy) and one audio file that plays on any phone. */
function sendStory(id, sure) {
    const s = saved.find(x => x.id === id); if (!s) return;
    if (!sure && needsImprove(s)) return improveFirst(s, () => sendStory(id, true));
    const total = s.paras.length + 1, have = s.voice ? s.voice.parts.length : 0, missing = total - have;
    document.getElementById('sheet-in').innerHTML = `<h3>Send this story</h3>
      <button class="row" style="margin:8px 0;${missing ? 'opacity:.6' : ''}" onclick="${missing ? `audioNotReady('${id}')` : `sheetClose();sendStoryAudio('${id}')`}"><span class="e">🎧</span><span><b>Send the recording</b><span>Your voice reading the story, as one sound file. It goes straight into WhatsApp or a message, and plays on any phone.${missing
        ? ` <b style="color:var(--rose)">Every part needs your voice first: ${missing === total ? 'nothing is recorded yet' : missing === 1 ? '1 part still to record' : missing + ' parts still to record'}.</b>` : ''}</span></span></button>
      <button class="row" style="margin:8px 0" onclick="sheetClose();sendStoryText('${id}')"><span class="e">📋</span><span><b>Copy the words</b><span>The story is copied, ready to paste into a message or an email.</span></span></button>
      ${missing ? `<button class="btn" style="width:100%;margin:2px 0 4px" onclick="sheetClose();recordRest('${id}')">🎙️ Record the ${missing === total ? 'story' : 'missing parts'}</button>` : ''}
      <div class="acts" style="margin-top:10px"><button onclick="sheetClose()">Cancel</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
/** Send just the words, through the phone's share menu (or copy them, where there's no share menu). */
async function sendStoryText(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    copyText(storyText(s), 'Story copied: paste it into a message or email');   // V0.66: just copied, no files
    markSent(id, 'the words (copied)');
}
/** "Just the audio" isn't ready: say why plainly, and offer to record what's missing. */
function audioNotReady(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    const total = s.paras.length + 1, have = s.voice ? s.voice.parts.length : 0, missing = total - have, none = !have;
    document.getElementById('sheet-in').innerHTML = `<h3>🎧 First, record ${none ? 'the story' : 'the missing parts'}</h3>
      <p>"Send the recording" sends one sound file of <b>your voice</b> reading the story. The phone's own reading voice can't be saved as a sound file, so every part needs recording first.</p>
      <p>${none ? `Nothing is recorded yet: the story has ${total} parts, including the title.` : `${have} of ${total} parts are recorded. ${missing === 1 ? '1 part still needs' : missing + ' parts still need'} your voice${s.edited ? ' (probably because the story was customised after recording)' : ''}.`}</p>
      <button class="go" style="margin-top:6px" onclick="sheetClose();recordRest('${id}')">🎙️ Record ${none ? 'the story' : missing === 1 ? 'the missing part' : 'the missing parts'} now</button>
      <div class="acts"><button onclick="sendStory('${id}')">Back</button><button onclick="sheetClose()">Not now</button></div>`;
}
/** Shares a file through the phone's share menu, or saves it to Downloads where there is none. */
async function shareFile(file, title, text) {
    try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title, text }); return true; }
    } catch (e) { if (e && e.name === 'AbortError') return false; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    toast('Saved to Downloads, ready to send'); return true;
}
/** All the recorded parts joined into one WAV file, in order, with a gentle pause between them. */
function recordRest(id) { const s = saved.find(x => x.id === id); if (!s) return; cur = Object.assign({}, s, { fromSaved: true }); screen = 'story'; startRecord(); }
async function sendStoryAudio(id) {
    const s = saved.find(x => x.id === id); if (!s || !s.voice || s.voice.parts.length < s.paras.length + 1) return;
    toast('Joining the recording together...');
    const rate = 16000, pcm = [], gap = secs => pcm.push(new Int16Array(Math.round(rate * secs)));
    gap(0.5);
    for (const k of s.voice.parts.slice().sort((a, b) => a - b)) {
        const b = await audioGet(id + '|' + k); if (!b) continue;
        const buf = await b.arrayBuffer(), d = new DataView(buf);
        // Our own recordings are 16-bit mono WAV at 16,000 a second; anything else is skipped.
        if (d.getUint32(0, false) !== 0x52494646 || d.getUint16(22, true) !== 1 || d.getUint32(24, true) !== rate || d.getUint16(34, true) !== 16) continue;
        let o = 12; while (o + 8 <= buf.byteLength && d.getUint32(o, false) !== 0x64617461) o += 8 + d.getUint32(o + 4, true);
        if (o + 8 > buf.byteLength) continue;
        const len = Math.min(d.getUint32(o + 4, true), buf.byteLength - o - 8);
        pcm.push(new Int16Array(buf.slice(o + 8, o + 8 + (len & ~1))));
        gap(k === -1 ? 1.0 : 0.8);
    }
    gap(1.0);
    const n = pcm.reduce((a, c) => a + c.length, 0), out = new ArrayBuffer(44 + n * 2), d = new DataView(out), w = (p, t) => { for (let i = 0; i < t.length; i++) d.setUint8(p + i, t.charCodeAt(i)); };
    w(0, 'RIFF'); d.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true);
    d.setUint32(24, rate, true); d.setUint32(28, rate * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, n * 2, true);
    let off = 44; for (const c of pcm) { new Int16Array(out, off, c.length).set(c); off += c.length * 2; }
    const kids = (s.forKids && s.forKids.length ? s.forKids : [s.child]).map(childById).filter(Boolean);
    const nice = (kids.length && !s.title.includes(kids[0].name) ? andList(kids.map(k => k.name)) + ' - ' : '') + s.title + ' (read by ' + s.voice.by + ')';
    const file = new File([out], nice.replace(/[^\p{L}\p{N} ()'\-]/gu, '') + '.wav', { type: 'audio/wav' });
    if (await shareFile(file, s.title, `A bedtime story read by ${s.voice.by}. Tap to listen.`)) markSent(id, 'the recording');
}
async function sendStoryApp(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    toast('Getting the story ready...');
    const audio = {};
    if (s.voice) for (const k of s.voice.parts) { const b = await audioGet(id + '|' + k); if (b) audio[k] = { type: b.type || 'audio/wav', data: await blobToB64(b) }; }
    let pic = null; if (s.pic) { const b = await audioGet(id + '|pic'); if (b) pic = { type: b.type || 'image/jpeg', data: await blobToB64(b) }; }
    const morePics = []; for (const p of s.morePics || []) { const b = await audioGet(p.k); if (b) morePics.push({ type: b.type || 'image/jpeg', data: await blobToB64(b) }); }
    const kids = (s.forKids && s.forKids.length ? s.forKids : [s.child]).map(childById).filter(Boolean), kid = kids[0] || null;
    const pack = { pic, morePics, app: 'StoryTime', format: 1, sent: Date.now(), by: String(S.reader || '').slice(0, 30), forChild: andList(kids.map(k => k.name)), forChildren: kids.map(k => k.name),
        story: { title: s.title, emoji: s.emoji, paras: s.paras, kind: s.kind, from: s.from || '' }, voice: s.voice ? { by: s.voice.by, audio } : null };
    const nice = (kids.length && !s.title.includes(kid.name) ? andList(kids.map(k => k.name)) + ' - ' : '') + s.title + (s.voice ? ' (read by ' + s.voice.by + ')' : '');
    const file = new File([JSON.stringify(pack)], nice.replace(/[^\p{L}\p{N} ()'\-]/gu, '') + '.json', { type: 'application/json' });
    if (await shareFile(file, s.title, `A bedtime story${s.voice ? ' read by ' + s.voice.by : ''}. Open it in Story Fairy: More, then Import.`)) markSent(id, 'as a Story Fairy file');
}
function openSent() { requirePin(() => { pinOk = true; editKid = null; screen = 'grown'; render(); setTimeout(() => { const c = document.getElementById('sent-card'); if (c) c.scrollIntoView({ block: 'start' }); const f = document.getElementById('openfile'); if (f) f.click(); }, 50); }, 'Type your PIN to open a story someone sent.'); }
async function importStory(input) {
    const f = input.files && input.files[0]; input.value = ''; if (!f) return;
    let pack; try { pack = JSON.parse(await f.text()); } catch (e) { pack = null; }
    if (!pack || pack.app !== 'StoryTime' || !pack.story || !Array.isArray(pack.story.paras)) { toast("That isn't a Story Fairy story"); return; }
    const st = pack.story, id = newId('r');
    // Which child is it for? Match the name it was sent for, otherwise whoever is listening now.
    const sentFor = (Array.isArray(pack.forChildren) ? pack.forChildren : String(pack.forChild || '').split(/,\s*|\s+and\s+/)).map(x => String(x).trim().toLowerCase()).filter(Boolean);
    const kid = S.children.find(c => sentFor.includes(c.name.trim().toLowerCase())) || child();
    const clean = t => String(t || '').slice(0, 4000);
    let parts = [];
    if (pack.voice && pack.voice.audio) for (const k of Object.keys(pack.voice.audio)) {
        const a = pack.voice.audio[k]; if (!a || !/^audio\//.test(a.type || '')) continue;
        try { await audioPut(id + '|' + (+k), b64ToBlob(a.data, a.type)); parts.push(+k); } catch (e) {}
    }
    const s = keepStory({ id, title: clean(st.title).slice(0, 120), emoji: [...String(st.emoji || '📖')].slice(0, 2).join(''), paras: st.paras.slice(0, 60).map(clean), kind: st.kind === 'classic' ? 'classic' : 'kit', from: clean(st.from).slice(0, 60), child: kid ? kid.id : null },
        parts.length ? { voice: { by: clean(pack.voice.by).slice(0, 20) || 'Someone special', parts: parts.sort((a, b) => a - b) } } : null);
    if (pack.pic && /^image\/(jpeg|png|webp)$/.test(pack.pic.type || '') && String(pack.pic.data || '').length < 4e6) {
        try { await audioPut(id + '|pic', b64ToBlob(pack.pic.data, pack.pic.type)); s.pic = Date.now(); } catch (e) {} }
    if (s.pic && Array.isArray(pack.morePics)) for (const [j, mp] of pack.morePics.slice(0, 30).entries()) {
        if (!mp || !/^image\/(jpeg|png|webp)$/.test(mp.type || '') || String(mp.data || '').length > 4e6) continue;
        try { const k = id + '|p' + (Date.now() + j); await audioPut(k, b64ToBlob(mp.data, mp.type)); s.morePics = (s.morePics || []).concat({ k, t: Date.now() }); } catch (e) {} }
    // Nothing a child can hear until a grown-up has listened to it and approved it.
    s.pending = true; s.forName = clean(pack.forChild).slice(0, 60); s.sentFor = sentFor.slice(0, 10);
    s.hist = { received: { at: Date.now(), from: clean(pack.by || (pack.voice && pack.voice.by) || '').slice(0, 30) } };   // V1.22
    LS.set('saved', saved);
    render();
    toast('Now listen to it, then approve it');
    setTimeout(() => reviewStory(s.id), 400);
}

function reviewStory(id) {
    const s = saved.find(x => x.id === id); if (!s) return;
    cur = Object.assign({}, s, { fromSaved: true, reviewing: true, heardToEnd: false }); screen = 'story'; render(); window.scrollTo(0, 0);
}
function approveStory(kidIds) {
    const s = saved.find(x => x.id === cur.id); if (!s) return;
    kidIds = (kidIds || []).filter(id => childById(id));
    s.pending = false; s.child = kidIds[0] || null; s.forKids = kidIds; s.time = Date.now(); s.hist = Object.assign({}, s.hist, { saved: s.time }); LS.set('saved', saved);
    kidIds.forEach(id => { tonight[id] = s.id; }); LS.set('tonight', tonight);
    if (kidIds.length) { activeIds = kidIds.slice(); starId = kidIds[0]; }
    cur = null; pinOk = false; go('home');
    toast(kidIds.length ? `Ready for ${andList(kidIds.map(id => childById(id).name))} tonight 🌙` : 'Added to My Stories ❤️');
}
let approvePicks = [];
function approveToggle(id) { approvePicks = approvePicks.includes(id) ? approvePicks.filter(x => x !== id) : approvePicks.concat(id); approveSheet(); }
function approveSheet() {
    document.getElementById('sheet-in').innerHTML = `<h3>Who is it for?</h3><p>Select everyone who should hear it. It becomes their story for tonight.</p>
      <div class="grid g2">${kidsList().map(c => `<button class="tile who ${approvePicks.includes(c.id) ? 'on' : ''}" style="min-height:110px" onclick="approveToggle('${c.id}')">${approvePicks.includes(c.id) ? '<span class="tick">✓</span>' : ''}${badge(c, 52)}<span>${esc(c.name)}</span></button>`).join('')}</div>
      <div class="acts" style="margin-top:12px"><button onclick="sheetClose()">Cancel</button><button class="ok" ${approvePicks.length ? '' : 'disabled style="opacity:.5"'} onclick="sheetClose();approveStory(approvePicks)">Approve</button></div>`;
    document.getElementById('sheet').classList.add('show');
}
function approveAsk() {
    if (!cur.heardToEnd) { toast('Please listen all the way to the end first'); return; }
    const kids = kidsList();
    if (kids.length <= 1) { approveStory(kids[0] ? [kids[0].id] : []); return; }
    // Start with the children it was sent for ticked.
    approvePicks = kids.filter(c => (cur.sentFor || []).includes(c.name.trim().toLowerCase())).map(c => c.id);
    approveSheet();
}
function rejectStory() {
    const id = cur.id;
    sheet('Delete this story?', 'It will be removed from this phone, with its recording.', 'Delete', () => {
        saved = saved.filter(x => x.id !== id); LS.set('saved', saved); audioDeleteStory(id); cur = null; pinOk = true; go('grown');
    }, true);
}

// ---------------------------------------------------------------------
// Grown-ups (PIN protected)
// ---------------------------------------------------------------------
let pinEntry = '', pinStage = 'enter', pinFirst = '', pinMsg = '', editKid = null, pinFreshUntil = 0, pinThen = null, pinBack = 'home';
/** Grown-up jobs (recording, opening sent stories, removing a recording) need the PIN first. */
function noPin(then) { then(); }   // V0.34: the PIN is only for files from outside
function requirePin(then, why) {
    if (Date.now() < pinFreshUntil) { then(); return; }
    pinThen = then; pinBack = screen; pinWhy = why || ''; pinEntry = ''; pinMsg = '';
    pinStage = LS.get('pin', null) ? 'enter' : 'new'; pinOk = false; stopReading(); screen = 'grown'; render(); window.scrollTo(0, 0);
}
let pinWhy = '';
function pinPassed() {
    pinFreshUntil = Date.now() + 5 * 60000;
    if (pinThen) { const f = pinThen; pinThen = null; pinOk = false; f(); return true; }
    return false;
}
const hashPin = p => { let h = 5381; for (const c of 'st-' + p) h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; return String(h); };
function openGrown() { moreSec = ''; pinEntry = ''; pinMsg = ''; pinThen = null; pinWhy = ''; pinStage = LS.get('pin', null) ? 'enter' : 'new'; pinOk = true; editKid = null; go('grown'); }
function pinCancel() { const back = pinThen ? pinBack : 'saved'; pinThen = null; pinWhy = ''; go(back); }
function grownHtml() { return pinThen || !pinOk ? pinHtml() : settingsHtml(); }
function pinHtml() {
    const title = { enter: 'Grown-ups only', new: 'Choose a 4-number PIN', confirm: 'Type the PIN again' }[pinStage];
    const sub = pinWhy && pinStage === 'enter' ? pinWhy : { enter: 'Type your PIN to change settings.', new: 'This keeps the settings, recordings and sent stories safe from little fingers.', confirm: 'Just to be sure.' }[pinStage];
    return `<div class="top"><button class="back" onclick="pinCancel()" aria-label="Back">←</button><h1></h1></div>
      <div class="pin"><div style="font-size:44px">🔒</div><h2 style="margin:6px 0;color:var(--gold)">${title}</h2><div style="color:var(--soft)">${sub}</div>
      <div class="dots">${[0, 1, 2, 3].map(i => `<i class="${i < pinEntry.length ? 'f' : ''}"></i>`).join('')}</div>
      <div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button onclick="pinKey('${d}')">${d}</button>`).join('')}<button onclick="pinKey('del')" aria-label="Delete">⌫</button><button onclick="pinKey('0')">0</button>${pinStage === 'enter' ? `<button class="forgot" onclick="forgotPin()">Forgotten<br>PIN?</button>` : '<span></span>'}</div>
      <div class="msg">${esc(pinMsg)}</div>
      </div>`;
}
function pinKey(d) {
    if (d === 'del') { pinEntry = pinEntry.slice(0, -1); render(); return; }
    if (pinEntry.length >= 4) return;
    pinEntry += d; pinMsg = ''; render();
    if (pinEntry.length < 4) return;
    setTimeout(() => {
        if (pinStage === 'enter') { if (hashPin(pinEntry) === LS.get('pin', null)) { pinOk = true; pinEntry = ''; if (pinPassed()) return; } else { pinMsg = 'That PIN is not right. Try again.'; } }
        else if (pinStage === 'new') { pinFirst = pinEntry; pinStage = 'confirm'; }
        else if (pinStage === 'confirm') { if (pinEntry === pinFirst) { LS.set('pin', hashPin(pinEntry)); pinOk = true; toast('PIN set'); pinEntry = ''; if (pinPassed()) return; } else { pinMsg = "Those didn't match. Choose a PIN again."; pinStage = 'new'; } }
        pinEntry = ''; render();
    }, 200);
}
function forgotPin() {
    // A sum a small child can't do, but a grown-up can.
    const a = 12 + Math.floor(Math.random() * 8), b = 6 + Math.floor(Math.random() * 4);
    document.getElementById('sheet-in').innerHTML = `<h3>Forgotten the PIN?</h3><p>Answer this to choose a new PIN: what is ${a} × ${b}?</p>
      <input class="inp" id="sum" inputmode="numeric" autocomplete="off"><div class="acts" style="margin-top:14px"><button onclick="sheetClose()">Cancel</button><button class="ok" id="sumok">Check</button></div>`;
    document.getElementById('sheet').classList.add('show');
    document.getElementById('sumok').onclick = () => { if (+document.getElementById('sum').value === a * b) { sheetClose(); pinStage = 'new'; pinEntry = ''; pinMsg = ''; render(); } else toast('Not quite. Try again.'); };
}
function seg(items, val, fn) { return `<div class="seg">${items.map(([v, l, dis]) => `<button class="${String(v) === String(val) ? 'on' : ''}" ${dis ? 'disabled' : ''} onclick="${fn}(${JSON.stringify(v).replace(/"/g, "'")})">${l}</button>`).join('')}</div>`; }
function kidCardHtml(c) {
    const kit = MODES[S.mode].kit, t = toldTonight(c.id);
    if (editKid !== c.id) return `<div class="mini">${badge(c, 40)}<span class="t"><b>${esc(c.name)}</b><br><span style="color:var(--soft)">${c.pron === 'he' ? 'he / him' : 'she / her'}${c.pet.name ? ' · ' + esc(c.pet.name) : ''}${c.limit ? ' · ' + c.limit + ' a night' : ''}${(c.powers || []).length ? ' · ' + c.powers.map(k => (kit.powers[k] || {}).emoji || '').join('') : ''}${(c.friends || []).length ? ' · friends: ' + c.friends.map(f => esc(f.name)).join(', ') : ''}</span></span><button class="btn" onclick="editKid='${c.id}';render()">Change</button></div>`;
    return `<div class="kidedit">
      <p>Name</p><input class="inp" maxlength="20" value="${esc(c.name)}" oninput="kidSet('${c.id}','name',cleanName(this.value))">
      <p>In stories, say:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pron, `kidPron.bind(null,'${c.id}')`)}
      <p>This person is:</p>${seg([['', 'A child'], ['adult', 'A grown-up']], c.adult ? 'adult' : '', `kidAdult.bind(null,'${c.id}')`)}
      <p class="hint" style="margin-top:4px">For a grown-up, Customise with AI rewrites the story for adults to enjoy.</p>
      <p>A pet or favourite toy, to be the Friend in stories (optional)</p><input class="inp" maxlength="16" placeholder="Its name" value="${esc(c.pet.name)}" oninput="kidPet('${c.id}','name',cleanName(this.value))">
      <p>It is a:</p>${seg(Object.keys(kit.friends).map(k => [k, kit.friends[k].emoji + ' ' + kit.friends[k].label]), c.pet.kind, `kidPetKind.bind(null,'${c.id}')`)}
      <p>The pet or toy is:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pet.pron, `kidPetPron.bind(null,'${c.id}')`)}
      <p>Something to grow through (optional). Only if it would help, for example being scared of the dark. Stories show ${esc(c.name || 'them')} managing it, and feeling proud.</p>
      ${seg([['', 'Nothing'], ...liveWorries(kit).map(k => [k, kit.worries[k].emoji + ' ' + kit.worries[k].label])], c.worry || '', `kidWorry.bind(null,'${c.id}')`)}
      <p>A strength to celebrate (optional). Something good ${esc(c.name || 'they')} already ${c.name ? 'is' : 'are'}, celebrated when an adventure gives it a natural moment.</p>
      ${seg([['', 'Nothing'], ...liveStrengths(kit).map(k => [k, kit.strengths[k].emoji + ' ' + kit.strengths[k].label])], c.strength || '', `kidStrength.bind(null,'${c.id}')`)}
      <p>What ${esc(c.name || 'they')} look${c.name ? 's' : ''} like (optional, for pictures). For example: curly brown hair, freckles, a yellow dress.</p>
      <input class="inp" maxlength="160" value="${esc(c.look || '')}" placeholder="${c.pron === 'he' ? 'A little boy with...' : 'A little girl with...'}" oninput="kidSet('${c.id}','look',this.value.replace(/[{}<>]/g,''))">
      ${traitsEditorHtml('kid:' + c.id, null, true)}
      <p>Real friends. They can be heroes too, or the Friend in a story.</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${(c.friends || []).map((f, i) => `<span class="palchip">${esc(f.name)} <small>${f.pron === 'he' ? 'he' : 'she'}</small><button onclick="kidPalRemove('${c.id}',${i})" aria-label="Remove ${esc(f.name)}">✕</button></span>`).join('') || '<span style="color:var(--soft);font-size:15px">None yet.</span>'}</div>
      <div style="display:flex;gap:6px;margin-top:8px;align-items:center"><input class="inp" id="pal-${c.id}" maxlength="20" placeholder="A friend's name" style="flex:1;min-width:0">
        <button class="btn" style="margin:0" onclick="kidPalAdd('${c.id}','she')">Add (she)</button><button class="btn" style="margin:0" onclick="kidPalAdd('${c.id}','he')">Add (he)</button></div>
      <p>Stories each night (tonight so far: ${t})</p>${seg([[1, '1'], [2, '2'], [3, '3'], [0, 'No limit']], c.limit, `kidLimit.bind(null,'${c.id}')`)}
      <div style="margin-top:12px">${t ? `<button class="btn" onclick="kidResetNight('${c.id}')">Start tonight again</button>` : ''}<button class="btn" onclick="editKid=null;render()">Done</button><button class="btn red" onclick="kidRemove('${c.id}')">Remove</button></div></div>`;
}
function trObj(t) {
    if (t.startsWith('char:')) return charById(t.slice(5)); if (t.startsWith('kid:')) return childById(t.slice(4));
    if (t === 'papa') return (S.papa = S.papa || { name: '', pron: 'he' });
    S.charMods = S.charMods || {}; return (S.charMods[t] = S.charMods[t] || {});
}
function trSet(t, field, v) {
    const o = trObj(t); if (!o) return;
    if (field === 'looks') { const l = (o.looks || []).slice(); if (l.includes(v)) o.looks = l.filter(x => x !== v); else { if (l.length >= 3) { toast('Up to three'); return; } o.looks = l.concat(v); } }
    else o[field] = o[field] === v ? '' : v;
    saveSettings(); render();
}
/** Character, Appearance and Best thing, as tap-to-choose chips. Defaults are shown faintly. */
function traitsEditorHtml(t, def, appearanceOnly) {
    const kit = MODES[S.mode].kit, o = trObj(t) || {}, d = def || {};
    const chip = (field, k, lab, emoji, on, isDef) => `<button class="tchip ${on ? 'on' : ''} ${isDef ? 'def' : ''}" onclick="trSet('${t}','${field}','${k}')">${emoji ? emoji + ' ' : ''}${esc(lab)}</button>`;
    const looks = o.looks || [];
    let html = `<p>Appearance <span class="hint2">(up to three${!looks.length && (d.looks || []).length ? ', faint ones are the defaults' : ''})</span></p><div class="tchips">${Object.keys(kit.looksOpts).map(k => chip('looks', k, kit.looksOpts[k].label, '', looks.includes(k), !looks.length && (d.looks || []).includes(k))).join('')}</div>`;
    if (appearanceOnly) return html;
    return `<p>Character <span class="hint2">(choose one${!o.mood && d.mood ? '; faint is the default' : ''})</span></p><div class="tchips">${Object.keys(kit.moods).map(k => chip('mood', k, kit.moods[k].label, kit.moods[k].emoji, o.mood === k, !o.mood && d.mood === k)).join('')}</div>`
        + html + `<p>Best thing <span class="hint2">(their moment to shine)</span></p><div class="tchips">${Object.keys(kit.bests).map(k => chip('best', k, kit.bests[k].label, kit.bests[k].emoji, o.best === k, !o.best && d.best === k)).join('')}</div>`;
}
function traitsSummary(tr) { const kit = MODES[S.mode].kit; return [(kit.moods[tr.mood] || {}).label, (kit.bests[tr.best] || {}).label].filter(Boolean).join(' · '); }
let editSb = null;
function storybookCardHtml() {
    const kit = MODES[S.mode].kit, D = kit.traitDefaults;
    const row = (t, emoji, name, what, def) => { const [kind, key] = t.split(':'), tr = traitsFor(kind, key); if (what === name) { const src = (kind === 'hero' ? kit.heroes : kit.friends)[key] || {}; what = cap(String(src.a_hero || src.kind || '').trim().split(/\s+/).pop() || '') || what; }   /* V2.98: Wolfy is a dog, not Wolfy */
        return `<div class="mini"><span style="font-size:26px">${emoji}</span><span class="t"><b>${esc(name)}</b><br><span style="color:var(--soft)">${esc(what)} · ${esc(traitsSummary(tr))}</span></span><button class="btn" onclick="editSb=editSb==='${t}'?null:'${t}';render()">${editSb === t ? 'Done' : 'Change'}</button></div>${editSb === t ? `<div class="kidedit">${traitsEditorHtml(t, def)}</div>` : ''}`; };
    return `<div class="card"><h3>Storybook characters and friends</h3><p>The heroes and friends who can star in any story: what they're like, how they look, and their best thing. Anything you don't choose uses the defaults. (The characters who live in the places are in 🌍 World.)</p>
      ${Object.keys(kit.heroes).map(k => row('hero:' + k, kit.heroes[k].emoji, kit.heroes[k].name, kit.heroes[k].label, D.hero[k])).join('')}
      ${Object.keys(kit.friends).map(k => row('friend:' + k, kit.friends[k].emoji, kit.friends[k].name, kit.friends[k].label, D.friend[k])).join('')}</div>`;
}
let editChar = null;
function charCardHtml(c) {
    const kit = MODES[S.mode].kit, T = kit.charTypes[c.type] || kit.charTypes.giant, pl = kit.places[c.place];
    if (editChar !== c.id) return `<div class="mini"><span class="kid" style="width:40px;height:40px;font-size:22px;background:#c7c2e8">${T.emoji}</span><span class="t"><b>${esc(c.name || 'No name yet')}</b><br><span style="color:var(--soft)">${esc(T.label)}${pl ? ' · lives ' + esc(pl.inPlace) : ''}${c.spell ? ' · under a spell' : ''}</span></span><button class="btn" onclick="editChar='${c.id}';render()">Change</button></div>`;
    return `<div class="kidedit">
      <p>Name</p><input class="inp" maxlength="24" value="${esc(c.name)}" placeholder="For example Grumble" oninput="charSet('${c.id}','name',cleanName(this.value))">
      <p>What are they?</p>${seg(Object.keys(kit.charTypes).map(k => [k, kit.charTypes[k].emoji + ' ' + kit.charTypes[k].label]), c.type, `charType.bind(null,'${c.id}')`)}
      <p>In stories, say:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pron, `charPick.bind(null,'${c.id}','pron')`)}
      <p>Where do they live? Stories set there will have them as the helper.</p>${seg(Object.keys(kit.places).filter(k => !kit.places[k].make).map(k => [k, kit.places[k].emoji + ' ' + kit.places[k].label]), c.place, `charPick.bind(null,'${c.id}','place')`)}
      <p>Their home</p><input class="inp" maxlength="40" value="${esc(c.house || '')}" placeholder="${esc(T.house)}" oninput="charSet('${c.id}','house',this.value.replace(/[{}<>]/g,''))">
      <p>Something special about them (optional). Write it as you'd say it, for example: his big tummy grumbles when he is hungry</p><input class="inp" maxlength="80" value="${esc(c.quirk || '')}" oninput="charSet('${c.id}','quirk',this.value.replace(/[{}<>]/g,''))">
      <p>What they look like (optional, for pictures)</p><input class="inp" maxlength="200" value="${esc(c.look || '')}" placeholder="${esc((kit.charTypes[c.type] || {}).look || '')}" oninput="charSet('${c.id}','look',this.value.replace(/[{}<>]/g,''))">
      ${c.type === 'animal' ? `<p>What kind of animal?</p><input class="inp" maxlength="20" value="${esc(c.species || '')}" placeholder="Badger, rabbit, fox..." oninput="charSet('${c.id}','species',this.value.replace(/[{}<>]/g,''))">` : ''}
      ${traitsEditorHtml('char:' + c.id, (kit.traitDefaults.type || {})[c.type])}
      <p>Their chant (optional). A gatekeeper chants it on the Secret Way.</p><input class="inp" maxlength="240" value="${esc(c.chant || '')}" placeholder="Leave empty for none" oninput="charSet('${c.id}','chant',this.value.replace(/[{}<>]/g,''))">
      <p>Gatekeeper? A gatekeeper looks after the Secret Way into where they live, and chants as everyone goes through.</p>${seg([['no', 'No'], ['yes', '🗝️ Gatekeeper']], c.gate ? 'yes' : 'no', `charGate.bind(null,'${c.id}')`)}
      <p>Kind, or under a spell? A spellbound character behaves badly as the Naughty one, until kindness breaks the spell and they're good again.</p>${seg([['kind', '😊 Kind'], ['spell', '🪄 Under a spell']], c.spell ? 'spell' : 'kind', `charSpell.bind(null,'${c.id}')`)}
      <div style="margin-top:12px"><button class="btn" onclick="editChar=null;render()">Done</button><button class="btn red" onclick="charRemove('${c.id}')">Remove</button></div></div>`;
}
const charById = id => (S.chars || []).find(c => c.id === id);
function noCarnMarth(t) { return String(t).replace(/Carn Marth in Cornwall, behind a mossy old rock, where a long tunnel goes deep into the hill/g, 'the bottom of the garden, behind a mossy old rock, where a long tunnel goes deep, deep underground').replace(/from Carn Marth in Cornwall/g, 'from the bottom of the garden').replace(/Carn Marth in Cornwall/g, 'the bottom of the garden').replace(/Carn Marth/g, 'the bottom of the garden'); }
function grownEmoji() { const n = String((S.papa && S.papa.name) || S.reader || '').toLowerCase(), she = S.papa && S.papa.pron === 'she'; return she ? (/nan|gran|oma|nonna|nain|mamgu|grandma/.test(n) ? '👵' : '👩') : '🧔'; }   // V1.51: the grown-up's picture follows she/he
function devToolsTap() { devTaps = (devTaps || 0) + 1; if (devTaps >= 5) { devTaps = 0; S.devTools = S.devTools === false; saveSettings(); render(); toast(S.devTools ? 'Testing tools are on' : 'Testing tools are off'); } }
let devTaps = 0;
function papaPron(v) { S.papa = Object.assign({ name: '' }, S.papa, { pron: v }); saveSettings(); render(); }
function charSet(id, k, v) { const c = charById(id); if (c) { c[k] = v; saveSettings(); } }
function charGate(id, v) { const c = charById(id); if (!c) return; if (v === 'yes') (S.chars || []).forEach(x => { if (x.place === c.place) x.gate = false; }); c.gate = v === 'yes'; saveSettings(); render(); }
function charPick(id, k, v) { charSet(id, k, v); render(); }
function charSpell(id, v) { charSet(id, 'spell', v === 'spell'); choice.heroes = []; choice.friend = null; choice.naughty = 'none'; render(); }
function charType(id, v) {
    const kit = MODES[S.mode].kit, c = charById(id); if (!c) return;
    const old = kit.charTypes[c.type]; if (!c.house || (old && c.house === old.house)) c.house = kit.charTypes[v].house;
    c.type = v; saveSettings(); render();
}
function charAdd() { charsAll(); const c = { id: newId('c'), name: '', type: 'fairy', pron: 'she', place: 'fairyland', house: '', quirk: '', spell: false }; S.chars.push(c); saveSettings(); editChar = c.id; render(); setTimeout(() => { const i = document.querySelector('.kidedit .inp'); if (i) i.focus(); }, 50); }
function charRemove(id) {
    const c = charById(id); if (!c) return;
    sheet(`Remove ${esc(c.name || 'this character')}?`, 'You can always make them again.', 'Remove', () => { S.chars = S.chars.filter(x => x.id !== id); saveSettings(); editChar = null; choice.heroes = []; choice.friend = null; choice.naughty = 'none'; render(); }, true);
}
function kidSet(id, k, v) { const c = childById(id); if (c) { c[k] = v; saveSettings(); } }
function kidPet(id, k, v) { const c = childById(id); if (c) { c.pet[k] = v; saveSettings(); } }
function kidPalAdd(id, pron) {
    const c = childById(id), i = document.getElementById('pal-' + id); if (!c || !i) return;
    const name = cap(cleanName(i.value).trim()); if (!name) { toast('Type a name first'); return; }
    const lower = name.toLowerCase();
    if (S.children.some(k => k.name.trim().toLowerCase() === lower)) { toast(`${name} is one of the children already`); return; }
    if ((c.friends || []).some(f => f.name.toLowerCase() === lower)) { toast(`${name} is already a friend`); return; }
    c.friends = (c.friends || []).concat({ name, pron }); saveSettings(); render();
}
function kidPalRemove(id, i) { const c = childById(id); if (!c) return; c.friends = (c.friends || []).filter((f, k) => k !== i); saveSettings(); render(); }
function kidWorry(id, k) { kidSet(id, 'worry', k || null); render(); }
function kidStrength(id, k) { kidSet(id, 'strength', k || null); render(); }   // V4.88: one strength per child, set in their World entry, like the growth theme
function kidPower(id, k) { const c = childById(id); if (!c) return; c.powers = c.powers || []; c.powers = c.powers.includes(k) ? c.powers.filter(x => x !== k) : c.powers.concat(k); saveSettings(); render(); }
function kidPron(id, v) { kidSet(id, 'pron', v); render(); }
function kidAdult(id, v) { kidSet(id, 'adult', v === 'adult'); render(); }
function kidAgeSet(id, v) { const c = childById(id); kidSet(id, 'age', v); kidSet(id, 'adult', v === 'adult'); if (c) { c.picture = pictureOf(c); c.picture.ageBand = v === 'adult' ? 'grownup' : v === 'older' ? '9+' : v === 'junior' ? '7-8' : '5-6'; saveSettings(); } render(); }
function kidPetKind(id, v) { kidPet(id, 'kind', v); render(); }
function kidPetPron(id, v) { kidPet(id, 'pron', v); render(); }
function kidLimit(id, v) { kidSet(id, 'limit', v); render(); }
function kidResetNight(id) { const t = LS.get('told', {}); if (t.counts) { delete t.counts[id]; LS.set('told', t); } render(); toast('Tonight starts again'); }
function kidAdd() { const c = { id: newId('k'), name: '', pron: 'she', pet: { name: '', kind: 'puppy', pron: 'he' }, limit: 0, powers: [], friends: [] }; S.children.push(c); saveSettings(); editKid = c.id; render(); setTimeout(() => { const i = document.querySelector('.kidedit .inp'); if (i) i.focus(); }, 50); }
// V1.95: the People tab. One list, like Places in Trekta: tap a person to open them, each part folds out, pictures kept on this phone.
let openPerson = null, openPart = 'about';
function openPeople() { openWorld('people'); }
function personRowHtml(c) {
    const pic = (c.pics || [])[0];
    const face = pic ? `<img class="pface" data-pk="${pic.k}" data-v="${pic.t}" alt="">` : badge(c, 44);
    const bits = [(c.adult ? ADULT_AGE_BANDS : CHILD_AGE_BANDS).find(x => x[0] === pictureOf(c).ageBand)[1], c.pron === 'he' ? 'he' : 'she', c.pet && c.pet.name ? '🐾 ' + esc(c.pet.name) : '', (c.pics || []).length ? '📷 ' + c.pics.length : ''].filter(Boolean).join(' · ');
    return `<button class="prow" onclick="personOpen('${c.id}')">${face}<span class="t"><b>${esc(c.name || 'New person')}</b><br><span>${bits}</span></span><span class="chev">▾</span></button>`;
}
function personPart(id, key, title, body) {
    const on = openPart === key;
    return `<div class="ppart${on ? ' on' : ''}"><button class="phead" onclick="openPart=openPart==='${key}'?'':'${key}';render()"><span>${title}</span><span>${on ? '▴' : '▾'}</span></button>${on ? `<div class="pbody">${body}</div>` : ''}</div>`;
}
function personCardHtml(c) {
    if (openPerson !== c.id) return personRowHtml(c);
    const kit = MODES[S.mode].kit, t = toldTonight(c.id), nm = esc(c.name || 'them');
    const pics = (c.pics || []).map((p, i) => `<div class="pthumb"><img data-pk="${p.k}" data-v="${p.t}" alt="">${i ? `<button onclick="personPicFirst('${c.id}',${i})" aria-label="Make this the main picture">⭐</button>` : '<span class="main">Main</span>'}<button onclick="personPicRemove('${c.id}',${i})" aria-label="Remove this picture">✕</button></div>`).join('');
    return `<div class="pcard">
      <div class="ptop">${personRowHtml(c).replace('<button class="prow"', '<button class="prow open"').replace('▾', '▴')}</div>
      
      ${personPart(c.id, 'about', '👤 About', `<p>Name</p><input class="inp" maxlength="20" value="${esc(c.name)}" oninput="kidSet('${c.id}','name',cleanName(this.value))">
        <p>In stories, say:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pron, `kidPron.bind(null,'${c.id}')`)}
        ${c.adult ? `<p>Some people think ${nm} might be:</p>${seg([['', 'As usual (' + (c.pron === 'he' ? 'Wizard' : 'Fairy') + ')'], ['wizard', 'Wizard'], ['fairy', 'Fairy'], ['witch', 'Witch']], c.magic || '', `personMagic.bind(null,'${c.id}')`)}
        <p class="hint" style="margin-top:4px">Only in stories where ${nm} comes along. The story never says for certain.</p>` : ''}
        <p>${c.adult ? 'Age:' : 'Age band:'}</p>${seg(c.adult ? ADULT_AGE_BANDS : CHILD_AGE_BANDS, pictureOf(c).ageBand, `personPicture.bind(null,'${c.id}','ageBand')`)}
        <p class="hint" style="margin-top:4px">${c.adult ? 'Roughly, for pictures. Nobody has to confess an age.' : 'Stories are pitched at the youngest hero. Twins can share a band.'}</p>
        <p>Stories each night (tonight so far: ${t})</p>${seg([[1, '1'], [2, '2'], [3, '3'], [0, 'No limit']], c.limit, `kidLimit.bind(null,'${c.id}')`)}
        ${t ? `<button class="btn" onclick="kidResetNight('${c.id}')">Start tonight again</button>` : ''}`)}
      ${c.adult ? personPart(c.id, 'along', `🧚 In the children's stories${c.along ? ': comes along' : ''}`, `<p class="hint" style="margin-top:0">A grown-up who can come along on the children's adventures whenever you choose them in Make. One grown-up at a time.</p>
        ${seg([['yes', 'Comes along'], ['no', 'No']], c.along ? 'yes' : 'no', `personAlong.bind(null,'${c.id}')`)}
        <p class="hint">${nm}'s looks are under 📷 Pictures, and appearance under 🎭 Character.</p>`) : ''}
      ${personPart(c.id, 'pics', `📷 Pictures${(c.pics || []).length ? ' (' + c.pics.length + ')' : ''}`, `<p class="hint" style="margin-top:0">Pictures stay on this phone. The main one is ${nm}'s badge. To make a story picture look like ${nm}, attach one when you ask ChatGPT.</p>
        <div class="pthumbs">${pics || '<span style="color:var(--soft)">No pictures yet</span>'}</div>
        <button class="btn" onclick="personPicAdd('${c.id}')">📷 Add pictures</button>
        <p>What ${esc(c.name || 'they')} look${c.name ? 's' : ''} like, in words (for AI pictures). For example: curly brown hair, freckles, a yellow dress.</p>
        <input class="inp" maxlength="160" value="${esc(c.look || '')}" placeholder="${c.adult ? (c.pron === 'he' ? 'A man with...' : 'A woman with...') : (c.pron === 'he' ? 'A little boy with...' : 'A little girl with...')}" oninput="kidSet('${c.id}','look',this.value.replace(/[{}<>]/g,''))">${pictureFieldsHtml(c)}`)}
      ${personPart(c.id, 'pet', '🐾 Pet or favourite toy', `<p class="hint" style="margin-top:0">To be the Friend in stories (optional).</p><input class="inp" maxlength="16" placeholder="Its name" value="${esc(c.pet.name)}" oninput="kidPet('${c.id}','name',cleanName(this.value))">
        <p>It is a:</p>${seg(Object.keys(kit.friends).map(k => [k, kit.friends[k].emoji + ' ' + kit.friends[k].label]), c.pet.kind, `kidPetKind.bind(null,'${c.id}')`)}
        <p>The pet or toy is:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pet.pron, `kidPetPron.bind(null,'${c.id}')`)}`)}
      ${personPart(c.id, 'grow', '🌱 Something to grow through', `<p class="hint" style="margin-top:0">Optional. Only if it would help, for example being scared of the dark. Stories show ${nm} managing it, and feeling proud.</p>
        ${seg([['', 'Nothing'], ...liveWorries(kit).map(k => [k, kit.worries[k].emoji + ' ' + kit.worries[k].label])], c.worry || '', `kidWorry.bind(null,'${c.id}')`)}
      ${personPart(c.id, 'strength', '💪 A strength to celebrate', `<p class="hint" style="margin-top:0">Something good ${nm} already is. When an adventure gives it a natural moment, the story celebrates it.</p>
        ${seg([['', 'Nothing'], ...liveStrengths(kit).map(k => [k, kit.strengths[k].emoji + ' ' + kit.strengths[k].label])], c.strength || '', `kidStrength.bind(null,'${c.id}')`)}`)}`)}
      ${personPart(c.id, 'char', '🎭 Character', traitsEditorHtml('kid:' + c.id, null, true))}
      ${personPart(c.id, 'friends', '👫 Real friends', `<p class="hint" style="margin-top:0">They can be heroes too, or the Friend in a story.</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px">${(c.friends || []).map((f, i) => `<span class="palchip">${esc(f.name)} <small>${f.pron === 'he' ? 'he' : 'she'}</small><button onclick="kidPalRemove('${c.id}',${i})" aria-label="Remove ${esc(f.name)}">✕</button></span>`).join('') || '<span style="color:var(--soft)">None yet</span>'}</div>
        <div style="display:flex;gap:6px;margin-top:8px;align-items:center"><input class="inp" id="pal-${c.id}" maxlength="20" placeholder="A friend's name" style="flex:1;min-width:0">
        <button class="btn" style="margin:0" onclick="kidPalAdd('${c.id}','she')">Add (she)</button><button class="btn" style="margin:0" onclick="kidPalAdd('${c.id}','he')">Add (he)</button></div>`)}
      <div class="pbtns"><button class="btn" onclick="personClose()">Save and close</button><button class="btn red" onclick="kidRemove('${c.id}')">Delete ${nm}</button></div></div>`;
}
function peopleHtml() {
    S.children = S.children.filter(c => c.name.trim() || c.id === openPerson);
    const kids = S.children.filter(c => !c.adult), big = S.children.filter(c => c.adult);   // V3.25: children and grown-ups, shown apart
    return `<div class="top"><h1>People</h1></div>
      <p class="hint" style="margin:0 4px 10px">Everyone the stories can be about. Names and pictures stay on this phone.</p>
      <h2 class="lab">👧 Children</h2>
      <div class="plist">${kids.map(personCardHtml).join('') || '<p class="hint">No children yet.</p>'}</div>
      <button class="btn wide" onclick="personAdd()">+ Add a child</button>
      <h2 class="lab" style="margin-top:22px">🧑 Grown-ups</h2>
      <p class="hint" style="margin:0 4px 8px">Like Papa or Mummy: one can come along on the children's adventures. Grown-ups can have stories of their own too.</p>
      <div class="plist">${big.map(personCardHtml).join('') || '<p class="hint">No grown-ups yet.</p>'}</div>
      <button class="btn wide" onclick="personAdd(true)">+ Add a grown-up</button>`;
}
function personOpen(id) { openPerson = openPerson === id ? null : id; openPart = 'about'; editKid = openPerson; render(); setTimeout(() => { const e = document.querySelector('.pcard'); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 30); }
function personClose() { const c = childById(openPerson); if (c && !c.name.trim()) { toast('Please give them a name first'); return; } openPerson = null; editKid = null; saveSettings(); render(); toast('Saved'); }
function personPicture(id, field, v) {   // V4.142: one picture field at a time; the age band also sets the age the shelf reads
    const c = childById(id); if (!c) return;
    const lists = { height: PICTURE_HEIGHTS, clothesStyle: PICTURE_CLOTHES, hairColour: PICTURE_HAIR_COLOURS, hairStyle: PICTURE_HAIR_STYLES, hairLength: PICTURE_HAIR_LENGTHS };
    c.picture = pictureOf(c);
    if (field === 'ageBand') {
        const bands = c.adult ? ADULT_AGE_BANDS : CHILD_AGE_BANDS;
        if (!bands.some(x => x[0] === v)) return;
        c.picture.ageBand = v;
        if (c.adult) c.age = 'adult';
        else c.age = v === '9+' ? 'older' : v === '7-8' ? 'junior' : 'little';
    } else {
        if (!lists[field] || !lists[field].some(x => x[0] === v)) return;
        c.picture[field] = v;
    }
    saveSettings(); render();
}
function personPictureColours(id, v) { const c = childById(id); if (!c) return; c.picture = pictureOf(c); c.picture.colours = String(v || '').replace(/[{}<>]/g, '').slice(0, 80); saveSettings(); }
function pictureFieldsHtml(c) {   // V4.142: in Pictures, simple and crystal clear; state (clean/dirty/wet) is the story's, never a setting
    const pic = pictureOf(c), nm = esc(c.name || 'they');
    return `<p class="hint" style="margin-top:14px">For story pictures later, so ${nm} looks the same every time. Nothing here changes the words of a story.</p>
        <p>Height:</p>${seg(PICTURE_HEIGHTS, pic.height, `personPicture.bind(null,'${c.id}','height')`)}
        <p>Clothes, usually:</p>${seg(PICTURE_CLOTHES, pic.clothesStyle, `personPicture.bind(null,'${c.id}','clothesStyle')`)}
        <p>${nm}'s own colours. Twins who look the same are told apart by their clothes, so these never swap.</p>
        <input class="inp" maxlength="80" value="${esc(pic.colours)}" placeholder="For example: a red jumper and blue trousers" oninput="personPictureColours('${c.id}',this.value)">
        <p class="hint" style="margin-top:4px">Clean, dirty or wet is not chosen here. That follows the story: wet after the puddle, dry before it.</p>
        <p>Hair colour:</p>${seg(PICTURE_HAIR_COLOURS, pic.hairColour, `personPicture.bind(null,'${c.id}','hairColour')`)}
        <p>Hair:</p>${seg(PICTURE_HAIR_STYLES, pic.hairStyle, `personPicture.bind(null,'${c.id}','hairStyle')`)}
        <p>Hair length:</p>${seg(PICTURE_HAIR_LENGTHS, pic.hairLength, `personPicture.bind(null,'${c.id}','hairLength')`)}`;
}
function personMagic(id, v) { const c = childById(id); if (!c || !c.adult) return; if (['wizard', 'fairy', 'witch'].includes(v)) c.magic = v; else delete c.magic; saveSettings(); render(); }   // V4.118: the magic-kind picker - grown-ups only, in About beside he/she; "As usual" clears the record field, so the general rule (Wizard for he, Fairy for she) stands again
function personAlong(id, v) { S.children.forEach(c => { if (c.id === id) c.along = v === 'yes'; else if (v === 'yes') c.along = false; }); activeIds = activeIds.filter(x => x !== id || v !== 'yes'); saveSettings(); render(); }
function personAdd(adult) { const c = { id: newId('k'), name: '', pron: 'she', picture: { ageBand: adult ? 'grownup' : '5-6', height: 'middle', clothesStyle: 'casual', colours: '', hairColour: '', hairStyle: 'wavy', hairLength: 'middle' }, pet: { name: '', kind: 'puppy', pron: 'he' }, limit: 0, powers: [], friends: [], pics: [] }; if (adult) { c.adult = true; c.age = 'adult'; } S.children.push(c); saveSettings(); openPerson = c.id; editKid = c.id; openPart = 'about'; render(); setTimeout(() => { const i = document.querySelector('.pcard input.inp'); if (i) i.focus(); }, 50); }
function personPicAdd(id) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true;
    i.onchange = async () => { const c = childById(id); if (!c) return; c.pics = c.pics || [];
        for (const f of Array.from(i.files || [])) { const small = await shrinkPicture(f); if (!small) continue; const k = 'person|' + id + '|' + Date.now() + Math.random().toString(36).slice(2, 6); await audioPut(k, small); c.pics.push({ k, t: Date.now() }); }
        saveSettings(); render(); toast('Picture added'); };
    i.click();
}
function personPicFirst(id, n) { const c = childById(id); if (!c || !c.pics || !c.pics[n]) return; const p = c.pics.splice(n, 1)[0]; c.pics.unshift(p); saveSettings(); render(); toast('That is now the main picture'); }
function personPicRemove(id, n) { const c = childById(id); if (!c || !c.pics || !c.pics[n]) return; sheet('Remove this picture?', 'Only the picture is removed.', 'Remove', async () => { const p = c.pics.splice(n, 1)[0]; await audioDel(p.k); saveSettings(); render(); }); }

// V1.96: the World tab: People, Characters and Places, all in the same style. Places only take safe changes: hide one, add pictures, name your home.
let worldSec = '', openThing = null;
function openWorld(sec) { requirePin(() => { pinOk = true; pinThen = null; editKid = null; editChar = null; openPerson = null; openThing = null; worldSec = sec || ''; go('world'); }, 'Type your PIN to change people, characters and places.'); }
const placeOff = k => (S.placeOff || []).includes(k);
const homeText = () => { const t = String(S.homeText || '').trim().replace(/[.!?,;:]+$/, '').replace(/[{}<>]/g, ''); return /^(the|a|an|our|my) \S/i.test(t) && t.length <= 60 ? t.charAt(0).toLowerCase() + t.slice(1) : ''; };
const homeFirstOf = h => { const P0 = MODES[S.mode].kit.person; h = String(h || ''); if (h === P0.home) return P0.homeA || h; return /^the /i.test(h) ? h.replace(/^the /i, 'a ') : h; };   // V4.77: a home's first mention takes "a" - "the" presupposes a house the story has not introduced (Laurence's second lullaby reader pass); later references keep "the", earned
/** Pictures for anything in the World: a person, a character or a place. */
const picHolder = (kind, id) => kind === 'kid' ? childById(id) : kind === 'char' ? charById(id) : ((S.placePics = S.placePics || {})[id] = S.placePics[id] || { pics: [] });
function thingPicAdd(kind, id) {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true;
    i.onchange = async () => { const h = picHolder(kind, id); if (!h) return; h.pics = h.pics || [];
        for (const f of Array.from(i.files || [])) { const small = await shrinkPicture(f); if (!small) continue; const k = kind + '|' + id + '|' + Date.now() + Math.random().toString(36).slice(2, 6); await audioPut(k, small); h.pics.push({ k, t: Date.now() }); }
        saveSettings(); render(); toast('Picture added'); };
    i.click();
}
function thingPicFirst(kind, id, n) { const h = picHolder(kind, id); if (!h || !h.pics || !h.pics[n]) return; h.pics.unshift(h.pics.splice(n, 1)[0]); saveSettings(); render(); toast('That is now the main picture'); }
function thingPicRemove(kind, id, n) { const h = picHolder(kind, id); if (!h || !h.pics || !h.pics[n]) return; sheet('Remove this picture?', 'Only the picture is removed.', 'Remove', async () => { const p = h.pics.splice(n, 1)[0]; await audioDel(p.k); saveSettings(); render(); }); }
function picsPartBody(kind, id, name, note) {
    const h = picHolder(kind, id) || {}, ps = h.pics || [];
    const th = ps.map((p, i) => `<div class="pthumb"><img data-pk="${p.k}" data-v="${p.t}" alt="">${i ? `<button onclick="thingPicFirst('${kind}','${id}',${i})" aria-label="Make this the main picture">⭐</button>` : '<span class="main">Main</span>'}<button onclick="thingPicRemove('${kind}','${id}',${i})" aria-label="Remove this picture">✕</button></div>`).join('');
    return `<p class="hint" style="margin-top:0">${note || `Pictures stay on this phone. The main one is ${esc(name)}'s badge.`}</p><div class="pthumbs">${th || '<span style="color:var(--soft)">No pictures yet</span>'}</div><button class="btn" onclick="thingPicAdd('${kind}','${id}')">📷 Add pictures</button>`;
}
const faceOf = (h, fallback) => { const p = h && (h.pics || [])[0]; return p ? `<img class="pface" data-pk="${p.k}" data-v="${p.t}" alt="">` : fallback; };
function rowHtml(open, onclick, face, title, bits) { return `<button class="prow${open ? ' open' : ''}" onclick="${onclick}">${face}<span class="t"><b>${title}</b><br><span>${bits}</span></span><span class="chev">${open ? '▴' : '▾'}</span></button>`; }
function charCard2(c) {
    const kit = MODES[S.mode].kit, T = kit.charTypes[c.type] || kit.charTypes.giant, pl = kit.places[c.place], open = openThing === c.id;
    const face = faceOf(c, `<span class="kid" style="width:44px;height:44px;font-size:24px;background:#c7c2e8">${T.emoji}</span>`);
    const bits = [esc(T.label), pl ? 'lives ' + esc(pl.inPlace) : '', c.gate ? '🗝️ gatekeeper' : '', c.spell ? '🪄 under a spell' : '', (c.pics || []).length ? '📷 ' + c.pics.length : ''].filter(Boolean).join(' · ');
    const row = rowHtml(open, `thingOpen('${c.id}')`, face, esc(c.name || 'No name yet'), bits);
    if (!open) return row;
    const P = (key, title, body) => personPart(c.id, key, title, body);
    return `<div class="pcard"><div class="ptop">${row}</div>
      ${P('about', '🧚 About', `<p>Name</p><input class="inp" maxlength="24" value="${esc(c.name)}" placeholder="For example Grumble" oninput="charSet('${c.id}','name',cleanName(this.value))">
        <p>What are they?</p>${seg(Object.keys(kit.charTypes).map(k => [k, kit.charTypes[k].emoji + ' ' + kit.charTypes[k].label]), c.type, `charType.bind(null,'${c.id}')`)}
        ${c.type === 'animal' ? `<p>What kind of animal?</p><input class="inp" maxlength="20" value="${esc(c.species || '')}" placeholder="Badger, rabbit, fox..." oninput="charSet('${c.id}','species',this.value.replace(/[{}<>]/g,''))">` : ''}
        <p>In stories, say:</p>${seg([['she', 'she / her'], ['he', 'he / him']], c.pron, `charPick.bind(null,'${c.id}','pron')`)}`)}
      ${P('home', '🏡 Where they live', `<p class="hint" style="margin-top:0">Stories set there will have them as the helper.</p>${seg(Object.keys(kit.places).filter(k => !kit.places[k].make).map(k => [k, kit.places[k].emoji + ' ' + kit.places[k].label]), c.place, `charPick.bind(null,'${c.id}','place')`)}
        <p>Their home</p><input class="inp" maxlength="40" value="${esc(c.house || '')}" placeholder="${esc(T.house)}" oninput="charSet('${c.id}','house',this.value.replace(/[{}<>]/g,''))">`)}
      ${P('pics', `📷 Pictures${(c.pics || []).length ? ' (' + c.pics.length + ')' : ''}`, picsPartBody('char', c.id, c.name || 'them') + `<p>What they look like, in words (for AI pictures)</p><input class="inp" maxlength="200" value="${esc(c.look || '')}" placeholder="${esc((kit.charTypes[c.type] || {}).look || '')}" oninput="charSet('${c.id}','look',this.value.replace(/[{}<>]/g,''))">`)}
      ${P('char', '🎭 Character', `<p>Something special about them (optional). Write it as you'd say it, for example: his big tummy grumbles when he is hungry</p><input class="inp" maxlength="80" value="${esc(c.quirk || '')}" oninput="charSet('${c.id}','quirk',this.value.replace(/[{}<>]/g,''))">
        ${traitsEditorHtml('char:' + c.id, (kit.traitDefaults.type || {})[c.type])}
        <p>Kind, or under a spell? A spellbound character behaves badly as the Naughty one, until kindness breaks the spell and they're good again.</p>${seg([['kind', '😊 Kind'], ['spell', '🪄 Under a spell']], c.spell ? 'spell' : 'kind', `charSpell.bind(null,'${c.id}')`)}`)}
      ${P('gate', '🗝️ The Secret Way', `<p class="hint" style="margin-top:0">A gatekeeper looks after the Secret Way into where they live, and chants as everyone goes through.</p>${seg([['no', 'No'], ['yes', '🗝️ Gatekeeper']], c.gate ? 'yes' : 'no', `charGate.bind(null,'${c.id}')`)}
        <p>Their chant (optional)</p><input class="inp" maxlength="240" value="${esc(c.chant || '')}" placeholder="Leave empty for none" oninput="charSet('${c.id}','chant',this.value.replace(/[{}<>]/g,''))">`)}
      <div class="pbtns"><button class="btn" onclick="thingClose()">Save and close</button><button class="btn red" onclick="charRemove('${c.id}')">Delete ${esc(c.name || 'them')}</button></div></div>`;
}
function placeCard(k) {
    const kit = MODES[S.mode].kit, p = kit.places[k], open = openThing === 'place:' + k, h = (S.placePics || {})[k];
    const face = faceOf(h, `<span class="kid" style="width:44px;height:44px;font-size:24px;background:#2c3a7a">${p.emoji}</span>`);
    const bits = [placeOff(k) ? '🚫 Hidden' : '✅ In stories', h && (h.pics || []).length ? '📷 ' + h.pics.length : ''].filter(Boolean).join(' · ');
    const row = rowHtml(open, `thingOpen('place:${k}')`, face, esc(p.label), bits);
    if (!open) return row;
    return `<div class="pcard"><div class="ptop">${row}</div>
      ${personPart('place:' + k, 'about', '🗺️ In stories', `<p class="hint" style="margin-top:0">Hidden places are never picked for you, and don't show in Make.</p>${seg([['on', '✅ Use in stories'], ['off', '🚫 Hide']], placeOff(k) ? 'off' : 'on', `placeUse.bind(null,'${k}')`)}`)}
      ${personPart('place:' + k, 'pics', `📷 Pictures${h && (h.pics || []).length ? ' (' + h.pics.length + ')' : ''}`, picsPartBody('place', k, p.label, 'Pictures stay on this phone. The main one shows in this list.'))}<div class="pbtns"><button class="btn" onclick="thingClose()">Save and close</button></div></div>`;
}
function homeCard() {
    const open = openThing === 'place:home', h = (S.placePics || {}).home, kit = MODES[S.mode].kit;
    const row = rowHtml(open, "thingOpen('place:home')", faceOf(h, `<span class="kid" style="width:44px;height:44px;font-size:24px;background:#7a4a2c">🏠</span>`), 'Home', esc(homeText() || kit.person.home));
    if (!open) return row;
    return `<div class="pcard"><div class="ptop">${row}</div>
      ${personPart('place:home', 'about', '🏠 Your home in stories', `<p class="hint" style="margin-top:0">Stories start and end here. Write it as the story would say it, starting with "the", for example: the little white cottage by the sea. Leave it empty for ${esc(kit.person.home)}.</p>
        <input class="inp" maxlength="60" value="${esc(S.homeText || '')}" placeholder="${esc(kit.person.home)}" oninput="S.homeText=this.value.replace(/[{}<>]/g,'');saveSettings();document.getElementById('home-ok').textContent=homeText()||S.homeText.trim()===''?'':'Please start with the, a or our.'">
        <p class="hint" id="home-ok" style="color:var(--gold)"></p>`)}
      ${personPart('place:home', 'pics', `📷 Pictures${h && (h.pics || []).length ? ' (' + h.pics.length + ')' : ''}`, picsPartBody('place', 'home', 'Home', 'Pictures stay on this phone. The main one shows in this list.'))}<div class="pbtns"><button class="btn" onclick="thingClose()">Save and close</button></div></div>`;
}
function placeUse(k, v) { S.placeOff = (S.placeOff || []).filter(x => x !== k); if (v === 'off') S.placeOff.push(k); saveSettings(); render(); }
function thingOpen(id) { openThing = openThing === id ? null : id; openPart = 'about'; editChar = openThing; render(); setTimeout(() => { const e = document.querySelector('.pcard'); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 30); }
function thingClose() { const c = charById(openThing); if (c && !c.name.trim()) { toast('Please give them a name first'); return; } openThing = null; editChar = null; saveSettings(); render(); toast('Saved'); }
function charAdd2() { charsAll(); const c = { id: newId('c'), name: '', type: 'fairy', pron: 'she', place: 'fairyland', house: '', quirk: '', spell: false }; S.chars.push(c); saveSettings(); openThing = c.id; editChar = c.id; openPart = 'about'; render(); setTimeout(() => { const i = document.querySelector('.pcard input.inp'); if (i) i.focus(); }, 50); }
function worldHtml() {
    const kit = MODES[S.mode].kit, back = `<button class="back" onclick="worldSec='';openPerson=null;openThing=null;editKid=null;editChar=null;render()" aria-label="Back">←</button>`;
    if (worldSec === 'people') return peopleHtml().replace('<div class="top"><h1>People</h1></div>', `<div class="top">${back}<h1>👥 People</h1></div>`);
    if (worldSec === 'chars') { charsAll(); S.chars = S.chars.filter(c => c.name.trim() || c.id === openThing);
        return `<div class="top">${back}<h1>🧚 Characters</h1></div><p class="hint" style="margin:0 4px 10px">Story Fairy's own characters, and any you add. They can be heroes or friends, and they're always the helper where they live.</p>
        <button class="btn wide" onclick="charAdd2()">+ Add a character</button><div class="plist">${S.chars.map(charCard2).join('')}</div>`; }
    if (worldSec === 'places') return `<div class="top">${back}<h1>🗺️ Places</h1></div><p class="hint" style="margin:0 4px 10px">Where stories happen. You can hide places, add pictures, and say what your home is like.</p>
        <div class="plist">${homeCard()}${(kit.placeGroups || [['', Object.keys(kit.places)]]).map(([g, ks]) => (g ? `<p class="subhead">${g}</p>` : '') + ks.filter(k => kit.places[k]).map(placeCard).join('')).join('')}</div>`;
    const n = (S.children || []).filter(c => c.name.trim()).length,   /* V3.25: the grown-up is one of the People now */ nc = (charsAll(), S.chars).filter(c => c.name.trim()).length, np = Object.keys(kit.places).length - (S.placeOff || []).length;
    const big = (sec, e, t, sub) => `<button class="row wbig" onclick="worldSec='${sec}';render()"><span class="e">${e}</span><span><b>${t}</b><span>${sub}</span></span></button>`;
    return `<div class="top"><h1>🌍 World</h1></div><p class="hint" style="margin:0 4px 10px">Everyone and everywhere your stories can include.</p>
      ${big('people', '👥', 'People', `${n} ${n === 1 ? 'person' : 'people'}: children and grown-ups the stories are about`)}
      ${big('chars', '🧚', 'Characters', `${nc} ${nc === 1 ? 'character who lives' : 'characters who live'} in the places: giants, fairies, animals and more`)}
      ${big('places', '🗺️', 'Places', `${np} places in stories, and your home`)}`;
}

function kidRemove(id) {
    const c = childById(id); if (!c) return;
    sheet(`Remove ${esc(c.name || 'this child')}?`, 'Their saved stories will stay in My Stories.', 'Remove', () => {
        S.children = S.children.filter(k => k.id !== id); saveSettings(); delete tonight[id]; LS.set('tonight', tonight);
        saved.forEach(s => { if (s.child === id) s.child = null; }); LS.set('saved', saved);
        activeIds = activeIds.filter(k => k !== id); editKid = null; openPerson = null; (c.pics || []).forEach(p => audioDel(p.k)); render();
    }, true);
}
function toggleListener(id) {
    let ids = activeIds.includes(id) ? activeIds.filter(x => x !== id) : activeIds.concat(id);
    if (!ids.length) { toast('Someone needs to be listening'); return; }
    LS.set('who', ids); activeIds = ids; starId = ids[0]; whoPicks = ids.slice(); choice.friend = null; choice.heroes = []; render();
}
// =====================================================================
// V0.41: Help tours. A spotlight on each button, the words read aloud, and Back, Next and Stop.
// (Spoken text: no sentence ends with "to", and no "Shhh".)
// =====================================================================
const $q = sel => [...document.querySelectorAll(sel)].find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }) || null;
const tabBtn = n => [...document.querySelectorAll('.tabs button')][n] || null;
const goTab = (scr, then, sec) => () => { sheetClose(); if (scr === 'grown') { pinOk = true; pinThen = null; moreSec = sec || ''; } if (scr === 'saved') libFolder = null; screen = scr; render(); if (then) then(); };
let tourHadStory = null;
function needStory() { if (!cur) { tourHadStory = false; choice.length = choice.length || 'short'; cur = buildStory(choice); remember(cur); } }
/** The choices under a heading on Make (past any little group headings, like "Close to home"). */
function labGrid(text) { const hd = [...document.querySelectorAll('h2.lab')].find(x => x.textContent === text); let e = hd && hd.nextElementSibling; while (e && !(e.classList.contains('grid'))) e = e.nextElementSibling; return e || hd; }
const TOURS_LIST = [
  { id: 'start', emoji: '🧭', title: 'Getting started', sub: 'The five tabs, and who is listening', steps: [
    { say: 'Welcome to Story Fairy. This short tour shows you around. Tap Next to go on, or Stop at any time.' },
    { setup: goTab('saved'), target: () => $q('.tabs'), say: 'Along the bottom are five tabs: Stories, Make, Story, World and More.' },
    { target: () => tabBtn(0), say: 'The Stories tab keeps all the stories you save, in folders.' },
    { target: () => tabBtn(1), say: 'The Make tab is where you make a new story, by choosing who is in it, where it happens, and what happens.' },
    { target: () => tabBtn(2), say: 'The Story tab shows the story you are reading, like a book lying open on the bed. Whatever story you make will be open here, in this tab.' },
    { target: () => tabBtn(3), say: 'The World tab holds everyone and everywhere your stories can include: the people, the characters and the places. It asks for your PIN first, so little fingers cannot change them.' },
    { target: () => tabBtn(4), say: 'The More tab has everything else. For example: who is listening, backups, and these tours.' },
    { setup: goTab('grown'), target: () => $q('.whochip') && $q('.whochip').closest('.card'), say: 'This is what you see when you tap the More tab. At the top, you choose who is listening tonight. The stories are about them.' },
    { say: 'That is the end of this tour. You will find other tours in the More tab, under Help. One shows you how to make a story. Another shows you how to read, and how to record your own voice. There are also tours on improving a story, and on keeping your stories safe.' }] },
  { id: 'make', emoji: '✨', title: 'Making a story', sub: 'Who, where, what happens, and more', steps: [
    { setup: goTab('saved'), target: () => tabBtn(1), say: 'Next, we will go into Make. To get there yourself, you tap Make at the bottom.' },
    { setup: goTab('build', () => { remakeFrom = null; makeGo(0); }), target: () => $q('.msteps'), say: 'You choose, and Story Fairy\'s story engine makes a brand-new story from your choices. Making a story is a few short pages. The steps along the top show which page you are on. Tap any of them to jump straight to that page.' },
    { target: () => labGrid("Who's in this story?"), say: 'The first page is who is in the story. Only the ones you select come along. The children who are listening are already chosen.' },
    { target: () => $q('.whosum'), say: 'Further down, you can add a grown-up, like Papa, friends, a pet or a storybook friend, the gatekeeper, and a naughty one. And here at the bottom, it says exactly who will be in the story.' },
    { target: () => $q('.mknav'), say: 'At the bottom, Next goes on, and Previous goes back. A long page comes in parts, and the line under the steps says which part you are on, so Next takes you through the parts first, then on to the next page. Make it makes the story straight away, from any page. Anything you have not chosen is picked for you.' },
    { setup: () => makeGo(1), target: () => labGrid('Where?'), say: 'The next page is where the story happens. The places are in groups: close to home, further away, around the world, up in space, and magical lands, like Dinosaur Valley, or a Faraway Land that is made up for each story. At the end, you can choose a season or a special day, like Christmas or Bonfire Night.' },
    { setup: () => makeGo(2), target: () => labGrid('The adventure'), say: 'Then the adventure: what happens in the story. These are in groups too: finding things, magic, helping, trying and learning, and special days. Older children have adventures of their own, which appear when the story is about them.' },
    { setup: () => makeGo(3), target: () => labGrid('Way of telling'), say: 'Then how the story is told: the way of telling, a line for the children to join in with, and questions for them to answer. The time at the bottom shows how long the story will take to read aloud.' },
    { setup: () => makeGo(4), target: () => $q('.mstep'), say: 'From here on, the pages are extras, and you can skip them. The journey: how they get there, a magic object, and a special power. Then feelings: something to grow through, a little quirk, a strength to celebrate, a falling out, or a theme. And last of all, the ending.' },
    { setup: goTab('saved'), target: () => $q('button[onclick="go(\'classics\')"]'), say: 'And in Stories, there are Classic Tales: fairy tales, fables and Beatrix Potter, gently retold for bedtime.' },
    { say: 'That is the end of this tour. Happy story making!' }] },
  { id: 'voice', emoji: '🎙️', title: 'Reading, and your voice', sub: 'Read to me, the player buttons, recording, sending', steps: [
    { setup: goTab('saved'), target: () => tabBtn(2), say: 'Next, we will go into Story. To get there yourself, you tap Story at the bottom.' },
    { setup: () => { needStory(); goTab('story')(); }, target: () => $q('.story h1.t'), say: 'This is what you see when you tap Story: the open story, with its pictures.' },
    { target: () => $q('#readbtn'), say: 'Tap Play, and the phone reads the story aloud. If the story has questions for the listener, it pauses after each one, so the children can answer.' },
    { target: () => $q('#readbtn'), say: 'While it is reading, a strip appears at the bottom with Back, Pause, Stop and Next, and it goes away when the story stops. You can also tap any part of the story to start reading from there. Pause carries on from the same place. Stop goes back to the beginning.' },
    { target: () => $q('.sbar4 .sb:nth-child(3)'), say: 'To read the story yourself, tap Record. You read one part at a time, and then the children hear your voice, instead of the reading voice.' },
    { target: () => $q('.sbar4 .sb:nth-child(4)'), say: 'Send lets you send your recording straight into WhatsApp, or copy the words. Save, the first button, keeps the story in Stories. The buttons go in the usual order, left to right: improve the story before you record it.' },
    { say: 'That is the end of this tour. Sweet dreams!' }] },
  { id: 'improve', emoji: '🤖', title: 'Improving a story', sub: 'Using Claude and ChatGPT, and adding pictures', steps: [
    { setup: () => { needStory(); goTab('story')(); }, target: () => $q('.sbar4 .sb:nth-child(2)'), say: 'Tap Improve, at the top, to make a story better with an AI, and to add pictures.' },
    { setup: () => { imp = { text: '', pic: null, picUrl: '', noPic: false, changes: '', copied: false }; screen = 'improve'; render(); }, target: () => $q('h2.step') && $q('.impbox'), say: 'This is what you see when you tap Improve. Step one, if you like: choose the feel, such as funny or exciting. Step two: tap Copy the story for the AI.' },
    { target: () => $q('button[onclick="sendToStoryFairy()"]'), say: 'Step three: tap Send it to the Story Fairy. Your own email app opens, with the story and your wishes ready to send. The Story Fairy emails your customised story back tomorrow, in time for bedtime. Then copy it from the email.' },
    { target: () => $q('button[onclick="impPasteStory()"]'), say: 'Step four: come back here and tap Paste the reply here. A green line tells you it looks good.' },
    { target: () => $q('.impframe'), say: 'Step five: add a picture. ChatGPT is best for pictures. Copy the picture request, paste it into ChatGPT, and then paste the picture here, or choose it from your phone. A story can have several pictures. They come up as the story is read.' },
    { target: () => $q('#imp-save'), say: 'Step six: save. If the story has your recording, you are told which parts need recording again.' },
    { setup: () => { imp = null; screen = 'story'; render(); }, say: 'That is the end of this tour.' }] },
  { id: 'keep', emoji: '📚', title: 'Stories, folders and backups', sub: 'Folders, stars, changing choices, keeping them safe', steps: [
    { setup: goTab('story'), target: () => tabBtn(0), say: 'Next, we will go into Stories. To get there yourself, you tap Stories at the bottom.' },
    { setup: goTab('saved'), target: () => $q('.folders'), say: 'This is what you see when you tap Stories. Recently heard has the last five stories you have not saved. Your saved stories live in folders.' },
    { target: () => $q('#lib-q'), say: 'To find a story, type in the search box: a name, a place, an adventure, or any word from the story or your notes. Christmas, Japan or Spike, for example.' },
    { target: () => [...document.querySelectorAll('.folder')][1], say: 'Favourites collects every story you have given a heart.' },
    { target: () => $q('.folder.add'), say: 'Make as many folders as you like, with New folder.' },
    { setup: () => { libFolder = 'f_main'; libSel = null; libOpen = null; render(); }, target: () => $q('.sortbar'), say: 'Inside a folder, you can sort the stories, or tap Select, and then export, move or delete several at once.' },
    { target: () => $q('.srow .sact'), say: 'Tap the heart to make a story a favourite, and tap the stars to give it a score. The round button opens the story up, and shows how it was made, its pictures, and your notes. You can change the choices there too.' },
    { setup: goTab('grown'), target: () => $q('#backup-card'), say: 'And in More, Backup keeps everything safe, including your recordings. Make a backup now and then, and keep the file somewhere safe, like Google Drive.' },
    { setup: goTab('grown', null, 'moving'), target: () => $q('#sent-card'), say: 'In More, under Moving stories, Export and Import move stories onto another phone, with their recordings and pictures.' },
    { say: 'That is the end of this tour.' }] }];
let tour = null;
function tourStart(id) {
    const t = TOURS_LIST.find(x => x.id === id); if (!t) return;
    stopReading(); tourHadStory = null; tour = { t, i: 0, mute: LS.get('tourMute', false) }; tourShow();
}
function tourSpeak(text) {
    try { speechSynthesis.cancel(); } catch (e) {}
    if (!tour || tour.mute || !('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text), v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB'; u.rate = Math.min(1, S.rate + 0.1);
    try { speechSynthesis.speak(u); } catch (e) {}
}
function tourShow() {
    if (!tour) return;
    const st = tour.t.steps[tour.i];
    try { if (st.setup) st.setup(); } catch (e) {}
    setTimeout(() => {
        if (!tour) return;
        let el = null; try { el = st.target ? st.target() : null; } catch (e) {}
        if (el && screen === 'build') { partFor(el); try { el = st.target ? st.target() : null; } catch (e) {} }
        if (el) el.scrollIntoView({ block: 'center' });
        setTimeout(() => {
            if (!tour) return;
            let box = document.getElementById('tour'); if (!box) { box = document.createElement('div'); box.id = 'tour'; box.className = 'tin'; document.body.appendChild(box); setTimeout(() => box.classList.remove('tin'), 900); }   // V1.59: the tour fades in gently
            const r = el ? el.getBoundingClientRect() : null, last = tour.i === tour.t.steps.length - 1;
            const sT = r ? Math.max(8, r.top - 6) : 0, sB = r ? Math.min(innerHeight - 12, r.bottom + 6) : 0, sL = r ? Math.max(8, r.left - 6) : 0, sR = r ? Math.min(innerWidth - 8, r.right + 6) : 0;   // V1.60: the ring stays inside the screen
            const spot = r ? `<div class="tspot" style="left:${sL}px;top:${sT}px;width:${sR - sL}px;height:${sB - sT}px"></div>` : '<div class="tdim"></div>';
            const low = r && r.top + r.height / 2 > innerHeight * 0.55;
            box.innerHTML = spot + `<div class="tcard ${r ? (low ? 'top' : 'bottom') : 'mid'}"><div class="thead"><b>${tour.t.emoji} ${esc(tour.t.title)}</b><span class="tstep">Step ${tour.i + 1} of ${tour.t.steps.length}</span>
                <button onclick="tour.mute=!tour.mute;LS.set('tourMute',tour.mute);tour.mute?speechSynthesis.cancel():tourSpeak(tour.t.steps[tour.i].say);tourShow()" aria-label="Sound">${tour.mute ? '🔇' : '🔊'}</button></div>
              <p>${esc(st.say)}</p>
              <div class="tbtns"><button onclick="tourEnd()">Stop</button>${tour.i ? '<button onclick="tourGo(-1)">◀ Previous</button>' : ''}<button class="tnext" onclick="${last ? 'tourEnd()' : 'tourGo(1)'}">${last ? 'Finish ✓' : 'Next ▶'}</button></div></div>`;
            if (!tour.spoke || tour.spoke !== tour.i) { tour.spoke = tour.i; tourSpeak(st.say); }
        }, el ? 260 : 40);
    }, 120);
}
function tourGo(d) { if (!tour) return; tour.i = Math.max(0, Math.min(tour.t.steps.length - 1, tour.i + d)); tourShow(); }
function tourEnd() {
    try { speechSynthesis.cancel(); } catch (e) {}
    const b = document.getElementById('tour'); if (b) b.remove();
    const id = tour && tour.t.id; tour = null; imp = null; libSel = null;
    if (id === 'start') { screen = 'saved'; libFolder = null; render(); window.scrollTo(0, 0); }   // V1.53: the first tour ends on the first tab
    else if (id === 'keep') { pinOk = true; screen = 'grown'; render(); setTimeout(() => { const c = document.getElementById('help-card'); if (c) c.scrollIntoView({ block: 'start' }); }, 60); }
    else if (id === 'make') { screen = 'build'; render(); window.scrollTo(0, 0); }
    else { screen = cur ? 'story' : 'saved'; render(); window.scrollTo(0, 0); }
}
window.addEventListener('resize', () => { if (tour) tourShow(); });

let moreSec = '';   // V3.07: More is a short menu; each section opens on its own page
const MORE_SECS = [['kids', '👨‍👩‍👧', 'The children and the stories', 'Where People, Characters and Places went'], ['book', '🐉', 'Storybook characters', 'The heroes and friends who can star in any story'], ['reading', '📖', 'Reading', 'Text size, the reading voice, age group, learning'], ['moving', '📦', 'Moving stories', 'Export and import, to another phone'], ['other', '⚙️', 'Other things', 'PIN, privacy, start again']];
function settingsHtml() {
    const all = settingsAll(), bits = all.split('<h2 class="lab moresec">'), ver = '<div class="ver" onclick="devToolsTap()">Story Fairy V' + APP_VERSION + '</div><div class="ver" style="margin-top:2px">© 2026 Laurence Wright. All rights reserved.</div><div class="ver" style="margin-top:8px;line-height:1.5">Story engine by Laurence Wright, written with the help of Claude (Anthropic) and Muse. Thank you both.</div>';
    const secs = bits.slice(1).map(b => { const t = b.slice(0, b.indexOf('</h2>')); return [t, b.slice(b.indexOf('</h2>') + 5).replace(ver, '')]; });
    const k = MORE_SECS.findIndex(m => m[0] === moreSec), sec = k >= 0 && secs.find(x => x[0] === MORE_SECS[k][2]);
    if (sec) return `<div class="top"><button class="back" onclick="moreSec='';render();window.scrollTo(0,0)" aria-label="Back">←</button><h1>${MORE_SECS[k][1]} ${esc(sec[0])}</h1></div>${sec[1]}`;
    return bits[0] + MORE_SECS.filter(m => secs.some(x => x[0] === m[2])).map(m => `<button class="row" id="more-${m[0]}" style="margin:6px 0" onclick="moreSec='${m[0]}';render();window.scrollTo(0,0)"><span class="e">${m[1]}</span><span><b>${esc(m[2])}</b><span>${esc(m[3])}</span></span></button>`).join('') + ver;
}
function settingsAll() {
    const vs = voices(), cv = pickVoice();
    S.children = S.children.filter(c => c.name.trim() || c.id === editKid);
    return `<div class="top"><h1>More</h1></div>
      ${kidsList().length ? `<div class="card"><h3>Who's listening?</h3><p>Stories are about whoever is listening, unless you choose someone else in Make.</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">${kidsList().map(c => `<button class="whochip ${activeIds.includes(c.id) ? 'on' : ''}" onclick="toggleListener('${c.id}')">${badge(c, 26)} ${esc(c.name)}</button>`).join('')}</div></div>` : ''}
      <div class="card" id="help-card"><h3>❓ Help: how Story Fairy works</h3><p>Short spoken tours. Each one lights up the buttons as it explains them.</p>
        ${TOURS_LIST.map(t => `<button class="row" style="margin:6px 0" onclick="tourStart('${t.id}')"><span class="e">${t.emoji}</span><span><b>${esc(t.title)}</b><span>${esc(t.sub)}</span></span></button>`).join('')}</div>
      <div class="card" id="backup-card"><h3>💾 Backup</h3>${bkCardHtml()}${backupNote()}
        <p>Or one file with everything: stories, folders, characters, settings, pictures and <b>your recordings</b>. Save it somewhere safe, like Google Drive.</p>
        <button class="btn" onclick="backupNow()">💾 Back up Story Fairy</button><button class="btn" onclick="restoreAsk()">📂 Restore from a backup</button></div>
      <h2 class="lab moresec">The children and the stories</h2>
      <div class="card"><h3>👥 People</h3><p>The children and grown-ups the stories are about now live in their own tab.</p>
        <button class="btn" onclick="pinOk=true;openPerson=null;worldSec='people';go('world')">🌍 Open the World tab</button></div>
      <div class="card"><h3>🧚 Characters and 🗺️ Places</h3><p>These now live in the World tab too.</p><button class="btn" onclick="pinOk=true;worldSec='chars';go('world')">🧚 Characters</button><button class="btn" onclick="pinOk=true;worldSec='places';go('world')">🗺️ Places</button></div>
      <h2 class="lab moresec">Storybook characters</h2>${storybookCardHtml()}
      <h2 class="lab moresec">Reading</h2>
      <div class="card"><h3>Text size</h3><p>How big the words are on the Story screen.</p>
        <div class="tsize"><span></span><button onclick="fontStep(-2)" aria-label="Smaller text">A−</button><button onclick="fontStep(2)" aria-label="Bigger text">A+</button></div>
        <p style="font-family:Georgia,serif;font-size:${S.fontSize}px;line-height:1.5;margin:10px 0 0" id="tsz-demo">Once upon a time…</p></div>
      <div class="card"><h3>Reading voice</h3><p>When there's no recording, the phone reads the story. Some voices sound warmer than others: try a few.</p>
        ${vs.length ? `<select class="inp" style="font-size:16px" onchange="S.voice=this.value;saveSettings()">${vs.map(v => `<option value="${esc(v.voiceURI)}" ${cv && v.voiceURI === cv.voiceURI ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select>` : `<p>No voices found yet. They sometimes appear after a moment.</p>`}
        <p style="margin-top:12px">Speed:</p>${seg([[0.75, 'Very slow'], [0.85, 'Slow'], [0.95, 'Gentle'], [1.05, 'Normal']], S.rate, 'setRate')}
        <button class="btn" style="margin-top:12px" onclick="tryVoice()">🔊 Try the voice</button></div>
      <div class="card"><h3>Age group</h3><p>Bedtime Adventures are pitched at about eight and up, and younger bright readers are welcome. Only Bedtime Adventures is ready so far.</p>
        ${seg(Object.keys(MODES).map(k => [k, MODES[k].emoji + ' ' + MODES[k].label + (MODES[k].on ? '' : ' · soon'), !MODES[k].on]), S.mode, 'setMode')}</div>
      ${learnHtml()}
      <h2 class="lab moresec">Moving stories</h2>
      <div class="card" id="sent-card"><h3>📦 Export and Import</h3><p>Export puts stories, with their recordings and pictures, into one file, to move onto another phone. Import adds stories from a file like that, or from a story file someone sent you. Only open files from people you know.</p>
        ${pendingStories().map(s => `<div class="mini"><span>⏳</span><span class="t"><b>${esc(s.title)}</b><br><span style="color:var(--soft)">${s.voice ? 'Read by ' + esc(s.voice.by) + ' · ' : ''}waiting for you to listen</span></span><button class="btn" onclick="requirePin(()=>reviewStory('${s.id}'),'Type your PIN to listen to a story someone sent')">Listen</button></div>`).join('')}
        <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" style="flex:1;margin:0" onclick="exportAsk()">📤 Export</button><button class="btn" style="flex:1;margin:0" onclick="importAsk()">📥 Import</button></div>
        <input type="file" id="openfile" accept=".json,application/json,.storytime" style="display:none" onchange="importStory(this)"></div>
      <h2 class="lab moresec">Other things</h2>
      ${hidden.segs.length || hidden.classics.length ? `<div class="card"><h3>👎 Story pieces turned off</h3><p>You've asked for some story pieces${hidden.classics.length ? ' or Classic Tales' : ''} not to be used again.</p>
        <button class="btn" onclick="hidden={segs:[],classics:[]};LS.set('hidden',hidden);render();toast('Everything can be used again')">Allow everything again</button></div>` : ''}
      ${S.devTools === false ? '' : `<div class="card"><h3>Help improve Story Fairy</h3><p>If a story had a rough patch, copy it with the details and send it to Claude, so the wording can be fixed in the app.</p><button class="btn" onclick="copyDetailsForClaude()">🧩 Copy the last story, with details</button></div>`}
      <div class="card"><h3>PIN</h3><button class="btn" onclick="pinOk=false;pinStage='new';pinEntry='';render()">Change the PIN</button></div>
      <div class="card"><h3>Privacy</h3><p>Story Fairy keeps everything on this phone: no accounts, no adverts and no tracking. If you choose a backup folder, copies are saved to Downloads at your choice. A story only leaves the phone if you send it yourself.</p><a class="btn" href="./privacy.html">Read the privacy policy</a></div>
      <div class="card"><h3>More from the makers of Story Fairy</h3>
        <p style="margin-bottom:6px"><b>🧭 Going on a trip?</b> Trekta maps your travels: the places you visit, the routes you take and your photos, all kept on your phone.</p>
        <a class="btn" style="display:inline-block;text-decoration:none" href="https://cornishman2.github.io/trekta/" target="_blank" rel="noopener">Have a look at Trekta</a>
        <p style="margin:14px 0 6px"><b>🪙 Into metal detecting?</b> Detekta keeps a log of your digs and finds, with maps of where you searched and what turned up.</p>
        <a class="btn" style="display:inline-block;text-decoration:none" href="https://cornishman2.github.io/gps/" target="_blank" rel="noopener">Have a look at Detekta</a></div>
      <div class="card"><h3>Start Story Fairy again</h3><p>Wipes Story Fairy completely: the children, settings, saved stories, recordings and pictures, so it opens with the welcome, as on the first day.</p>
        <button class="btn red" onclick="resetAsk()">Start Story Fairy again</button></div>
      <div class="ver" onclick="devToolsTap()">Story Fairy V${APP_VERSION}</div>`;
}
function leaveGrown() {
    S.children = S.children.filter(c => c.name.trim()); saveSettings(); pinOk = false; editKid = null;
    activeIds = activeIds.filter(id => kidsList().some(c => c.id === id));
    if (kidsList().length === 1 && !activeIds.length) { activeIds = [kidsList()[0].id]; starId = activeIds[0]; }
    if (kidsList().length && !activeIds.length) activeIds = kidsList().map(c => c.id);
    go('saved');
}
function setMode(m) { if (MODES[m] && MODES[m].on) { S.mode = m; saveSettings(); render(); } }
function setRate(r) { S.rate = r; saveSettings(); render(); }
function tryVoice() {
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance('Once upon a time, there was a little dragon who loved bedtime stories.'); const v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; } u.rate = S.rate; speechSynthesis.speak(u); } catch (e) { toast('This phone has no reading voice'); }
}
function hideStory(id) {
    const r = saved.find(x => x.id === id) || recentFull.find(x => x.id === id) || recent.find(x => x.id === id); if (!r) return;
    if (r.kind !== 'classic' && !(r.segs || []).length) { toast('This story was not made from story pieces'); return; }
    sheet("Don't tell this again?", r.kind === 'classic' ? `"${esc(r.title)}" will be taken off the Classic Tales shelf.` : `The parts of "${esc(r.title)}" won't be used in new stories.`, "Don't tell again", () => {
        if (r.kind === 'classic') hidden.classics.push(r.cid);
        else hidden.segs = Array.from(new Set(hidden.segs.concat(r.segs.filter(s => !/^search\./.test(s)))));
        LS.set('hidden', hidden); render(); toast(r.kind === 'classic' ? 'Taken off the Classic Tales shelf' : "Those pieces won't be used again");
    }, true);
}
function sheet(title, text, okLabel, fn, red) {
    document.getElementById('sheet-in').innerHTML = `<h3>${esc(title)}</h3><p>${text}</p><div class="acts"><button onclick="sheetClose()">${red ? 'Cancel' : 'Not now'}</button><button class="ok ${red ? 'red' : ''}" id="sheetok">${esc(okLabel)}</button></div>`;
    document.getElementById('sheet').classList.add('show');
    document.getElementById('sheetok').onclick = () => { sheetClose(); fn(); };
}
function sheetClose() { document.getElementById('sheet').classList.remove('show'); }

// ---------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------
(function sky() { const s = document.getElementById('sky'); let h = ''; for (let i = 0; i < 45; i++) h += `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${(Math.random() * 4).toFixed(1)}s;${Math.random() < .2 ? 'width:4px;height:4px;' : ''}"></i>`; s.innerHTML = h; })();
try { speechSynthesis.onvoiceschanged = () => { if (screen === 'grown' && pinOk) render(); }; } catch (e) {}
window.addEventListener('popstate', () => { if (screen === 'record') recExit(); else if (screen === 'edit') editCancel(); else if (screen === 'improve') impCancel(); else if (screen !== 'home' && screen !== 'who') go('home'); history.pushState(null, ''); });
history.pushState(null, '');
saveSettings();
migratePapa(); syncPapa(); saveSettings();   // V3.25: the grown-up becomes one of the People
// Open on My Stories, with whoever was listening last time (to start with, all the children)
activeIds = (LS.get('who', null) || kidsList().map(c => c.id)).filter(id => kidsList().some(c => c.id === id));
if (!activeIds.length && kidsList().length) activeIds = kidsList().map(c => c.id);
starId = activeIds[0] || null; whoPicks = activeIds.slice();
folderSetup();
{ const openId = LS.get('open', null), o = openId && (saved.find(s => s.id === openId && !s.pending) || recentFull.find(s => s.id === openId));
  if (o) cur = Object.assign({}, o, { fromSaved: saved.some(s => s.id === o.id) }); }
screen = cur ? 'story' : 'saved';
if (!S.children.length && !LS.get('welcomed', false) && !LS.get('pin', null)) welcomeStart();   // first time: the welcome
else if (S.children.length) LS.set('welcomed', true);
render();
try { bkInit(); } catch (e) {}
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
