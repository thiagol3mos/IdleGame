# 20 ícones medievais nas linhas 11 a 13 de icones.webp (8 por linha, 128 px)
import cv2,numpy as np,json
from PIL import Image
S='/home/claude/idle/anim/site_cores/assets/icones.webp';im=np.asarray(Image.open('/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_879ceeec50c2f9a9.jpeg').convert('RGB')).astype(np.float32);d=255-im.min(2)
m=(d>14).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);b=(l==l[2,2]);a=np.where(~b,1.,0);a=np.where((~b)&(cv2.dilate(b.astype(np.uint8),np.ones((3,3)))>0),np.clip(d/70,0,1),a);
w=(im.min(2)>=230).astype(np.uint8);q,ql,qs,qc=cv2.connectedComponentsWithStats(w,connectivity=4);C,L_=im.shape[1]/5,im.shape[0]/4
for k in range(1,q):
    if qs[k,4]>350 and im.min(2)[ql==k].mean()>246 and (int(qc[k][0]/C),int(qc[k][1]/L_)) in((4,2),(3,3)):a[ql==k]=0
a=np.minimum(a,cv2.GaussianBlur(a.astype(np.float32),(0,0),.8)*1.6).clip(0,1);c=np.where(a[...,None]>.08,(im-255*(1-a[...,None]))/np.maximum(a[...,None],.08),im).clip(0,255);T=Image.fromarray(np.dstack([c,a*255]).astype(np.uint8))
N='aco areia vidro caulim porcelana algodao tecido roupamd ouro moeda enxofre salitre polvora mel hidromel alavanca alambique estrada mercado torre'.split()
o=Image.open(S).convert('RGBA').crop((0,0,1024,1408));I=Image.new('RGBA',(1024,1408+384));I.paste(o,(0,0));W=im.shape[1];P={}
for i,nm in enumerate(N):
    z=T.crop((i%5*W//5,i//5*W//4,(i%5+1)*W//5,(i//5+1)*W//4));z=z.crop(z.getchannel('A').point(lambda v:255*(v>90)).getbbox());z.thumbnail((120,120),Image.LANCZOS);k=i+4;x,y=k%8,10+k//8;I.paste(z,(x*128+(128-z.width)//2,y*128+(128-z.height)//2));P[nm]=[x,y]
I.save(S,quality=92,method=6);print(I.size,json.dumps(P));Image.alpha_composite(Image.new('RGBA',I.size,'#33281e'),I).crop((0,1152,1024,1792)).convert('RGB').save('/tmp/ico.png')
