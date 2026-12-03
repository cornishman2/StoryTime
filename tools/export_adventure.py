#!/usr/bin/env python3
"""Write an adventure's current pieces, numbered, for Muse's HERO pass.
Usage: python3 tools/export_adventure.py KEY  -> prints the pieces"""
import sys, os, json, subprocess
HERE = os.path.dirname(os.path.abspath(__file__)); key = sys.argv[1]
k0, _, sub = key.partition(':')
open('/tmp/_exp.js', 'w').write("()=>JSON.stringify(KIT_LITTLE.problems['%s']%s)" % (k0, ('.' + sub) if sub else ''))
subprocess.run([sys.executable, os.path.join(HERE, 'checks', 'pagecheck.py'), '/tmp/_exp.js', '/tmp/_exp.json'], check=True, capture_output=True)
q = json.loads(json.load(open('/tmp/_exp.json')))
out = [f"ADVENTURE: {key} ({q.get('label')})", f"STEP: {q.get('step', '')}"]
if q.get('steps'): out.append('STEPS: ' + ' | '.join(q['steps']))
for head, k in [('START', 'start'), ('SEARCH', 'search'), ('SETBACK', 'setback'), ('HELPER', 'helper'), ('HELPER FOUND', 'helperFound'), ('SOLVE', 'solve'), ('SOLVE STEP', 'solveStep'), ('REFRAIN', 'refrain'), ('STRONG', 'strong'), ('FLY', 'fly'), ('PAPA', 'papa')]:
    v = q.get(k)
    if not v: continue
    if isinstance(v, str): out.append(f'{head}: {v}')
    else: out += [f'{head} {i}: {t}' for i, t in enumerate(v, 1) if isinstance(t, str)]
if q.get('solveByStep'): out += [f'SOLVE BY STEP {i} (when "{a}" was found): {b}' for i, (a, b) in enumerate(q['solveByStep'], 1)]
if q.get('alone'): out.append('(There is also a version for when there is no friend; Claude will carry your changes across to it.)')
if q.get('plot2'): out.append('(There is also a second plot with a different title; leave it alone for now.)')
print('\n'.join(out))
