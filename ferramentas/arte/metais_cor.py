# correções de 26/12: fundição nv1 com 1 forno, ferreiro nv2 com pedra, serraria nv1 só machados e nv2 com serrotes de cobre. Rodar depois de metais_n2.py
src=open('metais_n2.py').read();i=src.index("for k,f in dict(");j=src.index("s0=open(");k=src.index("A=[(");exec(src[:i]+src[j:k])
for n,f in dict(C='70696851c17168b7',Cn='3739e412c01b1155').items():Image.open(f'Gemini_Generated_Image_{f}.jpeg').convert('RGB').save(f'neve/r_{n}.jpg',quality=96)
import shutil,os
for pos,m,p in((0,'fundicao',''),(1,'ferreiro','n2/'),(3,'serraria',''),(4,'serraria','n2/')):
    v=f'metais/{p}{m}.png';o=f'metais/{p}orig_{m}.png'
    if not os.path.exists(o):shutil.copy(v,o)
    V['um']('C',pos,o).save(v);im=np.asarray(N['um']('Cn',pos,v)).copy();a=np.asarray(Image.open(v))[...,3];lim=cv2.dilate(a,np.ones((5,5)));im[...,3]=np.where(N['yy']<205,np.minimum(im[...,3],lim),im[...,3]);Image.fromarray(im).save(f'metais/{p}neve/{m}.png')
# pinheiros escuros sumiam no fundo escuro da folha: a silhueta vem da versão com neve, e a cor, da folha verde
src2=src[:i]+src[j:k];i2=None
def cru(espaco,f,pos,ref):
    g={};exec((verde if espaco=='V' else s0).replace("    c=q0.copy()","    global Q0,FF;Q0,FF=q0.copy(),F0.copy();c=q0.copy()"),g);g['um'](f,pos,ref);return g['Q0'],g['FF']
def arvores(f,pos,m,p):
    v=f'metais/{p}{m}.png';o=f'metais/{p}orig_{m}.png';o=o if os.path.exists(o) else f'metais/{m}.png';w=f'metais/{p}neve/{m}.png'
    q,F=cru('V',f,pos,o);qn,S=cru('N',f+'n',pos,v)
    S=cv2.morphologyEx(np.maximum(S,F).astype(np.float32),cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(7,7)))
    fora=(N['yy']<205-116+np.abs(N['xx']-155)*.44+2)
    B=(S>.5).astype(np.uint8);n,l,st,_=cv2.connectedComponentsWithStats(1-B);S=np.where((l>0)&(st[l,4]<60),1,S)
    n,l,st,_=cv2.connectedComponentsWithStats((S>.3).astype(np.uint8));S=np.where((l>0)&(st[l,4]<40),0,S)
    for arq,cor in((v,q),(w,qn)):
        a=np.asarray(Image.open(arq)).astype(np.float32).copy();novo=fora&(S*255>a[...,3]);a[...,:3]=np.where(novo[...,None],np.where((S>.6)[...,None],cor,a[...,:3]),a[...,:3]);a[...,3]=np.where(novo,S*255,a[...,3]);Image.fromarray(a.clip(0,255).astype(np.uint8)).save(arq)
arvores('C',3,'serraria','');arvores('C',4,'serraria','n2/')
