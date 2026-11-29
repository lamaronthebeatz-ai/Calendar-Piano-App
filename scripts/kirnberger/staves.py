"""Staff detection on page scans (300 dpi): rows with long horizontal dark runs, grouped into 5-line staves."""
import numpy as np
from PIL import Image

def load(p):
    return np.asarray(Image.open(p).convert('L'), dtype=np.uint8)

def line_mask(a, thr=165, win=61, frac=0.8):
    d = (a < thr).astype(np.int32)
    c = np.cumsum(np.pad(d, ((0, 0), (1, 0))), axis=1)
    s = c[:, win:] - c[:, :-win]
    return s >= win * frac  # window start positions fully (mostly) dark

def find_staves(a):
    # in vertical strips, so a slightly tilted staff still gives thin lines; strips merged after
    H, W = a.shape
    m0 = line_mask(a)
    out = []
    for sx in range(0, W - 200, 160):
        out += _staves(m0, sx, min(W, sx + 320))
    out.sort(key=lambda s: s['top'])
    merged = []
    for s in out:
        for t in merged:
            if abs(t['mid'] - s['mid']) < s['sp'] * 1.5:
                t['top'] = min(t['top'], s['top']); t['bot'] = max(t['bot'], s['bot'])
                t['x0'] = min(t['x0'], s['x0']); t['x1'] = max(t['x1'], s['x1']); break
        else:
            merged.append(dict(s))
    return merged

def _staves(m0, sx, ex):
    m = m0[:, sx:ex]
    cnt = m.sum(1)
    rows = np.flatnonzero(cnt > 0.38 * m.shape[1])
    lines = []
    for y in rows:
        if lines and y - lines[-1][-1] <= 3: lines[-1].append(y)
        else: lines.append([y])
    L = []
    for g in lines:
        if len(g) > 8: continue  # thick bars / beams / rules
        y = int(round(np.mean(g)))
        xs = np.flatnonzero(m[g].any(0))
        L.append((y, sx + xs.min(), sx + xs.max() + 61))
    staves = []
    used = set()
    for i in range(len(L)):
        if i in used: continue
        # try to chain 5 lines with consistent spacing starting at i
        for j in range(i + 1, min(i + 4, len(L))):
            sp = L[j][0] - L[i][0]
            if not 14 <= sp <= 40: continue
            chain = [i, j]
            for _ in range(3):
                want = L[chain[-1]][0] + sp
                k = min(range(chain[-1] + 1, min(chain[-1] + 4, len(L))), key=lambda k: abs(L[k][0] - want), default=None)
                if k is None or abs(L[k][0] - want) > 4: break
                chain.append(k)
            if len(chain) == 5:
                x0 = int(np.median([L[k][1] for k in chain])); x1 = int(np.median([L[k][2] for k in chain]))
                staves.append({'top': L[chain[0]][0], 'bot': L[chain[-1]][0], 'sp': sp, 'x0': x0, 'x1': x1, 'mid': (L[chain[0]][0] + L[chain[-1]][0]) / 2})
                used.update(chain)
                break
    return staves
