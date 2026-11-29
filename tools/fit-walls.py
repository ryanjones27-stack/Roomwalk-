"""Finds the room outline in a 360 photo automatically, to check hand-marked corners or to produce the sample room.

For an empty room with visible baseboards it detects the floor edge along each wall, fits a straight line per wall
in the floor plane (camera height 1.5 m), intersects neighbouring walls for the corners, then estimates the ceiling
height from each wall's top edge. The wall x-ranges below are for public/sample-room.jpg; edit them for another photo.

    python3 tools/fit-walls.py public/sample-room.jpg /tmp/fit.json /tmp/fit-debug.png
"""
import sys, json, math
import numpy as np, cv2
img_path, out_json, out_png = sys.argv[1:4]
img = cv2.imread(img_path)
H, W = img.shape[:2]
g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
g = cv2.GaussianBlur(g, (0, 0), 1.6)
CAMH = 1.5
off = int(0.006 * H)  # ~12 px at 2048

def detect(u0, u1, v0=0.58, v1=0.84, step=3, thresh=5.0):
    pts = []
    y0, y1 = int(v0 * H), int(v1 * H)
    for x in range(int(u0 * W), int(u1 * W), step):
        col = g[:, x]
        ys = np.arange(y0, y1)
        score = 0.5 * (col[ys - off] + col[ys + off]) - col[ys]
        k = int(np.argmax(score))
        if score[k] > thresh:
            pts.append((x / W, ys[k] / H, float(score[k])))
    return pts

def to_xz(u, v):
    lat = (0.5 - v) * math.pi
    r = CAMH / math.tan(-lat)
    yaw = (u - 0.5) * 2 * math.pi
    return (r * math.sin(yaw), -r * math.cos(yaw))

def fit_line(P):
    P = np.array(P)
    best = None
    rng = np.random.default_rng(1)
    for _ in range(300):
        i, j = rng.choice(len(P), 2, replace=False)
        d = P[j] - P[i]
        n = np.hypot(*d)
        if n < 0.2: continue
        nrm = np.array([-d[1], d[0]]) / n
        dist = np.abs((P - P[i]) @ nrm)
        inl = dist < 0.04
        if best is None or inl.sum() > best[0].sum(): best = (inl, )
    inl = best[0]
    Q = P[inl]
    c = Q.mean(axis=0)
    _, _, vt = np.linalg.svd(Q - c)
    d = vt[0]; nrm = np.array([-d[1], d[0]])
    return c, d, nrm, int(inl.sum()), len(P)

walls = {
  'door':    (0.035, 0.185),
  'marble':  (0.215, 0.505),
  'pattern': (0.705, 0.985),
}
fits, dbg = {}, {}
for name, (a, b) in walls.items():
    raw = detect(a, b)
    P = [to_xz(u, v) for u, v, _ in raw]
    c, d, nrm, ni, n = fit_line(P)
    dist = abs(c @ nrm)
    fits[name] = (c, d)
    dbg[name] = raw
    print(f'{name:8s} detected {n:3d} pts, inliers {ni:3d}, perpendicular distance {dist:.3f} m, direction ({d[0]:+.3f},{d[1]:+.3f})')

# curtain wall: use the hem line between the niche and the pattern wall
curt = detect(0.56, 0.675, v0=0.60, v1=0.74, thresh=3.0)
P = [to_xz(u, v) for u, v, _ in curt]
c, d, nrm, ni, n = fit_line(P)
fits['curtain'] = (c, d)
dbg['curtain'] = curt
print(f'curtain  detected {n:3d} pts, inliers {ni:3d}, perpendicular distance {abs(c@nrm):.3f} m, direction ({d[0]:+.3f},{d[1]:+.3f})')

def intersect(f1, f2):
    (c1, d1), (c2, d2) = f1, f2
    A = np.array([d1, -d2]).T
    t = np.linalg.solve(A, c2 - c1)
    return c1 + d1 * t[0]
def uv_of(p):
    x, z = p
    yaw = math.atan2(x, -z); r = math.hypot(x, z)
    lat = -math.atan(CAMH / r)
    return yaw / (2 * math.pi) + 0.5, 0.5 - lat / math.pi

order = ['pattern', 'door', 'marble', 'curtain']   # walking order by increasing u: pattern(wrap) -> door -> marble -> curtain -> pattern
corners = []
for a, b in [('pattern','door'), ('door','marble'), ('marble','curtain'), ('curtain','pattern')]:
    p = intersect(fits[a], fits[b]); u, v = uv_of(p)
    corners.append({'between': f'{a}/{b}', 'xz': [round(float(p[0]),3), round(float(p[1]),3)], 'u': round(u,4), 'v': round(v,4)})
    print(f'corner {a}/{b}: xz=({p[0]:+.3f},{p[1]:+.3f}) -> u={u:.4f} v={v:.4f}')
json.dump({'corners': corners, 'detected': {k: [(round(a,4), round(b,4)) for a,b,_ in v] for k, v in dbg.items()}}, open(out_json, 'w'))

vis = img.copy()
for name, raw in dbg.items():
    for u, v, s in raw:
        cv2.circle(vis, (int(u*W), int(v*H)), 3, (0, 0, 255), -1)
for cr in corners:
    cv2.circle(vis, (int(cr['u']*W), int(cr['v']*H)), 9, (0, 255, 255), 2)
cv2.imwrite(out_png, cv2.resize(vis, (W//2, H//2)))

# ---- ceiling height from the wall/ceiling edge, using each fitted wall plane ----
def ray_line_r(yaw, c, d):
    # horizontal distance along a ray (angle yaw) to a line c + t d in the (x,z) plane
    dirv = np.array([math.sin(yaw), -math.cos(yaw)])
    A = np.array([dirv, -d]).T
    try:
        s, t = np.linalg.solve(A, c)
    except np.linalg.LinAlgError:
        return None
    return s if s > 0 else None

def detect_top(u0, u1, v0=0.24, v1=0.46, step=4):
    pts = []
    gy = cv2.Sobel(g, cv2.CV_32F, 0, 1, ksize=3)
    y0, y1 = int(v0*H), int(v1*H)
    for x in range(int(u0*W), int(u1*W), step):
        col = np.abs(gy[y0:y1, x])
        k = int(np.argmax(col))
        if col[k] > 18: pts.append((x/W, (y0+k)/H))
    return pts

for name, (a, b) in {'door': (0.04, 0.18), 'marble': (0.23, 0.50), 'pattern': (0.71, 0.98)}.items():
    c, d = fits[name]
    ratios = []
    for u, v in detect_top(a, b):
        r = ray_line_r((u-0.5)*2*math.pi, c, d)
        if r is None: continue
        lat = (0.5 - v) * math.pi
        ratios.append(r * math.tan(lat) / CAMH)
    ratios = np.array(ratios)
    med = float(np.median(ratios)); mad = float(np.median(np.abs(ratios-med)))
    print(f'ceilRatio from {name:8s}: median {med:.3f} (MAD {mad:.3f}, n={len(ratios)})  -> total height {CAMH*(1+med):.2f} m')
