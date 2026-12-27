#!/usr/bin/env python3
"""The proofs of "Done when" that no command of the engine gives. Standard library only; it reads and changes nothing.

Run it from the root of the museum:  python3 -I docs/work-orders/proof.py <command> …
  words [600-900] <text> …      words of each text, without its head, headings, citations and directives; with limits: which text is outside
  cited [10/4] <text> …         citations, and the number of different sources; with limits: the least of each
  views [core=300-600] [account=100-200] [page=400-700] <text> …
                                words of the agreed core and of each `:: view`; an account under the limit, or longer than 1.5 times another, is a warning
  parts <story> …               words and citations of each part, and the stops without a record
  road <text or list>           the distance in km between one stop and the next, from the positions of the records
  accounts <order>              the rows of docs/work-orders/accounts.md of that order: no text, outside the form (120 to 300 words, 3 citations,
                                2 sources), or no page in dist/
  sources                       the framed pages, from the tables "Needed and wished" of the orders and from accounts-found.md of P-09a:
                                the gaps of each page; pages, in hand, wait, before and after; a gap without a row there is a fault
  sources fifth                 the rows 1, 6, 11 ... of accounts-found.md, and whether the reader of P-09a has answered each
  accounts all                  the whole table: rows by order, records that stand twice, unknown orders, first ranks without a row
  names <order>                 the Q numbers under "must have a page" in that order: record, and page in dist/; a row of QUESTIONS.md excuses one
  shared <order>                the shared subjects that this order makes, by the README's table: record, `own`, and no second record with its number;
                                "all": the whole table, and the table against the engine's registry/subjects.json
  ids                           the README's table "Ids that an importer makes" against the records: which item has another id, which has no record
  made <class> <by> [kind=a,b] [without=word]   records of a class whose `prov.by` begins with <by>; with `without`: those that lack the word
  read <id> …                   which of these pages (or `tension/<slug>`) has no line of two readers in content/reviews/pages.json
  built <list>                  the records of ingest/selected/<list>.json that have a text and no page in dist/
  lies <order>                  the pairs "Q… north of Q…" and "Q… east of Q…" of that order, against the records
  table <file> [n]              the rows of the first table of a file; a row whose last cell is empty is open; n is the least number
                                with texts after n: n rows for each text that goes in (a page that waits is not counted)
  base                          the lists of P-01: ages, holders, sources, states.json, caution.json, former.json, the 25 own files
  contested                     the rows "contested" of ingest/places.json and ingest/wikidata.json against the flags in data/
  pictures                      pictures that wait (waiting.mjs and the Commons queue); a row of QUESTIONS.md excuses one; the rows of ingest/alt.json
  lines                         ingest/unit-lines.json: 7 lands by 15 ages, each a line with its source, or "none"
  stories                       docs/work-orders/stories.json: 30 candidates, 19 taken; their stops, ages and lands
It ends with 1 when something is missing.
"""
import collections
import glob
import hashlib
import json
import math
import os
import re
import subprocess
import sys

CITE = re.compile(r'\{cite:([^\s}]+)[^}]*\}')


def text(path):
    with open(path, encoding='utf-8') as f:
        raw = f.read()
    return re.sub(r'\A---\n.*?\n---\n', '', raw, flags=re.S)


def words(body):
    body = re.sub(r'(?m)^(::|#).*$', '', CITE.sub('', body))
    return len(re.findall(r"[^\W_]+(?:['’\-][^\W_]+)*", body))


def limits(args, form):
    """Takes a first word such as 600-900 or 10/4 from the list of files."""
    m = re.fullmatch(form, args[0]) if args else None
    files = args[1:] if m else args
    if not files:
        sys.exit('no text is named')
    return [int(x) for x in m.groups()] if m else None, files


def asked():
    """What stands in QUESTIONS.md: an id or a number there has its question and is no fault."""
    with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
        return set(re.findall(r'Q\d+|[a-z]+/[a-z0-9-]+', f.read()))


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
    if len(out) < 2:
        sys.exit(f'no table in {path}')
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


def c_words(args):
    least, files = limits(args, r'(\d+)-(\d+)')
    bad = False
    for f in files:
        n = words(text(f))
        wrong = n == 0 or bool(least) and not least[0] <= n <= least[1]
        bad |= wrong
        print(n, f, 'OUTSIDE' if wrong else '', sep='\t')
    return bad


def c_cited(args):
    least, files = limits(args, r'(\d+)/(\d+)')
    least, bad = least or [1, 1], False
    for f in files:
        got = CITE.findall(text(f))
        wrong = len(got) < least[0] or len(set(got)) < least[1]
        bad |= wrong
        print(f'{len(got)} citations', f'{len(set(got))} sources', f, 'TOO FEW' if wrong else '', sep='\t')
    return bad


def c_views(args):
    size, files = {'core': (300, 600), 'account': (100, 200), 'page': None}, []
    for a in args:
        m = re.fullmatch(r'(core|account|page)=(\d+)-(\d+)', a)
        if m:
            size[m[1]] = (int(m[2]), int(m[3]))
        else:
            files.append(a)
    if not files:
        sys.exit('no text is named')
    if size['page'] and not any(a.startswith('core=') for a in args):
        size['core'] = None
    bad = False

    def out(n, kind):
        return '' if not size[kind] or size[kind][0] <= n <= size[kind][1] else f'OUTSIDE {size[kind][0]} to {size[kind][1]}'
    for f in files:
        # A view ends at the next `:: view` or at its `:: end`. What stands before the first view is the core.
        core, views, here = [], [], None
        for line in text(f).split('\n'):
            head = re.match(r':: view (.+)$', line)
            if head:
                here = []
                views.append((head[1].strip(), here))
            elif re.match(r':: end\s*$', line):
                here = None
            elif here is not None:
                here.append(line)
            elif not views:
                core.append(line)
        n = words('\n'.join(core))
        say, gaps = [(n, 'agreed core', out(n, 'core'))], 0
        for label, lines in views:
            body = '\n'.join(lines)
            size_of = words(body)
            gap = 'The museum has found no published text of' in body
            gaps += gap
            wrong = 'warning: a stated gap' if gap else '' if CITE.search(body) else 'NO CITATION'
            if gap:
                pass
            elif size['account'] and size_of > size['account'][1]:
                wrong = wrong or out(size_of, 'account')
            elif size['account'] and size_of < size['account'][0]:
                wrong = wrong or f'warning: under {size["account"][0]}; the page says why'
            say.append((words(body), label, wrong))
        whole = words(text(f))
        say.append((whole, 'the whole page', out(whole, 'page')))
        sizes = [words('\n'.join(x)) for _, x in views if 'The museum has found no published text of' not in '\n'.join(x)]
        ratio = max(sizes) / max(min(sizes), 1) if sizes else 0
        say.append((f'{ratio:.2f}', 'longest against shortest', 'warning: more than 1.5; the page says why' if ratio > 1.5 else ''))
        say.append((len(sizes), 'accounts with a source', 'FEWER THAN 2' if len(sizes) < 2 else ''))
        say.append((gaps, 'stated gaps', 'TWO GAPS: the page waits' if gaps > 1 else ''))
        print(f)
        for row in say:
            print('', *row, sep='\t')
            bad |= bool(row[2]) and not row[2].startswith('warning')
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
    if not args:
        sys.exit('name an order, or "all"')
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
                f'{words(body)} words' if not 120 <= words(body) <= 300 else '',
                f'{len(got)} citations' if len(got) < 3 else '',
                'one source' if len(set(got)) < 2 else '',
                'no record' if i not in recs else '' if page(recs[i]) else 'no page in dist/') if x)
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


FOUND, READER = 'docs/work-orders/accounts-found.md', 'docs/work-orders/proof/P-09a-reader.md'
HEAD = '| Page | Label | Needed or wished |'
NONE = ('**none known.**', '**known, and not read.**')


def closed_hosts():
    more = ['un.org', 'undocs.org', 'supremecourt.gov.pk', 'persee.fr', 'hal.science', 'iranicaonline.org']
    return re.compile(r'https?://(?:[a-z0-9-]+\.)*(?:' + '|'.join(re.escape(h) for h in [s[0] for s in load('schema/closed-sites.json')['sites']] + more) + r')(?![a-z0-9.-])')


def framed_pages():
    """(order, page) -> its accounts in the order of the frame: label, needed, in hand. A document on a closed host is not in hand."""
    out, shut = {}, closed_hosts()
    for path in sorted(glob.glob('docs/work-orders/P-[35]*.md')):
        with open(path, encoding='utf-8') as f:
            for m in re.finditer(r'(?m)^ *\| `([a-z]+/[a-z0-9-]+)` \| `([^`|]+)` \| (needed|wished) \| (.*) \|$', f.read()):
                there = [d for d in m[4].split('; ') if not shut.search(d)] and not m[4].startswith(NONE)
                out.setdefault((os.path.basename(path).split('-')[1], m[1]), []).append((m[2], m[3] == 'needed', bool(there)))
    return out


def waits(page, accounts):
    """The needed accounts without an opened document, and whether the page waits ("A framed page", step 4)."""
    gaps = [n for n, (_, needed, there) in enumerate(accounts) if needed and not there]
    return gaps, len(gaps) > 1 or sum(there for _, _, there in accounts) < 2 or (page.startswith('group/') and 0 in gaps)


def found_tables():
    out, now = {9: [], 5: []}, None
    if os.path.exists(FOUND):
        with open(FOUND, encoding='utf-8') as f:
            for line in f:
                row = [c.strip() for c in line.strip()[1:-1].split('|')]
                if line.startswith(HEAD):
                    now = len(row)
                elif not line.startswith('|'):
                    now = None
                elif now in out and not line.startswith('|---'):
                    out[now].append(row)
    return out[9], out[5]


def c_sources(args):
    found, lost = found_tables()
    bad = []
    if args[:1] == ['fifth']:
        read = {r[0]: r for r in rows(READER)} if os.path.exists(READER) else {}
        for n in range(1, len(found) + 1, 5):
            answer = read.get(str(n))
            print(n, *found[n - 1][:2], answer[-1] if answer else 'not read', sep='\t')
            if not answer or not answer[-1]:
                bad.append(f'row {n} has no answer of the reader')
        if not found:
            bad.append(f'{FOUND} has no row')
        print(*bad or ['no fault'], sep='\n')
        return bad
    pages, shut = framed_pages(), closed_hosts()
    labels = {page: [a[0] for a in accounts] for (_, page), accounts in pages.items()}
    extra, asked_for = set(), set()
    for n, table in ((9, found), (5, lost)):
        for i, r in enumerate(table, 1):
            where = f'{"found" if n == 9 else "not found"}, row {i}'
            key = tuple(c.strip('`') for c in r[:2])
            if len(r) != n or not all(r):
                bad.append(f'{where}: {len(r)} cells, or an empty one; {n} are asked')
            elif key[1] not in labels.get(key[0], []):
                bad.append(f'{where}: no such page or label in the orders')
            elif not re.fullmatch(r'\d{4}-\d\d-\d\d', r[-1]) or r[2] not in ('needed', 'wished'):
                bad.append(f'{where}: the day, or needed or wished')
            elif n == 9 and shut.search(r[4]):
                bad.append(f'{where}: its address is on a closed host')
            else:
                asked_for.add(key)
                if n == 9:
                    extra.add(key)
    count = {'before': 0, 'after': 0}
    todo = 0
    for (order, page), accounts in pages.items():
        gaps, was = waits(page, accounts)
        now = [(label, needed, there or (page, label) in extra) for label, needed, there in accounts]
        left, still = waits(page, now)
        count['before'] += was
        count['after'] += still
        todo += len(gaps)
        if left or still:
            print(f'P-{order}', page, 'waits' if still else 'one gap', ', '.join(accounts[n][0] for n in left) or 'only one account in hand', sep='\t')
        bad += [f'{page}: no row for {accounts[n][0]}' for n in gaps if (page, accounts[n][0]) not in asked_for]
    if not os.path.exists(FOUND):
        bad = [f'{FOUND} is not there yet: P-09a writes it']
    for when, n in count.items():
        print(f'{when}: {len(pages)} pages, {len(pages) - n} in hand, {n} wait')
    print(f'{todo} accounts to look for; {len(found)} rows found, {len(lost)} not found')
    print(*bad or ['no fault'], sep='\n')
    return bad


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
    if len(chapters) != 15 or not all(c.get('end', 0) is not None or c is chapters[-1] for c in chapters):
        bad.append(f'{len(chapters)} ages, and 15 are asked')
    known = {s['id'] for s in load('schema/sources.json')['sources']}
    holders = load('schema/holders.json')['holders']
    if len(holders) < 15 or len(known) < 24:
        bad.append(f'{len(holders)} holders and {len(known)} sources; at least 15 and 24 are asked')
    if load('schema/former.json')['former'].get('source/cleveland-museum-of-art') != 'source/cleveland':
        bad.append('former.json does not lead source/cleveland-museum-of-art to source/cleveland')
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
    if good != total or total < 25:
        bad.append('own files are missing or differ, or the manifest names fewer than 25')
    print(*bad, sep='\n') if bad else None
    print(f'{len(chapters)} ages, {len(holders)} holders, {len(known)} sources, {good} of {total} own files, {len(bad)} faults')
    return bad


def c_contested(_):
    want = {}
    for f in ('ingest/places.json', 'ingest/wikidata.json'):
        want.update({r[0]: r[1] for r in load(f)['contested']})
    by = {str(r['ext']['wikidata']): r for r in records().values() if r.get('ext', {}).get('wikidata')}
    bare = [by[q]['id'] for q in want if q in by and 'contested' not in by[q].get('flags', [])]
    # Who has no record is one number, and never a name (README, "Nobody can read here who was left out").
    print(f'{len(want)} rows, {sum(q not in by for q in want)} without a record, {len(bare)} records without the flag', *bare)
    return bare


def c_pictures(_):
    got = subprocess.run(['node', 'docs/work-orders/waiting.mjs'], capture_output=True, text=True)
    if got.returncode:
        sys.exit('docs/work-orders/waiting.mjs did not run: ' + next((x for x in got.stderr.splitlines() if 'Error' in x), 'no message'))
    waiting = [line.split('\t')[0] for line in got.stdout.splitlines() if line]
    queue = 'ingest/reports/commons-queue.jsonl'
    if os.path.exists(queue):
        seen = {r['id'] for r in load('content/reviews/media.json')['reviewed']}
        with open(queue, encoding='utf-8') as f:
            waiting += [i for i in (json.loads(line)['id'] for line in f if line.strip()) if i not in seen]
    waiting = list(dict.fromkeys(waiting))
    excused = asked()
    left = [i for i in waiting if i not in excused]
    alt = load('ingest/alt.json')
    alt = alt if isinstance(alt, list) else next(v for v in alt.values() if isinstance(v, list))
    broken = [r for r in alt if len(r) != 3 or not all(str(x).strip() for x in r)]
    first = {r['img'][0] for r in records().values() if r.get('img') and r.get('imp') in (1, 2)}
    none = sorted(first - {r[0] for r in alt})
    print(*('waits: ' + i for i in left), *('no words: ' + i for i in none), sep='\n')
    print(f'{len(waiting)} waiting, {len(left)} of them without a row in QUESTIONS.md; {len(alt)} rows of words, {len(broken)} broken; {len(none)} first pictures without words')
    return left or broken or none


def c_names(args):
    steps = order_file(args[0]).split('\n## Steps')[1].split('\n## Rules')[0]
    want = []
    for line in steps.splitlines():
        if 'must have a page' in line:
            want += re.findall(r'\bQ\d+\b', line.split('must have a page', 1)[1])
    recs, excused = records(), asked()
    by = {str(r['ext']['wikidata']): r for r in recs.values() if r.get('ext', {}).get('wikidata')}
    lost = told = bare = 0
    for q in dict.fromkeys(want):
        r = by.get(q)
        if not r and q not in excused:
            bare += 1
            continue
        say = 'no record' if not r else '' if page(r) else 'no page in dist/'
        if say:
            if q in excused:
                told += 1
                say += ', and a row in QUESTIONS.md'
            else:
                lost += 1
            print(q, r['id'] if r else '-', say, sep='\t')
    print(f'{len(set(want))} names, {lost} without a page and without a row in QUESTIONS.md, {told} with a row, {bare} without a record and without a row')
    if bare:
        print('A place, a state, a monument or a work among these needs its row. Persons and events stay this number: no name, no reason.')
    return lost or not want


def c_shared(args):
    with open('docs/work-orders/README.md', encoding='utf-8') as f:
        part = f.read().split('### The shared subjects', 1)[1].split('\n### ', 1)[0]
    table = {}
    for line in part.split('\n'):
        c = [x.strip().strip('`') for x in line.strip().strip('|').split('|')]
        if len(c) >= 4 and re.fullmatch(r'[a-z]+/[a-z0-9-]+', c[0]):
            table[c[0]] = {'home': c[1], 'own': c[2], 'order': re.findall(r'P-\d\d[a-z]?', c[3])}
    recs, bad, seen = records(), [], 0
    number = collections.defaultdict(list)
    for r in recs.values():
        if (r.get('ext') or {}).get('wikidata'):
            number[r['ext']['wikidata']].append(r['id'])
    for i, row in table.items():
        if not row['order'] or (args[0] != 'all' and args[0] not in row['order']):
            continue
        seen += 1
        r = recs.get(i)
        if r is None:
            bad.append(f'{i}: missing')
            continue
        if (r.get('own') or '') != row['own']:
            bad.append(f'{i}: own is "{r.get("own", "")}", and the table has "{row["own"]}"')
        twins = [x for x in number[(r.get('ext') or {}).get('wikidata')] if x != i]
        bad += [f'{i}: {x} has the same number' for x in twins]
    if args[0] == 'all' and os.path.exists('.engine/registry/subjects.json'):
        for s in load('.engine/registry/subjects.json')['subjects']:
            if s['home'] == 'pakistan' or 'pakistan' in s['also']:
                own = '' if s['home'] in (None, 'pakistan') else s['home']
                if s['id'] not in table:
                    bad.append(f'{s["id"]}: in the registry and not in the table')
                elif table[s['id']]['order'] and table[s['id']]['own'] != own:
                    bad.append(f'{s["id"]}: the registry has the home "{s["home"]}"')
    print(*bad, sep='\n') if bad else None
    print(f'{seen} shared subjects, {sum(b.endswith(": missing") for b in bad)} missing, {len(bad)} faults')
    return bad


def c_ids(_):
    with open('docs/work-orders/README.md', encoding='utf-8') as f:
        part = f.read().split('### Ids that an importer makes', 1)[1].split('\n### ', 1)[0]
    table = re.findall(r'^\| `([a-z]+/[a-z0-9-]+)` \| (Q\d+) \|$', part, re.M)
    of = {(r.get('ext') or {}).get('wikidata'): i for i, r in records().items()}
    other = [(i, q, of[q]) for i, q in table if q in of and of[q] != i]
    none = [(i, q) for i, q in table if q not in of]
    for i, q, true in other:
        print(f'{q}: written {i}, the record is {true}')
    for i, q in none:
        if not i.startswith('person/'):
            print(f'{q}: written {i}, no record')
    print(f'{len(table)} items, {len(other)} other, {len(none)} without a record')
    return other or none


def c_made(args):
    cls, by = args[:2]
    more = dict(a.split('=', 1) for a in args[2:])
    got = [r for i, r in records().items() if i.startswith(cls + '/') and (r.get('prov') or {}).get('by', '').startswith(by)]
    if 'kind' in more:
        got = [r for r in got if r.get('kind') in more['kind'].split(',')]
    if 'without' in more:
        got = [r for r in got if more['without'] not in json.dumps(r, ensure_ascii=False)]
    print(len(got), f'records of the class {cls} by {by}', *args[2:])
    return False


def c_read(args):
    lines = {r['id']: r for r in load('content/reviews/pages.json')['reviewed']}
    bare = [i for i in args if not lines.get(i, {}).get('saw') or not lines[i].get('second')]
    print(f'{len(args)} pages, {len(bare)} without a line of two readers', *bare)
    return bare


def c_built(args):
    ids = re.findall(r'"id": *"([a-z]+/[a-z0-9-]+)"', text(f'ingest/selected/{args[0]}.json'))
    ids = [i for i in ids if os.path.exists(f'content/en/{i}.md')]
    lost = [i for i in ids if not os.path.exists(f'dist/{i}/index.html')]
    print(f'{len(ids)} texts, {len(lost)} without a page', *lost)
    return lost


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
    return bool(openrows) or len(got) < int(args[1] if len(args) > 1 else 0) * max(1, len(args[2:]))


def c_lines(_):
    units = [u['unit'] for u in load('schema/admin.json')['units']]
    chapters = [c['id'] for c in ages()]
    known = {r for r in records() if r.startswith('source/')}
    got = load('ingest/unit-lines.json')['lines']
    bad, told, none = [f'unknown land {u}' for u in got if u not in units], 0, 0
    for u in units:
        bad += [f'{u}: unknown age {c}' for c in got.get(u, {}) if c not in chapters]
        for c in chapters:
            x = got.get(u, {}).get(c)
            if x == {'none': True}:
                none += 1
            elif not x or not str(x.get('line', '')).strip():
                bad.append(f'{u} {c}: nothing')
            else:
                told += 1
                bad += [f'{u} {c}: {len(x["line"])} signs'] if len(x['line']) > 200 else []
                bad += [f'{u} {c}: no source {x.get("src")}'] if x.get('src') not in known else []
                bad += [f'{u} {c}: no place in the source ("at")'] if not str(x.get('at', '')).strip() else []
    print(*bad, sep='\n') if bad else None
    print(f'{len(units)} lands by {len(chapters)} ages: {told} lines, {none} "none", {len(bad)} faults')
    return bad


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
    # The walk through Lahore is chosen from the start.
    walk = [recs[i] for i in re.findall(r'(?m)^:: place (\S+)', text('content/en/story/a-walk-through-mughal-lahore.md')) if i in recs]
    a, l, h = seen[True]
    a.update({x for x in (age(r, chapters) for r in walk) if x})
    l.update({x for x in (land(r, recs) for r in walk) if x})
    h.update(['area/punjab'])
    taken = sorted(s['taken'] for s in listed if s.get('taken') is not None)
    faults = [] if len(listed) == 30 else [f'{len(listed)} candidates, and 30 are asked']
    if taken != list(range(1, 20)):
        faults.append(f'{len(taken)} are taken, and the numbers 1 to 19 are asked')
    every = [x['id'] for x in load('schema/areas.json')['areas']]
    for chosen, name, most in ((False, 'the candidates', 10), (True, 'the chosen and the walk', 6)):
        a, l, h = seen[chosen]
        faults += [f'{name}: no stop in the age {c["n"]}' for c in chapters if not a[c['id']]]
        faults += [f'{name}: {k} is touched {l[k]} times, and 2 are asked' for k in every if l[k] < 2]
        faults += [f'{name}: {h["area/punjab"]} lie in Punjab, and {most} is the most'] if h['area/punjab'] > most else []
        print(f'{name}: ages', *(f'{c["n"]}:{a[c["id"]]}' for c in chapters))
        print(f'{name}: lands touched', *(f'{k.split("/")[1]}:{n}' for k, n in sorted(l.items())))
        print(f'{name}: in Punjab', h['area/punjab'])
    print(*faults, sep='\n') if faults else None
    return bad or faults


def goes_in(args):
    """The arguments without the texts of pages that wait: a text that is not there, and whose id has a row in QUESTIONS.md."""
    left = []
    for a in args:
        m = re.fullmatch(r'content/[a-z]{2}/([a-z-]+/[^/]+)\.md', a)
        if m and not os.path.exists(a):
            with open('docs/work-orders/QUESTIONS.md', encoding='utf-8') as f:
                waits = re.search(r'(?<![\w/-])' + re.escape(m[1]) + r'(?![\w-])', f.read())
            if waits:
                print(f'waits, with a row in QUESTIONS.md: {m[1]}')
                continue
        left.append(a)
    if any(a.endswith('.md') and a.startswith('content/') for a in args) and not any(a.startswith('content/') for a in left):
        print('every page of this order waits')
        sys.exit(0)
    return left


COMMANDS = {k[2:]: v for k, v in globals().items() if k.startswith('c_')}
if __name__ == '__main__':
    if len(sys.argv) < 2 or sys.argv[1] not in COMMANDS:
        sys.exit(__doc__)
    try:
        failed = COMMANDS[sys.argv[1]](goes_in(sys.argv[2:]))
    except FileNotFoundError as e:
        sys.exit(f'the file {e.filename} is not there')
    except json.JSONDecodeError as e:
        sys.exit(f'a file is no JSON: {e}')
    except KeyError as e:
        sys.exit(f'a list lacks the key {e}: see its shape in the order that writes it')
    except IndexError:
        sys.exit(f'the command "{sys.argv[1]}" needs one more word: run proof.py without words to see its form')
    sys.exit(1 if failed else 0)
