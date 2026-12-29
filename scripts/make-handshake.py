"""Turns three hand photos into the dots of the hero: src/handshake-dots.js.
All are free under the Unsplash licence, downloaded at the width given:
  grip.jpg  1600px  Cytonn Photography  https://unsplash.com/photos/n95VMLxqM2I
  back.jpg  1200px  Mishaal Zahed       https://unsplash.com/photos/iLDmNZJ_cxQ
  palm.jpg  1000px  Mathias Reding      https://unsplash.com/photos/tPd_dtvKvrw
Each dot of a hand has two places: one in the open hand, one in the grip.
Run: python scripts/make-handshake.py folder-of-photos [preview.png]     (needs opencv-python and numpy)"""
import base64, sys
import cv2, numpy as np

STEP = 8                      # distance between dots, in photo pixels
X0, Y0, W, H = 160, 215, 1440, 650   # part of the photo used; the grip is in the middle

LEFT = [(0,300),(40,295),(110,325),(200,335),(230,343),(462,364),(463,372),(520,375),(600,393),(650,395),(730,383),(785,384),(783,400),(765,430),(757,447),(775,463),(805,464),(835,440),(870,428),(920,430),(985,480),(1050,535),(1120,585),(1165,640),(1172,670),(1160,692),(1140,688),(1095,668),(1100,700),(1095,740),(1065,752),(1035,748),(1030,775),(1000,792),(970,790),(968,815),(940,828),(905,822),(880,805),(895,770),(895,735),(880,715),(878,690),(870,665),(845,657),(808,682),(808,660),(795,640),(765,640),(700,675),(690,682),(650,650),(620,642),(580,620),(500,615),(435,620),(425,640),(300,645),(190,672),(150,695),(0,690)]
RIGHT = [
    [(783,384),(790,365),(810,355),(870,350),(915,345),(950,355),(1000,390),(1080,428),(1180,408),(1176,403),(1380,335),(1440,300),(1600,237),(1600,560),(1500,595),(1400,607),(1330,608),(1270,600),(1255,588),(1150,620),(1120,585),(1050,535),(985,480),(920,430),(870,428),(835,440),(805,464),(775,463),(757,447),(765,430)],
    [(620,650),(640,645),(665,660),(688,682),(670,700),(645,708),(622,695),(613,670)],
    [(690,690),(700,675),(765,638),(795,642),(808,665),(800,695),(760,735),(735,762),(700,755),(684,725)],
    [(740,765),(800,690),(845,657),(875,668),(880,695),(850,745),(805,795),(775,798),(745,785)],
    [(805,800),(815,765),(860,718),(890,722),(897,750),(880,810),(860,824),(820,822)],
]
# Open left hand, traced on back.jpg turned upside down
BACK = [(0,118),(100,150),(215,165),(262,150),(320,130),(365,118),(420,135),(470,150),(500,155),(530,178),(572,192),(560,212),(530,218),(480,205),(440,200),(398,196),(410,212),(440,240),(500,275),(600,310),(660,335),(700,360),(708,380),(690,400),(660,395),(600,375),(540,355),(485,342),(460,342),(490,372),(540,394),(600,420),(660,445),(700,480),(712,500),(695,517),(660,512),(600,490),(560,488),(520,470),(470,442),(435,434),(460,455),(520,490),(580,520),(630,545),(642,565),(625,584),(595,580),(560,560),(500,545),(450,525),(400,490),(362,478),(390,500),(430,530),(480,555),(510,575),(512,595),(495,600),(440,598),(400,575),(365,560),(330,525),(290,490),(230,450),(180,425),(140,395),(115,365),(50,340),(0,325)]
LEFT_WRIST, RIGHT_WRIST = 560, 1165   # beyond these the arm is the same in both poses

grip = cv2.cvtColor(cv2.imread(sys.argv[1] + '/grip.jpg'), cv2.COLOR_BGR2GRAY)
shape = grip.shape
def mask(*polys, size=shape):
    m = np.zeros(size, np.uint8)
    for p in polys: cv2.fillPoly(m, [np.array(p)], 255)
    return m
left = mask(LEFT)
right = cv2.bitwise_and(mask(*RIGHT), cv2.bitwise_not(left))

def place(img, m, wrist, to, scale, angle):
    """Moves a hand photo so that its wrist point lands on `to`."""
    t = cv2.getRotationMatrix2D(wrist, angle, scale)
    t[:, 2] += np.array(to) - np.array(wrist)
    size = shape[::-1]
    return cv2.warpAffine(img, t, size), cv2.warpAffine(m, t, size) // 128 * 255

def join(arm_mask, keep, hand, hand_mask, near, far):
    """Forearm from the grip photo plus an open hand, with the wrist between them filled in."""
    arm = arm_mask.copy(); arm[:, ~keep] = 0
    bridge = []
    for m, (x0, x1) in ((arm, near), (hand_mask, far)):
        strip = np.zeros_like(m); strip[:, x0:x1] = m[:, x0:x1]
        bridge.append(cv2.findNonZero(strip))
    hull = np.zeros(shape, np.uint8); cv2.fillConvexPoly(hull, cv2.convexHull(np.vstack(bridge)), 255)
    a, z = min(near + far), max(near + far)
    hand_mask = hand_mask.copy()
    outer = np.arange(shape[1]) < near[1] if near[0] < far[0] else np.arange(shape[1]) >= near[0]
    hand_mask[:, outer] = 0
    full = arm | hand_mask | hull
    img = np.where(arm > 0, grip, hand)
    gap = ((hull > 0) & (arm == 0) & (hand_mask == 0)).astype(np.uint8)
    img = cv2.inpaint(img, cv2.dilate(gap, np.ones((9, 9))), 5, cv2.INPAINT_TELEA)
    return img, full

xs = np.arange(shape[1])
back = cv2.flip(cv2.cvtColor(cv2.imread(sys.argv[1] + '/back.jpg'), cv2.COLOR_BGR2GRAY), 0)
h, hm = place(back, mask(BACK, size=back.shape), (110, 257), (LEFT_WRIST + 40, 505), 0.98, 13)
left_open = join(left, xs < LEFT_WRIST, h, hm, (LEFT_WRIST - 25, LEFT_WRIST), (LEFT_WRIST + 60, LEFT_WRIST + 85))

palm = cv2.flip(cv2.imread(sys.argv[1] + '/palm.jpg'), 1)
b = cv2.cvtColor(cv2.GaussianBlur(palm, (0, 0), 2), cv2.COLOR_BGR2LAB)[:, :, 2]
_, skin = cv2.threshold(b, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
shape_, = [max(cv2.findContours(skin, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)]
skin = np.zeros_like(skin); cv2.drawContours(skin, [shape_], -1, 255, -1)
h, hm = place(cv2.cvtColor(palm, cv2.COLOR_BGR2GRAY), skin, (985, 775), (RIGHT_WRIST - 55, 520), 0.56, 14)
right_open = join(right, xs >= RIGHT_WRIST, h, hm, (RIGHT_WRIST, RIGHT_WRIST + 15), (RIGHT_WRIST - 110, RIGHT_WRIST - 80))

def tone(photo, m):
    """Darkness 0 to 1 with the local detail pushed up, so knuckles and folds read as dots."""
    g = cv2.GaussianBlur(photo, (0, 0), 3).astype(np.float32)
    inside = (m > 0).astype(np.float32)
    local = cv2.GaussianBlur(g * inside, (0, 0), 45) / np.maximum(cv2.GaussianBlur(inside, (0, 0), 45), 1e-3)
    return np.clip(0.5 - (g - local) / 75, 0.0, 1.0)

def halftone(photo, m, outlines):
    """Dots on a grid, sized by darkness, plus evenly spaced dots along the outline. Rows of x, y, size."""
    t, soft, out = tone(photo, m), cv2.erode(m, np.ones((7, 7))), []
    fade = lambda x: np.clip(min((x - X0) / 260, (X0 + W - x) / 260), 0, 1)     # arms fade out at the sides
    for y in range(Y0, Y0 + H, STEP):
        for x in range(X0, X0 + W, STEP):
            if soft[y, x]: out.append((x, y, (0.7 + 3.5 * t[y, x] ** 1.15) * fade(x)))
    for p in outlines:
        p = np.vstack([p, p[:1]]).astype(np.float32)
        s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
        for d in np.arange(0, s[-1], 7):
            x, y = np.interp(d, s, p[:, 0]), np.interp(d, s, p[:, 1])
            if X0 < x < X0 + W - 30: out.append((x, y, 2.6 * fade(x)))
    out = np.array(out)
    return out[out[:, 2] > 0.45]

def smooth(p):
    p = np.array(p, np.float32)
    for _ in range(2):
        n = np.roll(p, -1, 0); p = np.stack([p * .75 + n * .25, p * .25 + n * .75], 1).reshape(-1, 2)
    return p
def contour(m):
    m = cv2.threshold(cv2.GaussianBlur(m, (0, 0), 4), 127, 255, cv2.THRESH_BINARY)[1]
    c = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)
    return [c[:, 0]]

def pair(a, b, seed=1):
    """Gives every grip dot a dot of the open hand, keeping the total travel short."""
    rng = np.random.default_rng(seed); n = max(len(a), len(b))
    def pad(p):
        extra = p[rng.integers(0, len(p), n - len(p))].copy(); extra[:, 2] = 0
        return np.vstack([p, extra])
    a, b = pad(a), pad(b)
    a, b = a[np.argsort(a[:, 0] + a[:, 1] * .01)], b[np.argsort(b[:, 0] + b[:, 1] * .01)]
    for _ in range(20000):
        i = rng.permutation(n); j, k = i[:n // 2], i[n // 2:2 * (n // 2)]
        A, B, C, E = a[j, :2], a[k, :2], b[j, :2], b[k, :2]
        better = ((A - C) ** 2 + (B - E) ** 2).sum(1) > ((A - E) ** 2 + (B - C) ** 2).sum(1)
        j, k = j[better], k[better]; b[j], b[k] = b[k].copy(), b[j].copy()
    print('mean travel', round(float(np.hypot(*(a - b)[:, :2].T).mean())), 'px')
    return np.hstack([a, b])

sides = []
for closed, lines, (photo, m), wrist, sign in ((left, [smooth(LEFT)], left_open, LEFT_WRIST, 1), (right, [smooth(p) for p in RIGHT], right_open, RIGHT_WRIST, -1)):
    g, o = halftone(grip, closed, lines), halftone(photo, m, contour(m))
    arm = lambda p: (p[:, 0] - wrist) * sign < 0
    sides.append((g[arm(g)], pair(o[~arm(o)], g[~arm(g)])))

def pack(rows):
    q = rows.copy()
    out = bytearray()
    for r in q:
        for x, y, size in r.reshape(-1, 3):
            out += round(np.clip((x - X0) / W, 0, 1) * 65535).to_bytes(2, 'little') + round(np.clip((y - Y0) / H, 0, 1) * 65535).to_bytes(2, 'little') + bytes([round(size * 20)])
    return base64.b64encode(bytes(out)).decode()
open('src/handshake-dots.js', 'w', newline='\n').write(
    '// Made by scripts/make-handshake.py. Five bytes a dot: x, y (16 bit), size. Hands hold two in a row: open, then grip.\n'
    f"export const RATIO = {H / W:.4f}\nexport const UNIT = {W}\n"
    'export default [\n' + ''.join(f"  {{ arm: '{pack(a)}', hand: '{pack(h)}' }},\n" for a, h in sides) + ']\n')
print([(len(a), len(h)) for a, h in sides])
if len(sys.argv) > 2:
    frames = []
    for m, apart in ((0, 250), (0, 130), (.5, 65), (1, 0)):
        im = np.full((H, W, 3), 255, np.uint8)
        for (a, h), c, d in ((sides[1], (54, 17, 11), 1), (sides[0], (224, 52, 27), -1)):
            for x, y, r in np.vstack([a, h[:, :3] * (1 - m) + h[:, 3:] * m]):
                if r > .3: cv2.circle(im, (round((x - X0 + d * apart) * 8), round((y - Y0) * 8)), round(r * 8), c, -1, cv2.LINE_AA, 3)
        frames.append(im)
    cv2.imwrite(sys.argv[2], np.vstack([np.hstack(frames[:2]), np.hstack(frames[2:])]))
