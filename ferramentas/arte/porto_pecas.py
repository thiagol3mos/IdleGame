# porto e mar: folhas 101452c2430e63bf (porto, píer, barcos) e e8668a0f506cd0c0 (ilha, naufrágio, cardume)
import cv2,numpy as np
from PIL import Image
def corta(f,L):
    im=cv2.imread(f'Gemini_Generated_Image_{f}.jpeg').astype(np.float32);bg=cv2.GaussianBlur(cv2.medianBlur(im.astype(np.uint8),5),(0,0),1).astype(np.float32)*0+np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2)
    m=((d>30)&((im[...,2]>im[...,0]-8)|(d>60))).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((2,2)));m=cv2.morphologyEx(m,3,np.ones((4,4)));n,l,q,ce=cv2.connectedComponentsWithStats(m,connectivity=8)
    for k,c,r,e in L:
        ks=[j for j in range(1,n)if abs(ce[j][0]-(341+683*c))<335 and abs(ce[j][1]-(341+683*r))<335 and q[j,4]>140];a=np.isin(l,ks).astype(np.uint8);nn,ll,qq,_=cv2.connectedComponentsWithStats(1-a,connectivity=4);a|=np.isin(ll,[j for j in range(1,nn)if qq[j,4]<350]).astype(np.uint8)
        ys,xs=np.where(a);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;al=cv2.GaussianBlur(a[y0:y1,x0:x1].astype(np.float32),(0,0),.8);p=im[y0:y1,x0:x1,::-1];z=cv2.resize(np.dstack([p*al[...,None],al]),None,fx=e,fy=e,interpolation=cv2.INTER_AREA);b=z[...,3:];Image.fromarray(np.dstack([z[...,:3]/np.maximum(b,1e-3),b*255]).clip(0,255).astype(np.uint8)).save(f'site/assets/{k}.webp',quality=93);print(k,z.shape[1],z.shape[0])
corta('101452c2430e63bf',[('por1',0,0,.25),('por2',1,0,.24),('pier',2,0,.24)]+[(f'b{t}{s}',i,1+j,.21) for i,t in enumerate(['pesca','carga','olheiro']) for j,s in enumerate(['f','t'])])
corta('e8668a0f506cd0c0',[('ilha',0,0,.42),('naufragio',1,1,.25),('peixe1',0,2,.2),('peixe2',1,2,.2),('peixe3',2,2,.2)])
