from PIL import Image, ImageFilter
import random

im = Image.open('maps/Westros.jpeg').convert('RGB')
crop = im.crop((432, 224, 622, 302))
pixels = crop.load()
w, h = crop.size

# Fill with smooth vertical parchment gradient matching the box
# Top is around (185, 150, 95), bottom is around (210, 175, 120)
for y in range(h):
    t = y / float(h)
    r_base = int(182 * (1 - t) + 208 * t)
    g_base = int(152 * (1 - t) + 175 * t)
    b_base = int(100 * (1 - t) + 120 * t)
    for x in range(w):
        noise = random.randint(-6, 6)
        r = max(0, min(255, r_base + noise))
        g = max(0, min(255, g_base + noise))
        b = max(0, min(255, b_base + noise))
        pixels[x, y] = (r, g, b)

crop = crop.filter(ImageFilter.GaussianBlur(radius=0.5))
crop.save('westeros_box_clean.png')
print("Box clean saved")
