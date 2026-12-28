# recorta as folhas medievais do Gemini e encaixa cada peça no tamanho do jogo (311x357, topo do hexágono em 155,205)
import cv2,numpy as np,json,os
from PIL import Image
D='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_';A='/home/claude/idle/anim/site/assets/'
F={'e':['e8a0699398330c91'],'f':['2f8e1286b6d8f03c'],'i':['c35383ea62e504ea']}
N={'e':['engenharia','engenharia2','engenharian','engenharia2n'],'f':['fazendap','fazendav','fazendaa','fazenda2p','fazenda2v','fazenda2a'],'i':['fazendai','fazendaip','fazendaiv','fazendaia','fazenda2i','fazenda2ip','fazenda2iv','fazenda2ia']}
VAO={};SUF=['','n','2','2n'];rel={}
hexa=np.asarray(Image.open(A+'planicie1.webp').convert('RGBA'))[...,3]>128
def corta(im):
    H,W=im.shape[:2];bg=255.
    d=bg-im.min(2);m=(d>18).astype(np.uint8);k=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((9,9),np.uint8))
    n,l,s,c=cv2.connectedComponentsWithStats(k);g=[i for i in range(1,n) if s[i,4]>W*H*.02];g.sort(key=lambda i:(s[i,1]+s[i,3]>H*.62,c[i][0]));return g,l,s,d
for f in F:
    for v,h in enumerate(F[f]):
        if not h:continue
        im=cv2.imread(D+h+'.jpeg')[...,::-1];g,l,s,d=corta(im)
        if len(g)!=len(N[f]):print('ATENCAO',f,v,len(g),[tuple(map(int,s[i])) for i in g]);continue
        for j,i in enumerate(g):
            nm=N[f][j]
            if nm in('ouro','areal') and v in(1,3) or nm in('cemiterio','monumento') and v>1:continue
            # junta fumaça e bandeiras soltas da mesma célula
            x,y,w,hh=map(int,s[i,:4]);n=l.max();lig=(l==i)
            for q in range(1,n+1):
                if q!=i and s[q,4]>30 and x-10<=s[q,0] and s[q,0]+s[q,2]<=x+w+10 and y-120<=s[q,1] and s[q,1]+s[q,3]<=y+hh:lig|=l==q
            ys,xs=np.nonzero(lig);x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
            solido=(lig).astype(np.uint8);inv=1-solido;q,ll,ss,_=cv2.connectedComponentsWithStats(inv,connectivity=4)
            borda=set(np.unique(np.r_[ll[0],ll[-1],ll[:,0],ll[:,-1]]));cheio=~np.isin(ll,list(borda))|lig
            # alfa: dentro cheio; na beirada, pela distância do branco
            # vãos de guindaste, cerca e torre: branco puro preso dentro do desenho; na neve, só onde o verão também tem vão
            lim=8 if v in(0,2) else 9;br=(cheio&(im.min(2)>=255-lim)).astype(np.uint8);qn,ql,qs,_=cv2.connectedComponentsWithStats(br,connectivity=4);vao=np.isin(ql,[t for t in range(1,qn) if qs[t,4]>45])
            if v in(0,2):VAO[nm+SUF[v]]=(vao[y0:y1,x0:x1],y1,(x0+x1)//2)
            else:
                ref=VAO.get(nm+SUF[v-1]);z=np.zeros_like(vao)
                if ref is not None:
                    R=ref[0];hy=y1-R.shape[0];hx=(x0+x1)//2-R.shape[1]//2;ay,ax=max(0,hy),max(0,hx);r=R[ay-hy:,ax-hx:];z[ay:ay+r.shape[0],ax:ax+r.shape[1]]=r[:z.shape[0]-ay,:z.shape[1]-ax];z=cv2.dilate(z.astype(np.uint8),np.ones((9,9)))>0
                vao&=z
            pass
            # fumaça: cinza claro sem cor, ligado ao fundo, acima do meio da peça
            mx=im.max(2).astype(int);mi=im.min(2).astype(int);cl=((mi>160)&(mx-mi<(14 if v in(0,2) else 9))).astype(np.uint8);cl[int(y1-(x1-x0)*.93):]=0;cl[~(cl>0)&~cheio]=1
            cn,cll,_,_=cv2.connectedComponentsWithStats(cl,connectivity=4);fum=(cll==cll[2,2])&cheio if cl[2,2] else np.zeros_like(cheio)
            fum=cv2.morphologyEx(fum.astype(np.uint8),cv2.MORPH_OPEN,np.ones((5,5)))>0;fum=(cv2.dilate(fum.astype(np.uint8),np.ones((7,7)))>0)&cheio&(mi>150)&(mx-mi<20)
            dist=cv2.distanceTransform(cheio.astype(np.uint8),2,5);a=np.where(dist>7,1,np.clip((d-14)/70,0,1))*cheio;a=np.where(fum,np.minimum(a,np.clip((d-4)/95,0,1)),a)
            rgb=im.astype(np.float32);b=a[...,None];cor=np.where(b>.05,(rgb-255*(1-b))/np.maximum(b,.05),rgb).clip(0,255)
            if nm in('porto','agua'):
                T=Image.open(A+f'mt/{nm}2.webp').size;e=(x1-x0)/T[0];W2,H2=T[0],int(round((y1-y0)/e));P=np.dstack([cor*b,a*255])[y0:y1,x0:x1].astype(np.float32);o=cv2.resize(P,(W2,H2),interpolation=cv2.INTER_AREA)
            else:
                # largura do hexágono medida na faixa dos lados (terra), base no ponto mais baixo
                base=y1;fx=np.nonzero(lig[int(base-(x1-x0)*.36):int(base-(x1-x0)*.27)].any(0))[0];hx0,hx1=fx.min(),fx.max()+1;e=(hx1-hx0)/299.
                M=np.float32([[e,0,(hx0+hx1)/2-155.5*e],[0,e,base-353.5*e]]);sig=max(e*.42,.3);P=cv2.GaussianBlur(np.dstack([cor*b,a*255]).astype(np.float32),(0,0),sig);
                alto=max(0,int(np.ceil((353.5*e-(base-y0))/-e))+2) if (base-y0)>353.5*e else 0
                M[1,2]-=alto*e;o=cv2.warpAffine(P,M,(311,357+alto),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP);rel[nm+SUF[v]]=dict(esc=round(e,2),alto=alto)
            al=o[...,3:]/255;c=np.where(al>.02,o[...,:3]/np.maximum(al,.02),0).clip(0,255);Image.fromarray(np.dstack([c,o[...,3]]).clip(0,255).astype(np.uint8)).save(f'pecas/{nm}{SUF[v]}.png')
json.dump(rel,open('rel2.json','w'));print(len(os.listdir('pecas')),{k:v['alto'] for k,v in rel.items() if v['alto']})

import shutil,subprocess;shutil.rmtree('curtas',ignore_errors=True);subprocess.check_call(['python3','base_certa.py'])
