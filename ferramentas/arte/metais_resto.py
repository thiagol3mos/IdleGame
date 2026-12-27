# folhas-base das construções da Pedra que faltavam ganhar versão dos Metais (26/12)
from PIL import Image
from folhas import lugar,E,CX
R1='oA22 oB12 oB22 obarreiro2 opantano2 oA32 armazem2 curandeiro2 mv2'.split();R2='pad2 ade2 chu2 poco2 cemiterio monumento por2 agua2'.split()
def folha(L,pasta='site/assets/',ext='.webp',e2=2.2):
    o=Image.new('RGB',(2048,2048),'#1b3035')
    for i,n in enumerate(L):
        im=Image.open(pasta+n+ext).convert('RGBA')
        if im.width==311:z=im.resize((round(311*E),round(357*E)),Image.LANCZOS);o.paste(z,lugar(i),z)
        else:z=im.resize((round(im.width*e2),round(im.height*e2)),Image.LANCZOS);o.paste(z,(CX[i%3]-z.width//2,CX[i//3]-z.height//2),z)
    return o
if __name__=='__main__':
    folha(R1).save('/home/claude/idle/anim/neve/folha_R1.jpg',quality=95);folha(R2).save('/home/claude/idle/anim/neve/folha_R2.jpg',quality=95)
# ---- recorte (rodar: python3 metais_resto.py corta) ----
import sys
F=dict(P1='a48b5bc6060b35be',P1n='e85e459d20d766c0',P2='3316e1595059b8d2',P2n='83106de6b3150ae0',Q1='0fface2c33fcfe38',Q1n='ae9ec47c3ffa773b',Q2='1b9e2519f84f924e',Q2n='4aba587a219ffdea')
N1='coleta pesca pedreira argila pantano caca armazem curandeiro moinho'.split();N2='padaria adega churrasqueira poco cemiterio monumento porto agua'.split()
def solto(f,i,ref,e2=2.2):
    import cv2,numpy as np
    im=cv2.imread(f'neve/r_{f}.jpg')[...,::-1];k=im.shape[0]/2048;w0,h0=Image.open(ref).size;W=w0;H=h0;x0=CX[i%3]-round(w0*e2)//2;y0=CX[i//3]-round(h0*e2)//2;bg=np.median(im[:int(30*k)].reshape(-1,3),0)
    bl=cv2.GaussianBlur(im,(0,0),e2*k*.42);q=cv2.warpAffine(bl,np.float32([[e2*k,0,x0*k],[0,e2*k,y0*k]]),(W,H),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP).astype(np.float32)
    D=np.linalg.norm(q-bg,axis=2);S=np.clip((D-16)/24,0,1);B=(cv2.morphologyEx((S>.5).astype(np.uint8),cv2.MORPH_CLOSE,np.ones((3,3))))
    n,l,st,_=cv2.connectedComponentsWithStats(1-B,connectivity=4);S=np.where((l>0)&(st[l,4]<14),1,np.maximum(S,B*(D>9)))
    n,l,st,_=cv2.connectedComponentsWithStats((S>.3).astype(np.uint8));S=np.where((l>0)&(st[l,4]<30),0,S);b=S[...,None];c=np.where(b>.1,(q-bg*(1-b))/np.maximum(b,.1),q).clip(0,255)
    return Image.fromarray(np.dstack([c,S*255]).astype(np.uint8))
if 'corta' in sys.argv:
    import cv2,numpy as np
    src=open('metais_cor.py').read();a0=open('metais_n2.py').read();i=a0.index("for k,f in dict(");j=a0.index("s0=open(");k=a0.index("A=[(");b0=a0[j:k];x="bei=(dentro&(yy<205+116-np.abs(xx-155)*.44))[...,None]";assert x in b0
    # beirada: grama limpa da planície só no contorno (antes, partes escuras puxavam o desenho antigo)
    b0=b0.replace(x,"O3=np.asarray(Image.open('site/assets/planicie1.webp').convert('RGBA')).astype(np.float32)[...,:3] if not globals().get('SEMBORDA') else q0;bei=(dentro&(yy<205+116-np.abs(xx-155)*.44)&((np.abs(xx-155)>136)|(yy<205-116+np.abs(xx-155)*.44+9)))[...,None]");exec(b0)
    for n,f in F.items():Image.open(f'Gemini_Generated_Image_{f}.jpeg').convert('RGB').save(f'neve/r_{n}.jpg',quality=96)
    def cru(esp,f,pos,ref):
        g={};exec((verde if esp=='V' else s0).replace("    c=q0.copy()","    global Q0,FF;Q0,FF=q0.copy(),F0.copy();c=q0.copy()"),g);g['um'](f,pos,ref);return g['Q0'],g['FF']
    t=src[src.index("def arvores("):src.index("arvores('C',3")].replace("o=f'metais/{p}orig_{m}.png';o=o if os.path.exists(o) else f'metais/{m}.png'","o=ORI[m]")
    ORI={};exec(t)
    for (nm,R,folhas) in((N1,R1,('P1','P2')),(N2,R2,('Q1','Q2'))):
        for p,f in(('',folhas[0]),('n2/',folhas[1])):
            for i,(m,r) in enumerate(zip(nm,R)):
                ref=f'site/assets/{r}.webp';v=f'metais/{p}{m}.png';ORI[m]=ref
                if m in('porto','agua'):solto(f,i,ref).save(v);solto(f+'n',i,ref).save(f'metais/{p}neve/{m}.png');continue
                V['SEMBORDA']=m=='coleta';V['um'](f,i,ref).save(v);im=np.asarray(N['um'](f+'n',i,v)).copy();a=np.asarray(Image.open(v))[...,3];lim=cv2.dilate(a,np.ones((5,5)));im[...,3]=np.where(N['yy']<205,np.minimum(im[...,3],lim),im[...,3]);Image.fromarray(im).save(f'metais/{p}neve/{m}.png')
                if m=='coleta':arvores(f,i,m,p)
                if m in('armazem','moinho','curandeiro','padaria','pesca','pantano','caca'):   # janelas escuras não ficam vazadas
                    for arq,esp,ff,rr in((v,'V',f,ref),(f'metais/{p}neve/{m}.png','N',f+'n',v)):
                        q,_=cru(esp,ff,i,rr);a=np.asarray(Image.open(arq)).astype(np.float32).copy();nn,l,st,_=cv2.connectedComponentsWithStats((a[...,3]<200).astype(np.uint8),connectivity=4);h=(l>0)&(st[l,4]<130)
                        a[...,:3]=np.where(h[...,None],q,a[...,:3]);a[...,3]=np.where(h,255,a[...,3]);Image.fromarray(a.clip(0,255).astype(np.uint8)).save(arq)
    # metal com a cor da época: picareta, barras e cinzel da pedreira e pontas das lanças
    def cobre(p,Ps,sat=.3,claro=215):
        a=np.asarray(Image.open(p)).astype(np.float32).copy();M=np.zeros(a.shape[:2],np.uint8);[cv2.fillPoly(M,[np.int32(np.round(P))],1) for P in Ps];r=a[...,:3];mx=r.max(2);k=((M>0)&((mx-r.min(2))/np.maximum(mx,1)<sat)&(mx<claro)&(mx>55))[...,None];l=(r@np.float32([.3,.59,.11]))[...,None]/255;a[...,:3]=np.where(k,np.clip(np.float32([1.3,.78,.5])*l*255*1.1+12,0,255),r);Image.fromarray(a.astype(np.uint8)).save(p)
    PIC=[(156,226),(165,223),(174,228),(181,242),(175,244),(168,235),(157,232)];B1=[(103,282),(131,266),(137,271),(108,289)];B2=[(114,292),(142,271),(147,277),(122,297)];CIN=[(146,264),(165,255),(169,260),(151,270)]
    cobre('metais/n2/pedreira.png',[PIC,B1,B2]);cobre('metais/n2/neve/pedreira.png',[PIC,B1,B2,CIN],.35,200)
    L=[[(x-4,y-6),(x+4,y-6),(x+4,y+6),(x-4,y+6)] for x,y in((236,185),(246,183),(254,192))];cobre('metais/caca.png',L,.25,256)
    # caldeirão aceso e de cobre também na neve do nível 2 (vem do nível 1)
    a=Image.open('metais/n2/neve/curandeiro.png');b=Image.open('metais/neve/curandeiro.png');M=Image.new('L',a.size,0)
    from PIL import ImageDraw,ImageFilter
    ImageDraw.Draw(M).ellipse((180,203,244,272),fill=255);M=M.filter(ImageFilter.GaussianBlur(3));rgb=Image.composite(b.convert('RGB'),a.convert('RGB'),M);rgb.putalpha(a.getchannel('A'));rgb.save('metais/n2/neve/curandeiro.png')
    # máscara da pesca: o que é construção fica na frente do rio
    d0=np.asarray(Image.open('site/assets/oB12_d.png').convert('RGB')).copy()
    for p,sf in(('',''),('n2/','2')):
        a=np.asarray(Image.open(f'metais/{p}pesca.png')).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];M=((r>g-2)&(r>b+4)&(a[...,3]>120)|((a[...,:3].max(2)<70)&(a[...,3]>120))).astype(np.uint8);yy,xx=N['yy'],N['xx'];M[(yy>268)|(xx<60)|(xx>292)]=0
        M=cv2.morphologyEx(M,cv2.MORPH_CLOSE,np.ones((3,3)));nn,l,st,_=cv2.connectedComponentsWithStats(M);M=((l>0)&(st[l,4]>120)).astype(np.uint8);nn,l,st,_=cv2.connectedComponentsWithStats(1-M,connectivity=4);M=((M>0)|((l>0)&(st[l,4]<400))).astype(np.uint8)
        d=d0.copy();d[...,1]=M*255;Image.fromarray(d).save(f'metais/pesca{sf}_d.png')
