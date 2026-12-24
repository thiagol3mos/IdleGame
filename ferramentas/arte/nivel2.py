import cv2,numpy as np,shutil
from PIL import Image
AX,AY=155,205;yy,xx=np.mgrid[:357,:311];X,Y=xx-AX,yy-AY
le=lambda p:np.array(Image.open(p).convert('RGBA'))
for n in['oA22','oB12','oA12','oB22','oA32','obarreiro2','ic32','opantano2','omontanha2','ocaverna2','poco1','poco2']:shutil.copy(f'tmp/{n}.webp','site/assets/')
# lago nível 2: canal vermelho = distância da água; verde = o que o rio não pode cobrir
q=le('tmp/oB12.webp').astype(int);r,g,b,a=[q[...,i] for i in range(4)]
az=((b-r>28)&(b>75)&(a>200)&(Y>-75)&(Y<85)).astype(np.uint8);az=cv2.morphologyEx(az,3,np.ones((9,9)));k,l,s,_=cv2.connectedComponentsWithStats(az);az=np.isin(l,[i for i in range(1,k)if s[i,4]>250]).astype(np.uint8)
hull=cv2.convexHull(cv2.findNonZero(az));H=np.zeros_like(az);cv2.fillPoly(H,[hull],1)
wl=cv2.distanceTransform(1-az,2,5)-cv2.distanceTransform(az,2,5)
m=(b<r+22)&(r>g-5)&(a>200)&((H>0)|((Y<-20)&(X>-75)&(X<115)&(Y>-125)));m=cv2.morphologyEx(m.astype(np.uint8),3,np.ones((5,5)));k,l,s,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,[i for i in range(1,k)if s[i,4]>120]).astype(np.uint8)
varal=(X>66)&(X<132)&(Y>-68)&(Y<4)&(((r>115)&(abs(r-b)<70))|((b<r+22)&(r>g-5)));junco=(X>-92)&(X<-48)&(Y>12)&(Y<58)&(((g>b+6)&(az>0))|((b<r)&(r>g-5)&(Y<42)));m=np.maximum(m,cv2.morphologyEx((varal|junco).astype(np.uint8),3,np.ones((2,2))))
D=np.dstack([np.clip(wl+128,0,255),m*255,m*0]).astype(np.uint8);Image.fromarray(D).save('site/assets/oB12_d.png')
# plantação irrigada nível 2: celeiro e espantalho da outra, atrás e na frente
f=le('tmp/ic32.webp');R,G,B=[f[...,i].astype(int) for i in range(3)]
c=np.zeros(az.shape,np.uint8);cv2.fillPoly(c,[np.array([[-45,-50],[-42,-92],[-14,-112],[8,-145],[16,-145],[42,-92],[44,-60],[34,-24],[12,-30],[-30,-20]])+[AX,AY]],1)
gra=(G>R)&(B<G*.75);c=((c>0)&~gra&(f[...,3]>150)).astype(np.uint8);k,l,s,_=cv2.connectedComponentsWithStats(c);c=(l==1+int(np.argmax(s[1:,4]))).astype(np.uint8);c=cv2.morphologyEx(c,3,np.ones((3,3)));al=cv2.GaussianBlur(c.astype(np.float32),(0,0),.5)[...,None]
for i in range(1,7):
    t=le(f'site/assets/irr{i}.webp').astype(np.float32);S=np.roll(f.astype(np.float32),(-8,-4),(0,1));A=np.roll(al,(-8,-4),(0,1));t[...,:3]=t[...,:3]*(1-A)+S[...,:3]*A;t[...,3]=np.maximum(t[...,3],A[...,0]*255);Image.fromarray(t.clip(0,255).astype(np.uint8)).save(f'site/assets/irr{i}b.webp',quality=90)
