from PIL import Image, ImageFilter, ImageDraw
import os

def clone_patch(im, target_box, source_box):
    """Clone a clean background region over a target text region."""
    x1, y1, x2, y2 = target_box
    sx1, sy1, sx2, sy2 = source_box
    w = x2 - x1
    h = y2 - y1
    
    source = im.crop((sx1, sy1, sx2, sy2))
    if source.size != (w, h):
        source = source.resize((w, h), Image.Resampling.LANCZOS)
    
    # Feather edges with a soft alpha mask
    mask = Image.new('L', (w, h), 255)
    draw = ImageDraw.Draw(mask)
    feather = 4
    for i in range(feather):
        alpha = int(255 * (i + 1) / feather)
        draw.rectangle([i, i, w - 1 - i, h - 1 - i], outline=alpha)
    
    im.paste(source, (x1, y1), mask)

def inpaint_ink_only(im, box, bg_color=None, luminance_thresh=120):
    """Replace only dark ink pixels inside a box with local parchment tone."""
    x1, y1, x2, y2 = box
    crop = im.crop(box)
    pixels = crop.load()
    w, h = crop.size
    
    # Calculate average background color from light pixels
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
    if count > 0:
        avg_bg = (bg_r // count, bg_g // count, bg_b // count)
    else:
        avg_bg = bg_color or (215, 195, 155)

    # Replace ink pixels with avg_bg + noise
    import random
    for y in range(h):
        for x in range(w):
            r, g, b = pixels[x, y][:3]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            if lum <= luminance_thresh:
                noise = random.randint(-5, 5)
                nr = max(0, min(255, avg_bg[0] + noise))
                ng = max(0, min(255, avg_bg[1] + noise))
                nb = max(0, min(255, avg_bg[2] + noise))
                pixels[x, y] = (nr, ng, nb)
    
    im.paste(crop, (x1, y1))

print("Script template ready")
