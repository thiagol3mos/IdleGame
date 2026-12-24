# construções novas (folha 69d072854bf9d33e), nas mesmas medidas das outras
import cv2,numpy as np
from PIL import Image
AX,AY=155,205;im=cv2.resize(cv2.imread('Gemini_Generated_Image_69d072854bf9d33e.jpeg'),(1024,1024),interpolation=cv2.INTER_AREA)
bg=np.median(im[:6].reshape(-1,3),0);P=cv2.copyMakeBorder(im,80,20,20,20,cv2.BORDER_CONSTANT,value=bg.tolist())
gr=np.array(Image.open('site/assets/planicie1.webp').convert('RGBA')).astype(float);yy,xx=np.mgrid[:357,:311]
def hexd(x,y):
    a=abs(y-AY);z=np.where(a<=52,a/52*.5,.5+(a-52)/64*.5);X=abs(x-AX)/146*.8660254;return np.maximum(X,X*.5+z*.8660254)
h=hexd(xx,yy);borda=np.clip((h-.79)/.05,0,1)
for i,n in enumerate(['ocaverna2b','ocaverna2','ocaverna2c','poco1','poco1b','poco1c','poco2','poco2b','poco2c']):
    r,c=divmod(i,3);cx=[170,511,852][c]+20;cy=[329,659,991][r]+80-147;Q=P[cy-AY:cy+152,cx-AX:cx+AX+1].astype(float);d=np.linalg.norm(Q-bg,axis=2);a=np.clip((cv2.GaussianBlur(d,(0,0),.5)-22)/22,0,1)
    m=np.zeros(a.shape,np.uint8);cv2.fillPoly(m,[np.array([[AX,AY-109],[AX+144,AY-46],[AX+144,AY+84],[AX,AY+146],[AX-144,AY+84],[AX-144,AY-46]])],1);a=np.where(m>0,1,a);a=np.where(yy>AY+147.5-np.abs(xx-AX)*.436,0,a)
    k,l,q,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8));g=1+int(np.argmax(q[1:,4]));a=np.where((l==g)|(l==0),a,0)
    # fora do hexagono, grama e borda vem da planicie do jogo; objetos altos ficam
    R=Q[...,::-1];verde=(R[...,1]>R[...,0])&(R[...,2]<R[...,1]*.62)&(R[...,1]>95);w=borda*np.where((yy<AY-20)&(~verde|(n in('oA12','oA22','oA32')))&(a>.5),0,1);w=cv2.GaussianBlur(w.astype(np.float32),(0,0),1)[...,None]
    o=np.dstack([R,a*255]);o=o*(1-w)+gr*w if n not in() else o;o[...,3]=np.where(yy<AY,np.maximum(o[...,3],np.where((a>.5),255*a,0)),o[...,3]);Image.fromarray(o.clip(0,255).astype(np.uint8)).save(f'tmp/{n}.webp',quality=90)
