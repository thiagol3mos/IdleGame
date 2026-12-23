from PIL import Image
b=Image.new('RGBA',(512,512),(42,33,25,255));c=Image.open('site/assets/camp.webp').convert('RGBA').crop((5,70,306,352));c=c.resize((470,int(282*470/301)),Image.LANCZOS);b.alpha_composite(c,(21,36))
for n,s in(('icon-512',512),('icon-192',192),('icon-180',180),('favicon',48)):b.convert('RGB').resize((s,s),Image.LANCZOS).save(f'site/icons/{n}.png')
