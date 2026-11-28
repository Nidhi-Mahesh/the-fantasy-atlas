from PIL import Image
import numpy as np

# Load original crop of Westeros cartouche
im = Image.open('maps/Westros.jpeg').convert('RGB')
# Inside the box: (430, 225, 625, 305)
crop = im.crop((430, 225, 625, 305))
arr = np.array(crop)

# In the cartouche, background is light tan (~200, 175, 125), text is dark brown (~50, 35, 20)
# Let's compute luminance
lum = 0.299 * arr[:,:,0] + 0.587 * arr[:,:,1] + 0.114 * arr[:,:,2]
# Ink mask: where luminance < 120
is_ink = lum < 125

# For background, sample pixels where lum >= 125
bg_pixels = arr[~is_ink]
median_bg = np.median(bg_pixels, axis=0)

# Replace ink pixels with median_bg + subtle paper grain noise
cleaned = arr.copy()
noise = np.random.randint(-6, 7, size=(arr.shape[0], arr.shape[1], 3))
filled = np.clip(median_bg + noise, 0, 255).astype(np.uint8)
cleaned[is_ink] = filled[is_ink]

Image.fromarray(cleaned).save('westeros_smart_clean.png')
print('Smart clean saved!')
