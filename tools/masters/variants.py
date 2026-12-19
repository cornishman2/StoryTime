"""Make every gender version of a marked master (approved alternatives, 19 Dec 2026).
Children A,B: girl/boy each. Gina's part (W): woman/man. Papa's part (M): man/woman. 16 versions."""
import sys, os, itertools
sys.path.insert(0, os.path.dirname(__file__))
from mark import render
def alts(a, b, w):
    if a == b == 'f': intro, both = 'there were two girls', 'both girls'
    elif a == b == 'm': intro, both = 'there were two boys', 'both boys'
    else: intro, both = 'there was %s and %s' % tuple('a girl' if g == 'f' else 'a boy' for g in (a, b)), 'both children'
    man = (w == 'm')
    return {'kids_intro': intro, 'kids_both': both,
            'W_dress': 'long black coat' if man else 'black dress',
            'W_kind': 'wizard' if man else 'witch',
            'W_looks': 'handsome and slim' if man else 'pretty and slim',
            'greet': '{W} and {M} shook his hand.' if man else '{W} kissed his cheek. {M} shook his hand.'}
def all_versions(marked, names=('Frankie', 'Flora', 'Papa', 'Gina')):
    out = {}
    for a, b, m, w in itertools.product('fm', 'fm', 'mf', 'fm'):
        cast = {'A': {'name': names[0], 'g': a}, 'B': {'name': names[1], 'g': b}, 'M': {'name': names[2], 'g': m}, 'W': {'name': names[3], 'g': w}}
        key = ''.join({'f': 'girl', 'm': 'boy'}[x][0] for x in (a, b)) + '-' + ('man' if m == 'm' else 'woman') + '-' + ('man' if w == 'm' else 'woman')
        out[key] = render(marked, cast, alts(a, b, w))
    return out
