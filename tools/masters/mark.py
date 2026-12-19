"""Marking for Story Fairy masters (V1, 19 Dec 2026).
A marked story replaces every cast name with {A},{B},{M},{W} and every pronoun of a cast member with
{X.he} {X.He} {X.him} {X.his} {X.His} {X.hers}; gender-specific phrases become {alt:key}.
render(marked, cast) rebuilds plain text. Owners are assigned by hand, occurrence by occurrence."""
import re, sys, json
PRON = r"\b(she|She|her|Her|hers|he|He|him|his|His)\b"
FORMS = {'she':'he','She':'He','he':'he','He':'He','him':'him','his':'his','His':'His','hers':'hers'}
def mark(text, names, owners, alts):
    lines = text.split('\n'); out = []
    for n, line in enumerate(lines, 1):
        # alt phrases first (longest first), then names, then pronouns
        for key, phrase in alts:
            line = line.replace(phrase, '{alt:%s}' % key)
        for tok, nm in names.items():
            line = re.sub(r'\b%s\b' % re.escape(nm), '{%s}' % tok, line)
        own = list(owners.get(n, []))
        def rep(m):
            w = m.group(0); o = own.pop(0)
            if o == 'C': return w               # fixed character (not cast): left as written
            if w in ('her', 'Her'):
                o, form = o.split('.')           # her must be told: A.him or A.his
                return '{%s.%s}' % (o, form if w == 'her' else form.capitalize())
            return '{%s.%s}' % (o, FORMS[w])
        line = re.sub(PRON, rep, line)
        assert not own, ('unused owners on line', n, own)
        out.append(line)
    return '\n'.join(out)
P = {'f': {'he':'she','He':'She','him':'her','his':'her','His':'Her','hers':'hers'},
     'm': {'he':'he','He':'He','him':'him','his':'his','His':'His','hers':'his'}}
def render(marked, cast, altvals):
    def rep(m):
        k = m.group(1)
        if k.startswith('alt:'): return re.sub(r'\{([^{}]+)\}', rep, altvals[k[4:]])
        if '.' in k:
            who, form = k.split('.'); return P[cast[who]['g']][form]
        return cast[k]['name']
    return re.sub(r'\{([^{}]+)\}', rep, marked)
