# recorta a folha nevada, alinha com o original e devolve o desenho no tamanho do jogo
import sys,cv2,numpy as np
from PIL import Image
from folhas import G,E,lugar
yy,xx=np.mgrid[0:357,0:311];TOPO=yy<205+116-np.abs(xx-155)*.44
def um(folha,i,nome,rel=True):
    im=cv2.imread(f'neve/r_{folha}.jpg')[...,::-1];k=im.shape[0]/2048;x,y=lugar(i);or_=np.asarray(Image.open(f'site/assets/{nome}.webp').convert('RGBA')).astype(np.float32);A=or_[...,3]/255
    m=24;x0,y0=x-m*E,y-m*E;w,h=311+2*m,357+2*m
    M=np.float32([[E*k,0,x0*k],[0,E*k,y0*k]]);g=cv2.warpAffine(im,cv2.getRotationMatrix2D((0,0),0,1),(im.shape[1],im.shape[0]));bl=cv2.GaussianBlur(im,(0,0),E*k*.42)
    bg=np.median(im[:int(30*k)].reshape(-1,3),0)
    rec=lambda s=1,dx=0,dy=0:cv2.warpAffine(bl,np.float32([[E*k*s,0,(x0+(1-s)*w*E/2+dx)*k],[0,E*k*s,(y0+(1-s)*h*E/2+dy)*k]]),(w,h),flags=cv2.INTER_AREA|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_CONSTANT,borderValue=tuple(map(float,bg)))
    alvo=np.zeros((h,w),np.float32);alvo[m:m+357,m:m+311]=A
    fora=lambda q:np.clip((np.linalg.norm(q.astype(np.float32)-bg,axis=2)-14)/22,0,1)
    # alinhamento pelo corpo do hexágono (de meio para baixo)
    peso=np.zeros((h,w),np.float32);peso[m+130:m+357,:]=1
    best=None
    for s in np.arange(.97,1.031,.005):
        q=fora(rec(s))
        r=cv2.matchTemplate(np.ascontiguousarray(q[m+130-20:,:],np.float32),np.ascontiguousarray(alvo[m+130:m+345,20:-20],np.float32),cv2.TM_CCORR_NORMED);_,v,_,p=cv2.minMaxLoc(r)
        if best is None or v>best[0]:best=(v,s,p[0]-20,p[1]-20)
    v,s,dx,dy=best;q=rec(s,dx*E*s,dy*E*s);q0=q[m:m+357,m:m+311].astype(np.float32);F=fora(q)[m:m+357,m:m+311]
    n,l,st,_=cv2.connectedComponentsWithStats((F>.5).astype(np.uint8));F=np.where(np.isin(l,[j for j in range(1,n) if st[j,4]>25]),F,0)
    dentro=(np.abs(xx-155)<=145)&(yy>205-116+np.abs(xx-155)*.44)&(yy<205+148-np.abs(xx-155)*.436)
    D=np.linalg.norm(q0-bg,axis=2);alto=(yy<205)&~dentro;F=np.where(alto,np.clip((D-34)/40,0,1),F)   # galhos: sem halo escuro
    F0=F.copy();F=np.where(dentro,np.maximum(F,(A>.5)*1.),F);lado=(yy>150)&~dentro;F=np.where(lado,np.minimum(F,A),F)
    c=q0.copy();b=F[...,None];c=np.where(b>.05,(c-bg*(1-b))/np.maximum(b,.05),c).clip(0,255)
    # beirada de cima: o que era fundo vira neve sombreada
    f0=np.clip((D-20)/60,0,1)[...,None];bei=(dentro&(yy<205+116-np.abs(xx-155)*.44)&((np.abs(xx-155)>136)|(yy<205-116+np.abs(xx-155)*.44+9)|(yy>205+107-np.abs(xx-155)*.44)))[...,None];perto=(dentro&(yy<205-116+np.abs(xx-155)*.44+46))[...,None];f1=np.clip((D-14)/16,0,1)[...,None];c=np.where(perto&(f1<1),q0*f1+np.array([196,212,226.])*(1-f1),c);c=np.where(bei&(f0<1),q0*f0+np.array([186,203,218.])*(1-f0),c)
    if rel:print(f'{folha} {nome}: nota {v:.3f} escala {s:.3f} desvio {dx},{dy}')
    return Image.fromarray(np.dstack([c,F*255]).astype(np.uint8))
def peca(i,nome,e):
    im=cv2.imread('neve/r_L.jpg')[...,::-1];k=im.shape[0]/2048;O=np.asarray(Image.open(f'site/assets/{nome}.webp').convert('RGBA')).astype(np.float32);H,W=O.shape[:2];A=O[...,3]/255;m=8
    from folhas import CX
    x0=CX[i%3]-round(W*e)//2-m*e;y0=CX[i//3]-round(H*e)//2-m*e;bl=cv2.GaussianBlur(im,(0,0),e*k*.42);bg=np.median(im[:int(30*k)].reshape(-1,3),0);w,h=W+2*m,H+2*m
    al=np.zeros((h,w),np.float32);al[m:m+H,m:m+W]=A;best=None
    for s in ([1.] if nome=='ilha' else np.arange(.96,1.041,.01)):
        for dx in ([0] if nome=='ilha' else range(-4,5)):
            for dy in ([0] if nome=='ilha' else range(-5,6)):
                q=cv2.warpAffine(bl,np.float32([[e*k*s,0,(x0+(1-s)*w*e/2+dx*e/2)*k],[0,e*k*s,(y0+(1-s)*h*e/2+dy*e/2)*k]]),(w,h),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderValue=tuple(map(float,bg)))
                F=np.clip((np.linalg.norm(q.astype(np.float32)-bg,axis=2)-14)/22,0,1);v=(F*al).sum()/np.sqrt((F*F).sum()*(al*al).sum())
                if best is None or v>best[0]:best=(v,s,dx/2,dy/2,q,F)
    v,s,dx,dy,q,F=best;print('L',nome,f'nota {v:.3f} escala {s:.2f} desvio {dx},{dy}');q=q[m:m+H,m:m+W].astype(np.float32);F=F[m:m+H,m:m+W].astype(np.float32)
    lim=cv2.dilate(A,np.ones((5,5))) if nome!='ilha' else A;F=np.minimum(F,lim);b=F[...,None];c=np.where(b>.05,(q-bg*(1-b))/np.maximum(b,.05),q).clip(0,255)
    return Image.fromarray(np.dstack([c,F*255]).astype(np.uint8))
if __name__=='__main__':
    for f in [a for a in sys.argv[1:] if a in G]:
        for i,n in enumerate(G[f]):um(f,i,n).save(f'neve/{n}.png')
        o=Image.new('RGB',(9*200,2*230),'#28454f')
        for i,n in enumerate(G[f]):
            for j,p in enumerate((f'site/assets/{n}.webp',f'neve/{n}.png')):z=Image.open(p).convert('RGBA').resize((195,224));o.paste(z,(i*200,j*230),z)
        o.save(f'neve/v_{f}.png')
    if 'L' in sys.argv:
        for i,n in enumerate(['por1','por2','pier','agua1','agua2','ilha'],3):peca(i,n,3.0 if n!='ilha' else 2.2).save(f'neve/{n}.png')
