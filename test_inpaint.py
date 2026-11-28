from PIL import Image, ImageFilter, ImageDraw
import random

def inpaint_rect(im, x1, y1, x2, y2, sample_margin=10):
    # Sample surrounding border pixels
    w, h = im.size
    sx1 = max(0, x1 - sample_margin)
    sy1 = max(0, y1 - sample_margin)
    sx2 = min(w, x2 + sample_margin)
    sy2 = min(h, y2 + sample_margin)
    
    # We create a patch from the sample region with heavy blur to remove dark ink text
    # while preserving the broad color gradient and illumination
    sub = im.crop((sx1, sy1, sx2, sy2))
    blurred = sub.filter(ImageFilter.GaussianBlur(radius=8))
    
    # Paste blurred version into inner rect
    inner_w = x2 - x1
    inner_h = y2 - y1
    patch = blurred.crop((x1 - sx1, y1 - sy1, x1 - sx1 + inner_w, y1 - sy1 + inner_h))
    
    # Add subtle organic noise so it looks like genuine paper/canvas
    pixels = patch.load()
    for py in range(inner_h):
        for px in range(inner_w):
            r, g, b = pixels[px, py][:3]
            noise = random.randint(-4, 4)
            r = max(0, min(255, r + noise))
            g = max(0, min(255, g + noise))
            b = max(0, min(255, b + noise))
            pixels[px, py] = (r, g, b)
            
    im.paste(patch, (x1, y1))

im = Image.open('maps/The Hunger Games map of Panem with all Districts Photographic Print.jpeg').convert('RGB')
inpaint_rect(im, 215, 275, 345, 315)
im.save('panem_clean_test.png')
print('Panem inpaint test saved')
