from PIL import Image;import glob,os
t=0
for f in glob.glob('neve/*.png'):
    n=os.path.basename(f)[:-4]
    if n.startswith('v_') :continue
    p=f'site/assets/neve/{n}.webp';Image.open(f).save(p,quality=88,method=6);t+=os.path.getsize(p)
print(len(glob.glob('site/assets/neve/*')),t//1024,'KB')
