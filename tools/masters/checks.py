"""Extra checks for every removal step (agreed with Laurence, 19 Dec 2026).
Usage: python3 tools/masters/checks.py story.txt
1. Group words: lists every word that counts people, so each can be decided when people are removed.
2. Same speaker twice: flags two speaking paragraphs in a row by the same person."""
import re, sys
GROUP = r"\b(everybody|everyone|all|both|together|each|you two|they two|the others|them all)\b"
NAMES = r"(Papa|Gina|Frankie|Flora|Mr Claws|[A-Z][a-z]+)"
def speaker(p):
    if '“' not in p: return None
    m = re.search(r"”,? (?:said|asked|whispered|called|shouted|laughed) " + NAMES, p) or re.search(r"(?:said|asked|whispered) " + NAMES + r"[,.]", p)
    if m: return m.group(1)
    m = re.match(NAMES + r" [a-z]+(?: [a-z]+)*[.,] “", p)          # e.g. Papa smiled. “...”
    if m: return m.group(1)
    m = re.match(r"“[^”]*”,? (?:he|she) said", p)
    return '(he/she)' if m else '(unknown)'
def run(text):
    paras = [p for p in text.split('\n\n') if p.strip()]
    out = []
    for i, p in enumerate(paras, 1):
        for m in re.finditer(GROUP, p, re.I):
            out.append(f"GROUP WORD  para {i}: “{m.group(0)}” … {p[max(0, m.start()-50):m.end()+40]}")
    prev = None
    for i, p in enumerate(paras, 1):
        s = speaker(p)
        if s and prev and s == prev[1] and not s.startswith('('):
            out.append(f"SAME SPEAKER TWICE  paras {prev[0]}-{i}: {s}: {paras[prev[0]-1][:60]} | {p[:60]}")
        prev = (i, s) if s else None
    return out
if __name__ == '__main__':
    for line in run(open(sys.argv[1]).read()): print(line)
