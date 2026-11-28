from PIL import Image, ImageFilter, ImageDraw
import random

def clone_patch(im, target_box, source_box, feather=4):
    """Clone a clean background region over a target text region."""
    x1, y1, x2, y2 = target_box
    sx1, sy1, sx2, sy2 = source_box
    w = x2 - x1
    h = y2 - y1
    
    source = im.crop((sx1, sy1, sx2, sy2))
    if source.size != (w, h):
        source = source.resize((w, h), Image.Resampling.LANCZOS)
    
    # Soft alpha feather
    mask = Image.new('L', (w, h), 255)
    draw = ImageDraw.Draw(mask)
    for i in range(feather):
        alpha = int(255 * (i + 1) / feather)
        draw.rectangle([i, i, w - 1 - i, h - 1 - i], outline=alpha)
    
    im.paste(source, (x1, y1), mask)

def inpaint_ink_only(im, box, luminance_thresh=110):
    """Inpaint only dark ink pixels inside a box with local parchment tone."""
    x1, y1, x2, y2 = box
    crop = im.crop(box)
    pixels = crop.load()
    w, h = crop.size
    
    bg_r, bg_g, bg_b, count = 0, 0, 0, 0
    for y in range(h):
        for x in range(w):
            r, g, b = pixels[x, y][:3]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if lum > luminance_thresh:
                bg_r += r
                bg_g += g
                bg_b += b
                count += 1
    if count == 0:
        return
    avg_bg = (bg_r // count, bg_g // count, bg_b // count)

    for y in range(h):
        for x in range(w):
            r, g, b = pixels[x, y][:3]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if lum <= luminance_thresh:
                noise = random.randint(-4, 4)
                nr = max(0, min(255, avg_bg[0] + noise))
                ng = max(0, min(255, avg_bg[1] + noise))
                nb = max(0, min(255, avg_bg[2] + noise))
                pixels[x, y] = (nr, ng, nb)
    
    im.paste(crop, (x1, y1))

print("=== Processing Map 01: Westeros ===")
m1 = Image.open('maps/Westros.jpeg').convert('RGB')
# Clean title cartouche (Westeros and the Free Cities)
clone_patch(m1, (436, 226, 618, 300), (436, 214, 618, 226), feather=2)
# Clean major regional labels
clone_patch(m1, (230, 150, 305, 175), (230, 130, 305, 150)) # The Wall
clone_patch(m1, (240, 300, 290, 325), (240, 280, 290, 300)) # Winterfell
clone_patch(m1, (75, 500, 145, 530), (75, 470, 145, 500))  # Iron Islands
clone_patch(m1, (165, 665, 245, 705), (165, 635, 245, 665)) # The Reach
clone_patch(m1, (195, 845, 265, 870), (195, 825, 265, 845)) # Dorne
clone_patch(m1, (150, 780, 255, 815), (150, 750, 255, 780)) # Dornish Marches
clone_patch(m1, (360, 520, 420, 630), (330, 520, 360, 630)) # The Narrow Sea
clone_patch(m1, (275, 515, 365, 545), (275, 490, 365, 515)) # Vale of Arryn
clone_patch(m1, (225, 545, 295, 575), (225, 520, 295, 545)) # The Trident
clone_patch(m1, (160, 425, 235, 460), (160, 395, 235, 425)) # The Neck
clone_patch(m1, (505, 520, 615, 555), (505, 490, 615, 520)) # Hills of Norvos
clone_patch(m1, (475, 660, 580, 695), (475, 630, 580, 660)) # The Flatlands
clone_patch(m1, (415, 785, 535, 825), (415, 750, 535, 785)) # Disputed Lands
m1.save('public/maps/map_01.jpg', quality=95)
print("Map 01 saved")

print("=== Processing Map 02: Lord of the Rings ===")
m2 = Image.open('maps/Lord of the Rings.jpeg').convert('RGB')
# Clean title cartouche (Middle Earth)
clone_patch(m2, (45, 395, 125, 448), (45, 372, 125, 395), feather=2)
# Clean major regional labels
clone_patch(m2, (180, 190, 260, 235), (180, 155, 260, 190)) # The Shire
clone_patch(m2, (545, 530, 665, 585), (545, 485, 665, 530)) # Mordor
clone_patch(m2, (315, 430, 440, 478), (315, 390, 440, 430)) # Rohan
clone_patch(m2, (280, 510, 415, 565), (280, 465, 415, 510)) # Gondor
clone_patch(m2, (435, 235, 615, 375), (435, 185, 615, 235)) # Rhovanion
clone_patch(m2, (195, 105, 325, 160), (195, 60, 325, 105))  # Arnor
clone_patch(m2, (295, 12, 455, 50), (295, 52, 455, 90))     # Forodwaith
clone_patch(m2, (665, 175, 730, 375), (630, 175, 665, 375)) # Rhun
clone_patch(m2, (210, 380, 290, 445), (210, 325, 290, 380)) # Enedwaith
clone_patch(m2, (585, 655, 715, 692), (585, 620, 715, 655)) # Near Harad
m2.save('public/maps/map_02.jpg', quality=95)
print("Map 02 saved")

print("=== Processing Map 03: Panem ===")
m3 = Image.open('maps/The Hunger Games map of Panem with all Districts Photographic Print.jpeg').convert('RGB')
# Clean giant PANEM text & seal
clone_patch(m3, (200, 265, 355, 325), (200, 220, 355, 265), feather=4)
# Clean The Wilds
clone_patch(m3, (140, 8, 225, 28), (60, 8, 140, 28), feather=2)
# Clean Sea (left and right)
clone_patch(m3, (8, 280, 55, 308), (8, 250, 55, 278), feather=2)
clone_patch(m3, (315, 220, 358, 248), (315, 190, 358, 218), feather=2)
m3.save('public/maps/map_03.jpg', quality=95)
print("Map 03 saved")

print("=== Processing Map 04: The Witcher ===")
m4 = Image.open('maps/The Witcher.jpeg').convert('RGB')
# Clean ocean labels
clone_patch(m4, (45, 185, 215, 345), (45, 360, 215, 520), feather=6) # North Sea
clone_patch(m4, (90, 665, 285, 860), (15, 665, 90, 860), feather=6)  # Great Sea
# Clean Kingdom names
clone_patch(m4, (325, 175, 420, 210), (325, 150, 420, 175)) # Redania
clone_patch(m4, (370, 295, 470, 335), (370, 265, 470, 295)) # Temeria
clone_patch(m4, (330, 445, 415, 480), (330, 420, 415, 445)) # Cintra
clone_patch(m4, (405, 860, 570, 968), (405, 830, 570, 860)) # Nilfgaard
clone_patch(m4, (530, 120, 630, 155), (530, 95, 630, 120))  # Kaedwen
clone_patch(m4, (540, 260, 620, 292), (540, 235, 620, 260)) # Aedirn
clone_patch(m4, (430, 390, 505, 448), (430, 365, 505, 390)) # Sodden
clone_patch(m4, (88, 350, 202, 380), (88, 385, 202, 415))   # Skellige
clone_patch(m4, (30, 930, 155, 980), (30, 875, 155, 925))   # Legend box
m4.save('public/maps/map_04.jpg', quality=95)
print("Map 04 saved")

print("=== Processing Map 05: Harry Potter ===")
m5 = Image.open('maps/Harry Potter.jpeg').convert('RGB')
# Clean text from all banners
clone_patch(m5, (235, 112, 375, 158), (235, 94, 375, 112), feather=2) # HOGWARTS & ENVIRONS
clone_patch(m5, (132, 228, 205, 252), (132, 218, 205, 228), feather=1) # HOGWARTS
clone_patch(m5, (115, 148, 185, 192), (115, 135, 185, 148), feather=1) # FORBIDDEN FOREST
clone_patch(m5, (465, 215, 555, 238), (465, 202, 555, 215), feather=1) # QUIDDITCH PITCH
clone_patch(m5, (465, 298, 560, 324), (465, 286, 560, 298), feather=1) # WHOMPING WILLOW
clone_patch(m5, (55, 262, 138, 292), (55, 250, 138, 262), feather=1)   # SHRIEKING HUT
clone_patch(m5, (95, 336, 175, 362), (95, 324, 175, 336), feather=1)   # HOGSMEADE
clone_patch(m5, (318, 328, 405, 352), (318, 318, 405, 328), feather=1) # GREAT LAKE
clone_patch(m5, (418, 366, 498, 392), (418, 354, 498, 366), feather=1) # HAGRID'S HUT
clone_patch(m5, (252, 468, 368, 496), (252, 456, 368, 468), feather=1) # HOGSMEADE STATION
m5.save('public/maps/map_05.jpg', quality=95)
print("Map 05 saved")

print("=== Processing Map 06: Elden Ring ===")
m6 = Image.open('maps/Elden Ring.jpeg').convert('RGB')
# Clean banners
clone_patch(m6, (122, 566, 202, 598), (122, 554, 202, 566), feather=2) # Limgrave
clone_patch(m6, (372, 622, 452, 654), (372, 610, 452, 622), feather=2) # Caelid
clone_patch(m6, (182, 706, 268, 734), (182, 694, 268, 706), feather=2) # Weeping Peninsula
clone_patch(m6, (202, 366, 278, 394), (202, 354, 278, 366), feather=2) # Liurnia
clone_patch(m6, (322, 322, 388, 348), (322, 310, 388, 322), feather=2) # Erdtree
clone_patch(m6, (186, 136, 268, 168), (186, 124, 268, 136), feather=2) # Altus
clone_patch(m6, (42, 142, 118, 168), (42, 130, 118, 142), feather=2)   # Mt Gelmir
clone_patch(m6, (382, 15, 462, 60), (382, 65, 462, 85), feather=2)      # Haligtree
clone_patch(m6, (492, 252, 578, 288), (492, 240, 578, 252), feather=2) # Giants
clone_patch(m6, (642, 296, 728, 328), (642, 284, 728, 296), feather=2) # Farum Azula
# Clean bottom left camera watermark
clone_patch(m6, (16, 642, 102, 718), (110, 642, 196, 718), feather=6)  # Watermark
m6.save('public/maps/map_06.jpg', quality=95)
print("Map 06 saved")
