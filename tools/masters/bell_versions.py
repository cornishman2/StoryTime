"""The Lost Silver Bell: mark the approved masters and make every gender version (19 Dec 2026).
Same rules as Rain in Fairy Land: optional detecting paragraph for Papa's part; one magic grown-up (Gina's part)."""
import sys, glob, itertools, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from mark import mark, render
from rain_versions import DET, DETM, SMART, cast
C = 'C'
SHAPES = {
 '2c2a': dict(src='silver-bell - girl girl man woman - *APPROVED*', out='silver-bell', names={'A': 'Frankie', 'B': 'Flora', 'M': 'Papa', 'W': 'Gina'},
   alts=[('M_intro', 'and Papa was looking after them.'), ('kids_intro', 'there were two girls'), ('W_dress', 'black dress'), ('W_kind1', 'might be a witch'),
         ('W_kind2', 'came from a witch'), ('W_looks', 'pretty and slim')],
   O={3: ['W', 'W', 'W.him', 'W', 'W'], 7: [C], 13: [C]*3, 21: ['A.his', 'M'], 25: ['B', 'B'], 27: ['A'], 31: [C], 33: ['A', 'B'], 35: ['W.his'],
      41: ['B.his', 'B'], 43: [C, 'M'], 45: ['B', C, C], 47: ['B.his', 'B.him', 'M', 'W'], 49: [C], 51: [C, C, 'B.his', C], 53: [C]*6, 55: [C]*3, 57: [C, C],
      63: ['B', 'W.his', 'W.his', 'W'], 65: ['W.him']})}
SHAPES['2c1a'] = dict(src='silver-bell - girl girl man - *APPROVED*', out='silver-bell-papa', names={'A': 'Frankie', 'B': 'Flora', 'M': 'Papa'},
   alts=[('M_intro', 'and Papa was looking after them.'), ('kids_intro', 'there were two girls'), ('M_kind1', 'might be a wizard'), ('M_kind2', 'came from a wizard')],
   O={3: ['M'], 7: [C], 13: [C]*3, 21: ['A.his', 'M', 'M'], 25: ['B', 'B'], 27: ['A'], 31: [C], 33: ['A', 'B'], 35: ['M'], 41: ['B.his', 'B'], 43: [C, 'M'],
      45: ['B', C, C], 47: ['B.his', 'B.him', 'M'], 49: [C], 51: [C, C, 'B.his', C], 53: [C]*6, 55: [C]*3, 57: [C, C], 63: ['B', 'M', 'M', 'M'], 65: ['M']})
SHAPES['1c1a'] = dict(src='silver-bell - girl man - *APPROVED*', out='silver-bell-one-child', names={'A': 'Frankie', 'M': 'Papa'},
   alts=[('M_intro', 'and Papa was looking after her.'), ('kid', 'a girl called'), ('M_kind1', 'might be a wizard'), ('M_kind2', 'came from a wizard')],
   O={1: ['A'], 3: ['M'], 7: [C], 9: ['A'], 13: [C]*3, 21: ['A.his', 'M', 'M'], 25: ['A', 'A'], 27: ['A'], 31: [C], 33: ['A'], 35: ['M'], 37: ['A'],
      41: ['A.his', 'A', 'A'], 43: [C, 'M'], 45: ['A', C, C], 47: ['A.his', 'M'], 49: [C], 51: [C, C, 'A.his', C], 53: [C]*6, 55: [C]*3, 57: [C, C],
      59: ['A.his', 'A', 'A.his'], 63: ['A', 'M', 'M', 'M'], 65: ['A', 'M']})
SHAPES['1c2a'] = dict(src='silver-bell - girl man woman - *APPROVED*', out='silver-bell-two-adults-one-child', names={'A': 'Frankie', 'M': 'Papa', 'W': 'Gina'},
   alts=[('M_intro', 'and Papa was looking after her.'), ('kid', 'a girl called'), ('W_dress', 'black dress'), ('W_kind1', 'might be a witch'),
         ('W_kind2', 'came from a witch'), ('W_looks', 'pretty and slim')],
   O={1: ['A'], 3: ['W', 'W', 'W.him', 'W', 'W'], 7: [C], 9: ['A'], 13: [C]*3, 21: ['A.his', 'M'], 25: ['A', 'A'], 27: ['A'], 31: [C], 33: ['A'], 35: ['W.his'],
      37: ['A'], 41: ['A.his', 'A', 'A'], 43: [C, 'M'], 45: ['A', C, C], 47: ['A.his', 'M', 'W'], 49: [C], 51: [C, C, 'A.his', C], 53: [C]*6, 55: [C]*3,
      57: [C, C], 59: ['A.his', 'A', 'A.his'], 63: ['A', 'W.his', 'W.his', 'W'], 65: ['A']})
def alt_values(shape, g, kinds, detect=True):
    a, b = g['A'], g.get('B')
    v = {'M_intro': 'and {M} was looking after ' + ('them.' if b else '{A.him}.') + (('\n\n' + DETM + (SMART if 'W' not in g and g['M'] == 'f' else '')) if detect else '')}
    if b: v['kids_intro'] = ('there were two girls' if a == 'f' else 'there were two boys') if a == b else 'there was %s and %s' % tuple('a girl' if x == 'f' else 'a boy' for x in (a, b))
    else: v['kid'] = ('a girl' if a == 'f' else 'a boy') + ' called'
    if 'W' in g:
        man = g['W'] == 'm'
        v.update(W_dress='long black coat' if man else 'black dress', W_kind1='might be a ' + kinds['W'], W_kind2='came from a ' + kinds['W'], W_looks='handsome and slim' if man else 'pretty and slim')
    else: v.update(M_kind1='might be a ' + kinds['M'], M_kind2='came from a ' + kinds['M'])
    return v
def build(shape):
    S = SHAPES[shape]; full = open(glob.glob(os.path.join(HERE, S['src']))[0]).read()
    assert full.count('\n\n' + DET) == 1; base = full.replace('\n\n' + DET, '')
    m = mark(base, S['names'], S['O'], S['alts']); open(os.path.join(HERE, S['out'] + '.marked.txt'), 'w').write(m)
    return full, m
if __name__ == '__main__':
    for shape, S in SHAPES.items():
        full, m = build(shape)
        g0 = {k: ('m' if k == 'M' else 'f') for k in S['names']}
        print(shape, 'IDENTICAL' if render(m, cast(g0, S['names']), alt_values(shape, g0, {'M': 'wizard', 'W': 'witch'})) == full else 'DIFFERENT')
        d = os.path.join(HERE, S['out'] + '-versions'); os.makedirs(d, exist_ok=True)
        for f in os.listdir(d): os.remove(os.path.join(d, f))
        for combo in itertools.product(*[('fm' if k in ('A', 'B') else ('mf' if k == 'M' else 'fm')) for k in S['names']]):
            g = dict(zip(S['names'], combo)); kinds = {k: ('witch' if g[k] == 'f' else 'wizard') for k in ('M', 'W') if k in g}
            v = render(m, cast(g, S['names']), alt_values(shape, g, kinds))
            name = ''.join('g' if g[k] == 'f' else 'b' for k in 'AB' if k in g) + '-' + '-'.join(('woman' if g[k] == 'f' else 'man') for k in ('M', 'W') if k in g)
            open(os.path.join(d, name + '.txt'), 'w').write(v)
        print('  ', len(os.listdir(d)), 'versions')
