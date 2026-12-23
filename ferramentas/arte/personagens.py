# recorta a folha de personagens do Gemini (4202c5c989713ec5)
import cv2,numpy as np,json,sys
from PIL import Image
im=cv2.imread(sys.argv[1]).astype(float);R=sys.argv[2];bg=np.median(im[:20].reshape(-1,3),0)
d=np.linalg.norm(im-bg,axis=2);m=(d>30).astype(np.uint8);m=cv2.morphologyEx(m,3,np.ones((3,3)))
n,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=8);m=np.isin(l,[i for i in range(1,n) if q[i,4]>14])
# buracos fechados do corpo ficam opacos quando escuros e pequenos
inv=(~m).astype(np.uint8);n,l,q,_=cv2.connectedComponentsWithStats(inv,connectivity=4);m|=np.isin(l,[i for i in range(1,n) if q[i,4]<60])
a=np.clip((cv2.GaussianBlur(m.astype(np.float32),(0,0),.7)-.3)/.45,0,1)
F=np.dstack([im[...,::-1],a*255])
def rec(x0,y0,x1,y1,lim=None):
    p=F[y0:y1,x0:x1].copy()
    if lim is not None:lim(p,x0,y0)
    ys,xs=np.where(p[...,3]>90);return p[ys.min():ys.max()+1,xs.min():xs.max()+1]
def red(p,f):
    al=p[...,3:]/255;z=cv2.resize(np.dstack([p[...,:3]*al,al]).astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA);b=z[...,3:];return np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),b*255]).astype(np.uint8)
S=lambda n,p,f:Image.fromarray(red(p,f),'RGBA').save(R+n+'.webp',quality=94)
c=lambda i,j:(i*341+4,j*341+4,i*341+340,j*341+340)
def so(p,x0,y0):
    yy,xx=np.mgrid[:p.shape[0],:p.shape[1]];xx=xx+x0;yy=yy+y0;p[...,3]*=~((xx>188)|((xx>163)&(yy>184))|((xx>157)&(yy<153)))
S('lobos1',rec(*c(0,0),so),.42)
for i in(0,1,2):S('lobos%d'%(i+2),rec(*c(i,0)),.42)
for n,i,j in(('nada',0,1),('machado',1,1),('lanca',2,1),('arco',0,2)):S('bat4_'+n,rec(*c(i,j)),.40)
S('bat1_nada',rec(70,440,134,600),.40)
for n,i in(('cemiterio',1),('monumento',2)):
    q=Image.fromarray(red(rec(*c(i,2)),.60),'RGBA');b=Image.open(R+'planicie1.webp').convert('RGBA');b.alpha_composite(q,(155-q.width//2,205+(62 if n=='cemiterio' else 70)-q.height));b.save(R+n+'.webp',quality=90)
ks=json.load(open('/home/claude/idle/icones.json'));I=Image.open(R+'icones.png').convert('RGBA')
for k,p in(('batedores',rec(*c(0,1))),('gente',rec(70,440,134,600))):
    f=32/max(p.shape[:2]);q=Image.fromarray(red(p,f),'RGBA');z=Image.new('RGBA',(32,32));z.paste(q,((32-q.width)//2,32-q.height));i=ks.index(k);I.paste(z,(i%8*32,i//8*32))
# lapide sem cruz
i=ks.index('lapide');P=I.load();ox,oy=i%8*32,i//8*32
for y in range(9,23):
    for x in range(10,23):
        r=P[ox+x,oy+y]
        if r[3]>200 and r[0]<128 and r[2]>90:P[ox+x,oy+y]=(158,163,163,255)
for x in range(12,20):P[ox+x,oy+13]=P[ox+x,oy+17]=(112,118,122,255)
I.save(R+'icones.png',optimize=True)
