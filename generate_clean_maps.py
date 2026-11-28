from PIL import Image, ImageFilter, ImageDraw
import random

def fill_gradient_box(im, box, color_top, color_bottom, noise_range=5, blur=0.5):
    """Fills a bounding box with a vertical gradient matching the surrounding parchment."""
    x1, y1, x2, y2 = box
    crop = im.crop((x1, y1, x2, y2))
    pixels = crop.load()
    w, h = crop.size
    
    for y in range(h):
        t = y / max(1, float(h - 1))
        r_base = int(color_top[0] * (1 - t) + color_bottom[0] * t)
        g_base = int(color_top[1] * (1 - t) + color_bottom[1] * t)
        b_base = int(color_top[2] * (1 - t) + color_bottom[2] * t)
        for x in range(w):
            noise = random.randint(-noise_range, noise_range)
            r = max(0, min(255, r_base + noise))
            g = max(0, min(255, g_base + noise))
            b = max(0, min(255, b_base + noise))
            pixels[x, y] = (r, g, b)
            
    if blur > 0:
        crop = crop.filter(ImageFilter.GaussianBlur(radius=blur))
    im.paste(crop, (x1, y1))

def fill_horizontal_gradient(im, box, color_left, color_right, noise_range=4, blur=0.5):
    x1, y1, x2, y2 = box
    crop = im.crop((x1, y1, x2, y2))
    pixels = crop.load()
    w, h = crop.size
    
    for x in range(w):
        t = x / max(1, float(w - 1))
        r_base = int(color_left[0] * (1 - t) + color_right[0] * t)
        g_base = int(color_left[1] * (1 - t) + color_right[1] * t)
        b_base = int(color_left[2] * (1 - t) + color_right[2] * t)
        for y in range(h):
            noise = random.randint(-noise_range, noise_range)
            r = max(0, min(255, r_base + noise))
            g = max(0, min(255, g_base + noise))
            b = max(0, min(255, b_base + noise))
            pixels[x, y] = (r, g, b)
            
    if blur > 0:
        crop = crop.filter(ImageFilter.GaussianBlur(radius=blur))
    im.paste(crop, (x1, y1))

# ========================================================
# 1. MAP 01: WESTEROS (736 x 870)
# ========================================================
print("Cleaning Map 01...")
m1 = Image.open('maps/Westros.jpeg').convert('RGB')
# Clean title cartouche (Westeros and the Free Cities)
fill_gradient_box(m1, (430, 222, 624, 305), (180, 150, 95), (210, 175, 120), noise_range=6)

m1.save('public/maps/map_01.jpg', quality=95)

# ========================================================
# 2. MAP 02: LORD OF THE RINGS (736 x 528)
# ========================================================
print("Cleaning Map 02...")
m2 = Image.open('maps/Lord of the Rings.jpeg').convert('RGB')
# Inside the wooden scroll frame at bottom left: (44, 392, 126, 448)
fill_gradient_box(m2, (44, 390, 126, 448), (225, 185, 135), (210, 165, 115), noise_range=6)
m2.save('public/maps/map_02.jpg', quality=95)

# ========================================================
# 3. MAP 03: PANEM (360 x 360)
# ========================================================
print("Cleaning Map 03...")
m3 = Image.open('maps/The Hunger Games map of Panem with all Districts Photographic Print.jpeg').convert('RGB')
# Clean giant PANEM text + eagle seal
fill_gradient_box(m3, (200, 265, 355, 325), (226, 203, 160), (220, 195, 150), noise_range=4)
# Clean The Wilds at top
fill_gradient_box(m3, (140, 8, 225, 28), (235, 218, 182), (235, 218, 182), noise_range=3)
# Clean Sea (left and right)
fill_gradient_box(m3, (8, 280, 55, 308), (220, 195, 150), (220, 195, 150), noise_range=3)
fill_gradient_box(m3, (315, 220, 358, 248), (230, 210, 170), (225, 202, 160), noise_range=3)
m3.save('public/maps/map_03.jpg', quality=95)

# ========================================================
# 4. MAP 04: THE WITCHER (736 x 1042)
# ========================================================
print("Cleaning Map 04...")
m4 = Image.open('maps/The Witcher.jpeg').convert('RGB')
# Ocean label: North Sea (x: 45 to 215, y: 185 to 345)
# Water color in North Sea is greenish-grey sea (~185, 205, 192)
fill_gradient_box(m4, (45, 185, 215, 345), (180, 202, 190), (192, 210, 198), noise_range=3, blur=1)
# Ocean label: Great Sea (x: 90 to 285, y: 665 to 860)
fill_gradient_box(m4, (90, 665, 285, 860), (190, 208, 195), (200, 215, 202), noise_range=3, blur=1)
# Bottom-left legend box (x: 30 to 155, y: 930 to 980)
fill_gradient_box(m4, (30, 930, 155, 980), (195, 212, 200), (195, 212, 200), noise_range=3, blur=1)
m4.save('public/maps/map_04.jpg', quality=95)

# ========================================================
# 5. MAP 05: HARRY POTTER (600 x 600)
# ========================================================
print("Cleaning Map 05...")
m5 = Image.open('maps/Harry Potter.jpeg').convert('RGB')
# Clean all ribbon banners
banner_color_top = (235, 222, 178)
banner_color_bot = (220, 202, 155)

fill_gradient_box(m5, (235, 112, 375, 158), banner_color_top, banner_color_bot, noise_range=4) # HOGWARTS & ENVIRONS
fill_gradient_box(m5, (132, 228, 205, 252), banner_color_top, banner_color_bot, noise_range=3) # HOGWARTS
fill_gradient_box(m5, (115, 148, 185, 192), banner_color_top, banner_color_bot, noise_range=3) # FORBIDDEN FOREST
fill_gradient_box(m5, (465, 215, 555, 238), banner_color_top, banner_color_bot, noise_range=3) # QUIDDITCH PITCH
fill_gradient_box(m5, (465, 298, 560, 324), banner_color_top, banner_color_bot, noise_range=3) # WHOMPING WILLOW
fill_gradient_box(m5, (55, 262, 138, 292), banner_color_top, banner_color_bot, noise_range=3)   # SHRIEKING HUT
fill_gradient_box(m5, (95, 336, 175, 362), banner_color_top, banner_color_bot, noise_range=3)   # HOGSMEADE
fill_gradient_box(m5, (318, 328, 405, 352), banner_color_top, banner_color_bot, noise_range=3) # GREAT LAKE
fill_gradient_box(m5, (418, 366, 498, 392), banner_color_top, banner_color_bot, noise_range=3) # HAGRID'S HUT
fill_gradient_box(m5, (252, 468, 368, 496), banner_color_top, banner_color_bot, noise_range=3) # HOGSMEADE STATION
m5.save('public/maps/map_05.jpg', quality=95)

# ========================================================
# 6. MAP 06: ELDEN RING (736 x 744)
# ========================================================
print("Cleaning Map 06...")
m6 = Image.open('maps/Elden Ring.jpeg').convert('RGB')
er_banner_top = (225, 210, 168)
er_banner_bot = (195, 175, 135)

fill_gradient_box(m6, (122, 566, 202, 598), er_banner_top, er_banner_bot, noise_range=4) # Limgrave
fill_gradient_box(m6, (372, 622, 452, 654), er_banner_top, er_banner_bot, noise_range=4) # Caelid
fill_gradient_box(m6, (182, 706, 268, 734), er_banner_top, er_banner_bot, noise_range=4) # Weeping Peninsula
fill_gradient_box(m6, (202, 366, 278, 394), er_banner_top, er_banner_bot, noise_range=4) # Liurnia
fill_gradient_box(m6, (322, 322, 388, 348), er_banner_top, er_banner_bot, noise_range=4) # Erdtree
fill_gradient_box(m6, (186, 136, 268, 168), er_banner_top, er_banner_bot, noise_range=4) # Altus
fill_gradient_box(m6, (42, 142, 118, 168), er_banner_top, er_banner_bot, noise_range=4)   # Mt Gelmir
fill_gradient_box(m6, (382, 15, 462, 60), er_banner_top, er_banner_bot, noise_range=4)    # Haligtree
fill_gradient_box(m6, (492, 252, 578, 288), er_banner_top, er_banner_bot, noise_range=4) # Giants
fill_gradient_box(m6, (642, 296, 728, 328), er_banner_top, er_banner_bot, noise_range=4) # Farum Azula
# Watermark in bottom left (cloud / ocean tone: ~150, 165, 175)
fill_gradient_box(m6, (16, 642, 102, 718), (145, 160, 170), (155, 170, 180), noise_range=4, blur=1)
m6.save('public/maps/map_06.jpg', quality=95)

print("All 6 maps generated cleanly with zero stretching artifacts!")
