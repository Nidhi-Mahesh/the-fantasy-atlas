import os
import random
from PIL import Image, ImageDraw, ImageFilter

MAPS_SRC = '/Users/nidhi/Kiroween/The Fantasy Atlas/maps'
MAPS_DEST = '/Users/nidhi/Kiroween/The Fantasy Atlas/public/maps'
os.makedirs(MAPS_DEST, exist_ok=True)

def fill_box_solid_textured(im, box, color, noise=2):
    x1, y1, x2, y2 = box
    pix = im.load()
    w, h = im.size
    x1 = max(0, x1); y1 = max(0, y1); x2 = min(w, x2); y2 = min(h, y2)
    for y in range(y1, y2):
        for x in range(x1, x2):
            v = random.randint(-noise, noise)
            pix[x, y] = (max(0, min(255, color[0] + v)),
                         max(0, min(255, color[1] + v)),
                         max(0, min(255, color[2] + v)))

def inpaint_text_thorough(im, box, threshold=165, noise=2):
    pix = im.load()
    x1, y1, x2, y2 = box
    w, h = im.size
    x1 = max(1, x1); y1 = max(1, y1); x2 = min(w - 1, x2); y2 = min(h - 1, y2)

    # Collect non-dark pixels in a perimeter border around the text box
    bg_candidates = []
    for y in range(max(0, y1 - 3), min(h, y2 + 4)):
        for x in range(max(0, x1 - 3), min(w, x2 + 4)):
            # only sample pixels outside the text box itself or bright pixels inside
            if (x < x1 or x >= x2 or y < y1 or y >= y2) and (sum(pix[x, y]) / 3 > threshold - 20):
                bg_candidates.append(pix[x, y])

    if not bg_candidates:
        return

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
# 1. Map 05: Harry Potter (600x600)
# ==========================================
print("Map 05: Harry Potter...")
im_hp = Image.open(os.path.join(MAPS_SRC, 'Harry Potter.jpeg')).convert('RGB')
# Clean banners with exact parchment fills
hp_banners = [
    # (x1, y1, x2, y2, color)
    (230, 123, 360, 163, (222, 204, 168)),  # HOGWARTS & ENVIRONS
    (124, 150, 192, 176, (216, 196, 158)),  # FORBIDDEN FOREST
    (134, 228, 206, 246, (218, 198, 162)),  # HOGWARTS
    (58, 264, 124, 286, (214, 194, 156)),   # SHRIEKING HUT
    (100, 342, 168, 362, (218, 198, 162)),  # HOGSMEADE
    (260, 468, 366, 490, (220, 200, 164)),  # HOGSMEADE STATION
    (334, 334, 400, 352, (214, 196, 160)),  # GREAT LAKE
    (464, 218, 550, 236, (220, 202, 166)),  # QUIDDITCH PITCH
    (470, 304, 558, 322, (216, 196, 160)),  # WHOMPING WILLOW
    (420, 368, 496, 386, (218, 198, 162)),  # HAGRID'S HUT
]
for (x1, y1, x2, y2, col) in hp_banners:
    fill_box_solid_textured(im_hp, (x1, y1, x2, y2), col, noise=2)
im_hp.save(os.path.join(MAPS_DEST, 'map_05.jpg'), quality=95)

# ==========================================
# 2. Map 06: Elden Ring (736x744)
# ==========================================
print("Map 06: Elden Ring...")
im_er = Image.open(os.path.join(MAPS_SRC, 'Elden Ring.jpeg')).convert('RGB')
# Clean watermark in bottom left with ocean patch
patch_feathered(im_er, (18, 635, 115, 735), (130, 635, 227, 735), feather=8)

er_banners = [
    (324, 323, 386, 349, (212, 186, 142)),  # The Erdtree
    (124, 567, 196, 597, (214, 192, 152)),  # Limgrave
    (374, 621, 450, 649, (198, 142, 134)),  # Caelid
    (200, 361, 276, 394, (206, 196, 184)),  # Liurnia of the Lakes
    (190, 133, 264, 163, (224, 204, 168)),  # Altus Plateau
    (42, 141, 118, 174, (168, 156, 150)),   # Mt. Gelmir
    (384, 13, 464, 63, (192, 146, 140)),    # Miquella's Haligtree
    (490, 261, 570, 289, (168, 156, 148)),  # Mountaintops
    (644, 299, 724, 329, (164, 152, 146)),  # Farum Azula
    (182, 707, 260, 737, (208, 188, 150)),  # Weeping Peninsula
]
for (x1, y1, x2, y2, col) in er_banners:
    fill_box_solid_textured(im_er, (x1, y1, x2, y2), col, noise=2)
im_er.save(os.path.join(MAPS_DEST, 'map_06.jpg'), quality=95)

# ==========================================
# 3. Map 03: Panem (360x360)
# ==========================================
print("Map 03: Panem...")
im_pa = Image.open(os.path.join(MAPS_SRC, 'The Hunger Games map of Panem with all Districts Photographic Print.jpeg')).convert('RGB')
# Clean bottom right PANEM and eagle seal - sample from completely empty parchment at top left
patch_feathered(im_pa, (200, 255, 355, 345), (10, 10, 140, 80), feather=8)
# Clean "The Wilds"
patch_feathered(im_pa, (140, 8, 220, 32), (60, 8, 140, 32), feather=4)
# Clean "Sea"
patch_feathered(im_pa, (18, 288, 48, 312), (18, 245, 48, 269), feather=3)
patch_feathered(im_pa, (318, 218, 352, 242), (318, 175, 352, 199), feather=3)
im_pa.save(os.path.join(MAPS_DEST, 'map_03.jpg'), quality=95)

# ==========================================
# 4. Map 01: Westeros (736x870)
# ==========================================
print("Map 01: Westeros...")
im_we = Image.open(os.path.join(MAPS_SRC, 'Westros.jpeg')).convert('RGB')
# Clean cartouche interior: sample from pure parchment at (480, 70, 650, 150)
patch_feathered(im_we, (420, 180, 626, 308), (480, 70, 650, 150), feather=6)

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
    inpaint_text_thorough(im_we, box, threshold=150, noise=2)
im_we.save(os.path.join(MAPS_DEST, 'map_01.jpg'), quality=95)

# ==========================================
# 5. Map 02: Middle-earth (736x528)
# ==========================================
print("Map 02: Middle-earth...")
im_me = Image.open(os.path.join(MAPS_SRC, 'Lord of the Rings.jpeg')).convert('RGB')
# Clean title cartouche: sample clean parchment from (180, 420, 270, 480)
patch_feathered(im_me, (34, 395, 130, 465), (180, 420, 276, 490), feather=5)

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
    inpaint_text_thorough(im_me, box, threshold=155, noise=2)
im_me.save(os.path.join(MAPS_DEST, 'map_02.jpg'), quality=95)

# ==========================================
# 6. Map 04: The Witcher (736x1042)
# ==========================================
print("Map 04: The Witcher...")
im_wi = Image.open(os.path.join(MAPS_SRC, 'The Witcher.jpeg')).convert('RGB')
# Clean bottom-left scale: sample from clean sea above
patch_feathered(im_wi, (35, 955, 225, 1020), (35, 870, 225, 935), feather=6)

# Clean "North Sea" and "Great Sea" from clean sea area (40, 460, 180, 600)
patch_feathered(im_wi, (45, 185, 225, 365), (40, 460, 180, 600), feather=8)
patch_feathered(im_wi, (95, 690, 285, 910), (40, 460, 180, 600), feather=8)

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
    inpaint_text_thorough(im_wi, box, threshold=130, noise=2)
im_wi.save(os.path.join(MAPS_DEST, 'map_04.jpg'), quality=95)

print("CLEAN V3 FINISHED!")
