#!/usr/bin/env python3
"""Make a batch of stories for Muse to grade.
Usage:  python3 tools/make_batch.py NAME [adventure-key] [count]
  e.g.  python3 tools/make_batch.py "TEST 43" dragon 12      (12 stories of the dragon adventure)
        python3 tools/make_batch.py "TEST 43"                 (12 fully random stories)
Writes tools/out/NAME.txt
"""
import sys, os, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
name = sys.argv[1]; key = sys.argv[2] if len(sys.argv) > 2 else ''; n = int(sys.argv[3]) if len(sys.argv) > 3 else 12
js = """()=>{const kit=KIT_LITTLE,R=a=>a[Math.floor(Math.random()*a.length)],ends=Object.keys(kit.endingsList),trans=[null,null,'none','secret',...Object.keys(kit.transport)],out=[];
for(let i=0;i<__N__;i++){const two=i%2===1;const o={heroes:two?['kid:k1','kid:k2']:['kid:k1'],place:R(Object.keys(kit.places)),problem:'__KEY__'||R(Object.keys(kit.problems)),transport:R(trans),
 naughty:Math.random()<.25?R(Object.keys(kit.naughty)):'none',conflict:two&&Math.random()<.3?R(Object.keys(kit.conflicts)):'none',quirk:Math.random()<.3?R(['clumsy','chatterbox','slowcoach','pockets','loud','nosy','daydreamer','bossy']):null,
 worry:Math.random()<.2?R(Object.keys(kit.worries)):null,power:Math.random()<.25?R(Object.keys(kit.powers)):null,ending:Math.random()<.5?R(ends):null,papa:Math.random()<.4,friend:Math.random()<.35?R(['pony','puppy','owl','kitten','hedgehog']):null,themes:[],length:R(['short','medium','medium','long']),asks:false};
 const s=buildStory(o);out.push({title:s.title,o,paras:s.paras})}return out}""".replace('__KEY__', key).replace('__N__', str(n))
open('/tmp/_batch.js', 'w').write(js)
subprocess.run([sys.executable, os.path.join(HERE, 'checks', 'pagecheck.py'), '/tmp/_batch.js', '/tmp/_batch.json'], check=True)
st = json.load(open('/tmp/_batch.json')); lines = [f'Story Fairy review for Muse {name}', '', 'Please grade each story out of 5 (5 = ready to read tonight), quoting paragraph numbers like [3.10] for any slip, with a suggested rewrite. Then BEST BITS, PATTERNS and SUGGESTED FIXES.', '']
for i, s in enumerate(st, 1):
    o = s['o']; who = 'two children' if len(o['heroes']) > 1 else 'one child'
    lines += [f'STORY {i}', f"Chosen: {who}, {o['place']}, {o['problem']}, {o['length']}" + (', with the grown-up' if o['papa'] else '') + (f", friend {o['friend']}" if o['friend'] else ''), s['title'].replace('Frankie', 'Tula').replace('Flora', 'Sam'), '']
    lines += [f'[{i}.{j}] ' + p.replace('Frankie', 'Tula').replace('Flora', 'Sam') for j, p in enumerate(s['paras'], 1)] + ['']
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); f = os.path.join(HERE, 'out', name + '.txt'); open(f, 'w').write('\n'.join(lines))
print('Written', f, len('\n'.join(lines).split()), 'words')
