# aviso do inverno: frutas com um floco de neve, na casa 2,8 do atlas
import numpy as np
from PIL import Image
P='assets/icones.webp';z=Image.open(P).convert('RGBA')
a=np.asarray(z.crop((982,768,1022,808))).astype(int).copy();r,g,b=a[...,0],a[...,1],a[...,2]
a[...,3]=np.where((b>r+25)&(b>95)&(a[...,3]>60),255,0)
f=Image.fromarray(a.astype('uint8')).resize((70,70),Image.LANCZOS)
al=f.getchannel('A');from PIL import ImageFilter
borda=Image.new('RGBA',f.size,(20,34,48,255));borda.putalpha(al.filter(ImageFilter.MaxFilter(5)))
o=Image.new('RGBA',(128,128));o.alpha_composite(z.crop((256,0,384,128)).resize((106,106),Image.LANCZOS),(0,22));o.alpha_composite(borda,(58,0));o.alpha_composite(f,(58,0))
z.paste(o,(256,1024));z.save(P,quality=92,method=6);o.resize((384,384),0).save('/home/claude/idle/anim/z.png')
