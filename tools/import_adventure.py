#!/usr/bin/env python3
"""Story Fairy: plug a new adventure from Muse into the story engine, safely.

Usage:  python3 tools/import_adventure.py form.txt
  - Checks every line of the form against the rules.
  - If anything is wrong, nothing is changed, and it prints a FIX LIST to paste back to Muse.
  - If it is all right, it adds the adventure to the kit chunks in tools/src/kit/, builds the app into tools/out/current,
    makes 3,000 test stories with the new adventure and runs the checks on them.
"""
import sys, os, re, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
KITDIR = os.path.join(HERE, 'src', 'kit')   # V4.240: kit split into kit-1.js ... kit-N.js
def kit_files():
    return sorted((os.path.join(KITDIR, f) for f in os.listdir(KITDIR) if re.fullmatch(r'kit-\d+\.js', f)),
                  key=lambda f: int(re.search(r'kit-(\d+)\.js$', f).group(1)))

# the self-adjusting words a new adventure may use, and what they become
TOKENS = {
 '{Name}': "the hero's name (or 'Tula and Sam')", '{He}': 'She / He / They', '{he}': 'she / he / they', '{his}': 'her / his / their', '{him}': 'her / him / them', '{His}': 'Her / His / Their',
 '{tThey}': "she or they (they only when there's company)", '{TThey}': 'She or They', '{tTheir}': 'her or their', '{tThem}': 'her or them', '{tWere}': 'was or were',
 '{tEvery}': 'she or everyone', '{TEvery}': 'She or Everyone', '{tEveryObj}': 'her or everyone', '{We}': 'I or We (in speech)', '{weI}': 'I or we (in speech)', '{meUs}': 'me or us (in speech)', '{tUs}': 'me or us (in speech)',
 '{helper}': "the helper's name", '{hshe}': "the helper's she/he", '{hhis}': "the helper's her/his", '{hher}': "the helper's her/him",
 '{place}': 'the place, e.g. the Forest', '{inPlace}': 'in the place, e.g. in the Forest', '{spot1}': 'a spot in the place', '{spot2}': 'another spot', '{spot3}': 'a third spot',
 '{snug}': 'a cosy spot in the place', '{high}': 'a high spot in the place', '{bridge}': 'a crossing in the place', '{step}': 'the first thing found (from STEP)',
}
PAPA_TOKENS = {'{papa}': "the grown-up's name", '{papaHis}': "the grown-up's her/his", '{papaHe}': "the grown-up's she/he"}
FIELDS = [  # form heading, kit key, kind, how many lines
 ('KEY', 'key', 'one', 1), ('LABEL', 'label', 'one', 1), ('EMOJI', 'emoji', 'one', 1), ('TITLE', 'title', 'one', 1),
 ('PART', 'part', 'one', 1), ('WAIT FOR', 'waitFor', 'one', 1), ('HARD', 'hard', 'one', 1), ('STEP', 'step', 'one', 1),
 ('STEPS', 'steps', 'list', 2), ('REFRAIN', 'refrain', 'list', 3), ('START', 'start', 'list', 2), ('SEARCH', 'search', 'list', 3),
 ('SETBACK', 'setback', 'list', 3), ('HELPER', 'helper', 'list', 2), ('HELPER FOUND', 'helperFound', 'opt1', 1), ('SOLVE', 'solve', 'list', 2),
 ('STRONG', 'strong', 'one', 1), ('FLY', 'fly', 'opt1', 1), ('FLY EARLY', 'flyEarly', 'opt1', 1), ('SETBACK AFTER FIND', 'setbackAfter', 'opt1', 1), ('PAPA', 'papa', 'opt1', 1), ('AGES', 'ages', 'opt1', 1)]
US = r'\b(color|colors|colored|colorful|favorite|favorites|mom|mommy|gray|center|neighbor|neighbors|flavor|cozy|pajamas|candy|traveled|traveling|jewelry|realize|realized|organize|apologize|apologized|airplane|cookie|cookies|sidewalk|vacation)\b'
GROUP = r'\b(everyone|everybody|they|their|them|themselves|each other)\b'

def parse(text):
    text = re.sub(r'\s*[—–]\s*([^—–.!?]{1,40}[!?])\s*[—–]\s*', r', \1 ', text)   # aside between dashes: ', achoo! and'
    text = re.sub(r'\s*[—–]\s*', ', ', text)
    text = text.replace('“', '"').replace('”', '"').replace('‘', "'").replace('’', "'")
    heads = {f[0]: f for f in FIELDS}; got = {}; cur = None
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith('```'): continue
        m = re.match(r'^([A-Z][A-Z ]+):\s*(.*)$', line)
        if m and m.group(1).strip() in heads:
            cur = m.group(1).strip(); got[cur] = []
            if m.group(2).strip(): got[cur].append(m.group(2).strip())
        elif cur:
            got[cur].append(re.sub(r'^[-*•]\s*', '', line))
    return got

WARN = []
def check(got):
    fix = []
    for head, key, kind, n in FIELDS:
        v = got.get(head)
        if not v:
            if kind != 'opt1': fix.append(f'{head}: missing. Please add it.')
            continue
        if kind in ('one', 'opt1') and len(v) != 1: fix.append(f'{head}: should be one line, but has {len(v)}.')
        if kind == 'list' and len(v) != n: fix.append(f'{head}: needs exactly {n} lines (one per line, starting with "- "), but has {len(v)}.')
        for i, t in enumerate(v, 1):
            where = f'{head}' + (f' line {i}' if kind == 'list' else '')
            ok = dict(TOKENS, **(PAPA_TOKENS if head == 'PAPA' else {}))
            for tk in re.findall(r'\{[^}]*\}', t):
                if tk not in ok: fix.append(f'{where}: {tk} is not one of the self-adjusting words. Please use only the ones in the list.')
            if t.count('{') != t.count('}'): fix.append(f'{where}: a curly bracket is not closed.')
            if head in ('KEY',):
                if not re.fullmatch(r'[a-z]{3,16}', t): fix.append('KEY: one word, small letters only, e.g. dragon.')
                continue
            if head in ('LABEL', 'EMOJI'): continue
            if head.startswith('HELPER') and re.search(r"\bI (have |had |once )?(flown|flew|swam|swum|hopped|galloped|slithered|crawled)\b|\bmy (wings|tail|fins|hooves|paws|beak|whiskers)\b", t): fix.append(f'{where}: the helper talks about flying, swimming or a body part, but the helper can be anyone (a snail, a park keeper...). Please make the helper\'s words true of every helper.')
            if re.search(r"\b(sun (is|was) (shining|high|blazing)|midday|noon|this morning'?s? sun|bright morning|sunny afternoon)\b", t, re.I): fix.append(f'{where}: daytime words in a bedtime story (the stories happen in the evening). Please make it evening, dusk or night.')
            if re.search(r'\b(said|whispered|told) (it|her worry|his worry|their worry) out loud\b', t) and '"' not in t: fix.append(f'{where}: the worry is said out loud, but never actually said. Please put the words in speech marks.')
            if head == 'SETBACK AFTER FIND':
                if not re.fullmatch(r'[123](\s*,\s*[123])*', t.strip()): fix.append('SETBACK AFTER FIND: the numbers of the setbacks that need the find first, e.g. 1')
                continue
            if head == 'AGES':
                if not re.fullmatch(r'(little|junior|older|adult)(\s*,\s*(little|junior|older|adult))*', t.strip()): fix.append('AGES: a list from little, junior, older, adult, e.g. junior, older')
                continue
            if t.count('"') % 2: fix.append(f'{where}: the speech marks don\'t pair up (an opening " without a closing one, or the other way round).')
            if re.search(r'\bto[.!?,]*"?\s*$', t) or re.search(r'\bto[.!?]', t): fix.append(f'{where}: a sentence ends with "to". Please reword it.')
            if re.search(r'\bs+h+h+\b', t, re.I): fix.append(f'{where}: please don\'t use "Shhh".')
            for w in re.findall(US, t, re.I): fix.append(f'{where}: "{w}" is American spelling or wording. Please use the British form.')
            core = re.sub(r'^(a|an|the|some)\s+', '', (got.get('STEP') or [''])[0].lower())
            if head == 'STEPS' and core and core not in t.lower():
                fix.append(f'{where}: should be a twin of STEP, so one trail keeps one name all story. Keep "{core}" and add a word before it, for example: a warm {core}')
            if head in ('STEP', 'STEPS') and ',' in t:
                fix.append(f'{where}: no commas please. This phrase goes in the middle of sentences, so put any extra word before the noun (a warm trail, not a trail, still warm).')
            if head in ('STEP', 'STEPS', 'WAIT FOR'):
                if re.search(r'[.!?]$', t): fix.append(f'{where}: this is a phrase that goes inside a sentence, so no full stop at the end.')
                if head != 'WAIT FOR' and not re.match(r'^(a|an|the|some|two|three)\b', t): fix.append(f'{where}: please start with "a", "an", "the" or "some", e.g. a trail of tiny footprints.')
            elif head not in ('TITLE', 'PART'):
                if not re.search(r'[.!?]"?$', t): fix.append(f'{where}: please end with a full stop, ! or ?.')
            if head in ('SEARCH', 'HELPER', 'SOLVE') and '{step}' in t:   # the step's own describing words must not be said again next to it
                for tw in (got.get('STEPS') or []) + (got.get('STEP') or []):
                    for w in re.findall(r'[a-z]+', tw.lower()):
                        if w not in ('a','an','the','some','of','and','with','too','for','to','in','on') and w not in core.split() and re.search(r'\b' + w + r'\b', t.lower().replace('{step}', '')):
                            fix.append(f'{where}: "{w}" is one of the step\'s own words (from STEP/STEPS), so next to {{step}} it can come out twice. Please describe it with other words.'); break
            if head == 'PART' and not t.endswith('?'): fix.append('PART: should be a short question, e.g. Finding the golden egg?')
            if head == 'REFRAIN' and '"' not in t: fix.append(f'{where}: the refrain is something said aloud, so it needs speech marks.')
            if head in ('START', 'SEARCH', 'SETBACK', 'HARD', 'STRONG', 'FLY', 'FLY EARLY') and re.search(GROUP, re.sub(r'"[^"]*"', '', t), re.I):
                WARN.append(f'{where}: uses a group word ({", ".join(sorted(set(x.lower() for x in re.findall(GROUP, re.sub(chr(34)+"[^"+chr(34)+"]*"+chr(34), "", t), re.I))))}). Fine if someone else is there in that moment. If the child could be on her own, use {{tThey}}, {{tTheir}}, {{tThem}} or {{tEvery}} instead.')
            if re.search(r'\b(against|beside|behind|under)\s+\{high\}', t): fix.append(f'{where}: {{high}} is always the top of something, so use "up to {{high}}" or "at {{high}}".')
            if re.search(r"\b(the|a|an|The|A|An|map's|its|their|his|her)\s+\{(spot1|spot2|spot3|snug|high|bridge|place|step)\}", t): fix.append(f'{where}: "the", "a" or a possessive just before a place word. Those words already start with their own "a" or "the" (e.g. a wooden bridge), so it would read "the a wooden bridge". Please reword it.')
            if re.search(r"\{(spot1|spot2|spot3|snug|high|bridge)\}\s+(was|is|has|looks|seems)\b", t): fix.append(f'{where}: a verb right after a place word. Some place words are plural (the monkey trees), so please use a verb that works either way, e.g. stood, lay, sat, or reword it.')
            if t.count('{inPlace}') > 1: fix.append(f'{where}: uses {{inPlace}} twice. Some places have long names, so please use it once at most.')
            if re.search(r'\b(under|inside|into|on top of)\s+\{(spot1|spot2|spot3|snug|bridge)\}', t): fix.append(f'{where}: "under/inside/into" before a spot. Spots can be streams, rings of space dust or rooms, so please use "by", "behind" or "near" instead.')
            if head in ('STRONG', 'PAPA', 'FLY', 'FLY EARLY') and key_word(got) and re.search(r'\b' + re.escape(key_word(got)) + r'\b', t, re.I) and re.search(r'\b(free|freed|rescue|rescued|coax|caught|catch|carried|lift(ed)? (it|the))\b', t, re.I):
                fix.append(f'{where}: this piece seems to rescue or catch the thing being searched for, but it can come in the middle of the search. Please let it help the searching (move something in the way, look from above, carry things) without touching the goal.')
            if head in ('START', 'SEARCH', 'SETBACK', 'HARD', 'STRONG', 'FLY', 'FLY EARLY', 'PAPA') and re.search(r'\b(leaves|grass|dew|puddles?|mud|trees?|flowers|bushes|hedge|rain)\b', t, re.I):
                WARN.append(f'{where}: mentions {", ".join(sorted(set(w.lower() for w in re.findall(r"\b(leaves|grass|dew|puddles?|mud|trees?|flowers|bushes|hedge|rain)\b", t, re.I))))}. Stories can be in space, under the sea or indoors, so make sure it fits anywhere.')
            if len(t) > 650: fix.append(f'{where}: too long ({len(t)} letters). Please keep each piece under 650.')
    return fix

def key_word(got):
    w = re.findall(r"[A-Za-z]+", ((got.get('WAIT FOR') or [''])[0]))
    w = [x for x in w if x.lower() not in ('the','a','an','little','baby','to','be','found','lost','back','home','its','his','her','their')]
    return w[0] if w else ''

def to_js(got):
    o = {}
    for head, key, kind, n in FIELDS:
        v = got.get(head)
        if not v or key == 'key': continue
        o[key] = v if kind == 'list' else ([x.strip() for x in v[0].split(',')] if key == 'ages' else [int(x) for x in re.findall(r'\d', v[0])] if key == 'setbackAfter' else v[0])
    w = re.findall(r'[A-Za-z]+', re.split(r'\bto\b', (got.get('WAIT FOR') or [''])[0])[0])
    if w: o['keep'] = w[-1].lower()   # the goal word: place word-swaps never change it
    if re.search(r'\b(echo|echoes|sound|ring|ringing|rings|tinkle|chime|chimes|song|voice|ticking|tune|hum|humming|whistle|jingle)\b', ' '.join([o.get('step', '')] + o.get('steps', [])), re.I): o['stepSense'] = 'sound'   # found by ear
    return o

def main():
    got = parse(open(sys.argv[1], encoding='utf-8').read()); fix = check(got)
    kit = '\n'.join(open(f, encoding='utf-8').read() for f in kit_files()); key = (got.get('KEY') or [''])[0]
    if key and re.search(r'\n        ' + re.escape(key) + r': \{', kit): fix.append(f'KEY: "{key}" is already used. Please choose another.')
    if fix:
        print('NOT ADDED. Nothing has changed.\n\n---- FIX LIST: paste this back to Muse ----\nPlease correct these and send the whole form again:'); [print('- ' + f) for f in fix]; sys.exit(1)
    if WARN: print('Worth a look (not stopping the import):'); [print('  - ' + w) for w in WARN]; print()
    o = to_js(got); body = json.dumps(o, ensure_ascii=False, indent=4).replace('\n', '\n        ')
    # new problem entry at the head of chunk 1's problems; group entry in
    # whichever chunk holds problemGroups (the last one)
    first = kit_files()[0]; kit = open(first, encoding='utf-8').read()
    i = kit.index('    problems: {') + len('    problems: {')
    open(first, 'w', encoding='utf-8').write(kit[:i] + f'\n        {key}: {body},' + kit[i:])
    grp = 'For older children' if o.get('ages') and 'little' not in o['ages'] else 'New adventures'
    for path in kit_files():
        kit = open(path, encoding='utf-8').read()
        if '    problemGroups: [' not in kit: continue
        j = kit.index('    problemGroups: [') + len('    problemGroups: [')
        if f'"{grp}"' in kit: kit = re.sub(r'("' + grp + r'",\s*\[)', r'\1"' + key + '", ', kit, 1)
        else: kit = kit[:j] + f'\n        ["{grp}", ["{key}"]],' + kit[j:]
        open(path, 'w', encoding='utf-8').write(kit); break
    print(f'Added "{o["label"]}" to the pieces. Building and testing...')
    subprocess.run([sys.executable, os.path.join(HERE, 'build.py')], check=True)
    js = open(os.path.join(HERE, 'checks', 'adventure_check.js')).read().replace('__KEY__', key)
    open('/tmp/_adv.js', 'w').write(js)
    subprocess.run([sys.executable, os.path.join(HERE, 'checks', 'pagecheck.py'), '/tmp/_adv.js', '/tmp/_adv.json'], check=True)
    r = json.load(open('/tmp/_adv.json'))
    print(f"\nTest stories made: {r['n']}  (errors: {r['err']})")
    HARD = ['unfilled word', 'undefined or NaN', 'unmatched speech marks', 'sentence ends with to', 'Shhh', 'same sentence twice']
    bad = {k: v for k, v in r['c'].items() if v and k in HARD}; look = {k: v for k, v in r['c'].items() if v and k not in HARD}
    for k, v in look.items(): print(f'Worth a look: {k} ({v} stories). Fine if another character is there, e.g. {r["ex"].get(k, "")[:200]}')
    if not bad and not r['err']: print('\nALL HARD CHECKS PASSED. Ready for a Muse batch.'); return
    print('\nFAILED. Please fix before a batch:')
    for k, v in bad.items(): print(f'  {k}: {v} stories   e.g. {r["ex"].get(k, "")[:220]}')
    if r['err']: print('  stories that could not be made:', r['err'], r.get('errEx'))
    sys.exit(2)
main()
