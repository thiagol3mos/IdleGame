import cv2,numpy as np,json
from PIL import Image
def limpa(f):
    im=cv2.imread(f'Gemini_Generated_Image_{f}.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2);lum=im.mean(-1)
    # a sombra do chao e azulada e escura: sai junto com o fundo
    quente=(im[...,2]>im[...,0]+4)|(lum>62);m=((d>22)&quente).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((3,3)))
    m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=8);m=np.isin(l,[i for i in range(1,n)if q[i,4]>400]).astype(np.uint8)
    n,l,q,_=cv2.connectedComponentsWithStats(1-m,connectivity=4);m|=np.isin(l,[i for i in range(1,n)if q[i,4]<250]).astype(np.uint8)
    return np.dstack([im[...,::-1],m*255.])
def red(p,f):
    a=p[...,3:]/255;z=cv2.resize(np.dstack([p[...,:3]*a,a]).astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA);b=z[...,3:];return np.dstack([(z[...,:3]/np.maximum(b,1e-3)).clip(0,255),b*255]).astype(np.uint8)
def folha(f,L,nome,Hc,Wc,esc):
    F=limpa(f);O=np.zeros((Hc*len(L),Wc*4,4),np.uint8)
    for r,(lin,cols) in enumerate(L):
        y0=lin*512
        for c,k in enumerate(cols):
            p=F[max(0,y0-6):y0+512,k*512-6 if k else 0:k*512+512];n,l,q,_=cv2.connectedComponentsWithStats((p[...,3]>0).astype(np.uint8));g=1+int(np.argmax(q[1:,4]));
            ks=[i for i in range(1,n)if i==g or (q[i,4]>500 and q[i,1]>6 and q[i,1]+q[i,3]<510 and q[i,0]>4 and q[i,0]+q[i,2]<512)];p=p.copy();p[...,3]*=np.isin(l,ks);ys,xs=np.where(p[...,3]>0);by=ys.max()
            # ancora: base dos pes e centro do corpo
            cx=(k*512 and 6)+256 if lin>=0 else 0;z=red(p[:by+1],esc);cxz=int(ANC(lin,k,p)*esc);h=min(z.shape[0],Hc-1);z=z[-h:];x0=Wc//2-cxz
            a0=max(0,x0);b0=max(0,-x0);w=min(z.shape[1]-b0,Wc-a0);O[r*Hc+Hc-1-h:r*Hc+Hc-1,c*Wc+a0:c*Wc+a0+w]=z[:,b0:b0+w]
    Image.fromarray(O).save(f'site/assets/{nome}.webp',quality=94);return O
def ANC_cab(lin,k,p): # pessoas: centro da cabeca
    ys,xs=np.where(p[...,3]>0);return np.median(xs[(ys>ys.max()-395)&(ys<ys.max()-330)])
ANC=ANC_cab
A=folha('61852a0c2f710d69',[(0,[0,1,2,3]),(1,[0,1,0,1]),(2,[0,1,2,3]),(3,[0,1,2,3])],'andar',66,72,.155)
def ANC(lin,k,p):
    ys,xs=np.where(p[...,3]>0)
    if lin==3:return np.mean(xs)
    s=(ys>ys.max()-150)&(ys<ys.max()-110);return (xs[s].min()+xs[s].max())/2 if lin<2 else np.median(xs[s])
B=folha('3e6177873fd0e352',[(0,[0,1,2,3]),(1,[0,1,2,3]),(2,[0,1,2,3]),(3,[0,1,2,3])],'bichos',72,84,.17)
def c(o):b=np.full(o.shape[:2]+(3,),(130,145,59.));a=o[...,3:]/255;return (o[...,:3]*a+b*(1-a)).astype(np.uint8)
W=np.zeros((288,624,3),np.uint8);W[:264,:288]=c(A);W[:288,288:]=c(B);Image.fromarray(W).resize((1248*1,576),0).save('b.png')
