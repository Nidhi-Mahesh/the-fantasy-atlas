import os
import random
from PIL import Image, ImageDraw, ImageFilter

MAPS_SRC = '/Users/nidhi/Kiroween/The Fantasy Atlas/maps'
MAPS_DEST = '/Users/nidhi/Kiroween/The Fantasy Atlas/public/maps'
os.makedirs(MAPS_DEST, exist_ok=True)

def fill_parchment_feathered(im, box, color, feather=6, noise=3):
    x1, y1, x2, y2 = box
    w, h = im.size
    bw, bh = x2 - x1, y2 - y1
    patch = Image.new('RGB', (bw, bh), color)
    pix = patch.load()
    for y in range(bh):
        for x in range(bw):
            v = random.randint(-noise, noise)
            pix[x, y] = (max(0, min(255, color[0] + v)),
                         max(0, min(255, color[1] + v)),
                         max(0, min(255, color[2] + v)))
    mask = Image.new('L', (bw, bh), 255)
    draw = ImageDraw.Draw(mask)
    if feather > 0:
        for f in range(feather):
            alpha = int(255 * ((f + 1) / feather))
            draw.rectangle([f, f, bw - 1 - f, bh - 1 - f], outline=alpha)
    im.paste(patch, (x1, y1), mask)

# ==========================================
# 1. Map 01: Westeros (736x870)
# ==========================================
print("Map 01: Westeros...")
im_we = Image.open(os.path.join(MAPS_SRC, 'Westros.jpeg')).convert('RGB')
# Clean cartouche inside ornate frame: bounds (422, 185, 624, 305) with aged parchment color (224, 196, 150)
fill_parchment_feathered(im_we, (422, 184, 624, 306), (224, 196, 150), feather=4, noise=3)

# For labels, replace text ink (brightness < 120) with local background
pix_we = im_we.load()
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
for x1, y1, x2, y2 in we_labels:
    # get average of bright pixels around this box
    brights = [pix_we[x, y] for y in range(y1-2, y2+2) for x in range(x1-2, x2+2) if sum(pix_we[x, y])/3 > 140]
    if not brights:
        continue
    avg_col = (sum(p[0] for p in brights)//len(brights),
               sum(p[1] for p in brights)//len(brights),
               sum(p[2] for p in brights)//len(brights))
    for y in range(y1, y2):
        for x in range(x1, x2):
            if sum(pix_we[x, y])/3 < 125:
                v = random.randint(-2, 2)
                pix_we[x, y] = (max(0, min(255, avg_col[0] + v)),
                                max(0, min(255, avg_col[1] + v)),
                                max(0, min(255, avg_col[2] + v)))
im_we.save(os.path.join(MAPS_DEST, 'map_01.jpg'), quality=95)

# ==========================================
# 2. Map 02: Middle-earth (736x528)
# ==========================================
print("Map 02: Middle-earth...")
im_me = Image.open(os.path.join(MAPS_SRC, 'Lord of the Rings.jpeg')).convert('RGB')
# Clean title cartouche scroll interior: bounds (36, 396, 126, 464) with (244, 222, 185)
fill_parchment_feathered(im_me, (36, 396, 126, 464), (244, 222, 185), feather=4, noise=2)

pix_me = im_me.load()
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
for x1, y1, x2, y2 in me_labels:
    brights = [pix_me[x, y] for y in range(y1-2, y2+2) for x in range(x1-2, x2+2) if sum(pix_me[x, y])/3 > 150]
    if not brights:
        continue
    avg_col = (sum(p[0] for p in brights)//len(brights),
               sum(p[1] for p in brights)//len(brights),
               sum(p[2] for p in brights)//len(brights))
    for y in range(y1, y2):
        for x in range(x1, x2):
            if sum(pix_me[x, y])/3 < 135:
                v = random.randint(-2, 2)
                pix_me[x, y] = (max(0, min(255, avg_col[0] + v)),
                                max(0, min(255, avg_col[1] + v)),
                                max(0, min(255, avg_col[2] + v)))
im_me.save(os.path.join(MAPS_DEST, 'map_02.jpg'), quality=95)

# ==========================================
# 3. Map 03: Panem (360x360)
# ==========================================
print("Map 03: Panem...")
im_pa = Image.open(os.path.join(MAPS_SRC, 'The Hunger Games map of Panem with all Districts Photographic Print.jpeg')).convert('RGB')
# Clean bottom right PANEM and seal with aged parchment color (228, 212, 178)
fill_parchment_feathered(im_pa, (200, 255, 355, 345), (228, 212, 178), feather=10, noise=3)
fill_parchment_feathered(im_pa, (140, 8, 220, 32), (222, 205, 170), feather=4, noise=2)  # The Wilds
fill_parchment_feathered(im_pa, (18, 288, 48, 312), (224, 208, 174), feather=3, noise=2)  # Sea
fill_parchment_feathered(im_pa, (318, 218, 352, 242), (224, 208, 174), feather=3, noise=2) # Sea
im_pa.save(os.path.join(MAPS_DEST, 'map_03.jpg'), quality=95)

# ==========================================
# 4. Map 04: The Witcher (736x1042)
# ==========================================
print("Map 04: The Witcher...")
im_wi = Image.open(os.path.join(MAPS_SRC, 'The Witcher.jpeg')).convert('RGB')
sea_col = (194, 204, 186)
fill_parchment_feathered(im_wi, (35, 955, 225, 1020), sea_col, feather=6, noise=2)
fill_parchment_feathered(im_wi, (45, 185, 225, 365), sea_col, feather=10, noise=2)
fill_parchment_feathered(im_wi, (95, 690, 285, 910), sea_col, feather=10, noise=2)

pix_wi = im_wi.load()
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
for x1, y1, x2, y2 in wi_labels:
    brights = [pix_wi[x, y] for y in range(y1-2, y2+2) for x in range(x1-2, x2+2) if sum(pix_wi[x, y])/3 > 120]
    if not brights:
        continue
    avg_col = (sum(p[0] for p in brights)//len(brights),
               sum(p[1] for p in brights)//len(brights),
               sum(p[2] for p in brights)//len(brights))
    for y in range(y1, y2):
        for x in range(x1, x2):
            if sum(pix_wi[x, y])/3 < 115:
                v = random.randint(-1, 1)
                pix_wi[x, y] = (max(0, min(255, avg_col[0] + v)),
                                max(0, min(255, avg_col[1] + v)),
                                max(0, min(255, avg_col[2] + v)))
im_wi.save(os.path.join(MAPS_DEST, 'map_04.jpg'), quality=95)

# ==========================================
# 5. Map 05: Harry Potter (600x600)
# ==========================================
print("Map 05: Harry Potter...")
im_hp = Image.open(os.path.join(MAPS_SRC, 'Harry Potter.jpeg')).convert('RGB')
hp_ribbons = [
    (230, 123, 360, 163, (224, 205, 170)),  # HOGWARTS & ENVIRONS
    (124, 150, 192, 176, (218, 198, 160)),  # FORBIDDEN FOREST
    (134, 228, 206, 246, (220, 200, 164)),  # HOGWARTS
    (58, 264, 124, 286, (216, 196, 158)),   # SHRIEKING HUT
    (100, 342, 168, 362, (220, 200, 164)),  # HOGSMEADE
    (260, 468, 366, 490, (222, 202, 166)),  # HOGSMEADE STATION
    (334, 334, 400, 352, (216, 198, 162)),  # GREAT LAKE
    (464, 218, 550, 236, (222, 204, 168)),  # QUIDDITCH PITCH
    (470, 304, 558, 322, (218, 198, 162)),  # WHOMPING WILLOW
    (420, 368, 496, 386, (220, 200, 164)),  # HAGRID'S HUT
]
pix_hp = im_hp.load()
for (x1, y1, x2, y2, col) in hp_ribbons:
    # inside the ribbon box, replace pixels darker than 150 with ribbon parchment color
    for y in range(y1, y2):
        for x in range(x1, x2):
            if sum(pix_hp[x, y])/3 < 155:
                v = random.randint(-2, 2)
                pix_hp[x, y] = (max(0, min(255, col[0] + v)),
                                max(0, min(255, col[1] + v)),
                                max(0, min(255, col[2] + v)))
im_hp.save(os.path.join(MAPS_DEST, 'map_05.jpg'), quality=95)

# ==========================================
# 6. Map 06: Elden Ring (736x744)
# ==========================================
print("Map 06: Elden Ring...")
im_er = Image.open(os.path.join(MAPS_SRC, 'Elden Ring.jpeg')).convert('RGB')
# Clean watermark in bottom left with ocean color (65, 80, 95)
fill_parchment_feathered(im_er, (18, 635, 115, 735), (65, 80, 95), feather=12, noise=3)

er_banners = [
    (324, 323, 386, 349, (214, 188, 144)),  # The Erdtree
    (124, 567, 196, 597, (216, 194, 154)),  # Limgrave
    (374, 621, 450, 649, (200, 144, 136)),  # Caelid
    (200, 361, 276, 394, (208, 198, 186)),  # Liurnia of the Lakes
    (190, 133, 264, 163, (226, 206, 170)),  # Altus Plateau
    (42, 141, 118, 174, (170, 158, 152)),   # Mt. Gelmir
    (384, 13, 464, 63, (194, 148, 142)),    # Miquella's Haligtree
    (490, 261, 570, 289, (170, 158, 150)),  # Mountaintops
    (644, 299, 724, 329, (166, 154, 148)),  # Farum Azula
    (182, 707, 260, 737, (210, 190, 152)),  # Weeping Peninsula
]
pix_er = im_er.load()
for (x1, y1, x2, y2, col) in er_banners:
    for y in range(y1, y2):
        for x in range(x1, x2):
            if sum(pix_er[x, y])/3 < 155:
                v = random.randint(-2, 2)
                pix_er[x, y] = (max(0, min(255, col[0] + v)),
                                max(0, min(255, col[1] + v)),
                                max(0, min(255, col[2] + v)))
im_er.save(os.path.join(MAPS_DEST, 'map_06.jpg'), quality=95)

print("V4 CLEANING COMPLETE!")
