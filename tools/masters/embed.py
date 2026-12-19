"""Put the marked masters into the app (V4.257). The app only renders these: names and
he/she words are filled in, and the approved alternatives are chosen; nothing else changes.
Run before tools/build.py whenever a master changes."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HERE, '..', 'src', 'app_main.js')
M = {'2c2a': 'treasure-beach.marked.txt', '2c1a': 'treasure-beach-papa.marked.txt',
     '1c2a': 'treasure-beach-two-adults-one-child.marked.txt', '1c1a': 'treasure-beach-one-child.marked.txt'}
data = {k: open(os.path.join(HERE, f)).read().rstrip('\n') for k, f in M.items()}
block = '/*MASTERS257*/const TREASURE_BEACH_MASTERS257 = ' + json.dumps(data, ensure_ascii=False) + ';/*END MASTERS257*/'
a = open(APP).read()
if '/*MASTERS257*/' in a: a = re.sub(r'/\*MASTERS257\*/.*?/\*END MASTERS257\*/', lambda m: block, a, flags=re.S)
else: raise SystemExit('marker /*MASTERS257*/ not found in app_main.js')
R = {'2c2a': 'rain-fairyland.marked.txt', '2c1a': 'rain-fairyland-papa.marked.txt', '1c2a': 'rain-fairyland-two-adults-one-child.marked.txt', '1c1a': 'rain-fairyland-one-child.marked.txt'}
rdata = {k: open(os.path.join(HERE, f)).read().rstrip('\n') for k, f in R.items()}
rblock = '/*RAINMASTERS258*/const RAIN_MASTERS258 = ' + json.dumps(rdata, ensure_ascii=False) + ';/*END RAINMASTERS258*/'
if '/*RAINMASTERS258*/' not in a: raise SystemExit('marker /*RAINMASTERS258*/ not found')
a = re.sub(r'/\*RAINMASTERS258\*/.*?/\*END RAINMASTERS258\*/', lambda m: rblock, a, flags=re.S)
B = {'2c2a': 'silver-bell.marked.txt', '2c1a': 'silver-bell-papa.marked.txt', '1c2a': 'silver-bell-two-adults-one-child.marked.txt', '1c1a': 'silver-bell-one-child.marked.txt'}
bdata = {k: open(os.path.join(HERE, f)).read().rstrip('\n') for k, f in B.items()}
bblock = '/*BELLMASTERS259*/const BELL_MASTERS259 = ' + json.dumps(bdata, ensure_ascii=False) + ';/*END BELLMASTERS259*/'
if '/*BELLMASTERS259*/' not in a: raise SystemExit('marker /*BELLMASTERS259*/ not found')
a = re.sub(r'/\*BELLMASTERS259\*/.*?/\*END BELLMASTERS259\*/', lambda m: bblock, a, flags=re.S)
open(APP, 'w').write(a); print('embedded', {k: len(v) for k, v in data.items()}, {k: len(v) for k, v in rdata.items()})
