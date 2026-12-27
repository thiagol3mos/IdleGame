# Idade dos Metais: 4 trabalhadores novos (linhas 24 a 27 de trabalho.webp) e 9 ícones. Uso: python3 metais_arte.py <pasta do site>
import cv2,numpy as np,sys
from PIL import Image
S=sys.argv[1]
src=open('trab4.py').read();exec(src[:src.index("O=np.zeros")])
def tira(folha,fio):
    F=limpa(folha);n,l,q,ce=cv2.connectedComponentsWithStats((F[...,3]>0).astype(np.uint8),connectivity=8);O=np.zeros((HC*4,WC*4,4),np.uint8);cel={}
    for i in range(1,n):cel.setdefault((min(3,int((q[i,1]+q[i,3]/2)//512)),min(3,int((q[i,0]+q[i,2]/2)//512))),[]).append(i)
    for r in range(4):
        for c in range(4):
            ks=cel[(r,c)];g=max(ks,key=lambda i:q[i,4]);m=np.isin(l,ks);x0,x1=max(0,c*512-90),min(2048,c*512+602);p=F[:,x0:x1].copy();mm=m[:,x0:x1];p[...,3]*=mm
            corpo=(l[:,x0:x1]==g);ys=np.where(corpo[:, :].any(1))[0];yb=ys.max()+1
            if fio and r==1:# o fio de metal derretido desce até o chão: o pé é medido só do lado esquerdo
                xs=np.where(corpo.any(0))[0];yb=np.where(corpo[:,xs.min():xs.min()+190].any(1))[0].max()+1
            xs=np.where(corpo[yb-70:yb-8].any(0))[0];ax=xs.min()+62;y0=np.where(mm.any(1))[0].min();z=red(p[y0:yb],ESC);h=min(HC-1,z.shape[0]);z=z[-h:];X=WC//2-int(ax*ESC);a0=max(0,X);b0=max(0,-X);w=min(z.shape[1]-b0,WC-a0)
            O[r*HC+HC-1-h:r*HC+HC-1,c*WC+a0:c*WC+a0+w]=z[:,b0:b0+w]
    return O
O=np.vstack([tira('a53a833984bc33b3',1),tira('4614c88bd59368f3',0)])
# forcado: dentes cinza viram bronze (linha 6)
g=O[HC*6:HC*7].astype(float);mx=g[...,:3].max(2);sa=(mx-g[...,:3].min(2))/np.maximum(mx,1);x=np.arange(WC*4)%WC;k=((sa<.3)&(mx>50)&(x>WC*.62)[None])[...,None];l=(g[...,:3]@[.3,.59,.11])[...,None];g[...,:3]=np.where(k,np.clip(l*np.array([1.24,.84,.46])+10,0,255),g[...,:3]);O[HC*6:HC*7]=g.astype('uint8')
# mercador: a saia clara dos quadros 2 e 4 fica marrom como nos outros
g=O[HC*7:].astype(float);l=(g[...,:3]@[.3,.59,.11]);c=np.arange(WC*4)//WC;k=((l>105)&(g[...,0]-g[...,2]>25)&(g[...,1]>g[...,0]*.72)&((np.arange(HC)>51)&(np.arange(HC)<70))[:,None]&((c%2==1)&(np.arange(WC*4)%WC<WC*.56))[None])[...,None];g[...,:3]=np.where(k,g[...,:3]*np.array([.62,.44,.33]),g[...,:3]);O[HC*7:]=g.astype('uint8')
# dupla no serrote (linha 32): 4 quadros da folha 2x2, reduzidos até a altura das outras pessoas
F=limpa('1c3f782233cda0fd');X=np.zeros((HC,WC*4,4),np.uint8);e=None
for i in range(4):
    r,c=divmod(i,2);p=F[r*1024:r*1024+1024,c*1024:c*1024+1024].copy();n,l,q,_=cv2.connectedComponentsWithStats((p[...,3]>0).astype(np.uint8),connectivity=8);p[...,3]*=np.isin(l,[j for j in range(1,n) if q[j,4]>900]);m=p[...,3]>0;ys=np.where(m.any(1))[0];xs=np.where(m[-1024:].any(0))[0]
    if e is None:e=57/(ys.max()-ys.min());cx=(xs.min()+xs.max())/2;y1=ys.max()+1;ref=(cx,y1)
    # alinhado pelos cavaletes, que não se mexem: mesma posição dentro do quadro
    if i in(1,3):
        meio=(xs.min()+xs.max())/2
    else:meio=ref[0]
    z=red(p[ys.min():ys.max()+1],e);h=min(HC-1,z.shape[0]);z=z[-h:];x0=WC//2-int(round(meio*e));a0=max(0,x0);b0=max(0,-x0);w=min(z.shape[1]-b0,WC-a0);X[HC-1-h:HC-1,i*WC+a0:i*WC+a0+w]=z[:,b0:b0+w]
# machado com lâmina de cobre (linhas 33 e 34): cópia das linhas 0 e 9
T0=np.array(Image.open('site/assets/trabalho.webp').convert('RGBA'));M=np.vstack([T0[0:HC],T0[HC*9:HC*10]]).astype(float);mx=M[...,:3].max(2);sa=(mx-M[...,:3].min(2))/np.maximum(mx,1);k=((sa<.2)&(mx>70)&(M[...,3]>40)).astype(np.uint8);n,l,q,_=cv2.connectedComponentsWithStats(k,connectivity=8);k=np.isin(l,[j for j in range(1,n) if q[j,4]>12])[...,None];lu=(M[...,:3]@[.3,.59,.11])[...,None];M[...,:3]=np.where(k,np.clip(lu*np.array([1.36,.80,.58])+8,0,255),M[...,:3])
O=np.vstack([O,X,M.astype('uint8')])
V=np.array(Image.open(f'site/assets/trabalho.webp').convert('RGBA'))[:HC*24];Image.fromarray(np.vstack([V,O])).save(f'{S}/assets/trabalho.webp',quality=94)
T=128;A0=Image.open('site/assets/icones.webp').convert('RGBA');I=Image.new('RGBA',(1024,T*10));I.paste(A0,(0,0))
im=cv2.imread('Gemini_Generated_Image_cdc87fdf3ca514b9.jpeg').astype(np.float32);bg=np.median(im[:30].reshape(-1,3),0);d=np.linalg.norm(im-bg,axis=2);m=(d>22).astype(np.uint8);m=cv2.morphologyEx(m,2,np.ones((2,2)));m=cv2.morphologyEx(m,3,np.ones((5,5)));n,l,q,ce=cv2.connectedComponentsWithStats(m,connectivity=8);L=2048/3
for i,(k,px,py) in enumerate((('mestanho',3,8),('estanho',4,8),('bronze',5,8),('fcobre',6,8),('fbronze',7,8),('la',0,9),('leite',1,9),('arado',2,9),('carroca',3,9))):
    r,c=divmod(i,3);ks=[j for j in range(1,n) if int(ce[j][0]//L)==c and int(ce[j][1]//L)==r and q[j,4]>200];a=np.isin(l,ks).astype(np.uint8);nn,ll,qq,_=cv2.connectedComponentsWithStats(1-a,connectivity=4);a|=np.isin(ll,[j for j in range(1,nn) if qq[j,4]<150]).astype(np.uint8)
    ys,xs=np.where(a);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1;p=im[y0:y1,x0:x1,::-1].copy();al=cv2.GaussianBlur(a[y0:y1,x0:x1].astype(np.float32),(0,0),.8)
    if k=='bronze':
        t=np.clip((p@np.array([.3,.59,.11])-25)*1.2/255,0,1)[...,None];u,v,w=map(np.array,((44,26,12),(150,102,46),(228,188,116)));p=np.where(t<.5,u+(v-u)*t*2,v+(w-v)*(t*2-1))
    w,h=x1-x0,y1-y0;e=min(120/w,120/h);z=cv2.resize(np.dstack([p*al[...,None],al]).astype(np.float32),(round(w*e),round(h*e)),interpolation=cv2.INTER_AREA);b=z[...,3:];z=Image.fromarray(np.dstack([z[...,:3]/np.maximum(b,1e-3),b*255]).clip(0,255).astype(np.uint8));I.paste(z,(px*T+(T-z.width)//2,py*T+(T-z.height)//2))
I.save(f'{S}/assets/icones.webp',quality=92)
v=Image.new('RGB',(416,252),(130,145,59));o=Image.fromarray(O[HC*8:]);v.paste(o,(0,0),o);v.resize((1248,756),Image.LANCZOS).save('/tmp/ma.png')
