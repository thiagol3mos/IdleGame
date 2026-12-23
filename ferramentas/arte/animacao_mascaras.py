import cv2,numpy as np,json
from PIL import Image
A='site/assets/';le=lambda n:np.array(Image.open(A+n+'.webp').convert('RGBA'))
yy,xx=np.mgrid[:357,:311];baixo=(205+116-np.abs(xx-155)*.44)   # borda de baixo do topo
E3=np.ones((3,3),np.uint8);EL=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
gr=le('planicie1');CER={}
# ---- caca sem cervos
CX={'caca1':[(80,130,142,212),(155,175,230,232),(72,205,140,262)],'caca2':[(60,185,138,242),(155,160,220,232)],'caca3':[(75,130,145,207),(62,198,142,250),(155,165,214,238)],'oA3':[(134,94,186,144),(192,92,252,156)]}
EX={'caca3':[(138,196,154,228),(214,190,226,236)],'oA3':[(180,106,196,138),(224,96,262,134)]}
def cervos(n):
    a=le(n);r,g,b=[a[...,i].astype(int) for i in range(3)];m=np.zeros(r.shape,np.uint8);L=[]
    for x0,y0,x1,y1 in CX[n]:
        s=np.zeros_like(m);s[y0:y1,x0:x1]=((r>g+14)|((r+g+b)<190)|((b>95)&(r>120)))[y0:y1,x0:x1];s=cv2.morphologyEx(s,3,EL(9 if n!='caca1' and n!='caca2' else 5));k,l,q,_=cv2.connectedComponentsWithStats(s);i=1+int(np.argmax(q[1:,4]));s=(l==i).astype(np.uint8);x,y,w,h=q[i][:4];L.append([int(x+w/2-155),int(y+h-205)]);m|=s
    sh=cv2.dilate(m,EL(7));sh|=cv2.dilate(m,EL(21))*((g<120)&(r<g)&(r>g*.78)).astype(np.uint8)
    
    for x0,y0,x1,y1 in EX.get(n,[]):sh[y0:y1,x0:x1]=1
    w=cv2.GaussianBlur(cv2.dilate(sh,E3).astype(np.float32),(0,0),1.2)[...,None].clip(0,1);o=a.astype(float);o[...,:3]=o[...,:3]*(1-w)+gr[...,:3]*w;o[...,3]=o[...,3]*(1-w[...,0])+gr[...,3]*w[...,0];return o.astype(np.uint8),L
for n in('caca1','caca2','caca3','oA3'):
    o,L=cervos(n);Image.fromarray(o).save(A+n+'s.webp',quality=92);CER[n]=L
# ---- mascaras: R balanço, G agua, B fogo (metade do tamanho)
def masc(n):
    a=le(n).astype(int);r,g,b=a[...,0],a[...,1],a[...,2];op=a[...,3]>120;ok=op&(yy<baixo-9)
    fol=ok&(g>45)&(r<g*.80)&(b<g*.95)&(g-b>8);fol|=ok&(g<120)&(g>40)&(r<g*.92)&(b<g*.6)&(yy<205-90)
    if n[:4]in('caca','ic3','irr1','fert')or n[:2]in('ic','ir')or n[:3]=='oA3':fol|=ok&(r>g*1.02)&(r<g*1.35)&(g>112)&(b<g*.56)
    f=fol.astype(np.uint8);f=cv2.morphologyEx(f,2,E3)if 0 else f;f=cv2.morphologyEx(f,3,EL(15 if n[:4]in('poma','fert','ic3')or n=='oA2' or n[:3]=='irr' else 7));k,l,q,_=cv2.connectedComponentsWithStats(f);f=np.isin(l,[i for i in range(1,k)if q[i,4]>(400 if n[:3]in('fer','ic3','irr') else 60)]).astype(np.float32)
    f=cv2.GaussianBlur(f,(0,0),2)
    ag=np.zeros(f.shape,np.float32)
    if n[:4]=='pant'or n[:4]=='opan':
        w=ok&(b>g*.62)&(r<g*.75)&(g<105)&(yy>150);w=cv2.morphologyEx(w.astype(np.uint8),2,E3);w=cv2.morphologyEx(w,3,EL(5));ag=cv2.GaussianBlur(w.astype(np.float32),(0,0),1);f*=1-ag
    fo=(op&(r>225)&(g>95)&(b<130)&(r>g+25)).astype(np.uint8)
    if n in('camp','oC1','ocaverna','olaria','curandeiro2'):k,l,q,_=cv2.connectedComponentsWithStats(cv2.dilate(fo,E3));fo=np.isin(l,[i for i in range(1,k)if q[i,4]>25]).astype(np.float32);fo=cv2.GaussianBlur(cv2.dilate(fo,EL(5)),(0,0),1.5)
    else:fo=np.zeros_like(f)
    z=np.dstack([f,ag,fo]);z=cv2.resize(z,(156,179),interpolation=cv2.INTER_AREA);return(z*255).clip(0,255).astype(np.uint8)
if __name__=='__main__':
    M=[t+i for t in('floresta','pomar','fertil','pantano','ruinas')for i in'123']+['caca1s','caca2s','caca3s','oA3s','oA1','oA2','ic3','camp','oC1','opantano','irr1','irr2','irr3','irr4','irr5','irr6','ocaverna','omontanha','olaria','curandeiro2']+['montanha1','montanha2','montanha3','caverna1','caverna2','caverna3']
    H=(len(M)+7)//8;W=np.zeros((H*179,8*156,3),np.uint8)
    for i,n in enumerate(M):W[i//8*179:i//8*179+179,i%8*156:i%8*156+156]=masc(n)
    Image.fromarray(W).save(A+'mascaras.png');json.dump({'m':M,'cervos':CER},open('anim.json','w'));print(CER)
