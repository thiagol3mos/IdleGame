# peças do moinho (folha 71435661db0dd3e0): casas da roda, rodas e pás
import cv2,numpy as np
from PIL import Image
im=cv2.imread('Gemini_Generated_Image_71435661db0dd3e0.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2)
m=(d>22).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((2,2)));m=cv2.morphologyEx(m,3,np.ones((3,3)));n,l,q,ce=cv2.connectedComponentsWithStats(m,connectivity=8)
for k,c,r,e,centro in(('agua1',0,0,.26,None),('agua2',1,0,.26,None),('roda1',0,1,.25,(342,1028)),('roda2',1,1,.25,(1024,1028)),('pas1',0,2,.25,(342,1710)),('pas2',1,2,.25,(1024,1710))):
    ks=[j for j in range(1,n)if abs(ce[j][0]-(341+683*c))<330 and abs(ce[j][1]-(341+683*r))<335 and q[j,4]>150];a=np.isin(l,ks).astype(np.uint8)
    if not centro:
        nn,ll,qq,_=cv2.connectedComponentsWithStats(1-a,connectivity=4);a|=np.isin(ll,[j for j in range(1,nn)if qq[j,4]<900]).astype(np.uint8)
    ys,xs=np.where(a);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    if centro:R=max(centro[0]-x0,x1-centro[0],centro[1]-y0,y1-centro[1])+2;x0,x1,y0,y1=centro[0]-R,centro[0]+R,centro[1]-R,centro[1]+R
    p=im[y0:y1,x0:x1,::-1];al=cv2.GaussianBlur(a[y0:y1,x0:x1].astype(np.float32),(0,0),.8);z=cv2.resize(np.dstack([p*al[...,None],al]),None,fx=e,fy=e,interpolation=cv2.INTER_AREA);b=z[...,3:];Image.fromarray(np.dstack([(z[...,:3]/np.maximum(b,1e-3)),b*255]).clip(0,255).astype(np.uint8)).save(f'site/assets/{k}.webp',quality=94);print(k,z.shape,(x0,y0))
