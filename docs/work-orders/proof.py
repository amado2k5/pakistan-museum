#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words <text> …      words of each text, without its head, headings, citations and directives
  cited <text> …      citations, and the number of different sources
  views <text> …      words of the agreed core and of each account; the longest account against the shortest
  parts <story> …     words and citations of each part, and the stops without a record
  road <text or list> the distance in km between one stop and the next, from the positions of the records
  accounts <order>    the rows of docs/work-orders/accounts.md of that order: which have no text, or one outside the form
  accounts all        the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>       the Q numbers under "must have a page" in that order: record, and page in dist/
  lies <order>        the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]    the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
  base                the lists of P-01: ages, holders, sources, states.json, caution.json, the 25 own files
  contested           the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures            pictures that wait without an answer; the rows of ingest/alt.json
  stories             docs/work-orders/stories.json: stops, ages and lands of the candidates and of the chosen
It ends with 1 when something is missing.
"""
import collections
import glob
import hashlib
import json
import math
import os
import re
import sys

CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')


def text(path):
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def records():
    out = {}
    for path in sorted(glob.glob('data/*/*.jsonl')):
        if os.path.basename(path).startswith('._'):
            continue
        with open(path, encoding='utf-8') as f:
            for line in f:
                if line.strip():
                    r = json.loads(line)
                    out[r['id']] = r
    return out


def page(r):
    cls, slug = r['id'].split('/', 1)
    cls = 'age' if cls == 'period' else 'tongue' if cls == 'topic' and r.get('kind') == 'language' else cls
    return os.path.exists(f'dist/{cls}/{slug}/index.html')


def order_file(order):
    found = glob.glob(f'docs/work-orders/{order}-*.md')
    if len(found) != 1:
        sys.exit(f'no order {order}')
    with open(found[0], encoding='utf-8') as f:
        return f.read()


def rows(path):
    """The rows of the first table of a file, as lists of cells."""
    out = []
    with open(path, encoding='utf-8') as f:
        for line in f:
            if line.startswith('|'):
                out.append([c.strip() for c in line.strip().strip('|').split('|')] if not line.rstrip().endswith('||')
                           else [c.strip() for c in line.strip()[1:-1].split('|')])
            elif out:
                break
    return out[2:]


def targets(r, *predicates):
    return [e[1] for e in r.get('rel', []) if e[0] in predicates]


def ages():
    with open('schema/periods.json', encoding='utf-8') as f:
        return json.load(f)['chapters']


def age(r, chapters):
    given = targets(r, 'in_period')
    if given:
        return given[0]
    y = (r.get('start') or r.get('end') or {}).get('y')
    if y is None:
        return None
    here = [c for c in chapters if c['start'] <= y and (c['end'] is None or y < c['end'])]
    return min(here, key=lambda c: (c['end'] or 9999) - c['start'])['id'] if here else None


def land(r, recs, depth=0):
    given = targets(r, 'in_area')
    if given or depth > 3:
        return given[0] if given else None
    for t in targets(r, 'located_in', 'part_of', 'found_at', 'made_in', 'occurred_at', 'buried_in', 'died_in', 'born_in'):
        got = land(recs[t], recs, depth + 1) if t in recs else None
        if got:
            return got
    return None


def km(a, b):
    (p, q), (s, t) = ([math.radians(x) for x in v] for v in (a, b))
    h = math.sin((s - p) / 2) ** 2 + math.cos(p) * math.cos(s) * math.sin((t - q) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def c_words(files):
    for f in files:
        print(words(text(f)), f, sep='\t')


def c_cited(files):
    for f in files:
        got = CITE.findall(text(f))
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, sep='\t')


def c_views(files):
    bad = False
    for f in files:
        body = text(f).split('\n:: end')[0]
        parts = re.split(r'(?m)^:: view (.+)$', body)
        print(f'{words(parts[0])}\tagreed core\t{f}')
        sizes = []
        for label, part in zip(parts[1::2], parts[2::2]):
            sizes.append(words(part))
            print(f'{sizes[-1]}\t{label.strip()}\t{len(CITE.findall(part))} citations')
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        print(f'{ratio:.2f}\tlongest against shortest')
        bad |= len(sizes) < 2 or ratio > 1.5
    return bad


def c_parts(files):
    recs, bad = records(), False
    for f in files:
        body = text(f)
        parts = re.split(r'(?m)^## (.+)$', body)
        print(f'{words(body)}\tthe whole\t{f}')
        for title, part in zip(parts[1::2], parts[2::2]):
            ids = re.findall(r'(?m)^:: (?:place|period|see) (\S+)', part)
            lost = [i for i in ids if i not in recs]
            n = len(CITE.findall(part))
            bad |= bool(lost) or n == 0 or ':: place' not in part
            print(f'{words(part)}\t{title}\t{n} citations' + (f'\tno record: {", ".join(lost)}' if lost else ''))
        print(f'{len(parts) // 2}\tparts')
    return bad


def c_road(files):
    recs, bad = records(), False
    for f in files:
        with open(f, encoding='utf-8') as h:
            raw = h.read()
        if f.endswith('.json'):
            lists = {r['id']: r.get('stops', []) for r in json.loads(raw)['records']}
        else:
            lists = {f: re.findall(r'(?m)^:: place (\S+)', raw)}
        for name, stops in lists.items():
            bare = f.endswith('.json') and any(not isinstance(s, dict) or 's' not in s for s in stops)
            bad |= len(stops) < 3 or bare
            print(name, f'{len(stops)} stops', 'a stop without its source (s)' if bare else '', sep='\t')
            last = None
            for s in stops:
                i = s.get('id') if isinstance(s, dict) else s
                geo = recs.get(i, {}).get('geo') or (s.get('geo') if isinstance(s, dict) else None)
                say = i or s.get('t')
                print(f'  {km(last, geo):.1f} km' if last and geo else '  -', say, '' if geo else '(no position)', sep='\t')
                last = geo or last
    return bad


def c_accounts(args):
    if args == ['all']:
        return all_accounts()
    recs, bad, mine = records(), 0, []
    for r in rows('docs/work-orders/accounts.md'):
        if r[-1] == args[0]:
            mine.append(r[0].strip('`'))
    for i in mine:
        f = f'content/en/{i}.md'
        if not os.path.exists(f):
            say = 'no text'
        else:
            body = text(f)
            got = CITE.findall(body)
            say = ', '.join(x for x in (
                f'{words(body)} words' if not 120 <= words(body) else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '') if x)
        if say:
            bad += 1
            print(i, say, sep='\t')
    print(f'{len(mine)} accounts of {args[0]}, {bad} missing or outside the form')
    return bad or not mine


def all_accounts():
    listed = [(r[0].strip('`'), r[-1]) for r in rows('docs/work-orders/accounts.md')]
    orders = {os.path.basename(f).split('-')[1] for f in glob.glob('docs/work-orders/P-*.md')}
    twice = [i for i, n in collections.Counter(i for i, _ in listed).items() if n > 1]
    unknown = [r for r in listed if r[1].removeprefix('P-') not in orders]
    for o, n in sorted(collections.Counter(o for _, o in listed).items()):
        print(n, o, sep='\t')
    ids = {i for i, _ in listed}
    print('without a row, of the first rank:', *sorted(i for i, r in records().items() if r.get('imp') == 1 and i not in ids))
    print(f'{len(listed)} rows; twice: {twice}; unknown order: {unknown}')
    return twice or unknown or not listed


def load(path):
    with open(path, encoding='utf-8') as f:
        return json.load(f)


def c_base(_):
    bad = []
    chapters = ages()
    if [c['n'] for c in chapters] != list(range(1, 16)):
        bad.append('the ages are not 1 to 15')
    for a, b in zip(chapters, chapters[1:]):
        if a['end'] is None or (b['start'] != a['end'] and (a['n'], b['start']) not in ((9, 1001), (13, 1843))):
            bad.append(f'age {b["n"]} does not follow age {a["n"]}')
    if 'end' not in chapters[-1] or chapters[-1]['end'] is not None:
        bad.append('the last age needs "end": null')
    bad += [f'age {c["n"]} has no line' for c in chapters if not c.get('long')]
    known = {s['id'] for s in load('schema/sources.json')['sources']}
    holders = load('schema/holders.json')['holders']
    bad += [f'{h["id"]}: no source {h["source"]}' for h in holders if h['source'] not in known]
    states, caution = load('schema/states.json'), load('schema/caution.json')
    bad += [f'states.json lacks {k}' for k in ('line', 'dynasties', 'eras', 'others', 'out') if not isinstance(states.get(k), list)]
    bad += [f'caution.json: {k}' for k in ('person_desc', 'person_occupation', 'event_desc') if caution.get(k) != '(?!)']
    own = os.environ.get('MUSEUM_OWN_RAW', '/Volumes/country-build/work/pakistan/own')
    good = total = 0
    with open('ingest/own-manifest.jsonl', encoding='utf-8') as f:
        for line in f:
            if line.strip():
                r, total = json.loads(line), total + 1
                path = os.path.join(own, r['local_path'])
                if os.path.exists(path):
                    with open(path, 'rb') as g:
                        good += hashlib.sha256(g.read()).hexdigest() == r['sha256']
    if good != total:
        bad.append('own files are missing or differ')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} ages, {len(holders)} holders, {len(known)} sources, {good} of {total} own files, {len(bad)} faults')
    return bad


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    for q in want:
        if q not in by:
            print('no record:', q, want[q], sep='\t')
    print(f'{len(want)} rows, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    queue = 'ingest/reports/commons-queue.jsonl'
    waiting = []
    if os.path.exists(queue):
        with open(queue, encoding='utf-8') as f:
            waiting = [json.loads(line)['id'] for line in f if line.strip()]
    seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
    left = [i for i in waiting if i not in seen]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r)]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(left)} of {len(waiting)} waiting without an answer; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want = []
    for line in steps.splitlines():
        if 'must have a page' in line:
            want += re.findall(r'\bQ\d+\b', line.split('must have a page', 1)[1])
    recs = records()
    by = {str(r['ext']['wikidata']): r for r in recs.values() if r.get('ext', {}).get('wikidata')}
    lost = 0
    for q in dict.fromkeys(want):
        r = by.get(q)
        say = 'no record' if not r else '' if page(r) else 'no page in dist/'
        if say:
            lost += 1
            print(q, r['id'] if r else '-', say, sep='\t')
    print(f'{len(set(want))} names, {lost} without a page')


def c_lies(args):
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    pairs = re.findall(r'(Q\d+)\W+(north|east) of\W[^|\n]*?(Q\d+)', order_file(args[0]))
    bad = not pairs
    for a, way, b in pairs:
        axis = 0 if way == 'north' else 1
        ra, rb = by.get(a), by.get(b)
        if not (ra and rb and ra.get('geo') and rb.get('geo')):
            say = 'no record or no position'
        else:
            say = 'right' if ra['geo'][axis] > rb['geo'][axis] else 'WRONG'
        bad |= say != 'right'
        print(ra['id'] if ra else a, f'{way} of', rb['id'] if rb else b, say, sep='\t')
    return bad


def c_table(args):
    got = rows(args[0])
    openrows = [r for r in got if not r[-1]]
    for r in openrows:
        print('open:', *r[:3], sep='\t')
    print(f'{len(got)} rows, {len(openrows)} open')
    return bool(openrows) or len(got) < int(args[1] if len(args) > 1 else 1)


def c_stories(_):
    with open('docs/work-orders/stories.json', encoding='utf-8') as f:
        listed = json.load(f)['stories']
    recs, chapters, bad = records(), ages(), False
    seen = {True: (collections.Counter(), collections.Counter(), collections.Counter()),
            False: (collections.Counter(), collections.Counter(), collections.Counter())}
    for s in listed:
        lost = [i for i in s['stops'] if i not in recs]
        here = [recs[i] for i in s['stops'] if i in recs]
        lands = [x for x in (land(r, recs) for r in here) if x]
        most = collections.Counter(lands).most_common(1)
        home = most[0][0] if most and most[0][1] * 2 > len(s['stops']) else None
        full = sum(len(r.get('src', [])) > 1 for r in here)
        for chosen in {False, s.get('taken') is not None}:
            a, l, h = seen[chosen]
            a.update({x for x in (age(r, chapters) for r in here) if x})
            l.update(set(lands))
            h.update([home] if home else [])
        if lost or not 5 <= len(s['stops']) <= 8:
            bad = True
            print(s['title'], f'{len(s["stops"])} stops', 'no record: ' + ', '.join(lost) if lost else '', sep='\t')
        else:
            print(s.get('taken', '-'), s['title'], home or 'no one land', f'{full} of {len(here)} full', sep='\t')
    for chosen, name in ((False, 'all candidates'), (True, 'the chosen')):
        a, l, h = seen[chosen]
        print(f'{name}: ages', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: lands touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: in Punjab', h['area/punjab'])
    return bad


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    sys.exit(1 if COMMANDS[sys.argv[1]](sys.argv[2:]) else 0)
