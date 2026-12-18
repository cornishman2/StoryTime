#!/usr/bin/env python3
"""Split tools/src/kit.js into tools/src/kit/kit-1.js ... kit-N.js (V4.240).

The single kit file grew past the size that can be pushed to GitHub in one
piece (6 MB at V4.239), so the story data now lives in numbered chunks,
each well under the limit. Chunk 1 defines KIT_LITTLE with the sections
before `problems` and the first group of problem entries; later chunks add
more problem entries with Object.assign; the last chunk also adds the
sections after `problems`. Loaded in number order (the page, the build and
the headless harness all do this) they make exactly the same KIT_LITTLE.

This script is the one-off splitter that made the chunks. Day to day the
chunks are the source: edit the chunk that holds the piece, the mill loader
finds a key in whichever chunk holds it, and new problem entries go into
the last chunk (or a new kit-(N+1).js with its own Object.assign wrapper,
plus one more script tag in app.html and one more file in build.py's list
comes free from the directory listing). Keep every chunk under about
1.5 MB; move whole problem entries between chunks to re-balance.
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
TARGET = 1_200_000


def split(text):
    pstart = text.index('    problems: {\n')
    head = text[:pstart]
    rest = text[pstart + len('    problems: {\n'):]
    ostart = rest.index('\n    openings:')
    problems, tail = rest[:ostart], rest[ostart + 1:]
    # problem entries: indent-8 keys, each entry text kept exactly
    marks = list(re.finditer(r'^        (\w+): \{', problems, re.M))
    entries = []
    for i, m in enumerate(marks):
        end = marks[i + 1].start() if i + 1 < len(marks) else len(problems)
        entry = problems[m.start():end]
        if entry.endswith('        }\n    },'):
            entry = entry[:-len('\n    },')] + ',\n'   # last entry: drop the section close
        if not entry.endswith('},\n'):
            entry = entry.rstrip('\n') + ',\n'
            assert entry.endswith('        },\n'), entry[-80:]
        entries.append(entry)
    assert ''.join(entries).replace('        },\n    ', '        }\n    ') or True
    # group entries into chunks; chunk 1 also carries the head, the last
    # chunk also carries the tail, so their entry budgets are smaller
    groups, cur, size = [], [], len(head)
    for entry in entries:
        if cur and size + len(entry) > TARGET:
            groups.append(cur); cur, size = [], 0
        cur.append(entry); size += len(entry)
    if cur:
        groups.append(cur)
    chunks = []
    for i, group in enumerate(groups):
        body = ''.join(group)
        if i == 0:
            chunk = head + '    problems: {\n' + body + '    }\n};\n'
        else:
            chunk = ('// Story Fairy story pieces, part %d of %d (see tools/split_kit.py).\n'
                     'Object.assign(KIT_LITTLE.problems, {\n' % (i + 1, len(groups))
                     + body + '});\n')
        if i == len(groups) - 1:
            tail_js = tail.replace('\n};\nKIT_LITTLE', '\n});\nKIT_LITTLE')
            assert tail_js != tail
            chunk += ('Object.assign(KIT_LITTLE, {\n' + tail_js)
        chunk += 'Object.defineProperty(KIT_LITTLE, '__sfParts', { value: (KIT_LITTLE.__sfParts || 0) + 1, configurable: true });\n'
        chunks.append(chunk)
    return chunks


def main():
    kit = os.path.join(SRC, 'kit.js')
    text = open(kit, encoding='utf-8').read()
    if 'const KIT_LITTLE' not in text:
        sys.exit('tools/src/kit.js is already the split stub; nothing to do')
    chunks = split(text)
    outdir = os.path.join(SRC, 'kit')
    os.makedirs(outdir, exist_ok=True)
    for i, chunk in enumerate(chunks, 1):
        path = os.path.join(outdir, 'kit-%d.js' % i)
        open(path, 'w', encoding='utf-8').write(chunk)
        print(path, len(chunk))
    open(kit, 'w', encoding='utf-8').write(
        '// Story Fairy story pieces live in tools/src/kit/kit-1.js ... kit-%d.js\n'
        '// since V4.240: the single kit file grew too big to push to GitHub in\n'
        '// one piece. Load the chunks in number order; together they make\n'
        '// KIT_LITTLE exactly as before. See tools/split_kit.py.\n' % len(chunks))


if __name__ == '__main__':
    main()
