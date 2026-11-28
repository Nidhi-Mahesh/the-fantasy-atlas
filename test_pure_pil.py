from PIL import Image
import random

im = Image.open('maps/Westros.jpeg').convert('RGB')
crop = im.crop((430, 222, 625, 305))
pixels = crop.load()
w, h = crop.size

# Find average parchment color inside box
bg_r, bg_g, bg_b, count = 0, 0, 0, 0
for y in range(h):
    for x in range(w):
        r, g, b = pixels[x, y]
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        if lum > 130:
            bg_r += r
            bg_g += g
            bg_b += b
            count += 1

avg_r = bg_r // count
avg_g = bg_g // count
avg_b = bg_b // count
print(f"Sampled parchment: ({avg_r}, {avg_g}, {avg_b})")

# Replace any ink pixel (lum < 130) with local background tone + fine grain
for y in range(h):
    for x in range(w):
        r, g, b = pixels[x, y]
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        if lum <= 135:
            # Subtle gradient depending on y to match original lighting
            factor = 0.95 + 0.1 * (y / h)
            noise = random.randint(-4, 4)
            nr = int(max(0, min(255, avg_r * factor + noise)))
            ng = int(max(0, min(255, avg_g * factor + noise)))
            nb = int(max(0, min(255, avg_b * factor + noise)))
            pixels[x, y] = (nr, ng, nb)

crop.save('westeros_pil_clean.png')
print("Saved westeros_pil_clean.png")
