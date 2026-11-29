import json, os, sys
from PIL import Image
import blocks
def printed(p):
    if p <= 34: return p - 16
    if p in (35, 36): return 18
    if p <= 50: return p - 18
    if 51 <= p <= 54: return 32
    if p <= 272: return p - 22
    return None
if __name__ == "__main__":
    os.makedirs('crops', exist_ok=True)
    items = []
    for p in range(18, 279):
        f = f'hi/q{p:03d}-{p:03d}.pgm'
        bs, a = blocks.blocks(f, f'txt/{p:03d}.tsv', p)
        for i, b in enumerate(bs):
            if b['x1'] - b['x0'] < 120 or b['y1'] - b['y0'] < 60: continue
            im = Image.fromarray(a[max(0,b['y0']):b['y1'], max(0,b['x0']):b['x1']])
            name = f'p{p:03d}-{i+1}.png'
            im.save('crops/' + name)
            items.append({'pdf': p, 'page': printed(p), 'k': i + 1, 'f': name, 'box': [int(b['x0']), int(b['y0']), int(b['x1']), int(b['y1'])], 'staves': b['n']})
    json.dump(items, open('items.json', 'w'))
    print(len(items))
