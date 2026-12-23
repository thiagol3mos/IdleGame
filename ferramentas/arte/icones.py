# ícones: 2 folhas 5x5 do Gemini -> site/assets/icones.webp (8 colunas x 7 linhas, 128 px), na ordem de js/icones.js
import cv2,numpy as np,re,json
from PIL import Image
A='fruta agua madeira fibras pedra sementes peixe carne graos couro ossos argila ervas juncos aguaimp minerio fogo corda tocha vara cesto cesto2 balde muda canoa'.split()
B='machado tabua lasca lanca arco forno pedraerguida enxada roupa lapide ceramica farinha pao peixeassado carneassada frutaseca aguaboa infusao remedio suco cobre casa casa2 batedores gente'.split()
POS=json.loads(re.search(r'POS=(\{.*?\});',open('site/js/icones.js').read()).group(1));T=128;O=Image.new('RGBA',(8*T,7*T))
for f,N in(('997501201e8bec4e',A),('5047a9ee13942f30',B)):
    im=cv2.imread(f'Gemini_Generated_Image_{f}.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2)
    m=(d>20).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((2,2)));m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,ce=cv2.connectedComponentsWithStats(m,connectivity=8)
    for i,k in enumerate(N):
        r,c=divmod(i,5);cx,cy=[270,646,1024,1400,1778][c],[280,650,1030,1400,1780][r];ks=[j for j in range(1,n)if abs(ce[j][0]-cx)<188 and abs(ce[j][1]-cy)<186 and q[j,4]>60];a=np.isin(l,ks).astype(np.uint8)
        nn,ll,qq,_=cv2.connectedComponentsWithStats(1-a,connectivity=4);a|=np.isin(ll,[j for j in range(1,nn)if qq[j,4]<(60 if k in('vara','arco','fibras','ervas','juncos','graos','frutaseca')else 700)]).astype(np.uint8)
        ys,xs=np.where(a);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;p=im[y0:y1,x0:x1,::-1].copy();al=cv2.GaussianBlur(a[y0:y1,x0:x1].astype(np.float32),(0,0),.8)
        if k in('fogo','tocha'): # brilho em volta do fogo vira transparência
            al=np.minimum(al,np.clip((d[y0:y1,x0:x1]-14)/70,0,1))
        s=p.max(-1)-p.min(-1);lu=p.mean(-1)
        if k in('balde','vara'):  # nada de metal na Idade da Pedra
            g=(s<30)&(lu>58)&(lu<215);p=np.where(g[...,None],lu[...,None]*np.array([1.12,.86,.58]),p)
        if k=='carneassada':      # carne assada, não crua
            g=(p[...,0]>p[...,1]*1.35)&(p[...,0]>70);osso=np.arange(p.shape[1])[None]>p.shape[1]*2;p=np.where(g[...,None],np.stack([p[...,0]*.68,p[...,0]*.36,p[...,0]*.17],-1),p);h=(s<75)&(lu>150)&(np.arange(p.shape[0])[:,None]>p.shape[0]*.45);p=np.where(h[...,None],lu[...,None]*np.array([.92,.66,.40]),p)
        w,h=x1-x0,y1-y0;e=min(120/w,120/h);z=cv2.resize(np.dstack([p*al[...,None],al]).astype(np.float32),(max(1,round(w*e)),max(1,round(h*e))),interpolation=cv2.INTER_AREA);b=z[...,3:];z=np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),b*255]).clip(0,255).astype(np.uint8)
        q2=Image.fromarray(z,'RGBA');px,py=POS[k];O.paste(q2,(px*T+(T-q2.width)//2,py*T+(T-q2.height)//2))
O.save('site/assets/icones.webp',quality=92);V=Image.new('RGB',O.size,(38,28,20));V.paste(O,(0,0),O);V.save('z.png')
