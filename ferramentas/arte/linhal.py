# recorta as folhas do Linhal (Gemini) e encaixa no hexágono do jogo (342x394, centro 171,226); a beirada vem do chão do próprio jogo
import cv2,numpy as np
from PIL import Image
D='/mnt/user-data/uploads/Downloads/Gemini_Generated_Image_';A='/home/claude/idle/anim/site_cores/assets/'
F={'':'2cb6fe755f711d00','n':'f7563f132d339d2d'};W,H=342,394
KEEP={}
yy,xx=np.mgrid[:H,:W].astype(np.float32);px=np.abs(xx-171)/160.6;ay=np.abs(yy-226)
dentro=np.maximum(px,(ay+px*70.4)/127.6)            # 1 na borda do topo
chao={'':np.asarray(Image.open(A+'planicie1.webp').convert('RGBA')).astype(np.float32),'n':np.asarray(Image.open(A+'neve/planicie1.webp').convert('RGBA')).astype(np.float32)}
def medida(m):                                       # lados do hexágono e ponta de baixo
    ys,xs=np.nonzero(m);b=ys.max();larg=xs.max()-xs.min()+1;f=m[int(b-larg*.38):int(b-larg*.27)];c=np.nonzero(f.mean(0)>.5)[0];return c.min(),c.max()+1,b+1
ref=medida(chao[''][...,3]>128);print('ref',ref)
for v,h in F.items():
    im=cv2.imread(D+h+'.jpeg')[...,::-1];S=im.shape[0]//2;print(im.shape)
    for i in range(4):
        c=im[(i//2)*S:(i//2+1)*S,(i%2)*S:(i%2+1)*S];d=255-c.min(2).astype(int);m=(d>16).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(m);m=l==1+np.argmax(s[1:,4])
        inv=(~m).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(inv,connectivity=4);b=set(np.unique(np.r_[l[0],l[-1],l[:,0],l[:,-1]]));cheio=~np.isin(l,list(b))|m
        x0,x1,y1=medida(cheio);e=(x1-x0)/(ref[1]-ref[0]);M=np.float32([[e,0,(x0+x1)/2-(ref[0]+ref[1])/2*e],[0,e,y1-ref[2]*e]])
        dist=cv2.distanceTransform(cheio.astype(np.uint8),2,5);a=np.clip((dist-1)/3,0,1);P=np.dstack([c*a[...,None],a*255]).astype(np.float32);P=cv2.GaussianBlur(P,(0,0),e*.4);o=cv2.warpAffine(P,M,(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP)
        al=o[...,3:]/255;cor=np.where(al>.02,o[...,:3]/np.maximum(al,.02),0)
        G=chao[v];anel=(dentro>.86)&(dentro<.97)&(o[...,3]>250)&(yy>226)
        # a cor do chão novo acompanha a do jogo; o resto do desenho não muda
        dif=np.median(G[anel][:,:3],0)-np.median(cor[anel],0);print(v,i+1,'esc',round(e,2),'topo',int(np.nonzero(o[...,3]>60)[0].min()),'dif',dif.round())
        if v=='':g=(cor[...,1]>cor[...,0]*1.02)&(cor[...,1]>cor[...,2]*1.6)
        else:g=(cor.min(-1)>165)
        g=cv2.GaussianBlur(g.astype(np.float32),(0,0),1)[...,None];cor=cor+dif*g
        # fora de 93% do hexágono vale o chão do jogo, menos onde há telhado (acima da borda de trás)
        t=np.clip((dentro-.9)/.05,0,1);
        if v=='':
            verde=(cor[...,1]>cor[...,0]*1.0)&(cor[...,1]>cor[...,2]*1.25)
            obj=cv2.morphologyEx(((~verde)&(o[...,3]>120)&(yy<215)).astype(np.uint8),cv2.MORPH_OPEN,cv2.getStructuringElement(2,(5,5)));n,l,s,_=cv2.connectedComponentsWithStats(obj);keep=np.zeros_like(obj)
            for q in range(1,n):
                z=l==q
                if s[q,4]>150 and ((z&(dentro>1.0)).any() or (z&(dentro<.88)).sum()>60):keep|=z.astype(np.uint8)
            keep=cv2.morphologyEx(keep,cv2.MORPH_CLOSE,np.ones((9,9)));KEEP[i]=keep
        else:keep=cv2.dilate(KEEP[i],np.ones((3,3)))|cv2.dilate(((o[...,3]>120)&(dentro>1.09)&(yy<200)).astype(np.uint8),np.ones((5,5)))
        k=cv2.GaussianBlur(cv2.dilate(keep,np.ones((3,3))).astype(np.float32),(0,0),.7);t=(t*(1-np.clip(k*1.4-.2,0,1)))[...,None]
        ga=G[...,3:]/255;aa=al*(1-t)+ga*t;c2=(cor*al*(1-t)+G[...,:3]*ga*t)/np.maximum(aa,.01)
        Image.fromarray(np.dstack([c2,aa*255]).clip(0,255).astype(np.uint8)).save(f'lin{i+1}{v}.png')
I=Image.new('RGB',(342*4,394*2),'#e05fd0')
for j,v in enumerate(['','n']):
    for i in range(4):z=Image.open(f'lin{i+1}{v}.png');I.paste(z,(i*342,j*394),z)
I.save('confere.png')
