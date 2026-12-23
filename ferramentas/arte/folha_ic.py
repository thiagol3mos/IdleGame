from icones2 import *
import json
ims={}
for k,f in F2.items():
    if k=='frutas':continue
    im,d=novo();f(d);ims[k]=pessoas.fim(im)
c=cv2.imread('/home/claude/nb/casa.png',-1).astype(np.float32);c[...,3]/=255;ys,xs=np.where(c[...,3]>.3);c=c[ys.min():ys.max(),xs.min():xs.max()]
def enc(a):
    h,w=a.shape[:2];z=np.zeros((32,32,4),np.float32);f=32/max(h,w);r=cv2.resize(a.astype(np.float32),(int(w*f),int(h*f)),interpolation=cv2.INTER_AREA);z[32-r.shape[0]:,(32-r.shape[1])//2:(32-r.shape[1])//2+r.shape[1]]=r;return z
ims['casa']=enc(c);c2=c.copy();c2[...,:3]*=np.array([1.0,.86,.8]);ims['casa2']=enc(c2);b=pessoas.batedores(4,None);ims['batedores']=enc(b);ims['gente']=enc(pessoas.batedores(1,None))
ks=list(ims);n=8;M=np.zeros((-(-len(ks)//n)*32,n*32,4),np.float32)
for i,k in enumerate(ks):M[i//n*32:i//n*32+32,i%n*32:i%n*32+32]=ims[k]
a=np.dstack([M[...,2::-1].clip(0,255),M[...,3:].clip(0,1)*255]).astype(np.uint8);from PIL import Image
Image.fromarray(a,'RGBA').save(OUT+'icones.png',optimize=True)
json.dump(ks,open('/home/claude/idle/icones.json','w'));print(len(ks),ks)
v=(M[...,:3]*M[...,3:]+np.array([28,40,50.])*(1-M[...,3:])).clip(0,255).astype(np.uint8);cv2.imwrite('v.png',cv2.resize(v,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST))
