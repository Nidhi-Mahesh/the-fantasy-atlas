from PIL import Image, ImageFilter

im = Image.open('maps/The Hunger Games map of Panem with all Districts Photographic Print.jpeg').convert('RGB')
# Clean area directly above the text: y: 235 to 270, x: 210 to 345
clean_patch = im.crop((210, 240, 345, 275))
# Paste it over PANEM (y: 275 to 310)
im.paste(clean_patch, (210, 275))
# And over The Wilds (y: 10 to 30, x: 145 to 215)
clean_top = im.crop((145, 32, 215, 52))
im.paste(clean_top, (145, 10))
# And Sea
clean_sea1 = im.crop((10, 260, 50, 280))
im.paste(clean_sea1, (10, 285))
clean_sea2 = im.crop((320, 200, 355, 220))
im.paste(clean_sea2, (320, 225))

im.save('panem_clone_test.png')
print('Panem clone test saved')
