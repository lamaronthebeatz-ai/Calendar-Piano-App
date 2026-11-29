"""Final crops for public/scans/kirnberger: automatic music blocks + hand-set boxes for tables and the modulation schemes."""
import json, os, shutil
import numpy as np
from PIL import Image, ImageFilter
import blocks
from cut import printed

MANUAL = {
    31: [(330, 820, 1440, 1900, 'Bảng các quãng trong các điệu thức của người xưa')],
    128: [(150, 700, 1660, 1000, 'Bảng các bậc họ hàng của giọng trưởng và giọng thứ')],
    135: [(120, 920, 1640, 1900, None)],
    136: [(120, 180, 1640, 1260, None)],
    137: [(120, 180, 1640, 1200, None)],
    138: [(120, 190, 1640, 1000, None), (120, 1020, 1640, 2000, None)],
    139: [(120, 200, 1640, 1010, None)],
    144: [(250, 1572, 1500, 2230, 'Sơ đồ các bậc chuyển giọng xa')],
    145: [(230, 330, 1530, 770, 'Sơ đồ các bậc chuyển giọng xa (giọng thứ)')],
    147: [(250, 340, 1500, 1210, 'Bảng các giọng có thể chuyển tới từ một giọng chủ')],
}
FOLD = {35: 'Bảng I — các âm giai diatonic ngày nay (bảng gấp sau tr. 18)', 36: 'Bảng II — các quãng diatonic và cromatic trên mỗi âm (bảng gấp sau tr. 18)',
        51: 'Bảng I — các hợp âm thuận trong các dạng (bảng gấp sau tr. 32)', 52: 'Bảng II — hợp âm 7 chính yếu và các thể đảo (bảng gấp sau tr. 32)',
        53: 'Bảng III — hợp âm thuận với nghịch âm ngẫu nhiên, nốt treo (bảng gấp sau tr. 32)', 54: 'Bảng IV — hợp âm 7 và thể đảo với nghịch âm ngẫu nhiên (bảng gấp sau tr. 32)'}

def inter(a, b):
    return min(a[2], b[2]) > max(a[0], b[0]) and min(a[3], b[3]) > max(a[1], b[1])

def clean(a, scale):
    # paper to white, ink to black, four grey levels (small PNGs that invert well in dark mode)
    b = np.clip(a.astype(float) * 1.08, 0, 255)
    im = Image.fromarray(b.astype(np.uint8))
    im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    q = np.asarray(im).astype(float)
    q = np.select([q < 70, q < 140, q < 205], [0, 96, 176], 255).astype(np.uint8)
    return Image.fromarray(q).convert('P', palette=Image.ADAPTIVE, colors=4)

def content_box(a):
    d = a < 140
    rows = np.flatnonzero(d.mean(1) > 0.01); cols = np.flatnonzero(d.mean(0) > 0.01)
    return max(0, int(cols[0]) - 20), max(0, int(rows[0]) - 20), int(cols[-1]) + 20, int(rows[-1]) + 20

OUT = 'out'
shutil.rmtree(OUT, ignore_errors=True); os.makedirs(OUT)
items = []; n = 0; side = []
for p in range(18, 279):
    f = f'hi/q{p:03d}-{p:03d}.pgm'
    raw = Image.open(f).convert('L')
    # flatten the paper: divide by a local background (max filter + blur), so stains and the dark fold-outs come out white
    bg = raw.reduce(4).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(6)).resize(raw.size, Image.BILINEAR)
    a = np.clip(np.asarray(raw, float) / np.maximum(np.asarray(bg, float), 1) * 255, 0, 255).astype(np.uint8)
    boxes = []
    if p in FOLD:
        x0, y0, x1, y1 = content_box(a)
        boxes = [(x0, y0, x1, y1, FOLD[p])]
    else:
        auto, _ = blocks.blocks(f, f'txt/{p:03d}.tsv', p)
        man = MANUAL.get(p, [])
        for b in auto:
            bb = (b['x0'], b['y0'], b['x1'], b['y1'])
            if b['x1'] - b['x0'] < 120 or b['y1'] - b['y0'] < 60: continue
            if any(inter(bb, m) for m in man): continue
            boxes.append((*bb, None))
        boxes += man
    boxes.sort(key=lambda b: (b[1] // 60, b[0]))
    for k, (x0, y0, x1, y1, label) in enumerate(boxes, 1):
        n += 1
        x0, y0 = max(0, int(x0)), max(0, int(y0))
        im = clean(a[y0:int(y1), x0:int(x1)], 0.75 if p in FOLD else 0.6)
        name = f'{p:03d}-{k}.png'
        im.save(f'{OUT}/{name}', optimize=True)
        pg = printed(p) or 0
        it = {'n': n, 'page': pg, 'files': [{'f': name, 'w': im.width, 'h': im.height}]}
        if p >= 273: it['label'] = f'Phụ lục — bản nhạc phân tích, tờ {p - 272}'
        if label: it['label'] = label
        items.append(it); side.append({'n': n, 'pdf': p, 'y0': y0, 'y1': int(y1), 'x0': x0, 'x1': int(x1)})
json.dump(side, open('boxes.json', 'w'))
json.dump(items, open('kirnberger.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(n, sum(os.path.getsize(f'{OUT}/{x}') for x in os.listdir(OUT)) // 1024, 'KB')
