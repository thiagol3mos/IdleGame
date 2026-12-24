# pele e manto de lobo -> últimas duas casas de icones.webp
import cv2,numpy as np
from PIL import Image
O=Image.open('site/assets/icones.webp').convert('RGBA')
im=cv2.imread('Gemini_Generated_Image_53aeb57696fb27e8.jpeg').astype(np.float32);H,W=im.shape[:2]
bg=np.median(im[:20].reshape(-1,3),0);mag=np.minimum(im[...,0],im[...,2])-im[...,1]   # quanto é magenta
a=1-np.clip((mag-40)/(170-40),0,1)
for k,x0 in(('pele',0),('manto',W//2)):
    A=a[:,x0:x0+W//2];I=im[:,x0:x0+W//2].copy();n,l,q,_=cv2.connectedComponentsWithStats((A>.5).astype(np.uint8));A=A*(l==1+np.argmax(q[1:,4])).astype(np.float32) if n>1 else A
    A=np.where(cv2.dilate((A>.5).astype(np.uint8),np.ones((3,3)))>0,A,0)
    m=np.minimum(I[...,0],I[...,2])-I[...,1];ex=np.clip(m,0,None);borda=cv2.dilate((A<.95).astype(np.uint8),np.ones((7,7)))>0
    for c in(0,2):I[...,c]=np.where(borda,I[...,c]-ex,I[...,c])
    ys,xs=np.where(A>.5);y0,y1,xa,xb=ys.min(),ys.max()+1,xs.min(),xs.max()+1;p=I[y0:y1,xa:xb,::-1];al=A[y0:y1,xa:xb,None];w,h=xb-xa,y1-y0;e=min(122/w,122/h)
    z=cv2.resize(np.dstack([p*al,al]),(round(w*e),round(h*e)),interpolation=cv2.INTER_AREA);b=z[...,3:];z=Image.fromarray(np.dstack([z[...,:3]/np.maximum(b,1e-3),b*255]).clip(0,255).astype(np.uint8))
    px={'pele':6,'manto':7}[k];O.paste(Image.new('RGBA',(128,128)),(px*128,896));O.paste(z,(px*128+(128-z.width)//2,896+(128-z.height)//2))
O.save('site/assets/icones.webp',quality=92)
s=open('site/js/icones.js').read()
if '"pele"' not in s:s=s.replace('"obra":[5,7]','"obra":[5,7],"pele":[6,7],"manto":[7,7]');open('site/js/icones.js','w').write(s)
t=Image.new('RGB',(560,128),'#33271d');[t.paste(O.crop((c*128,896,c*128+128,1024)),(i*130,0),O.crop((c*128,896,c*128+128,1024))) for i,c in enumerate((6,7))]
for i,c in enumerate((6,7)):
    q=O.crop((c*128,896,c*128+128,1024)).resize((40,40),1);t.paste(q,(300+i*60,40),q)
t.resize((1120,256),0).save('z.png')
