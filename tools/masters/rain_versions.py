"""Rain in Fairy Land: mark both approved masters and make every gender version (19 Dec 2026).
The detecting paragraph is optional (the 'Loves metal detecting' box on the grown-up in Papa's part);
the approved masters are shown with it ticked. 'Always looked smart' is added for a woman only when she is the one grown-up."""
import sys, glob, re, difflib, itertools, collections, os
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from mark import mark, render
DET = "Papa loved metal detecting, and he often wore his oldest, scruffiest clothes. From the sand and mud on them, you could usually tell where he had been. He dug holes on beaches and in muddy fields. He often found things like old coins and buttons, but he had never found real treasure."
DETM = "{M} loved metal detecting, and {M.he} often wore {M.his} oldest, scruffiest clothes. From the sand and mud on them, you could usually tell where {M.he} had been. {M.He} dug holes on beaches and in muddy fields. {M.He} often found things like old coins and buttons, but {M.he} had never found real treasure."
SMART = " When {M.he} was not detecting, though, {M.he} always looked smart."
FOODS = {'cornwall': [('a pasty', 'pasties', 'pasty'), ('a slice of hevva cake', 'hevva cake', 'slice of hevva cake'), ('a saffron bun', 'saffron buns', 'saffron bun')],
         'plain': [('a sandwich', 'sandwiches', 'sandwich'), ('a slice of cake', 'cake', 'slice of cake'), ('a bun', 'buns', 'bun')]}
C = 'C'
COMMON = [('M_intro', 'and Papa was looking after them.'), ('food_list', 'pasties, hevva cake and saffron buns'), ('food1_last', 'the last pasty'), ('food1_one', 'a pasty'),
          ('food2_one', 'a slice of hevva cake'), ('food3_one', 'a saffron bun'), ('hill', 'Carn Marth'), ('kids_intro', 'there were two girls')]
SHAPES = {
 '2c2a': dict(src='rain-fairyland - girl girl man woman - *APPROVED*', out='rain-fairyland', names={'A': 'Frankie', 'B': 'Flora', 'M': 'Papa', 'W': 'Gina'},
   alts=[('greet', 'Gina kissed him on the cheek.')] + COMMON + [('W_dress', 'black dress'), ('W_kind1', 'might be a witch'), ('W_kind2', 'came from a witch'), ('W_looks', 'pretty and slim')],
   O={3: ['W', 'W', 'W.him', 'W', 'W'], 7: [C], 9: [C], 15: [C]*3, 17: [C], 19: [C], 21: [C, C], 23: [C]*4, 25: [C], 29: [C, C], 33: [C], 35: ['M']*4, 37: [C]*3,
      39: [C, 'B.him', C], 41: ['B'], 43: [C], 45: [C], 53: [C, C], 55: [C]*5, 59: [C]*3, 63: [C, C], 65: [C, 'B'], 67: [C, C], 69: [C], 73: ['W.his'], 75: [C, C],
      81: [C]*5, 83: [C], 85: [C], 87: [C], 89: [C, 'B.him', C], 91: [C], 95: [C, C], 97: [C]*4, 101: ['W.his', 'W.his', 'W'], 103: ['W.him']}),
 '2c1a': dict(src='rain-fairyland - girl girl man - *APPROVED*', out='rain-fairyland-papa', names={'A': 'Frankie', 'B': 'Flora', 'M': 'Papa'},
   alts=COMMON + [('M_kind1', 'might be a wizard'), ('M_kind2', 'came from a wizard')],
   O={3: ['M'], 7: [C], 9: [C], 11: ['M'], 15: [C]*3, 17: [C], 19: [C], 21: [C, C], 23: [C]*4, 25: [C], 29: [C, C], 33: [C], 35: ['M']*4, 37: [C]*3,
      39: [C, 'B.him', C], 41: ['B'], 43: [C], 45: [C], 53: [C, C], 55: [C]*5, 59: [C]*3, 63: [C, C], 65: [C, 'B'], 67: [C, C], 69: [C], 73: ['M'],
      75: [C, C], 81: [C]*5, 83: [C], 85: [C], 87: [C], 89: [C, 'B.him', C], 91: [C], 95: [C, C], 97: [C]*4, 101: ['M', 'M', 'M'], 103: ['M']})}
SHAPES['1c1a'] = dict(src='rain-fairyland - girl man - *APPROVED*', out='rain-fairyland-one-child', names={'A': 'Frankie', 'M': 'Papa'},
   alts=[('M_intro', 'and Papa was looking after her.')] + [x for x in COMMON if x[0] not in ('M_intro', 'kids_intro')] + [('kid', 'a girl called'), ('M_kind1', 'might be a wizard'), ('M_kind2', 'came from a wizard')],
   O={1: ['A'], 3: ['M'], 7: [C], 9: ['A', C], 11: ['M'], 15: [C]*3, 17: [C], 19: [C], 21: [C, C], 23: [C]*4, 25: [C], 29: [C, C], 33: [C], 35: ['M']*4, 37: [C]*3,
      39: [C, 'A.him', C], 41: ['A'], 43: [C], 45: [C], 53: [C, C], 55: [C]*5, 59: [C]*3, 63: [C, C], 65: [C, 'A'], 67: [C, C], 69: [C], 73: ['M'], 75: [C, C],
      81: [C]*4, 83: [C], 85: [C], 87: [C], 89: [C, 'A.him', C], 91: [C], 95: [C, C], 97: [C]*4, 99: ['A.his'], 101: ['A', 'M', 'M', 'M'], 103: ['A', 'M']})
SHAPES['1c2a'] = dict(src='rain-fairyland - girl man woman - *APPROVED*', out='rain-fairyland-two-adults-one-child', names={'A': 'Frankie', 'M': 'Papa', 'W': 'Gina'},
   alts=[('greet', 'Gina kissed him on the cheek.'), ('M_intro', 'and Papa was looking after her.')] + [x for x in COMMON if x[0] not in ('M_intro', 'kids_intro')] + [('kid', 'a girl called'),
         ('W_dress', 'black dress'), ('W_kind1', 'might be a witch'), ('W_kind2', 'came from a witch'), ('W_looks', 'pretty and slim')],
   O={1: ['A'], 3: ['W', 'W', 'W.him', 'W', 'W'], 7: [C], 9: ['A', C], 15: [C]*3, 17: [C], 19: [C], 21: [C, C], 23: [C]*4, 25: [C], 29: [C, C], 33: [C], 35: ['M']*4,
      37: [C]*3, 39: [C, 'A.him', C], 41: ['A'], 43: [C], 45: [C], 53: [C, C], 55: [C]*5, 57: ['A'], 59: [C]*3, 63: [C, C], 65: [C, 'A'], 67: [C, C], 69: [C],
      73: ['W.his'], 75: [C, C], 81: [C]*4, 83: [C], 85: [C], 87: [C], 89: [C, 'A.him', C], 91: [C], 95: [C, C], 97: [C]*4, 99: ['A.his'],
      101: ['A', 'W.his', 'W.his', 'W'], 103: ['A']})
def alt_values(shape, g, kinds, detect=True, hill='Carn Marth', town='', foods='cornwall'):
    f = FOODS[foods]; a, b = g['A'], g.get('B')
    intro = None if b is None else ('there were two girls' if a == 'f' else 'there were two boys') if a == b else 'there was %s and %s' % tuple('a girl' if x == 'f' else 'a boy' for x in (a, b))
    v = {'M_intro': 'and {M} was looking after ' + ('them.' if b else '{A.him}.') + (('\n\n' + DETM + (SMART if shape[2:] == '1a' and g['M'] == 'f' else '')) if detect else ''),
         'food_list': f'{f[0][1]}, {f[1][1]} and {f[2][1]}', 'food1_last': 'the last ' + f[0][2], 'food1_one': f[0][0], 'food2_one': f[1][0], 'food3_one': f[2][0],
         'hill': hill or ('the hill above ' + (town or 'the town'))}
    if b: v['kids_intro'] = intro
    else: v['kid'] = ('a girl' if a == 'f' else 'a boy') + ' called'
    if 'W' in g:
        man = g['W'] == 'm'
        v.update(greet='{W} shook his hand.' if man else '{W} kissed him on the cheek.', W_dress='long black coat' if man else 'black dress',
                 W_kind1='might be a ' + kinds['W'], W_kind2='came from a ' + kinds['W'], W_looks='handsome and slim' if man else 'pretty and slim')
    else: v.update(M_kind1='might be a ' + kinds['M'], M_kind2='came from a ' + kinds['M'])
    return v
def build(shape):
    S = SHAPES[shape]; full = open(glob.glob(os.path.join(HERE, S['src']))[0]).read()
    assert full.count('\n\n' + DET) == 1; base = full.replace('\n\n' + DET, '')
    m = mark(base, S['names'], S['O'], S['alts']); open(os.path.join(HERE, S['out'] + '.marked.txt'), 'w').write(m)
    return full, m
def cast(g, names): return {k: {'name': names[k], 'g': g[k]} for k in g}
if __name__ == '__main__':
    for shape in SHAPES:
        S = SHAPES[shape]; full, m = build(shape)
        g0 = {k: ('m' if k == 'M' else 'f') for k in S['names']}; k0 = {'M': 'wizard', 'W': 'witch'}
        print(shape, 'IDENTICAL' if render(m, cast(g0, S['names']), alt_values(shape, g0, k0)) == full else 'DIFFERENT')
        d = os.path.join(HERE, S['out'] + '-versions'); os.makedirs(d, exist_ok=True)
        for f in os.listdir(d): os.remove(os.path.join(d, f))
        for combo in itertools.product(*[('fm' if k in ('A', 'B') else ('mf' if k == 'M' else 'fm')) for k in S['names']]):
            g = dict(zip(S['names'], combo)); kinds = {k: ('witch' if g[k] == 'f' else 'wizard') for k in ('M', 'W') if k in g}
            v = render(m, cast(g, S['names']), alt_values(shape, g, kinds))
            name = ''.join('g' if g[k] == 'f' else 'b' for k in 'AB' if k in g) + '-' + '-'.join(('woman' if g[k] == 'f' else 'man') for k in ('M', 'W') if k in g)
            open(os.path.join(d, name + '.txt'), 'w').write(v)
        print('  ', len(os.listdir(d)), 'versions')
