# recorta 5 árvores soltas dos terrenos (macieira vermelha, laranja, pinheiro, bétula, carvalho), com e sem neve, para o crescimento do plantio
import cv2,numpy as np
from PIL import Image
A='/home/claude/idle/anim/site_cores/assets/';W,H,PX,PY=64,92,32,86   # célula e o pé da árvore nela
C=[('pomar1',-66,67,'e',(0,-43,27,25)),('pomar1',66,67,'e',(-1,-43,27,25)),('floresta1',-76,62,'p',None),('floresta1',78,60,'e',(-1,-45,21,28)),('floresta3',83,57,'e',(-6,-47,28,27))]
yy,xx=np.mgrid[:H,:W].astype(np.float32);x=xx-PX;y=yy-PY;S=Image.new('RGBA',(W*5,H*2))
for i,(n,fx,fy,t,q) in enumerate(C):
    for j,p in enumerate(['','neve/']):
        z=np.asarray(Image.open(A+p+n+'.webp').convert('RGBA')).astype(np.float32)[226+fy-PY:226+fy-PY+H,171+fx-PX:171+fx-PX+W]
        r,g,b=z[...,0],z[...,1],z[...,2];lum=z[...,:3].mean(-1)
        copa=((x-q[0])/q[2])**2+((y-q[1])/q[3])**2<1 if t=='e' else (np.abs(x)<(y+80)*.355+1)&(y>-79)&(y<-12)
        if i==4:copa&=x<21
        if i==3:copa&=(x<17)|(y>-48)
        tr=(np.abs(x)<8.5)&(y>-28)&(y<2)
        if j==0:
            ch=np.abs(z[...,:3]-np.array([131,144,60])).max(-1)>26;dentro=(t=='e')&((((x-q[0])/(q[2]*.84))**2+((y-q[1])/(q[3]*.93))**2<1) if t=='e' else copa);m=(copa&ch)|dentro|(tr&((r>g*1.08)|(i==3)&(lum>125)&(np.abs(x)<4)|(lum<48)))
            m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3)));inv=(1-m).astype(np.uint8);l=cv2.connectedComponentsWithStats(inv,connectivity=4)[1];m=(l!=l[0,0]).astype(np.uint8)
            n_,l,s,_=cv2.connectedComponentsWithStats(m);m=(l==1+np.argmax(s[1:,4])).astype(np.float32);a=cv2.GaussianBlur(m,(0,0),.45)
        elif t=='p':m=(copa&(y<-14)&~((lum>215)&(np.abs(x)>(y+80)*.355-3)))|(tr&(r>b*1.05));a=cv2.GaussianBlur(m.astype(np.float32),(0,0),.45)
        else:a=np.clip(((205 if i<3 or i==4 else 190)-lum)/70,0,1)*((copa|tr|(y>-20)&(np.abs(x)<9))&((r>b-6)|(lum<125)));a[y>2]=0;a[y<(-63 if i<4 else -62)]=0;a[(x>18.5)&(i==4)]=0
        if j and i==3:a=np.clip((208-lum)/45,0,1)*(copa|(np.abs(x)<4)&(y>-20))*(y>-62)*(y<2)*(x<16)
        S.paste(Image.fromarray(np.dstack([z[...,:3],a*255]).clip(0,255).astype(np.uint8)),(i*W,j*H))
S.save(A+'arvores.webp',quality=92,method=6)
o=Image.new('RGB',S.size,'#839039');o.paste(S,(0,0),S);o.resize((W*20,H*8),0).save('/tmp/arvs.png')
