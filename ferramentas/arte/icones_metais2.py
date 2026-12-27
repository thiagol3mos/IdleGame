# ícones do rebanho e da manta de lã (linha 10 da folha icones.webp)
import cv2,numpy as np
from PIL import Image
im=np.asarray(Image.open('Gemini_Generated_Image_96cf5abb0fe27647.jpeg').convert('RGB')).astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);D=np.linalg.norm(cv2.GaussianBlur(im,(0,0),1)-bg,axis=2);S=np.clip((D-18)/26,0,1)
B=(S>.5).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(1-B,connectivity=4);S=np.where((l>0)&(st[l,4]<250),1,S);n,l,st,_=cv2.connectedComponentsWithStats((S>.3).astype(np.uint8));S=np.where((l>0)&(st[l,4]<2500),0,S)
c=np.where(S[...,None]>.1,(im-bg*(1-S[...,None]))/np.maximum(S[...,None],.1),im).clip(0,255);T=Image.fromarray(np.dstack([c,S*255]).astype(np.uint8));w=im.shape[1]
a=Image.open('site/assets/icones.webp').convert('RGBA')
for i,cx in enumerate((0,w//2)):
    z=T.crop((cx,0,cx+w//2,im.shape[0]));z=z.crop(z.getchannel('A').point(lambda v:255*(v>90)).getbbox());z.thumbnail((120,120),Image.LANCZOS);q=Image.new('RGBA',(128,128));q.paste(z,((128-z.width)//2,(128-z.height)//2));a.paste(q,((4+i)*128,9*128))
a.save('site/assets/icones.webp',quality=92,method=6)
