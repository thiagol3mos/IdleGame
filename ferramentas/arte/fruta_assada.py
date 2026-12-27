# monta o ícone da fruta assada a partir dos ícones que o jogo já tem: maçã e laranja no espeto, tostadas, com o vapor da carne
import re
from PIL import Image,ImageDraw,ImageFilter
import numpy as np
R='/tmp/antes_frutaassada/';P={k:(int(x),int(y)) for k,x,y in re.findall(r'"(\w+)":\[(\d+),(\d+)\]',open(R+'js/icones.js').read())}
I=Image.open(R+'assets/icones.webp').convert('RGBA');g=lambda k:I.crop((P[k][0]*128,P[k][1]*128,P[k][0]*128+128,P[k][1]*128+128)).resize((512,512),Image.LANCZOS)
F=np.array(g('fruta')).astype(float);yy,xx=np.mgrid[:512,:512]
def fruta(cx,cy,r):
    m=((xx-cx)**2+(yy-cy)**2)<r*r;a=F.copy();a[...,3]*=m
    im=Image.fromarray(a.astype('uint8')).crop((cx-r,cy-r,cx+r,cy+r));return im
def tosta(im,t):
    a=np.array(im).astype(float);h,w=a.shape[:2];y,x=np.mgrid[:h,:w]/h
    L=a[...,:3].mean(-1,keepdims=True)/255
    q=np.array([255,176,72])*np.clip(L*1.45,0,1)**1.0*np.array([1,.86,.7]);a[...,:3]=a[...,:3]*(1-t)+q*t
    d=(x*.8+y*.6)
    for c in(.42,.68,.94):
        f=np.clip(1-abs(d-c+.03*np.sin(y*9))/.045,0,1)*np.clip(1.25-((x-.5)**2+(y-.5)**2)*5.5,0,1);f=(f**.6)[...,None]*.78;a[...,:3]=a[...,:3]*(1-f)+np.array([64,28,12])*f
    b=np.clip((y-.55)*1.3,0,.45)[...,None];a[...,:3]=a[...,:3]*(1-b)+np.array([92,42,16])*b
    return Image.fromarray(np.clip(a,0,255).astype('uint8'))
def disco(im,r,cor=(74,34,16)):
    # contorno redondo por trás, fecha o que faltar do recorte
    n=2*r+16;o=Image.new('RGBA',(n,n));ImageDraw.Draw(o).ellipse((0,0,n-1,n-1),fill=cor+(255,));o.alpha_composite(im.resize((2*r,2*r),Image.LANCZOS),(8,8));return o
def monta(ma,la,salva):
    T=Image.new('RGBA',(512,512));d=ImageDraw.Draw(T)
    A,B=(46,470),(470,62)
    d.line((A,B),fill=(74,42,20,255),width=26);d.line((A,B),fill=(168,112,58,255),width=15);d.line(((A[0]-3,A[1]-4),(B[0]-3,B[1]-4)),fill=(206,152,88,255),width=5)
    for im,(cx,cy) in((la,(356,166)),(ma,(158,358))):
        T.alpha_composite(im,(cx-im.width//2,cy-im.height//2))
    c=np.array(g('carneassada'));v=c[0:165,150:222].copy();T.alpha_composite(Image.fromarray(v).resize((72,165)),(112,22))
    T.save(salva);return T
if __name__=='__main__':
    def cont(im,r):
        n=2*r;o=Image.new('RGBA',(n,n));o.alpha_composite(im);ImageDraw.Draw(o).ellipse((2,2,n-3,n-3),outline=(66,30,14,255),width=9);return o
    la=cont(tosta(fruta(341,354,116),.35),116).resize((256,256),Image.LANCZOS)
    ma=cont(tosta(fruta(136,295,114),.42),114).resize((266,266),Image.LANCZOS)
    T=monta(ma,la,'/tmp/fruta_assada.png');p=T.resize((128,128),Image.LANCZOS)
    W='anim/site_cores/';I.paste(p,(256,1280));I.save(W+'assets/icones.webp',quality=92,method=6)
    s=open(W+'js/icones.js').read()
    if 'frutaassada' not in s:open(W+'js/icones.js','w').write(s.replace('POS={','POS={"frutaassada":[2,10],',1))
    G=Image.new('RGB',(1300,520),'#245');G.paste(T,(0,0),T)
    for i,q in enumerate([p,g('peixeassado').resize((128,128)),g('carneassada').resize((128,128))]):G.paste(q,(540+i*150,60),q);z=q.resize((46,46),Image.LANCZOS);G.paste(z,(560+i*150,260),z)
    G.save('/tmp/fr0.png')
