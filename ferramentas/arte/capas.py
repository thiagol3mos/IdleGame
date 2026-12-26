# batedores com manto de lobo (cinza) e do lobo alfa: mesmos quadros de andar.webp, célula de 72 x 76
import cv2,numpy as np
from PIL import Image
P='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_%s.jpeg';Hc,Wc,esc=76,72,.155;L=[[0,1,2,3],[0,1,0,1],[0,1,2,3],[0,1,2,3]]
def red(p,f):
    a=p[...,3:]/255;z=cv2.resize(np.dstack([p[...,:3]*a,a]).astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA);b=z[...,3:];return np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),b*255]).astype(np.uint8)
def corta(f,nome,lim):
    im=cv2.imread(P%f);im=cv2.resize(im,(2048,2048)) if im.shape[0]!=2048 else im;im=im.astype(np.float32);O=np.zeros((Hc*4,Wc*4,4),np.uint8)
    orig=cv2.imread('Gemini_Generated_Image_61852a0c2f710d69.jpeg').astype(np.float32);bg0=np.median(orig[:30].reshape(-1,3),0)
    for r in range(4):
        for c,k in enumerate(L[r]):
            y,x=r*512,k*512;p=im[y:y+512,x:x+512];bg=np.median(np.concatenate([p[:,:12].reshape(-1,3),p[:,-12:].reshape(-1,3)]),0);d=np.linalg.norm(p-bg,axis=2);m=d>lim
            # pé: a sombra azulada do chão sai; o corpo é quente ou claro
            quente=(p[...,2]>p[...,0]+4)|(p.mean(2)>62);ys=np.where((quente&(d>22)).sum(1)>8)[0];pe=ys.max();Y=np.arange(512)[:,None];m&=(Y<pe-62)|(quente&(d>22));m&=Y<=pe
            m=cv2.morphologyEx(m.astype(np.uint8),2,np.ones((3,3)));m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,_=cv2.connectedComponentsWithStats(m);m=np.isin(l,[i for i in range(1,n) if q[i,4]>400]).astype(np.uint8);n,l,q,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);m|=np.isin(l,[i for i in range(1,n) if q[i,4]<250]).astype(np.uint8)
            # âncora: centro da cabeça do batedor original, para não tremer ao trocar de quadro
            o=orig[y:y+512,x:x+512];mo=(np.linalg.norm(o-bg0,axis=2)>22)&((o[...,2]>o[...,0]+4)|(o.mean(2)>62));yo,xo=np.where(cv2.morphologyEx(mo.astype(np.uint8),2,np.ones((5,5)))>0);b=yo.max();cx=np.median(xo[(yo>b-395)&(yo<b-330)])
            z=red(np.dstack([p[...,::-1],m*255.])[:pe+1],esc);x0=Wc//2-int(cx*esc);h=min(z.shape[0],Hc-1);z=z[-h:];a0=max(0,x0);b0=max(0,-x0);w=min(z.shape[1]-b0,Wc-a0);O[r*Hc+Hc-1-h:r*Hc+Hc-1,c*Wc+a0:c*Wc+a0+w]=z[:,b0:b0+w]
    Image.fromarray(O).save(f'site/assets/{nome}.webp',quality=94,method=6);return O
A=corta('d3304f9eca6ecc6f','andarm',20);B=corta('718343eecd53ec70','andara',11)
o=Image.new('RGBA',(288*3,304),'#82913b');o.alpha_composite(Image.open('site/assets/andar.webp').convert('RGBA'),(0,30))
for i,z in enumerate((A,B)):o.alpha_composite(Image.fromarray(z),(288*(i+1),0))
o.convert('RGB').resize((288*6,608),0).save('z.png')
