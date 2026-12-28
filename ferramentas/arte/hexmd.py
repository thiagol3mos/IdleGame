# peças medievais (311x357+) no hexágono do jogo (342x394): o chão vem do jogo, a construção mantém o tamanho. Saída: assets/md e assets/md/n
import sys,os,glob,shutil;sys.path.insert(0,'/home/claude/idle/hex10')
import cv2,numpy as np
from PIL import Image
from concurrent.futures import ProcessPoolExecutor as PE
import hex10 as X
S='/home/claude/idle/anim/site_cores/assets/';D=S+'md/';os.makedirs(D+'n',exist_ok=True)
X.B={0:X.rd(S+'planicie1.webp'),1:X.rd(S+'neve/planicie1.webp')}
DUNA=X.rd(S+'duna1.webp');DES=X.rd(S+'deserto1.webp')
def um(f):
    n=os.path.basename(f)[:-4];neve=n.endswith('n') and n not in();b=n[:-1] if neve else n;z=X.rd(f);o=z.shape[0]-357
    if z.shape[1]!=311:
        Image.open(f).save(D+('n/' if neve else '')+b+'.webp',quality=90,method=5);return n,'peça'
    if b in('engenharia2',) and not neve:   # vão branco atrás do guindaste
        w=(z[...,:3].min(-1)>232)&(np.arange(z.shape[0])[:,None]<150);z[...,3]=np.where(cv2.dilate(w.astype(np.uint8),np.ones((3,3)))>0,0,z[...,3])
    q=z.copy();q[...,:3]*=q[...,3:]/255
    k=min(1,(250+20)/(250+o)) if o>20 else 1;cy=250+o   # as muito altas encolhem um pouco para caber
    T=np.zeros((394,342,4),np.float32);M=np.float32([[k,0,16+155*(1-k)],[0,k,(21-o+cy)-k*cy]]);T=cv2.warpAffine(q,M,(342,394),flags=cv2.INTER_AREA if k<1 else cv2.INTER_NEAREST);T[...,:3]/=np.maximum(T[...,3:]/255,1e-3)
    seco=b.startswith(('areal','ouro'))
    ant=X.rd;X.rd=lambda _:None
    B0=X.B[0]
    if b.startswith('areal'):X.B[0]=DUNA
    if b.startswith('ouro'):X.B[0]=DES
    try:r=faz(T.clip(0,255),1 if neve else 0,seco,k,29 if neve or seco or b in('monumento','cemiterio','casa') else 19)
    finally:X.rd=ant;X.B[0]=B0
    if seco:   # areia e deserto: some o traço da borda antiga, menos onde passa um objeto
        P=np.asarray(r).astype(np.float32);b0=DUNA if b.startswith('areal') else DES;pol=(np.array([[155,94],[300,156],[300,256],[155,317],[10,256],[10,156]])+[16,21]).astype(np.int32);m=np.zeros((394,342),np.uint8);cv2.polylines(m,[pol],True,1,13);cin=P[...,:3].mean(-1);bh=cv2.morphologyEx(cin,cv2.MORPH_CLOSE,np.ones((11,11)))-cin
        esc=((bh>14)&(m>0)).astype(np.uint8);gr=cv2.morphologyEx((np.abs(P[...,:3]-cv2.GaussianBlur(b0[...,:3],(0,0),6)).sum(-1)>90).astype(np.uint8),cv2.MORPH_OPEN,np.ones((6,6)));tr=cv2.dilate(esc,np.ones((5,5)))*(cv2.dilate(gr,np.ones((3,3)))==0);w=cv2.GaussianBlur(tr.astype(np.float32),(0,0),1)[...,None].clip(0,1);w=np.where(tr[...,None]>0,1,w);P=P*(1-w)+b0*w;r=Image.fromarray(P.clip(0,255).astype(np.uint8))
    r.save(D+('n/' if neve else '')+b+'.webp',quality=90,method=5);return n,round(k,2)
src=open('/home/claude/idle/hex10/hex10.py').read();a=src.index('def faz(');b=src.index('def um(')
code=src[a:b].replace("z=rd(src);p=np.zeros((H,W,4),np.float32);p[CY-205:CY-205+357,CX-155:CX-155+311]=z","p=src")
code=code.replace("alto=(alto>0)&(s[l,4]>25);tc=CY-49","alto=(alto>0)&(s[l,4]>25);faixa=(cv2.dilate(m,np.ones((9,9)))>0)&(cv2.erode(m,np.ones((35,35)))==0);cont=np.bincount(l[faixa],minlength=n);fino=s[:,4]/np.maximum(s[:,2],s[:,3])<4.5;alto&=~((cont[l]>.85*s[l,4])&fino[l]);tc=CY-49").replace("def faz(src,neve,seco=False):","def faz(src,neve,seco=False,k=1,er=19):").replace("m=np.zeros((H,W),np.uint8);cv2.fillPoly","pol=(pol-[171,271])*k+[171,271];m=np.zeros((H,W),np.uint8);cv2.fillPoly").replace("np.ones((19,19))","np.ones((er,er))")
assert 'fino' in code and 'er=19' in code
assert 'faixa' in code
G=dict(np=np,cv2=cv2,Image=Image,W=342,H=394,CX=171,CY=226);yy,xx=np.mgrid[:394,:342];G.update(yy=yy,xx=xx,B=X.B);exec(code,G);faz=G['faz']
if __name__=='__main__':
    with PE(2) as e:r=list(e.map(um,sorted(glob.glob('pecas/*.png'))))
    print(len(r),[x for x in r if x[1] not in(1,1.0,'peça')])
    L=sys.argv[1:] or ['castelo','casa2','mercado','vidraria','tecelagem','olaria','engenharia','engenharia2','monumento','moinho2','areal','ouro','enxofre','mina','caverna','pesca','pantano2','alquimista2','fazendaa','fazenda2i','n/castelo','n/monumento','n/engenharia','n/enxofre','n/casa','n/serraria2','n/fazenda','caca','cemiterio','n/moinho2']
    I=Image.new('RGB',(10*250,3*290),'#20303a')
    for i,n in enumerate(L):z=Image.open(D+n+'.webp').convert('RGBA').resize((249,287));I.paste(z,(i%10*250,i//10*290),z)
    I.save('/tmp/md.png')
