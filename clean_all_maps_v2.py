import os
import random
from PIL import Image, ImageDraw, ImageFilter

MAPS_SRC = '/Users/nidhi/Kiroween/The Fantasy Atlas/maps'
MAPS_DEST = '/Users/nidhi/Kiroween/The Fantasy Atlas/public/maps'
os.makedirs(MAPS_DEST, exist_ok=True)

def inpaint_text_smart(im, box, threshold=135, noise=2):
    """
    Finds pixels darker than threshold within box.
    Replaces each pixel with the local median color of neighboring non-dark pixels.
    This preserves non-text artwork, borders, and smooth shading!
    """
    pix = im.load()
    x1, y1, x2, y2 = box
    w, h = im.size
    x1 = max(1, x1); y1 = max(1, y1); x2 = min(w - 1, x2); y2 = min(h - 1, y2)

    # Collect non-dark pixels in a slightly expanded neighborhood
    bg_candidates = []
    for y in range(max(0, y1 - 4), min(h, y2 + 5)):
        for x in range(max(0, x1 - 4), min(w, x2 + 5)):
            p = pix[x, y]
            if sum(p) / 3 > threshold:
                bg_candidates.append(p)

    if not bg_candidates:
        return

    # Compute median background color
    med_r = sorted(p[0] for p in bg_candidates)[len(bg_candidates) // 2]
    med_g = sorted(p[1] for p in bg_candidates)[len(bg_candidates) // 2]
    med_b = sorted(p[2] for p in bg_candidates)[len(bg_candidates) // 2]

    for y in range(y1, y2):
        for x in range(x1, x2):
            p = pix[x, y]
            if sum(p) / 3 < threshold:
                v = random.randint(-noise, noise)
                pix[x, y] = (max(0, min(255, med_r + v)),
                             max(0, min(255, med_g + v)),
                             max(0, min(255, med_b + v)))

def patch_feathered(im, dest_box, src_box, feather=6):
    dx1, dy1, dx2, dy2 = dest_box
    sx1, sy1, sx2, sy2 = src_box
    dw, dh = dx2 - dx1, dy2 - dy1
    if dw <= 0 or dh <= 0:
        return
    patch = im.crop((sx1, sy1, sx2, sy2)).resize((dw, dh))
    mask = Image.new('L', (dw, dh), 255)
    draw = ImageDraw.Draw(mask)
    if feather > 0:
        for f in range(feather):
            alpha = int(255 * ((f + 1) / feather))
            draw.rectangle([f, f, dw - 1 - f, dh - 1 - f], outline=alpha)
    im.paste(patch, (dx1, dy1), mask)

# ==========================================
# 1. Map 01: Westeros
# ==========================================
print("Refining Map 01 (Westeros)...")
im_we = Image.open(os.path.join(MAPS_SRC, 'Westros.jpeg')).convert('RGB')
# Clean entire cartouche interior inside the ornate frame: frame bounds: 415, 175, 630, 315
patch_feathered(im_we, (422, 185, 626, 305), (422, 320, 626, 440), feather=8)

# Inpaint map labels cleanly
we_labels = [
    (185, 255, 265, 280),  # WINTERFELL
    (225, 135, 300, 156),  # THE WALL
    (245, 148, 315, 164),  # CASTLE BLACK
    (230, 115, 310, 142),  # THE HAUNTED FOREST
    (75, 95, 160, 170),    # THE FROZEN SHORE
    (110, 165, 180, 188),  # BAY OF ICE
    (80, 295, 145, 350),   # THE RILLS
    (145, 295, 220, 350),  # BARROWLANDS
    (155, 375, 225, 410),  # THE NECK
    (70, 430, 155, 470),   # IRON ISLANDS
    (130, 455, 200, 500),  # IRONMAN'S BAY
    (275, 440, 365, 480),  # VALE OF ARRYN
    (230, 475, 290, 505),  # THE TRIDENT
    (190, 485, 260, 510),  # RIVERRUN
    (225, 515, 285, 535),  # HARRENHAL
    (95, 545, 165, 570),   # CASTERLY ROCK
    (100, 558, 165, 580),  # LANNISPORT
    (160, 570, 235, 610),  # THE REACH
    (275, 570, 350, 600),  # KING'S LANDING
    (285, 550, 370, 605),  # BLACKWATER BAY
    (340, 540, 410, 565),  # DRAGONSTONE
    (135, 645, 200, 670),  # HIGHGARDEN
    (90, 710, 150, 735),   # OLDTOWN
    (145, 675, 255, 725),  # DORNISH MARCHES
    (200, 725, 265, 760),  # DORNE
    (310, 730, 375, 755),  # SUNSPEAR
    (535, 360, 655, 425),  # THE SHIVERING SEA
    (355, 450, 430, 555),  # THE NARROW SEA
    (500, 455, 590, 485),  # HILLS OF NORVOS
    (445, 470, 505, 500),  # ANDALOS
    (430, 520, 510, 550),  # VELVET HILLS
    (465, 565, 570, 595),  # THE FLATLANDS
    (415, 680, 525, 710),  # THE DISPUTED LANDS
    (335, 690, 415, 730),  # SEA OF DORNE
    (400, 660, 475, 690),  # SHIPBREAKER BAY
]
for box in we_labels:
    inpaint_text_smart(im_we, box, threshold=120, noise=2)
im_we.save(os.path.join(MAPS_DEST, 'map_01.jpg'), quality=95)

# ==========================================
# 2. Map 02: Middle-earth
# ==========================================
print("Refining Map 02 (Middle-earth)...")
im_me = Image.open(os.path.join(MAPS_SRC, 'Lord of the Rings.jpeg')).convert('RGB')
# Clean title cartouche interior inside the scroll frame: 32, 395, 130, 465
patch_feathered(im_me, (34, 395, 130, 465), (170, 420, 266, 490), feather=6)

# Inpaint labels
me_labels = [
    (160, 130, 240, 180),  # The Shire
    (305, 120, 370, 150),  # Rivendell
    (310, 180, 365, 215),  # Moria
    (315, 305, 425, 350),  # Rohan
    (285, 370, 390, 420),  # Gondor
    (540, 365, 660, 425),  # Mordor
    (200, 55, 300, 110),   # Arnor
    (430, 135, 575, 275),  # Rhovanion
    (285, 5, 425, 45),     # Forodwaith
    (415, 155, 485, 225),  # Mirkwood
    (585, 190, 655, 230),  # Sea of Rhun
    (665, 75, 730, 235),   # Rhun
    (420, 370, 485, 400),  # Minas Tirith
    (435, 360, 490, 385),  # Osgiliath
    (505, 70, 555, 100),   # Erebor
    (580, 60, 655, 90),    # Iron Hills
    (595, 475, 675, 510),  # Harad
    (235, 205, 325, 285),  # Eriador
]
for box in me_labels:
    inpaint_text_smart(im_me, box, threshold=130, noise=2)
im_me.save(os.path.join(MAPS_DEST, 'map_02.jpg'), quality=95)

# ==========================================
# 3. Map 03: Panem
# ==========================================
print("Refining Map 03 (Panem)...")
im_pa = Image.open(os.path.join(MAPS_SRC, 'The Hunger Games map of Panem with all Districts Photographic Print.jpeg')).convert('RGB')
# Clean bottom right PANEM and eagle seal - sample from clean ocean bottom left
patch_feathered(im_pa, (200, 260, 355, 345), (100, 305, 180, 355), feather=8)
# Clean "The Wilds"
patch_feathered(im_pa, (140, 8, 220, 32), (60, 8, 140, 32), feather=4)
# Clean "Sea"
patch_feathered(im_pa, (18, 288, 48, 312), (18, 250, 48, 274), feather=3)
patch_feathered(im_pa, (318, 218, 352, 242), (318, 185, 352, 209), feather=3)
im_pa.save(os.path.join(MAPS_DEST, 'map_03.jpg'), quality=95)

# ==========================================
# 4. Map 04: The Witcher
# ==========================================
print("Refining Map 04 (The Witcher)...")
im_wi = Image.open(os.path.join(MAPS_SRC, 'The Witcher.jpeg')).convert('RGB')
# Clean bottom-left scale legend: sample from clean sea above it
patch_feathered(im_wi, (35, 955, 225, 1020), (35, 870, 225, 935), feather=6)

# Clean "North Sea" and "Great Sea" from clean sea area (50, 400, 180, 600)
patch_feathered(im_wi, (45, 185, 225, 365), (50, 420, 180, 600), feather=8)
patch_feathered(im_wi, (95, 690, 285, 910), (50, 420, 180, 640), feather=8)

# Inpaint kingdom labels without touching terrain
wi_labels = [
    (325, 180, 420, 220),  # Redania
    (370, 305, 460, 340),  # Temeria
    (330, 455, 400, 490),  # Cintra
    (430, 890, 555, 985),  # Nilfgaard
    (535, 122, 625, 160),  # Kaedwen
    (545, 265, 625, 300),  # Aedirn
    (85, 355, 205, 390),   # Skellige Islands
    (295, 350, 360, 380),  # Brokilon
    (435, 410, 500, 465),  # Sodden
    (345, 540, 420, 572),  # Nazair
    (400, 590, 520, 632),  # Metinna
    (340, 655, 445, 760),  # Ebbing
    (465, 795, 580, 860),  # Gemmera
    (620, 330, 675, 360),  # Lyria
    (470, 350, 540, 385),  # Angren
    (555, 390, 645, 450),  # Dol Angra
    (275, 20, 455, 55),    # Dragon Mountains
]
for box in wi_labels:
    inpaint_text_smart(im_wi, box, threshold=120, noise=2)
im_wi.save(os.path.join(MAPS_DEST, 'map_04.jpg'), quality=95)

# ==========================================
# 5. Map 05: Harry Potter
# ==========================================
print("Refining Map 05 (Harry Potter)...")
im_hp = Image.open(os.path.join(MAPS_SRC, 'Harry Potter.jpeg')).convert('RGB')
hp_ribbons = [
    (230, 124, 360, 164),  # HOGWARTS & ENVIRONS
    (124, 150, 192, 176),  # FORBIDDEN FOREST
    (134, 228, 206, 246),  # HOGWARTS
    (58, 264, 124, 286),   # SHRIEKING HUT
    (100, 342, 168, 362),  # HOGSMEADE
    (260, 468, 366, 490),  # HOGSMEADE STATION
    (334, 334, 400, 352),  # GREAT LAKE
    (464, 218, 550, 236),  # QUIDDITCH PITCH
    (470, 304, 558, 322),  # WHOMPING WILLOW
    (420, 368, 496, 386),  # HAGRID'S HUT
]
for box in hp_ribbons:
    inpaint_text_smart(im_hp, box, threshold=130, noise=1)
im_hp.save(os.path.join(MAPS_DEST, 'map_05.jpg'), quality=95)

# ==========================================
# 6. Map 06: Elden Ring
# ==========================================
print("Refining Map 06 (Elden Ring)...")
im_er = Image.open(os.path.join(MAPS_SRC, 'Elden Ring.jpeg')).convert('RGB')
# Clean watermark in bottom left - sample from ocean to the right
patch_feathered(im_er, (20, 640, 110, 730), (120, 640, 210, 730), feather=8)

er_banners = [
    (324, 324, 386, 348),  # The Erdtree
    (124, 568, 196, 596),  # Limgrave
    (374, 622, 450, 648),  # Caelid
    (200, 362, 276, 393),  # Liurnia of the Lakes
    (190, 134, 264, 162),  # Altus Plateau
    (42, 142, 118, 173),   # Mt. Gelmir
    (384, 14, 464, 62),    # Miquella's Haligtree
    (490, 262, 570, 288),  # Mountaintops
    (644, 300, 724, 328),  # Farum Azula
    (182, 708, 260, 736),  # Weeping Peninsula
]
for box in er_banners:
    inpaint_text_smart(im_er, box, threshold=135, noise=1)
im_er.save(os.path.join(MAPS_DEST, 'map_06.jpg'), quality=95)

print("V2 REFINEMENT COMPLETED.")
