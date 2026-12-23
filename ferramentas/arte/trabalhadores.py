# trabalhadores: 5 folhas do Gemini, 4 linhas x 4 quadros cada -> site/assets/trabalho.webp (20 linhas)
import cv2,numpy as np
from PIL import Image
HC,WC,ESC=84,104,.155
def limpa(f):
    im=cv2.imread(f'Gemini_Generated_Image_{f}.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2);lum=im.mean(-1)
    m=((d>24)&((im[...,2]>im[...,0]+4)|(lum>62)|(im[...,1]>im[...,0]+14))).astype(np.uint8);m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=8);m=np.isin(l,[i for i in range(1,n)if q[i,4]>260]).astype(np.uint8)
    n,l,q,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);m|=np.isin(l,[i for i in range(1,n)if q[i,4]<200]).astype(np.uint8);return np.dstack([im[...,::-1],m*255.])
def red(p,f):
    a=p[...,3:]/255;z=cv2.resize(np.dstack([p[...,:3]*a,a]).astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA);b=z[...,3:];return np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),(b*255*1.15).clip(0,255)]).astype(np.uint8)
O=np.zeros((HC*20,WC*4,4),np.uint8);R=0
for f in('f93568b8d78513a0','b77627e019d02c4d','a56361381d73e26d','9c22f70c81b53448','38d3e7371d502f0e'):
    F=limpa(f);n,l,q,_=cv2.connectedComponentsWithStats((F[...,3]>0).astype(np.uint8),connectivity=8)
    cel={}
    for i in range(1,n):
        cx,cy=q[i,0]+q[i,2]/2,q[i,1]+q[i,3]/2;cel.setdefault((min(3,int(cy//512)),min(3,int(cx//512))),[]).append(i)
    for r in range(4):
        grandes=[max(cel[(r,c)],key=lambda i:q[i,4]) for c in range(4)]
        for c in range(4):
            g=grandes[c];ks=cel[(r,c)];m=np.isin(l,ks);x0,x1=max(0,c*512-90),min(2048,c*512+602);p=F[:,x0:x1].copy();mm=m[:,x0:x1];p[...,3]*=mm
            yb=q[g,1]+q[g,3];
            pe=(l[yb-70:yb-8,x0:x1]==g);xs=np.where(pe.any(0))[0];ax=xs.min()+62
            if f=='b77627e019d02c4d' and r==1: # pá de madeira, não de metal
                a=p[...,:3];s=a.max(-1)-a.min(-1);cz=(s<48)&(a.mean(-1)>62);L=a.mean(-1,keepdims=True);p[...,:3]=np.where(cz[...,None],L*np.array([1.12,.80,.52]),a)
            y0=np.where(mm.any(1))[0].min();z=red(p[y0:yb],ESC);h=min(HC-1,z.shape[0]);z=z[-h:];cx=int(ax*ESC);X=WC//2-cx;a0=max(0,X);b0=max(0,-X);w=min(z.shape[1]-b0,WC-a0)
            O[R*HC+HC-1-h:R*HC+HC-1,c*WC+a0:c*WC+a0+w]=z[:,b0:b0+w]
        R+=1
Image.fromarray(O).save('site/assets/trabalho.webp',quality=94)
b=np.full(O.shape[:2]+(3,),(130,145,59.));a=O[...,3:]/255;V=(O[...,:3]*a+b*(1-a)).astype(np.uint8);V=np.hstack([V[:HC*4],V[HC*4:HC*8],V[HC*8:HC*12],V[HC*12:HC*16],V[HC*16:]]);Image.fromarray(V).save('b.png')
