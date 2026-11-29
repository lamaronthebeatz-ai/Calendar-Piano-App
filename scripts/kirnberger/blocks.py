"""Music blocks on a page: staves grouped (vertically close + overlapping, or side by side on one band), then
extended to the ink around them up to the nearest real text line from the OCR, and trimmed to the ink."""
import csv, numpy as np
import staves as S

def text_lines(tsv):
    words = {}
    for r in csv.DictReader(open(tsv), delimiter='\t', quoting=csv.QUOTE_NONE):
        if r['level'] != '5': continue
        t = (r['text'] or '').strip(); c = float(r['conf'])
        key = (r['block_num'], r['par_num'], r['line_num'])
        x, y, w, h = (int(r[k]) for k in ('left', 'top', 'width', 'height'))
        words.setdefault(key, []).append((x, y, w, h, t, c))
    out = []
    for ws in words.values():
        good = [w for w in ws if w[5] > 55 and sum(ch.isalpha() for ch in w[4]) >= 3 and 18 <= w[3] <= 70]
        if len(good) >= 2:
            out.append((min(w[0] for w in good), min(w[1] for w in good), max(w[0] + w[2] for w in good), max(w[1] + w[3] for w in good)))
    return out

CHUNK = {**{p: 4 for p in range(184, 192)}, 205: 6, 206: 6, **{p: 3 for p in (261, 262, 263)}, **{p: 5 for p in range(273, 279)}, 259: 2, 260: 2}
WHOLE = {259, 260, *range(273, 279)}

def blocks(img, tsv, page=None):
    a = S.load(img); H, W = a.shape
    st = S.find_staves(a)
    if not st: return [], a
    sp = float(np.median([s['sp'] for s in st]))
    # group: union-find on staves
    par = list(range(len(st)))
    def f(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    tl = text_lines(tsv)
    def text_between(A, B):
        lo, hi = min(A['bot'], B['bot']), max(A['top'], B['top'])
        xl, xr = max(min(A['x0'], B['x0']), 0), max(A['x1'], B['x1'])
        return any(lo < (ty0 + ty1) / 2 < hi and tx1 > xl and tx0 < xr for (tx0, ty0, tx1, ty1) in tl)
    for i in range(len(st)):
        for j in range(i + 1, len(st)):
            A, B = st[i], st[j]
            xo = min(A['x1'], B['x1']) - max(A['x0'], B['x0'])
            yo = min(A['bot'], B['bot']) - max(A['top'], B['top'])
            ygap = max(A['top'], B['top']) - min(A['bot'], B['bot'])
            if (xo > -60 and ygap < 9 * sp and not text_between(A, B)) or (yo > 0.5 * sp * 4 and xo > -330):
                par[f(i)] = f(j)
    groups = {}
    for i, s in enumerate(st): groups.setdefault(f(i), []).append(s)
    # a tall group (several systems stacked) is split where the staves are not joined by the system's left line
    def joined(A, B):
        y0, y1 = A['bot'] + 2, B['top'] - 2
        if y1 <= y0: return True
        x = min(A['x0'], B['x0'])
        col = a[y0:y1, max(0, x - 30):x + 30] < 165
        return col.mean(0).max() > 0.85
    split = []
    for g in groups.values():
        g.sort(key=lambda s: s['top'])
        if len(g) < 5: split.append(g); continue
        gaps = [B['top'] - A['bot'] for A, B in zip(g, g[1:])]
        lim = min(gaps) * 1.22
        parts = [[g[0]]]
        for gap, B in zip(gaps, g[1:]):
            if gap > lim: parts.append([B])
            else: parts[-1].append(B)
        split += parts
    n = CHUNK.get(page)
    if n:
        split = [g[k:k + n] for g in split for k in range(0, len(g), n)] if page not in WHOLE else None
        if split is None:  # the Zugabe: whole page is systems of five staves (two of the piece, three of analysis)
            allst = sorted(st, key=lambda s: s['top'])
            split = [allst[k:k + n] for k in range(0, len(allst), n)]
    groups = dict(enumerate(split))
    out = []
    for g in groups.values():
        x0 = min(s['x0'] for s in g) - 60; x1 = max(s['x1'] for s in g) + 40
        y0 = min(s['top'] for s in g); y1 = max(s['bot'] for s in g)
        up = max(0, int(y0 - 3.0 * sp)); dn = min(H, int(y1 + 2.8 * sp))
        for (tx0, ty0, tx1, ty1) in tl:
            if tx1 < x0 or tx0 > x1: continue
            if ty1 <= y0 and ty1 > up: up = ty1 + 4
            if ty0 >= y1 and ty0 < dn: dn = ty0 - 4
        x0 = max(0, x0); x1 = min(W, x1)
        sub = a[up:dn, x0:x1] < 150
        rows = np.flatnonzero(sub.sum(1) > 1); cols = np.flatnonzero(sub.sum(0) > 1)
        if len(rows) == 0: continue
        out.append({'x0': x0 + cols[0] - 8, 'x1': x0 + cols[-1] + 8, 'y0': up + rows[0] - 8, 'y1': up + rows[-1] + 8, 'n': len(g)})
    out.sort(key=lambda b: (b['y0'] // 60, b['x0']))
    return out, a
