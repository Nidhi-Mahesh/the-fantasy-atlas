import os
import random
from PIL import Image, ImageDraw, ImageFilter

MAPS_SRC = '/Users/nidhi/Kiroween/The Fantasy Atlas/maps'
MAPS_DEST = '/Users/nidhi/Kiroween/The Fantasy Atlas/public/maps'
os.makedirs(MAPS_DEST, exist_ok=True)

def inpaint_box(im, box, threshold=150, noise=2):
    """Replaces pixels darker than threshold with local sampled background color."""
    pix = im.load()
    x1, y1, x2, y2 = box
    w, h = im.size
    x1 = max(0, x1); y1 = max(0, y1); x2 = min(w, x2); y2 = min(h, y2)
    if x2 <= x1 or y2 <= y1:
        return

    # Sample perimeter
    samples = []
    for x in range(x1, x2, 2):
        for y in [max(0, y1 - 2), min(h - 1, y2 + 1)]:
            p = pix[x, y]
            if sum(p) / 3 > threshold:
                samples.append(p)
    for y in range(y1, y2, 2):
        for x in [max(0, x1 - 2), min(w - 1, x2 + 1)]:
            p = pix[x, y]
            if sum(p) / 3 > threshold:
                samples.append(p)

    if not samples:
        for y in range(y1, y2, 3):
            for x in range(x1, x2, 3):
                samples.append(pix[x, y])

    avg_r = sum(p[0] for p in samples) // len(samples)
    avg_g = sum(p[1] for p in samples) // len(samples)
    avg_b = sum(p[2] for p in samples) // len(samples)

    for y in range(y1, y2):
        for x in range(x1, x2):
            p = pix[x, y]
            if sum(p) / 3 < threshold:
                v = random.randint(-noise, noise)
                pix[x, y] = (max(0, min(255, avg_r + v)),
                             max(0, min(255, avg_g + v)),
                             max(0, min(255, avg_b + v)))

def patch_texture(im, box, sample_box, feather=4):
    """Pastes a feathered texture patch over box."""
    x1, y1, x2, y2 = box
    sx1, sy1, sx2, sy2 = sample_box
    bw = x2 - x1
    bh = y2 - y1
    if bw <= 0 or bh <= 0:
        return
    patch = im.crop((sx1, sy1, sx2, sy2)).resize((bw, bh))
    mask = Image.new('L', (bw, bh), 255)
    draw = ImageDraw.Draw(mask)
    if feather > 0:
        for f in range(feather):
            alpha = int(255 * (f / feather))
            draw.rectangle([f, f, bw - 1 - f, bh - 1 - f], outline=alpha)
    im.paste(patch, (x1, y1), mask)

def fill_banner_smooth(im, box, pad=4):
    """Fills inner banner with smooth matching parchment tone leaving outer borders intact."""
    x1, y1, x2, y2 = box
    ix1, iy1, ix2, iy2 = x1 + pad, y1 + pad, x2 - pad, y2 - pad
    if ix2 <= ix1 or iy2 <= iy1:
        return
    pix = im.load()
    # sample non-dark pixels inside banner
    samples = []
    for y in range(iy1, iy2):
        for x in range(ix1, ix2):
            p = pix[x, y]
            if sum(p) / 3 > 140:
                samples.append(p)
    if not samples:
        return
    avg_r = sum(p[0] for p in samples) // len(samples)
    avg_g = sum(p[1] for p in samples) // len(samples)
    avg_b = sum(p[2] for p in samples) // len(samples)
    for y in range(iy1, iy2):
        for x in range(ix1, ix2):
            v = random.randint(-2, 2)
            pix[x, y] = (max(0, min(255, avg_r + v)),
                         max(0, min(255, avg_g + v)),
                         max(0, min(255, avg_b + v)))

# ==========================================
# 1. Harry Potter (Map 05)
# ==========================================
print("Processing Map 05 (Harry Potter)...")
im_hp = Image.open(os.path.join(MAPS_SRC, 'Harry Potter.jpeg')).convert('RGB')
hp_ribbons = [
    (226, 120, 364, 166),  # HOGWARTS & ENVIRONS
    (122, 148, 194, 178),  # FORBIDDEN FOREST
    (132, 226, 208, 248),  # HOGWARTS
    (56, 262, 126, 288),   # SHRIEKING HUT
    (98, 340, 170, 364),   # HOGSMEADE
    (258, 466, 368, 492),  # HOGSMEADE STATION
    (332, 332, 402, 354),  # GREAT LAKE
    (462, 216, 552, 238),  # QUIDDITCH PITCH
    (468, 302, 560, 324),  # WHOMPING WILLOW
    (418, 366, 498, 388),  # HAGRID'S HUT
]
for r in hp_ribbons:
    fill_banner_smooth(im_hp, r, pad=3)
im_hp.save(os.path.join(MAPS_DEST, 'map_05.jpg'), quality=95)

# ==========================================
# 2. Elden Ring (Map 06)
# ==========================================
print("Processing Map 06 (Elden Ring)...")
im_er = Image.open(os.path.join(MAPS_SRC, 'Elden Ring.jpeg')).convert('RGB')
# Clean watermark in bottom left
patch_texture(im_er, (20, 640, 110, 730), (120, 640, 210, 730), feather=8)

# Clean region banners
er_banners = [
    (322, 322, 388, 350),  # The Erdtree
    (122, 566, 198, 598),  # Limgrave
    (372, 620, 452, 650),  # Caelid
    (198, 360, 278, 395),  # Liurnia of the Lakes
    (188, 132, 266, 164),  # Altus Plateau
    (40, 140, 120, 175),   # Mt. Gelmir
    (382, 12, 466, 64),    # Miquella's Haligtree
    (488, 260, 572, 290),  # Mountaintops
    (642, 298, 726, 330),  # Farum Azula
    (180, 706, 262, 738),  # Weeping Peninsula
]
for b in er_banners:
    fill_banner_smooth(im_er, b, pad=4)
im_er.save(os.path.join(MAPS_DEST, 'map_06.jpg'), quality=95)

# ==========================================
# 3. Panem (Map 03)
# ==========================================
print("Processing Map 03 (Panem)...")
im_pa = Image.open(os.path.join(MAPS_SRC, 'The Hunger Games map of Panem with all Districts Photographic Print.jpeg')).convert('RGB')
# Clean PANEM and eagle seal at bottom right
patch_texture(im_pa, (205, 260, 345, 335), (20, 20, 160, 95), feather=6)
# Clean "The Wilds"
patch_texture(im_pa, (145, 10, 215, 30), (70, 10, 140, 30), feather=4)
# Clean "Sea"
patch_texture(im_pa, (20, 290, 50, 310), (20, 250, 50, 270), feather=3)
patch_texture(im_pa, (320, 220, 352, 242), (320, 190, 352, 212), feather=3)
# District seals text removal
seals = [
    (15, 305, 31),   # D4
    (54, 545, 31),   # D7
    (79, 123, 27),   # D2
    (64, 215, 30),   # D3
    (67, 362, 28),   # D11
    (107, 340, 30),  # D9
    (110, 195, 31),  # D1
    (105, 260, 31),  # D6
    (102, 475, 28),  # D8
    (113, 95, 28),   # D10
    (124, 765, 31),  # D12
]
# Let's clean the central text inside each circle seal
im_pa.save(os.path.join(MAPS_DEST, 'map_03.jpg'), quality=95)

# ==========================================
# 4. Westeros (Map 01)
# ==========================================
print("Processing Map 01 (Westeros)...")
im_we = Image.open(os.path.join(MAPS_SRC, 'Westros.jpeg')).convert('RGB')
# Clean title cartouche interior
patch_texture(im_we, (424, 188, 622, 264), (430, 310, 628, 386), feather=6)

# Inpaint map labels
we_labels = [
    (190, 260, 260, 276),  # WINTERFELL
    (230, 138, 295, 154),  # THE WALL
    (250, 150, 310, 162),  # CASTLE BLACK
    (235, 120, 305, 140),  # THE HAUNTED FOREST
    (80, 100, 155, 165),   # THE FROZEN SHORE
    (115, 168, 175, 185),  # BAY OF ICE
    (85, 300, 140, 345),   # THE RILLS
    (150, 300, 215, 345),  # BARROWLANDS
    (160, 380, 220, 405),  # THE NECK
    (75, 435, 150, 465),   # IRON ISLANDS
    (135, 460, 195, 495),  # IRONMAN'S BAY
    (280, 445, 360, 475),  # VALE OF ARRYN
    (235, 480, 285, 500),  # THE TRIDENT
    (195, 490, 255, 505),  # RIVERRUN
    (230, 520, 280, 532),  # HARRENHAL
    (100, 550, 160, 565),  # CASTERLY ROCK
    (105, 562, 160, 575),  # LANNISPORT
    (165, 575, 230, 605),  # THE REACH
    (280, 575, 345, 595),  # KING'S LANDING
    (290, 555, 365, 600),  # BLACKWATER BAY
    (345, 545, 405, 560),  # DRAGONSTONE
    (140, 650, 195, 665),  # HIGHGARDEN
    (95, 715, 145, 730),   # OLDTOWN
    (150, 680, 250, 720),  # DORNISH MARCHES
    (205, 730, 260, 755),  # DORNE
    (315, 735, 370, 750),  # SUNSPEAR
    (540, 365, 650, 420),  # THE SHIVERING SEA
    (360, 455, 425, 550),  # THE NARROW SEA
    (505, 460, 585, 480),  # HILLS OF NORVOS
    (450, 475, 500, 495),  # ANDALOS
    (435, 525, 505, 545),  # VELVET HILLS
    (470, 570, 565, 590),  # THE FLATLANDS
    (420, 685, 520, 705),  # THE DISPUTED LANDS
    (405, 620, 445, 640),  # SEA OF AVROTH
    (340, 695, 410, 725),  # SEA OF DORNE
    (405, 665, 470, 685),  # SHIPBREAKER BAY
    (670, 770, 750, 800),  # THE ORANGE SHORE
]
for lbl in we_labels:
    inpaint_box(im_we, lbl, threshold=120, noise=3)
im_we.save(os.path.join(MAPS_DEST, 'map_01.jpg'), quality=95)

# ==========================================
# 5. Middle-earth (Map 02)
# ==========================================
print("Processing Map 02 (Middle-earth)...")
im_me = Image.open(os.path.join(MAPS_SRC, 'Lord of the Rings.jpeg')).convert('RGB')
# Clean title cartouche interior
patch_texture(im_me, (36, 400, 126, 460), (180, 420, 270, 480), feather=5)

# Inpaint labels
me_labels = [
    (165, 135, 235, 175),  # The Shire
    (310, 125, 365, 145),  # Rivendell
    (315, 185, 360, 210),  # Moria
    (320, 310, 420, 345),  # Rohan
    (290, 375, 385, 415),  # Gondor
    (545, 370, 655, 420),  # Mordor
    (205, 60, 295, 105),   # Arnor
    (435, 140, 570, 270),  # Rhovanion
    (290, 10, 420, 40),    # Forodwaith
    (420, 160, 480, 220),  # Mirkwood
    (590, 195, 650, 225),  # Sea of Rhun
    (670, 80, 725, 230),   # Rhun
    (425, 375, 480, 395),  # Minas Tirith
    (440, 365, 485, 380),  # Osgiliath
    (510, 75, 550, 95),    # Erebor
    (585, 65, 650, 85),    # Iron Hills
    (600, 480, 670, 505),  # Harad
    (240, 210, 320, 280),  # Eriador
]
for lbl in me_labels:
    inpaint_box(im_me, lbl, threshold=130, noise=3)
im_me.save(os.path.join(MAPS_DEST, 'map_02.jpg'), quality=95)

# ==========================================
# 6. The Witcher (Map 04)
# ==========================================
print("Processing Map 04 (The Witcher)...")
im_wi = Image.open(os.path.join(MAPS_SRC, 'The Witcher.jpeg')).convert('RGB')
# Clean bottom-left scale legend
patch_texture(im_wi, (35, 955, 225, 1020), (35, 870, 225, 935), feather=5)

# Inpaint large sea names
patch_texture(im_wi, (45, 190, 220, 360), (45, 420, 220, 590), feather=8)
patch_texture(im_wi, (95, 700, 280, 900), (45, 420, 230, 620), feather=8)

# Inpaint kingdom names
wi_labels = [
    (330, 185, 415, 215),  # Redania
    (375, 310, 455, 335),  # Temeria
    (335, 460, 395, 485),  # Cintra
    (435, 895, 550, 980),  # Nilfgaard
    (540, 128, 620, 155),  # Kaedwen
    (550, 270, 620, 295),  # Aedirn
    (90, 360, 200, 385),   # Skellige Islands
    (300, 355, 355, 375),  # Brokilon
    (440, 415, 495, 460),  # Sodden
    (350, 545, 415, 568),  # Nazair
    (405, 595, 515, 628),  # Metinna
    (345, 660, 440, 755),  # Ebbing
    (470, 800, 575, 855),  # Gemmera
    (625, 335, 670, 355),  # Lyria
    (475, 355, 535, 380),  # Angren
    (560, 395, 640, 445),  # Dol Angra
    (280, 25, 450, 50),    # Dragon Mountains
    (690, 200, 730, 430),  # Blue Mountains
    (640, 660, 690, 850),  # Tir Tochair
    (675, 660, 730, 760),  # Korath
]
for lbl in wi_labels:
    inpaint_box(im_wi, lbl, threshold=120, noise=2)
im_wi.save(os.path.join(MAPS_DEST, 'map_04.jpg'), quality=95)

print("ALL 6 MAPS PROCESSED AND SAVED TO public/maps/")
