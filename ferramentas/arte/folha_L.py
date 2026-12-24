from PIL import Image
from folhas import lugar,E,CX
P=['por1','por2','pier','agua1','agua2','ilha'];S=3.0
o=Image.new('RGB',(2048,2048),'#1b3035')
for i,n in enumerate(['vulcao1','vulcao2','vulcao3']):
    im=Image.open(f'site/assets/{n}.webp').convert('RGBA');z=im.resize((round(311*E),round(357*E)),1);o.paste(z,lugar(i),z)
for i,n in enumerate(P,3):
    im=Image.open(f'site/assets/{n}.webp').convert('RGBA');e=S if n!='ilha' else 2.2;z=im.resize((round(im.width*e),round(im.height*e)),1);o.paste(z,(CX[i%3]-z.width//2,CX[i//3]-z.height//2),z)
o.save('neve/folha_L.jpg',quality=95)
