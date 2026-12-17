#!/usr/bin/env python3
"""Mill loader (V4.231): checked story file -> kit.js entries, no hand copying.

A checked story file has one header per cast shape ("key — key"), a title
line, then numbered paragraphs with real names (Frankie, Flora, Gina, Papa).
This loader tokenises names, pronouns (by owner), the twins opening, the
Gina/Papa introductions and the bedtime whisper, applies any set-specific
replacements from a JSON config (Gina-gated counting wants/payoffs and the
like, plus the guide names whose pronouns must stay literal), and writes the
paragraph arrays into tools/src/kit.js under each key's parasNNN array.

Usage:
  mill_loader.py --originals FILE [FILE...] --config CONFIG.json \
      --kit tools/src/kit.js --paras-key paras230 [--dry-run]

Config JSON: {"replacements": [[old, new], ...],
              "guide_female": "Mrs Crumble|Mummy Duck",
              "guide_male": "Mr Topsy|Ranger Ross",
              "key_prefixes": ["ducklingfaraway", ...]}
The word-for-word guard (state_check / gen script) then proves the engine
regenerates the checked text exactly; pronoun tokenising by owner is the
fragile part, so that guard is not optional.
"""
import argparse, json, pathlib, re, sys

GINA = ('Gina wore a black dress. She was pretty and slim, with curly brown hair. '
        'Gina was very clever, especially at counting. Some people suspected that '
        'Gina might be a witch. Nobody had ever proved it.')
PAPA = ('Papa wore his long dark coat. Some people suspected that Papa might be '
        'a wizard. Nobody had ever proved it.')
TWINS = ('Frankie and Flora were identical twins, and both girls were eight. '
         'Frankie wore a red jumper, and Flora wore a blue jumper.')
PRON = {'A': ('Ahe', 'Ahim', 'Ahis', 'AHe', 'AHis'),
        'B': ('Bhe', 'Bhim', 'Bhis', 'BHe', 'BHis'),
        'M': ('Mhe', 'Mhim', 'Mhis', 'MHe', 'MHis'),
        'P': ('Phe', 'Phim', 'Phis', 'PHe', 'PHis')}
SHAPES = ['2c2a', '2c1a', '1c2a', '2c', '1c1a', '2a', '1c', '1a']


def parse_originals(text):
    stories = {}
    for part in re.split(r'\n(?=\w+ — )', text):
        lines = part.splitlines()
        if not lines or ' — ' not in lines[0]:
            continue
        key = lines[0].split(' — ')[0].strip()
        paras = re.findall(r'^\d+\. (.*)$', part, re.M)
        if paras:
            stories[key] = paras
    return stories


def tokenise(stories, config):
    S = {k: list(v) for k, v in stories.items()}
    for old, new in config.get('replacements', []):
        n = 0
        for k in S:
            for i, p in enumerate(S[k]):
                if old in p:
                    S[k][i] = p.replace(old, new); n += 1
        print('replacement', new, n)
    for k in S:
        for i, p in enumerate(S[k]):
            if p.startswith(TWINS):
                rest = p[len(TWINS):]
                rest = rest.replace(" They were staying at Papa's house for the weekend. Papa was looking after them.", ' {Duck225StayP2}')
                rest = rest.replace(" They were staying at Gina's house for the weekend. Gina was looking after them.", ' {Duck225StayM2}')
                p = '{A} and {B} were {Duck225Twins}. {A} wore a red jumper, and {B} wore a blue jumper.' + rest
            p = p.replace('Gina had been invited for the weekend. ' + GINA, '{Duck225InviteM} {Duck225Mintro}')
            p = p.replace('Gina had been invited for the day. ' + GINA, '{Duck230InviteDay} {Duck225Mintro}')
            p = p.replace(GINA, '{Duck225Mintro}'); p = p.replace(PAPA, '{Duck225Pintro}')
            p = p.replace("She was staying at Papa's house for the weekend. Papa was looking after her.", '{Duck225StayP1}')
            p = p.replace("That weekend, Gina was staying at Frankie's house. Gina was looking after Frankie.", '{Duck225StayM1}')
            p = p.replace('pocket of her black dress', '{Duck225DressPocket}')
            p = p.replace('"Perhaps it came from a witch," she whispered.', '"{Mwhisper}" {Mhe} whispered.')
            p = p.replace('"Perhaps it came from a wizard," he whispered.', '"{Pwhisper}" {Phe} whispered.')
            for who in ('their', 'her'):
                p = p.replace(f'closed {who} eyes as she finished.', 'closed %s eyes as {Mhe} finished.' % who)
                p = p.replace(f'closed {who} eyes as he finished.', 'closed %s eyes as {Phe} finished.' % who)
            p = p.replace('though she would not tell anybody.', 'though {Mhe} would not tell anybody.')
            p = p.replace('though he said it was for the photographs.', 'though {Phe} said it was for the photographs.')
            p = p.replace('though he said it was only to test his voice.', 'though {Phe} said it was only to test {Phis} voice.')
            S[k][i] = p
    for k in S:
        for i, p in enumerate(S[k]):
            for name, t in [('Frankie', 'A'), ('Flora', 'B'), ('Gina', 'M'), ('Papa', 'P')]:
                p = re.sub(r'\b' + name + r"'s\b", '{' + t + "}'s", p)
                p = re.sub(r'\b%s\b' % name, '{%s}' % t, p)
            p = p.replace('the girls', '{theKids}').replace('The girls', '{theKidsCap}')
            S[k][i] = p
    guide_f = re.compile(r'\b(' + config['guide_female'] + r')\b') if config.get('guide_female') else None
    guide_m = re.compile(r'\b(' + config['guide_male'] + r')\b') if config.get('guide_male') else None
    prefixes = config.get('key_prefixes', [])
    for k in S:
        shape = k
        for pre in prefixes:
            if shape.startswith(pre):
                shape = shape[len(pre):]
        has_p = shape in ('2c2a', '1c2a', '2a')
        last_female = None; prev_gf = False; prev_gm = False
        for i, p in enumerate(S[k]):
            sents = re.split(r'(?<=[.!?])\s+', p); out = []
            for sent in sents:
                cast = [(m.start(), m.group(1)) for m in re.finditer(r'\{([ABMP])\}', sent)]
                unq = re.sub(r'"[^"]*"', '', sent)
                gf = bool(guide_f and guide_f.search(unq))
                gm = bool(guide_m and guide_m.search(unq))

                def female(m, sent=sent, cast=cast, last_female=last_female, prev_gf=prev_gf):
                    word = m.group(0); pos = m.start()
                    before = [t for st, t in cast if st < pos and t in 'ABM']
                    if guide_f:
                        g = list(guide_f.finditer(sent[:pos]))
                        if g and not [t for st, t in cast if g[-1].start() < st < pos]:
                            return word
                    if prev_gf and not before:
                        return word
                    owner = before[-1] if before else last_female
                    if owner is None:
                        return word
                    he, him, his, He, His = PRON[owner]
                    if word in ('her', 'Her'):
                        nxt = sent[m.end():].lstrip()
                        if word == 'Her':
                            return '{%s}' % His
                        return '{%s}' % (his if re.match(r'[a-z]', nxt) and not re.match(
                            r'(from|to|at|into|over|behind|beside|off|up|down|again|too|on|in|onto|round|through|across|along|past|towards|and|then|very|exactly|carefully)\b', nxt) else him)
                    return {'she': '{%s}' % he, 'She': '{%s}' % He,
                            'hers': '{%shers}' % owner, 'herself': '{%shimself}' % owner}[word]

                def male(m, sent=sent, cast=cast, prev_gm=prev_gm, has_p=has_p):
                    word = m.group(0); pos = m.start()
                    if guide_m:
                        g = list(guide_m.finditer(sent[:pos]))
                        if g and not [t for st, t in cast if g[-1].start() < st < pos and t == 'P']:
                            return word
                    if prev_gm and not [t for st, t in cast if st < pos and t == 'P']:
                        return word
                    if not has_p:
                        return word
                    he, him, his, He, His = PRON['P']
                    return {'he': '{%s}' % he, 'him': '{%s}' % him, 'his': '{%s}' % his,
                            'He': '{%s}' % He, 'His': '{%s}' % His}[word]

                sent = re.sub(r'\b(she|her|hers|herself|She|Her)\b', female, sent)
                sent = re.sub(r'\b(he|him|his|He|His)\b', male, sent)
                females = [t for _, t in cast if t in 'ABM']
                if females:
                    last_female = females[-1]
                prev_gf = gf and not females
                prev_gm = gm and not any(t == 'P' for _, t in cast)
                out.append(sent)
            S[k][i] = ' '.join(out)
    for k in S:
        left = [p for p in S[k] if re.search(r'\b(Frankie|Flora|Gina|Papa)\b', p)]
        print(k, len(S[k]), 'names left', len(left), left[:1])
        if left:
            raise SystemExit('untokenised names in ' + k)
    return S


def write_kit(kit_path, stories, paras_key, dry_run=False):
    kit = pathlib.Path(kit_path).read_text()
    for key, paras in stories.items():
        i = kit.index('        %s: {' % key)
        j = kit.index('            %s: [\n' % paras_key, i)
        e = kit.index('            ],\n', j)
        block = '            %s: [\n' % paras_key + ''.join(
            '                %s,\n' % json.dumps(p, ensure_ascii=False) for p in paras)
        kit = kit[:j] + block + kit[e:]
        print('kit', key, len(paras), 'paragraphs')
    if not dry_run:
        pathlib.Path(kit_path).write_text(kit)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--originals', nargs='+', required=True)
    ap.add_argument('--config', required=True)
    ap.add_argument('--kit', required=True)
    ap.add_argument('--paras-key', required=True)
    ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    stories = {}
    for f in a.originals:
        stories.update(parse_originals(pathlib.Path(f).read_text()))
    config = json.loads(pathlib.Path(a.config).read_text())
    tokenised = tokenise(stories, config)
    write_kit(a.kit, tokenised, a.paras_key, a.dry_run)


if __name__ == '__main__':
    main()
