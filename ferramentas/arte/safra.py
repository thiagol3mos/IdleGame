# fases da plantação: recém-plantada (p) e crescendo (v), a partir da folha P do Gemini
src=open('metais.py').read();exec(src[:src.index("B=['camp'")])
import cv2
O=lambda n:np.asarray(Image.open(f'site/assets/{n}.webp').convert('RGBA')).astype(np.float32)
B=['ic3','ic32','irr1','irr1b'];R={}
for j,s in enumerate('pv'):
    for i,n in enumerate(B):R[n+s]=np.asarray(um('P',j*4+i,n)).astype(np.float32)
R['ic3m']=np.asarray(um('P',8,'ic3')).astype(np.float32)
azul=lambda c:(c[...,2]>c[...,0]+18)&(c[...,2]>85)
def limpa(m,f):
    m=cv2.morphologyEx(m.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)));m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((f,f)));k,l,st,_=cv2.connectedComponentsWithStats(m)
    for a in range(1,k):
        if st[a,4]<160:m[l==a]=0
    return m
def mistura(n,q,base=None):
    o=O(n);b=O(base) if base else o;x=np.abs(xx-155);dentro=(yy>205-108+x*.44)&(yy<205+104-x*.44)&(x<138);d=np.abs(cv2.GaussianBlur(q[...,:3],(0,0),1.2)-cv2.GaussianBlur(b[...,:3],(0,0),1.2)).max(2);m=(d>16)&dentro
    if base:
        # os outros lados do canal: muda só onde há planta; a água e as margens de cada desenho ficam
        ouro=(o[...,0]>o[...,2]+48)&(o[...,0]>o[...,1]+4)&(o[...,0]>105)&(yy>118)&(yy<222)&(xx>48)&(xx<236)&dentro&(np.abs(b-o)[...,:3].max(2)>10)
        if base.endswith('b'):ouro&=~((yy<165)&(xx>95)&(xx<190))
        caixa=(xx>172)&(xx<242)&(yy>100)&(yy<172);f=cv2.dilate((azul(q)&caixa).astype(np.uint8),np.ones((5,5)));c=q[...,:3].clip(0,255).astype(np.uint8)
        # na boca do canal do desenho 1, copia a terra do vizinho à esquerda
        lado=np.roll(q,34,1);lado=np.roll(lado,-15,0);q=np.where((f>0)[...,None],lado,q);m=(m|cv2.dilate(ouro.astype(np.uint8),np.ones((3,3))).astype(bool))&~(azul(o)&(cv2.blur(azul(o).astype(np.float32),(5,5))>.5))
        if base[:4]=='irr1' and n[:4]=='irr6':m=m&~cv2.dilate((azul(o)&(np.abs(b-o)[...,:3].max(2)>25)&(xx<110)&(yy<172)).astype(np.uint8),np.ones((11,11))).astype(bool)
    m=limpa(m,11 if not base else 5);a=cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))).astype(np.float32),(0,0),1.1)[...,None]*(o[...,3:]>0);r=o.copy();r[...,:3]=o[...,:3]*(1-a)+q[...,:3]*a;return Image.fromarray(r.clip(0,255).astype('uint8'))
S={}
for s in 'pv':
    S['ic3'+s]=mistura('ic3',R['ic3'+s]);S['ic32'+s]=mistura('ic32',R['ic32'+s])
    for i in range(1,7):
        for b in('','b'):S[f'irr{i}{b}{s}']=mistura(f'irr{i}{b}',R[f'irr1{b}{s}'],None if i==1 else f'irr1{b}')
for k,z in S.items():z.save(f'safra/{k}.png')
o=Image.new('RGB',(7*311,4*357),'#334')
for i,(k,z) in enumerate(S.items()):o.paste(z,(i%7*311,i//7*357),z)
o.save('z.png')
