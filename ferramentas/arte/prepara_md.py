# prepara para o jogo: frente da pesca (o que fica por cima do rio), fumaça branca que sobrou do recorte e pedras da estrada (textura que emenda)
import numpy as np,cv2
from PIL import Image
A='/home/claude/idle/anim/site_cores/assets/'
d0=np.asarray(Image.open(A+'oB12_d.png').convert('RGB')).copy();xx=np.arange(342)[None];yy=np.arange(394)[:,None]
for sf in('','2'):
    a=np.asarray(Image.open(A+f'md/pesca{sf}.webp').convert('RGBA')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2]
    M=((r>g-2)&(r>b+4)&(a[...,3]>120)|((a[...,:3].max(2)<70)&(a[...,3]>120))|((abs(r-b)<34)&(b>g)&(yy<205)&(a[...,3]>120)&(xx>90)&(xx<250))).astype(np.uint8);M[(np.broadcast_to(yy,M.shape)>296)|(np.broadcast_to(xx,M.shape)<48)|(np.broadcast_to(xx,M.shape)>300)]=0
    M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((3,3)));nn,l,st,_=cv2.connectedComponentsWithStats(M);M=((l>0)&(st[l,4]>120)).astype(np.uint8);nn,l,st,_=cv2.connectedComponentsWithStats(1-M,connectivity=4);M=((M>0)|((l>0)&(st[l,4]<400))).astype(np.uint8)
    d=d0.copy();d[...,1]=M*255;Image.fromarray(d).save(A+f'md/pesca{sf}_d.png')
for n in('olaria','olaria2','padaria2','vidraria2','enxofre2','argila2'):
    im=np.asarray(Image.open(A+f'md/{n}.webp').convert('RGBA')).copy();c=im[...,:3].astype(int);m=((c.min(2)>205)&(c.max(2)-c.min(2)<22)&(im[...,3]>90)&(yy<215)).astype(np.uint8);q,l,st,ce=cv2.connectedComponentsWithStats(m,connectivity=8);t=0
    for i in range(1,q):
        if st[i,4]<60:continue
        z=cv2.dilate((l==i).astype(np.uint8),np.ones((5,5)))>0;z&=(c.min(2)>120)&(c.max(2)-c.min(2)<40);k=cv2.GaussianBlur((l==i).astype(np.float32),(0,0),1.6);im[z,:3]=[196,191,182];im[...,3]=np.where(z,np.minimum(im[...,3],(k*150).astype(np.uint8)),im[...,3]);t+=1
    print(n,t);Image.fromarray(im).save(A+f'md/{n}.webp',quality=90,method=6)
rng=np.random.default_rng(4);N=512;gx,gy=46,68;P=[((x+.5*(y%2)+.5+rng.uniform(-.27,.27))*N/gx,(y+.5+rng.uniform(-.24,.24))*N/gy) for y in range(gy) for x in range(gx)]
Y,X=np.mgrid[0:N,0:N].astype(np.float32);b1=np.full((N,N),1e9,np.float32);b2=b1.copy();ID=np.zeros((N,N),int)
for i,(px,py) in enumerate(P):
    dx=np.abs(X-px);dx=np.minimum(dx,N-dx);dy=np.abs(Y-py);dy=np.minimum(dy,N-dy)*1.45;q=np.sqrt(dx*dx+dy*dy);m=q<b1;b2=np.where(m,b1,np.minimum(b2,q));ID[m]=i;b1=np.where(m,q,b1)
tom=rng.uniform(.82,1.12,len(P))[ID];f=np.clip((b2-b1)/1.9,0,1)[...,None];T=np.array([158,150,136])*tom[...,None]*(1.1-.03*np.clip(b1,0,8))[...,None];J=T*.45+np.array([84,74,58])*.55
Image.fromarray(np.clip(J*(1-f)+T*f,0,255).astype(np.uint8)).save(A+'t_calcada.webp',quality=90)
