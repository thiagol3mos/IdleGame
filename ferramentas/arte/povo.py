# trabalhadores com roupa medieval: mesma grade de assets/trabalho.webp (104x84, 4 quadros por linha)
import cv2,numpy as np
from PIL import Image
D='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_';S='/home/claude/idle/anim/site_cores/assets/';CW,CH=104,84
o=Image.open(S+'trabalho.webp').convert('RGBA');O=np.asarray(o).astype(np.float32);R=np.zeros((CH*35,CW*4,4),np.uint8)
def solta(f,furo=0):
    im=np.asarray(Image.open(D+f+'.jpeg').convert('RGB')).astype(np.float32);d=255-im.min(2);m=(d>26).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(1-m,connectivity=4)
    b=l==l[2,2];n2,l2,s2,_=cv2.connectedComponentsWithStats((~b).astype(np.uint8));cheio=(~b)&~(s2[:,4]<14)[l2]
    if furo:
        w=(im.min(2)>=228).astype(np.uint8);q,ql,qs,_=cv2.connectedComponentsWithStats(w,connectivity=4);md=np.bincount(ql.ravel(),im.min(2).ravel())/np.maximum(qs[:,4],1);cheio&=~((ql>0)&(qs[ql,4]>furo)&(md[ql]>243))
    a=np.where(cheio,1.,np.clip((d-6)/40,0,1)*(cv2.dilate(cheio.astype(np.uint8),np.ones((3,3)))));c=np.where(a[...,None]>.05,(im-255*(1-a[...,None]))/np.maximum(a[...,None],.05),im).clip(0,255);return np.dstack([c*a[...,None],a*255]).astype(np.float32)
def caixa(a):ys,xs=np.nonzero(a>90);return xs.min(),xs.max()+1,ys.min(),ys.max()+1
def poe(T,r,q,x0,y0,cw,es):
    z=T[int(y0):int(y0+cw),int(x0):int(x0+cw)];ref=O[r*CH:(r+1)*CH,q*CW:(q+1)*CW,3];z=cv2.resize(z,None,fx=1/es,fy=1/es,interpolation=cv2.INTER_AREA);a=z[...,3];_,_,_,Y1=caixa(a);_,_,_,y1r=caixa(ref)
    pe=lambda A,yb:np.nonzero((A[max(0,yb-14):yb]>90).any(0))[0].mean()
    dx=int(round(pe(ref,y1r)-pe(a,Y1)));dy=y1r-Y1;cel=np.zeros((CH,CW,4),np.float32);h,w=a.shape
    sx0,sx1=max(0,-dx),min(w,CW-dx);sy0,sy1=max(0,-dy),min(h,CH-dy);cel[sy0+dy:sy1+dy,sx0+dx:sx1+dx]=z[sy0:sy1,sx0:sx1]
    al=cel[...,3:]/255;cel[...,:3]=np.where(al>.02,cel[...,:3]/np.maximum(al,.02),0);R[r*CH:(r+1)*CH,q*CW:(q+1)*CW]=cel.clip(0,255).astype(np.uint8)
for f,b in(('1a8e5c3a7f359423',0),('8b5fe2c3631b42fd',16)):
    T=solta(f);e=T.shape[0]/1920
    for i in range(16):
        for q in range(4):poe(T,b+i,q,((i%2)*4+q)*240*e,(i//2)*240*e,240*e,2*e)
T=solta('86cefbe4825ebacd',250);e=T.shape[0]/1920
for i in range(3):
    for q in range(4):poe(T,32+i,q,q*480*e,i*480*e,480*e,4*e)
R[17*CH:18*CH,3*CW:4*CW]=R[17*CH:18*CH,1*CW:2*CW]     # a padeira virava homem no 4º quadro
Image.fromarray(R).save(S+'trabalhomd.webp',quality=92,method=6)
Z=Image.new('RGB',(416*4,84*18),'#7f9a45');im=Image.fromarray(R)
for r in range(35):
    a=o.crop((0,r*CH,416,(r+1)*CH));b=im.crop((0,r*CH,416,(r+1)*CH));x=(r//18)*832;y=r%18*84;Z.paste(a,(x,y),a);Z.paste(b,(x+416,y),b)
Z.save('/tmp/povo.png')
