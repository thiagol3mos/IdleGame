# ícones dos avisos (folha aeaa777030df0ed6, 3x3) -> linhas 7 e 8 de icones.webp
import cv2,numpy as np
from PIL import Image
N=[('doente',5,6),('lobo',6,6),('frio',7,6),('parado',0,7),('cheio',1,7),('luto',2,7),('semcomida',3,7),('semagua',4,7),('obra',5,7)]
O=Image.new('RGBA',(1024,1024));O.paste(Image.open('site/assets/icones.webp').convert('RGBA').crop((0,0,1024,896)),(0,0))
im=cv2.imread('Gemini_Generated_Image_aeaa777030df0ed6.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2);m=(d>24).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((2,2)));m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,ce=cv2.connectedComponentsWithStats(m,connectivity=8)
for i,(k,px,py) in enumerate(N):
    r,c=divmod(i,3);cx,cy=341+683*c,[390,1040,1690][r];ks=[j for j in range(1,n)if abs(ce[j][0]-cx)<330 and abs(ce[j][1]-cy)<325 and q[j,4]>200];a=np.isin(l,ks).astype(np.uint8);nn,ll,qq,_=cv2.connectedComponentsWithStats(1-a,connectivity=4);a|=np.isin(ll,[j for j in range(1,nn)if qq[j,4]<(500 if k in('obra','luto','frio')else 3000)]).astype(np.uint8)
    ys,xs=np.where(a);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;al=cv2.GaussianBlur(a[y0:y1,x0:x1].astype(np.float32),(0,0),.8)
    if k=='luto':
        g=np.clip((d[y0:y1,x0:x1]-20)/70,0,1);al[:int((y1-y0)*.55),int((x1-x0)*.55):]=np.minimum(al,g)[:int((y1-y0)*.55),int((x1-x0)*.55):]
    p=im[y0:y1,x0:x1,::-1];w,h=x1-x0,y1-y0;e=min(122/w,122/h);z=cv2.resize(np.dstack([p*al[...,None],al]),(round(w*e),round(h*e)),interpolation=cv2.INTER_AREA);b=z[...,3:];z=Image.fromarray(np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),b*255]).clip(0,255).astype(np.uint8));O.paste(z,(px*128+(128-z.width)//2,py*128+(128-z.height)//2))
O.save('site/assets/icones.webp',quality=92)
s=open('site/js/icones.js').read()
if '"doente"' not in s:s=s.replace('"barco":[4,6]','"barco":[4,6],'+','.join(f'"{k}":[{x},{y}]' for k,x,y in N));open('site/js/icones.js','w').write(s)
