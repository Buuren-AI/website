"""Vult gaten, strijkt ruis glad binnen elke zijde en slaat de lichtkaart op (wortel van licht / 4)."""
import sys, json, numpy as np
from PIL import Image
S = 1024
a = np.fromfile(sys.argv[1], np.float32).reshape(S, S, 4)
out = np.zeros((S, S, 3), np.float32)
for c in json.load(open(sys.argv[2])):
    x, y, w, h = c['px'], c['py'], c['nu'], c['nv']
    t = a[y:y+h, x:x+w].copy(); col, m = t[..., :3] * t[..., 3:], t[..., 3:]
    if m.sum() == 0: m[:] = 1
    # gaten vullen vanuit de buren
    while (m == 0).any():
        p = np.pad(col, ((1, 1), (1, 1), (0, 0))); q = np.pad(m, ((1, 1), (1, 1), (0, 0)))
        s = sum(p[1+dy:h+1+dy, 1+dx:w+1+dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1)); n = sum(q[1+dy:h+1+dy, 1+dx:w+1+dx] for dy in (-1, 0, 1) for dx in (-1, 0, 1))
        f = (m == 0) & (n > 0); col = np.where(f, s / np.maximum(n, 1e-6), col); m = np.where(f, 1, m)
    # licht gladstrijken, met behoud van grote sprongen
    for _ in range(3):
        p = np.pad(col, ((1, 1), (1, 1), (0, 0)), mode='edge'); num = np.zeros_like(col); den = np.zeros((h, w, 1), np.float32); l0 = np.sqrt(col.mean(-1, keepdims=True))
        for dy in (-1, 0, 1):
            for dx in (-1, 0, 1):
                k = p[1+dy:h+1+dy, 1+dx:w+1+dx]; g = [1, .6, .36][abs(dx)+abs(dy)] * np.exp(-((np.sqrt(k.mean(-1, keepdims=True)) - l0) / .12) ** 2); num += k * g; den += g
        col = num / den
    out[y-1:y+h+1, x-1:x+w+1] = np.pad(col, ((1, 1), (1, 1), (0, 0)), mode='edge')
img = np.clip(np.sqrt(out / 4) * 255 + .5, 0, 255).astype(np.uint8)
Image.fromarray(img).save(sys.argv[3], quality=93, method=6)
print('licht.webp', out.max(), out[out > 0].mean())
