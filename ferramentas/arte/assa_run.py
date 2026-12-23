import cv2,numpy as np,json,sys
MODO='B';ENT='topo';SF='';RC=None;NIV=5
U='/mnt/user-data/uploads/';BG=np.array([53,48,27.])
S={'1':('83e33399',['floresta','planicie','pomar']),'2':('2f9a0bb8',['pedreira','lago','duna']),'3':('b2610f2a',['caca','fertil','rio']),'6':('822964ec',['canal','barreiro','caverna']),'7':('f8c3a366',['montanha','pantano','costa']),'8':('66eb9185',['vulcao','deserto','ruinas'])}
T={}
AX,AY=155,205  # ponto central do topo dentro do recorte
for k,(f,N) in S.items():
    im=cv2.imread(U+f+'-image.png')
    P=cv2.copyMakeBorder(im,80,20,20,20,cv2.BORDER_CONSTANT,value=BG.tolist())
    for r in range(3):
        for c in range(3):
            cx=[170,511,853][c]+20;tip=[329,659,991][r]+80;cy=tip-147
            Q=P[cy-AY:cy+152,cx-AX:cx+AX+1].copy();d=np.linalg.norm(Q.astype(float)-BG,axis=2)
            a=np.clip((cv2.GaussianBlur(d,(0,0),.5)-20)/22,0,1)
            if N[r]=='vulcao':
                top=np.zeros_like(a);top[:92]=1;a=np.where(top>0,np.clip((d-16)/70,0,1),a)
            poly=np.array([[AX,AY-109],[AX+144,AY-46],[AX+144,AY+84],[AX,AY+146],[AX-144,AY+84],[AX-144,AY-46]]);m=np.zeros(a.shape,np.uint8);cv2.fillPoly(m,[poly],1)
            a=np.where(m>0,1,a)
            # so vale o que esta acima; abaixo do hexagono nada
            yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];a=np.where(yy>AY+147.5-np.abs(xx-AX)*.436,0,a)
            # restos de vizinhos: mantem componentes grandes
            n,l,s,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8));g=1+int(np.argmax(s[1:,4]))
            if N[r]!='vulcao':a=np.where((l==g)|(l==0),a,0)
            T[N[r]+str(c+1)]=np.dstack([Q.astype(float),a])
DD='Downloads/Gemini_Generated_Image_'
def folha(f,N):
    im=cv2.imread(U+DD+f+'.jpeg');bg=np.median(im[:6].reshape(-1,3),0).tolist();P=cv2.copyMakeBorder(im,80,20,20,20,cv2.BORDER_CONSTANT,value=bg);bg=np.array(bg)
    for r in range(3):
        for c in range(3):
            cx=[170,511,852][c]+20;cy=[329,659,991][r]+80-147;Q=P[cy-AY:cy+152,cx-AX:cx+AX+1].copy();d=np.linalg.norm(Q.astype(float)-bg,axis=2);a=np.clip((cv2.GaussianBlur(d,(0,0),.5)-22)/22,0,1)
            m=np.zeros(a.shape,np.uint8);cv2.fillPoly(m,[np.array([[AX,AY-109],[AX+144,AY-46],[AX+144,AY+84],[AX,AY+146],[AX-144,AY+84],[AX-144,AY-46]])],1);a=np.where(m>0,1,a)
            yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];a=np.where(yy>AY+147.5-np.abs(xx-AX)*.436,0,a);n,l,q,_=cv2.connectedComponentsWithStats((a>.3).astype(np.uint8));g=1+int(np.argmax(q[1:,4]));a=np.where((l==g)|(l==0),a,0)
            if N[r]=='vulcao':
                yq=np.mgrid[:a.shape[0],:a.shape[1]];fu=yq[0]<AY-62+0*yq[1];cz=(np.abs(yq[1]-AX)<90)&(yq[0]>62);a=np.where(fu&(m==0),np.where(cz,np.clip((d-12)/70,0,1),0),a)
            T[N[r]+str(c+1)]=np.dstack([Q.astype(float),a])
folha('562199763b587daf',['fertil','floresta','pomar']);folha('91b7d12d342f5003',['pedreira','barreiro','montanha']);folha('c35246fa86449373',['planicie','caca','lago']);folha('0ac6dd4cbe67ff28',['pantano','caverna','ruinas'])
folha('a10000a7390fa4c4',['oA','oB','oC']);folha('0c6863d4136b950a',['deserto','duna','vulcao'])
folha('0e3d19e1dfebc2ab',['ia','ib','ic'])
im=cv2.imread(U+DD+'cfac4964f53714ed.jpeg');bg=np.median(im[:6].reshape(-1,3),0);OBR={}
for i,n in enumerate(['camp','lenha','coleta','pesca','caca','pedra','armazem','oficina','cura']):
    y0,y1=[(50,310),(370,640),(695,985)][i//3];x0=[8,350,692][i%3];Q=im[y0:y1,x0:x0+332];d=np.linalg.norm(Q.astype(float)-bg,axis=2);m=(d>20).astype(np.uint8);m=cv2.morphologyEx(m,3,np.ones((3,3)));k_,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=8);keep=[t for t in range(1,k_) if q[t,4]>25];m=np.isin(l,keep).astype(np.uint8);co,_=cv2.findContours(m,cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
    a=cv2.GaussianBlur(m.astype(np.float32),(0,0),.6);a=np.clip((a-.35)/.5,0,1)*np.clip((cv2.GaussianBlur(d,(0,0),.5)-9)/12,0,1);ys,xs=np.where(m);    
    if n in('camp','cura'):
        Qf=Q.astype(float);te=(Qf[...,0]>Qf[...,2]+6)&(Qf[...,1]>Qf[...,2]);a=a*(1-cv2.GaussianBlur(te.astype(np.float32),(0,0),.6).clip(0,1)*(Qf.mean(-1)<95))
    OBR[n]=(np.dstack([Q.astype(float),a])[ys.min():ys.max()+1,xs.min():xs.max()+1])
cv2.imwrite('check.png',np.vstack([np.hstack([ (T[n+str(i)][...,:3]*T[n+str(i)][...,3:]+np.array([200,60,200.])*(1-T[n+str(i)][...,3:])).astype(np.uint8) for i in(1,2,3)]) for n in('floresta','vulcao','caverna')]))
rng=np.random.default_rng(4)
def tex(src,box,size=1400,ph=46):
    x0,y0,x1,y1=box;p=src[y0:y1,x0:x1].astype(float);h,w=p.shape[:2];out=np.zeros((size,size,3));wt=np.zeros((size,size,1))+1e-6
    k=np.minimum.outer(np.minimum(np.arange(h)+1,h-np.arange(h)),np.ones(w)*999);kx=np.minimum(np.arange(w)+1,w-np.arange(w));f=np.minimum(np.clip(k/ (h*.3),0,1),np.clip(kx/(w*.3),0,1)[None])[...,None]**2
    for y in range(-h//2,size,int(h*.45)):
        for x in range(-w//2,size,int(w*.45)):
            X=x+rng.integers(-5,6);Y=y+rng.integers(-5,6);q=p[:,::-1] if rng.random()<.5 else p
            a,b=max(0,Y),min(size,Y+h);c,d=max(0,X),min(size,X+w)
            if a>=b or c>=d:continue
            F=f[a-Y:b-Y,c-X:d-X]*(1+rng.random()*3);F=F**3;out[a:b,c:d]=out[a:b,c:d]+q[a-Y:b-Y,c-X:d-X]*F;wt[a:b,c:d]+=F
    return out/wt
i7=cv2.imread(U+'f8c3a366-image.png');i2=cv2.imread(U+'2f9a0bb8-image.png');i3=cv2.imread(U+'b2610f2a-image.png')
AREIA=tex(i7,(122,783,196,826));MAR=tex(i7,(540,852,640,905));RASO=tex(i7,(495,845,545,885));LAGO=tex(i3,(112,800,196,862));TERRA=tex(i7,(122,783,196,826))*.0+np.array([38,62,96.])
MAR=MAR.mean((0,1))*.45+MAR*.55
MAR=MAR*np.array([1.02,.9,.78])
_l=T['lago1'][...,:3].astype(np.uint8)
_b=T['oB1'][AY-60:AY+90,AX-130:AX+130,:3];_m=_b[(_b[...,0]-_b[...,2]>50)&(_b[...,0]>110)].mean(0);LAGO=(LAGO-LAGO.mean((0,1)))*.95+_m
def smp(t,X,Y):return t[np.mod(Y.astype(int),1400),np.mod(X.astype(int),1400)]
def ss(a,b,v):
    t=np.clip((v-a)/(b-a),0,1);return t*t*(3-2*t)
cells=json.load(open('mundo.json'));B=np.fromfile('mundo.bin',np.float32).reshape(-1,240,300,3)
CW=292;RH=167.5
yy,xx=np.mgrid[:240,:300];LF=np.zeros((240,300,3),np.float32);ay=np.abs(yy-119.5);Z=np.sign(yy-119.5)*np.where(ay<=52,ay/52*.5,.5+(ay-52)/64*.5);LF[...,0]=np.abs(Z)-.2+.0;Z0=Z.copy();LF[...,1]=9;LF[...,2]=np.where(np.abs(xx-149.5)<151,0,9)
h_l=np.full((AY+152,2*AX+1),9.);h_l[AY-120:AY+120,AX-150:AX+150]=LF[...,0]

def pat(n,box):  # recorte de chao de um hexagono (coords relativas ao centro do topo)
    a,b,c_,d=box;im=T[n][...,:3];return tex(im,(AX+a,AY+b,AX+c_,AY+d))
CHAO={'grama':tex(T['planicie1'][...,:3],(AX-70,AY-45,AX+60,AY+30)),'mata':pat('floresta2',(-60,20,10,62)),
 'brejo':pat('pantano3',(-50,-10,40,40)),'pedra':pat('pedreira1',(-35,30,55,72)),'cinza':pat('vulcao3',(-122,-20,-74,34)),'laranja':pat('deserto3',(-34,72,34,104)),'duna':pat('duna3',(-120,-25,-60,35))}
CHAO['mata']=CHAO['mata']*.7+CHAO['grama']*np.array([.8,.72,.72])*.3
CHAO['oliva']=CHAO['grama']*np.array([.80,.90,1.0])
CL={'M':'grama','X':'cinza','F':'grama','P':'grama','Q':'grama','V':'grama','O':'grama','B':'grama','H':'grama','S':'grama','C':'grama','G':'grama','D':'duna','E':'laranja','U':'grama','K':'grama','R':'grama','N':'grama','L':'grama'}
MED={k:v.mean((0,1)) for k,v in CHAO.items()}
def lab(a):return cv2.cvtColor((np.clip(a,0,255)/255).astype(np.float32),cv2.COLOR_BGR2LAB)
rg=np.random.default_rng(9);GR=[cv2.GaussianBlur(rg.normal(size=(2400,3900)),(0,0),q) for q in(17,6,1.6)];GR=[g/g.std() for g in GR];NZ=GR[0]*.62+GR[1]*.33+GR[2]*.2
RAL=cv2.GaussianBlur(rg.normal(size=(2400,3900)),(0,0),1.3);RAL/=RAL.std()
def nz(a,WX,WY):return a[np.clip((WY+60).astype(int),0,2399),np.clip((WX+60).astype(int),0,3899)]
yy0,xx0=np.mgrid[:AY+152,:2*AX+1];py=yy0-AY;px_=xx0-AX;ay0=np.abs(py);PZ=np.sign(py)*np.where(ay0<=52,ay0/52*.5,.5+(ay0-52)/64*.5);PX=px_/146*.8660254
DIRS=[(np.cos(d*np.pi/3),np.sin(d*np.pi/3)) for d in range(6)]
DE=[.8660254-(PX*a+PZ*b) for a,b in DIRS];DENTRO=np.min(DE,0)>-.012
def viz(x,z):return [(x+1,z),(x+1,z+1),(x,z+1),(x-1,z),(x,z-1),(x+1,z-1)] if z&1 else [(x+1,z),(x,z+1),(x-1,z+1),(x-1,z),(x-1,z-1),(x,z-1)]
def misturar(sp,c,X,Y,limpo=False):
    b=sp.copy();me=CL[c['t']];WX,WY=X+px_,Y+py
    # avanca alguns pixels sobre a emenda, onde existe vizinho de terra
    tem=np.stack([np.full(PX.shape,(GET.get(v) or {'t':'?'})['t'] in CL) for v in viz(c['x'],c['z'])]);qual=np.argmin(DE,0);mn=np.min(DE,0)
    ok=np.take_along_axis(tem,qual[None],0)[0];ext=ok&(mn>-.024)&(mn<.035)&(py<AY)&~((qual==1)|(qual==2))
    fal=1-b[...,3];lum=b[...,:3].mean(-1);esc=ss(62,40,lum)*(mn<.03)
    f=np.maximum(fal,esc)*ext;f=cv2.GaussianBlur(f.astype(np.float32),(0,0),.6)[...,None];b[...,:3]=b[...,:3]*(1-f)+smp(CHAO[me],WX,WY)*f;b[...,3]=np.where(ext,1,b[...,3])
    DENTRO=(mn>-.026)
    q=b[...,:3]
    # o que e chao (pode ser coberto) e o que e objeto
    if limpo:ch=np.ones(PX.shape)
    else:
        L=lab(q);m=lab(CHAO[me][:300,:300]).reshape(-1,3);mu=np.median(m,0);sd=m.std(0)+np.array([5,3,3]);dd=np.sqrt((((L-mu)/sd)**2*np.array([.7,1,1])).sum(-1));ch=ss(3.6,2.3,cv2.GaussianBlur(dd.astype(np.float32),(0,0),1.2))
    for d,(vx,vz) in enumerate(viz(c['x'],c['z'])):
        o=GET.get((vx,vz))
        if o is None or o['t'] not in CL:continue
        ot=CL[o['t']];D=DE[d]
        if ot==me:
            k=ss(.05,.015,D)*np.maximum(ch,.0)*DENTRO;q=q*(1-k[...,None])+smp(CHAO[me],WX,WY)*k[...,None];continue
        sg=1 if me<ot else -1;n=nz(NZ,WX,WY)*sg
        # tom geral aproxima devagar
        k=ss(.42,.0,D)*.32*DENTRO;q=q*(1-k[...,None])+(q*.7+(q-MED[me]+MED[ot])*.3)*k[...,None]
        # fronteira ondulada: o vizinho entra onde o ruido manda
        lim=.02+.15*n;k=ss(-.02,.02,lim-D)
        # respingos: tufos e pedrinhas soltos alem da fronteira
        k=np.maximum(k,ss(1.35,1.75,nz(RAL,WX,WY)*sg+.5*n)*ss(.18 if me in('laranja','pedra','cinza') else .36,.04,D)*.9)
        # linha de encontro sempre coberta pelo chao de um dos dois
        k2=ss(.05,.015,D)*(1-k)*ch*DENTRO;q=q*(1-k2[...,None])+smp(CHAO[me],WX,WY)*k2[...,None]
        k=k*np.maximum(ch,ss(.07,.0,D)*.6)*DENTRO;q=q*(1-k[...,None])+smp(CHAO[ot],WX,WY)*k[...,None]
    b[...,:3]=q;return b
CANAL_PEDRA=False
def enfeites(q,w,s,t,c):
    if t not in('R','K'):return q
    g=np.random.default_rng(c['x']*31+c['z']*7+3);q=np.ascontiguousarray(np.clip(q,0,255).astype(np.uint8));mn=np.min(DE,0)
    ok=(w>.0)&(w<.07)&(mn>.10)&(s>.95);ys,xs=np.where(ok)
    if len(ys)<50:return q.astype(float)
    P=[]
    for _ in range(60):
        i=g.integers(len(ys));y,x=int(ys[i]),int(xs[i])
        if all((y-b)**2+(x-a)**2>26**2 for a,b in P):P.append((x,y))
        if len(P)>=6:break
    for n,(x,y) in enumerate(sorted(P,key=lambda p:p[1])):
        if n%3!=1:
            for k in range(int(g.integers(1,4))):
                a,b=x+int(g.integers(-7,8)),y+int(g.integers(-3,4));R=int(g.integers(3,7));h=max(2,int(R*.68))
                cv2.ellipse(q,(a+1,b+2),(R+1,h),0,0,360,(38,58,66),-1,cv2.LINE_AA);cv2.ellipse(q,(a,b),(R,h),0,0,360,(58,66,70),-1,cv2.LINE_AA);cv2.ellipse(q,(a,b-1),(R-1,h-1),0,0,360,(128,138,140),-1,cv2.LINE_AA);cv2.ellipse(q,(a-1,b-2),(max(1,R-3),max(1,h-3)),0,0,360,(172,182,182),-1,cv2.LINE_AA)
        else:
            for k in range(9):
                a=x+int(g.integers(-8,9));h=int(g.integers(10,22));d=int(g.integers(-5,6));co=[(44,96,70),(52,122,92),(70,148,120)][k%3];cv2.line(q,(a,y+3),(a+d,y-h),co,1 if k%2 else 2,cv2.LINE_AA)
                if k in(1,4,6):cv2.line(q,(a+d,y-h),(a+d,y-h+5),(34,58,104),3,cv2.LINE_AA)
    return q.astype(float)
def MARG(WX,WY):return np.array([88,132,160.])*(.95+.06*nz(NZ,WX,WY)+.08*nz(RAL,WX,WY))[...,None]
def agua(c,X,Y):
    t=c['t'];rng=np.random.default_rng(c['x']*97+c['z']*13);base=T['duna1' if t=='K' else 'planicie%d'%rng.integers(1,4)].copy();yy,xx=np.mgrid[:base.shape[0],:base.shape[1]]
    F=B[c['campo']] if c['campo']>=0 else LF;w=np.full(yy.shape,9.);s=w.copy();h=w+0
    oy,ox=AY-120,AX-150;w[oy:oy+240,ox:ox+300]=F[...,0];s[oy:oy+240,ox:ox+300]=F[...,1];h[oy:oy+240,ox:ox+300]=F[...,2]
    WX,WY=X+xx-AX,Y+yy-AY;top=(h<.868) if t=='K' else (h<.893)
    if t=='K':
        base[...,3]=np.where(yy<AY+30,(h<.875).astype(float),base[...,3]);top=h<.875
        gr=T['planicie%d'%rng.integers(1,4)][...,:3];g2=smp(CHAO['grama'],WX,WY);e=ss(.10,.02,np.min(DE,0))[...,None];gr=gr*(1-e)+g2*e
        g=base.copy();g[...,:3]=gr;gr=misturar(g,c,X,Y)[...,:3]
        n=nz(NZ,WX,WY);R2=nz(RAL,WX,WY);sand=smp(AREIA,WX,WY)
        lim=.80+.10*n;k=ss(.02,-.02,s-lim)*1.0                       # areia
        k=np.maximum(k,ss(1.2,1.6,R2+.4*n)*ss(1.12,.82,s)*.9)      # manchas de areia na grama
        k=k*(1-ss(1.35,1.7,-R2)*ss(.60,.80,s)*.95)                 # tufos de grama na areia
        seca=ss(.16,.0,np.abs(s-lim))[...,None]*.30;gr=gr*(1-seca)+np.array([96,158,172.])*seca
        sand=sand*(1-(ss(.62,.8,s)*.14)[...,None])
        base[...,:3]=np.where(top[...,None],gr*(1-k[...,None])+sand*k[...,None],base[...,:3])
    elif c['campo']>=0:base=misturar(base,c,X,Y)
    q=base[...,:3];px=.012
    A=smp(LAGO,WX,WY);mar=ss(.95,.5,s)[...,None];A=A*(1-mar)+smp(RASO,WX,WY)*mar;A=A*(1-ss(.24,.1,s)[...,None])+smp(MAR,WX,WY)*ss(.24,.1,s)[...,None]
    rio_=(1-ss(.95,.5,s));A=A*(1+.10*ss(-.1,-.01,w)[...,None]);li=(np.exp(-((w+.045+.010*nz(NZ,WX,WY))/.010)**2)*.40*rio_)[...,None];A=A*(1-li)+np.array([222,206,170.])*li
    if t!='K':
        mg=MARG(WX,WY);kr=ss(.085,.06,w+.022*nz(NZ,WX,WY)+.010*nz(RAL,WX,WY))
        te=np.array([52,84,120.])*(.92+.10*nz(NZ,WX,WY)+.13*nz(RAL,WX,WY))[...,None];kt=ss(.125,.07,w+.022*nz(NZ,WX,WY)+.012*nz(RAL,WX,WY))
        cn=np.zeros(w.shape)
        if MODO=='B':
            if t=='N':cn[:]=1
            elif c.get('usa',-1)>=0:
                wr=np.full(w.shape,9.);wr[oy:oy+240,ox:ox+300]=B[c['semcanal']][...,0];cn=ss(.03,.13,wr-w+.02*nz(NZ,WX,WY))
        bank=mg*(1-cn[...,None])+te*cn[...,None];k=(kr*(1-cn)+kt*cn)[...,None];q=q*(1-k)+bank*k
        # barranco: faixa de terra logo abaixo da borda de cima
        up=np.vstack([np.full((6,w.shape[1]),9.),w[:-6]]);lip=((w<0)&(up>0)&top)[...,None]
    else:
        k=(ss(.16,.0,w)*(1-ss(.72,.98,s)))[...,None]*.38;q=q*(1-k)+np.array([88,132,166.])*k;fz=ss(.72,.98,s);kb=(ss(.075,.055,w)*fz)[...,None];q=q*(1-kb)+MARG(WX,WY)*kb;up=np.vstack([np.full((6,w.shape[1]),9.),w[:-6]]);lip=((w<0)&(up>0)&top&(fz>.5+.25*np.sin(WX*.4)))[...,None]
    k=ss(px,-px,w)[...,None];q=q*(1-k)+A*k
    q=np.where(lip,(np.array([84,90,94.]) if (t=='N' and CANAL_PEDRA) else np.array([44,66,92.]))*(.8+.45*np.abs(np.sin(np.floor(WX/3)*12.9898)*43758.5453%1))[...,None],q)
    fo=(np.exp(-((w+.03+.012*np.sin(WX*.35+WY*.2))/.016)**2)[...,None]*mar)*.95+(np.exp(-((w+.15+.02*np.sin(WX*.21))/.010)**2)[...,None]*mar)*.45
    q=q*(1-fo)+np.array([248,250,246.])*fo
    q=enfeites(q,w,s,t,c);base[...,:3]=np.where(top[...,None],q,base[...,:3]);return base
def sea(X,Y):
    b=T['duna1'].copy();yy,xx=np.mgrid[:b.shape[0],:b.shape[1]];WX,WY=X+xx-AX,Y+yy-AY
    b[...,3]=0;poly=np.array([[AX,AY-116],[AX+147,AY-52],[AX+147,AY+84],[AX,AY+148],[AX-147,AY+84],[AX-147,AY-52]]);m=np.zeros(b.shape[:2],np.uint8);cv2.fillPoly(m,[poly],1);b[...,3]=m
    side=yy>AY+116-np.abs(xx-AX)*.436;q=smp(MAR,WX,WY);b[...,:3]=np.where(side[...,None],q*.55,q);return b
O=np.zeros((int(12*RH+430),int(13.2*CW),3))+BG
def put(sp,X,Y,ax,ay):
    x,y=int(round(X-ax)),int(round(Y-ay));h,w=sp.shape[:2];a,b=max(0,y),min(O.shape[0],y+h);c,d=max(0,x),min(O.shape[1],x+w)
    if a<b and c<d:q=sp[a-y:b-y,c-x:d-x];O[a:b,c:d]=O[a:b,c:d]*(1-q[...,3:])+q[...,:3]*q[...,3:]
casa=cv2.imread('/home/claude/nb/casa.png',-1).astype(float);k=292/912*.66;casa=cv2.resize(casa,None,fx=k,fy=k,interpolation=cv2.INTER_AREA);casa[...,3]/=255
L={'M':'montanha','X':'vulcao','F':'floresta','P':'planicie','Q':'pedreira','V':'caverna','O':'pomar','B':'barreiro','H':'planicie','S':'pantano','C':'caca','G':'fertil','D':'duna','E':'deserto','U':'ruinas'}
def rio_do_lago(g,X,Y):
    q=g[...,:3];az=((q[...,0]-q[...,2]>38)&(q[...,0]>95)&(np.min(DE,0)>.06)).astype(np.uint8);az=cv2.morphologyEx(az,cv2.MORPH_CLOSE,np.ones((9,9)));n,l,k,_=cv2.connectedComponentsWithStats(az);az=(l==1+int(np.argmax(k[1:,4]))).astype(np.uint8)
    wl=(cv2.distanceTransform(1-az,cv2.DIST_L2,5)-cv2.distanceTransform(az,cv2.DIST_L2,5))/168.6;WX,WY=X+px_,Y+py
    lar=.2+.16*ss(.66,.36,PX);wr=np.abs(PZ)-lar+nz(NZ,WX,WY)*.035*.35;wr=np.where(PX<.22,9,wr)
    k=.16*np.clip((.866-PX)/.28,0,1)+1e-6;h=np.maximum(k-np.abs(wl-wr),0)/k;u=np.minimum(wl,wr)-h*h*k/4
    A=smp(LAGO,WX,WY);A=A*(1+.10*ss(-.1,-.01,u)[...,None]);li=(np.exp(-((u+.045+.010*nz(NZ,WX,WY))/.010)**2)*.40)[...,None];A=A*(1-li)+np.array([222,206,170.])*li
    muda=ss(.0,.012,wl-u)*ss(.50,.55,PX)*(np.min(DE,0)>-.026)
    b=ss(.085,.06,u+.022*nz(NZ,WX,WY)+.010*nz(RAL,WX,WY))[...,None];N_=q*(1-b)+MARG(WX,WY)*b
    up=np.vstack([np.full((6,u.shape[1]),9.),u[:-6]]);lip=((u<0)&(up>0))[...,None];a=ss(.012,-.012,u)[...,None];N_=N_*(1-a)+A*a;N_=np.where(lip,np.array([44,66,92.])*(.8+.45*np.abs(np.sin(np.floor(WX/3)*12.9898)*43758.5453%1))[...,None],N_)
    g=g.copy();g[...,:3]=q*(1-muda[...,None])+N_*muda[...,None];return g
def grade_t(b,t):
    # grade so no chao: objetos ficam por cima da linha
    mn=np.min(DE,0);li=ss(.013,.006,np.abs(mn-.002));me=CL.get(t,'grama')
    if t not in('~','K','R','N','L'):
        L_=lab(b[...,:3]);m=lab(CHAO[me][:300,:300]).reshape(-1,3);mu=np.median(m,0);sd=m.std(0)+np.array([6,4,4]);dd=np.sqrt((((L_-mu)/sd)**2).sum(-1));li=li*ss(4.6,3.2,cv2.GaussianBlur(dd.astype(np.float32),(0,0),1.6))
    li=(li*.4*(b[...,3]>.6))[...,None];b=b.copy();b[...,:3]=b[...,:3]*(1-li)+np.array([28,46,36.])*li;return b
TUDO=cells;cells=[c for c in cells if c['r']<=NIV];GET={(c['x'],c['z']):c for c in cells}
FIT={}
CONS={(4,2):'oA1',(5,1):'oA2',(3,3):'oA3',(1,3):'oB1',(0,1):'oB2',(5,4):'oB3',(1,5):'oC1',(1,4):'oC2',(5,2):'oC3'};ACHOU={}
CONS[(4,5)]={'topo':'ia1','seca':'ic1'}.get(ENT,'ib1')
def objetos(b):
    L=lab(b[...,:3]);m=lab(CHAO['grama'][:300,:300]).reshape(-1,3);mu=np.median(m,0);sd=m.std(0)+np.array([4,3,3]);dd=np.sqrt((((L-mu)/sd)**2).sum(-1))
    o=(cv2.GaussianBlur(dd.astype(np.float32),(0,0),1.)>3.1)&(b[...,3]>.5)&(yy0<AY+118-np.abs(xx0-AX)*.436)
    n,l,q,_=cv2.connectedComponentsWithStats(o.astype(np.uint8),connectivity=8);return np.isin(l,[i for i in range(1,n) if q[i,4]>60]),l,q
def encaixar(b,nome,X,Y):
    o,l,q=objetos(b);ob=cv2.dilate(o.astype(np.uint8),np.ones((5,5)))>0;bloq=ob.copy();bloq[:AY-38]=False
    if nome=='caca':bloq&=False
    dentro=np.min(DE,0)>.05;melhor=None
    area=np.zeros(o.shape)
    if nome=='caca':
        for i in range(1,len(q)):
            if q[i,4]<9000:area[l==i]=1
    for f in (np.arange(.60,.33,-.02) if nome!='caca' else [.50]):
        sp=cv2.resize(OBR[nome],None,fx=f,fy=f,interpolation=cv2.INTER_AREA);h,w=sp.shape[:2];M=sp[...,3]>.4
        for cy in range(AY-10,AY+100,4):       # cy = base
            for cx in range(AX-70,AX+71,4):
                y0,x0=cy-h,cx-w//2
                if y0<0 or x0<0 or x0+w>b.shape[1] or cy>b.shape[0]:continue
                if (M[h//2:]&~dentro[y0+h//2:cy,x0:x0+w]).any():continue
                cst=(M&bloq[y0:cy,x0:x0+w]).sum()/M.sum()
                if cst<=.004:
                    e=abs(cx-AX)+abs(cy-(AY+55))*.6+(len([i for i in np.unique(l[y0:cy,x0:x0+w][M]) if i>0 and q[i,4]>250])*90 if nome=='caca' else 0)
                    if melhor is None or e<melhor[0]:melhor=(e,f,sp,x0,y0,M)
        if melhor:break
    if melhor is None:print('sem espaco',nome);return b,None
    _,f,sp,x0,y0,M=melhor;h,w=M.shape;print(nome,'escala',round(float(f),2))
    # animais ou moitas que ainda encostam saem do lugar
    zona=np.zeros(o.shape,bool);zona[y0:y0+h,x0:x0+w]=cv2.dilate(M.astype(np.uint8),np.ones((9,9)))>0
    if nome=='caca':
        ids=[i for i in np.unique(l[zona&(yy0>AY-60)]) if i>0 and q[i,4]<6000];m=cv2.GaussianBlur(cv2.dilate(np.isin(l,ids).astype(np.uint8),np.ones((9,9))).astype(np.float32),(0,0),1.5)[...,None];b=b.copy();b[...,:3]=b[...,:3]*(1-m)+smp(CHAO['grama'],X+px_,Y+py)*m
    return b,(sp,x0-AX+w/2,y0-AY+h,float(f))
def irrigar(b,X,Y):
    WX,WY=X+px_,Y+py;x,y=px_.astype(float),py.astype(float);n1=nz(NZ,WX,WY);n2=nz(RAL,WX,WY);q=b[...,:3].copy()
    az=((q[...,0]>q[...,2]+22)&(q[...,0]>q[...,1]-4)&(b[...,3]>.5)).astype(np.float32);az=ss(.25,.75,cv2.GaussianBlur(az,(0,0),.6))[...,None]
    if ENT=='seca':
        lu=cv2.GaussianBlur((n2>1.0).astype(np.float32),(0,0),.5)
        t=np.array([84,124,162.])*(1+.07*n1+.05*n2)[...,None]*(1-.33*lu)[...,None];q=q*(1-az)+t*az;pt=cv2.dilate((az[...,0]>.2).astype(np.uint8),np.ones((7,7)))>0;azul=pt&(q[...,0]>q[...,2]-14)&(q[...,0]>q[...,1]-14);l_=q.mean(-1)[...,None];q=np.where(azul[...,None],np.array([.62,.95,1.35])*np.minimum(l_,80),q);b=b.copy();b[...,:3]=q;return b
    ref=q[az[...,0]>.9].mean(0);A0=smp(LAGO,WX,WY);q=q*(1-az)+((q-ref)*.75+A0)*az
    P=[(-81,-93,15),(-73,-84,14),(-71,-66,8),(-65,-50,5)] if ENT=='topo' else [(-160,1,11),(-144,1,11),(-126,-1,7.5),(-108,-4,5)]
    w=np.full(x.shape,99.);R=np.zeros(x.shape)
    for (a,b_,r0),(c_,d,r1) in zip(P,P[1:]):
        t=np.clip(((x-a)*(c_-a)+(y-b_)*(d-b_))/((c_-a)**2+(d-b_)**2),0,1);r=r0+(r1-r0)*t;v=np.hypot(x-a-t*(c_-a),y-b_-t*(d-b_))-r;R=np.where(v<w,r,R);w=np.minimum(w,v)
    w=w+n2*.35+n1*.25;te=np.array([52,84,120.])*(.92+.10*n1+.13*n2)[...,None]
    kb=(ss(13,6.5,w+2.2*n1+1.3*n2)*np.clip((R-4.5)/3,0,1))[...,None]*(1-az);q=q*(1-kb)+te*kb
    up=cv2.remap(w.astype(np.float32),xx0.astype(np.float32),(yy0-np.clip(R*.55,1.6,6)).astype(np.float32),cv2.INTER_LINEAR,borderValue=99)
    A=smp(LAGO,WX,WY);br=(np.exp(-((w+R*.45)/.9)**2)*(up<0)*.34*np.clip((R-5)/3,0,1))[...,None];A=A*(1-br)+np.array([222,206,170.])*br
    lip=(ss(-.4,.5,up)*np.clip((R-5)/3,0,1)*(1-az[...,0]*(R<8)))[...,None];bar=np.array([44,66,92.])*(.8+.45*np.abs(np.sin(np.floor(WX/3)*12.9898)*43758.5453%1))[...,None];A=A*(1-lip)+bar*lip
    a=ss(.55,-.55,w)[...,None];q=q*(1-a)+A*a
    b=b.copy();b[...,:3]=q;return b

OBRAS={}
if NIV>=2:OBRAS.update({(6,5):'oA1',(5,6):'oA2',(7,6):'oB1',(6,7):'casa'})
if NIV>=3:OBRAS.update({(5,5):'casa',(5,7):'oC2',(7,4):'oB2'})
if NIV>=4:OBRAS.update({(7,7):'casa',(4,7):'oC1',(5,8):'oC3',(8,7):'ia1'})
if NIV>=5:OBRAS.update({(6,9):'casa'})

import collections
from PIL import Image
OUT='/home/claude/idle/site/assets/'
GET=collections.defaultdict(lambda:{'t':'P'})
def salva(n,b,q=88):
    a=np.dstack([b[...,2::-1].clip(0,255),b[...,3:4].clip(0,1)*255]).astype(np.uint8);Image.fromarray(a,'RGBA').save(OUT+n+'.webp',quality=q,method=6)
def comp(b,sp,X,Y,ax,ay,somb=True):
    b=b.copy()
    def p(q,X,Y,ax,ay):
        x,y=int(round(X-ax)),int(round(Y-ay));h,w=q.shape[:2];a0,b0=max(0,y),min(b.shape[0],y+h);c0,d0=max(0,x),min(b.shape[1],x+w);z=q[a0-y:b0-y,c0-x:d0-x];al=z[...,3:];bb=b[a0:b0,c0:d0];na=al+bb[...,3:]*(1-al);bb[...,:3]=(z[...,:3]*al+bb[...,:3]*bb[...,3:]*(1-al))/np.maximum(na,1e-4);bb[...,3:]=na
    if somb:
        h,w=sp.shape[:2];sh=np.zeros((h+30,w+30),np.float32);sh[15+int(h*.5):15+h,15:15+w]=cv2.resize(sp[...,3],(w,h))[int(h*.5):];sh=cv2.GaussianBlur(sh,(0,0),5)*.42
        p(np.dstack([np.zeros((h+30,w+30,3))+np.array([14,34,24.]),sh]),X+5,Y+4,ax+15,ay+15)
    p(sp,X,Y,ax,ay);return b
def tile(n,t):return misturar(T[n],{'t':t,'x':0,'z':0},600,600)
fam={'planicie':'P','floresta':'F','pomar':'O','fertil':'G','caca':'C','pedreira':'Q','barreiro':'B','montanha':'M','caverna':'V','pantano':'S','ruinas':'U'}
for n,t in fam.items():
    for i in(1,2,3):salva(n+str(i),grade_t(tile(n+str(i),t),t))
for i in(1,2,3):salva('base%d'%i,tile('planicie%d'%i,'P'))
for n,t in(('oA1','F'),('oA2','O'),('oA3','C'),('oB2','Q'),('oC1','P'),('oC2','P'),('oC3','P'),('ic3','G')):salva(n,grade_t(tile(n,t),t))
# nao grama: sem vizinhos
G2=GET;GET=collections.defaultdict(lambda:None)
for n,t in(('vulcao','X'),('deserto','E'),('duna','D')):
    for i in(1,2,3):salva(n+str(i),misturar(T[n+str(i)],{'t':t,'x':0,'z':0},600,600))
salva('basek',T['duna1']);GET=G2
# irrigada por lado
PL={6:('ia1',(-73,-84),(-71,-66),(-65,-50),14),1:('ia2',(73,-84),(68,-64),(62,-46),14),2:('ia3',(146,1),(126,3),(110,5),11),5:('ib1',(-146,1),(-126,-1),(-108,-4),11),4:('ib2',(-73,84),(-66,66),(-58,48),14),3:('ib3',(73,84),(70,68),(66,52),14)}
src='''def irrigar(b,X,Y):
    WX,WY=X+px_,Y+py;x,y=px_.astype(float),py.astype(float);n1=nz(NZ,WX,WY);n2=nz(RAL,WX,WY);q=b[...,:3].copy()
    az=((q[...,0]>q[...,2]+22)&(q[...,0]>q[...,1]-4)&(b[...,3]>.5)).astype(np.float32);az=ss(.25,.75,cv2.GaussianBlur(az,(0,0),.6))[...,None]
    ref=q[az[...,0]>.9].mean(0);A0=smp(LAGO,WX,WY);q=q*(1-az)+((q-ref)*.75+A0)*az
    P=PONTOS
    w=np.full(x.shape,99.);R=np.zeros(x.shape)
    for (a,b_,r0),(c_,d,r1) in zip(P,P[1:]):
        t=np.clip(((x-a)*(c_-a)+(y-b_)*(d-b_))/((c_-a)**2+(d-b_)**2),0,1);r=r0+(r1-r0)*t;v=np.hypot(x-a-t*(c_-a),y-b_-t*(d-b_))-r;R=np.where(v<w,r,R);w=np.minimum(w,v)
    w=w+n2*.35+n1*.25;te=np.array([52,84,120.])*(.92+.10*n1+.13*n2)[...,None]
    kb=(ss(13,6.5,w+2.2*n1+1.3*n2)*np.clip((R-4.5)/3,0,1))[...,None]*(1-az);q=q*(1-kb)+te*kb
    up=cv2.remap(w.astype(np.float32),xx0.astype(np.float32),(yy0-np.clip(R*.55,1.6,6)).astype(np.float32),cv2.INTER_LINEAR,borderValue=99)
    A=smp(LAGO,WX,WY);br=(np.exp(-((w+R*.45)/.9)**2)*(up<0)*.34*np.clip((R-5)/3,0,1))[...,None];A=A*(1-br)+np.array([222,206,170.])*br
    lip=(ss(-.4,.5,up)*np.clip((R-5)/3,0,1)*(1-az[...,0]*(R<8)))[...,None];bar=np.array([44,66,92.])*(.8+.45*np.abs(np.sin(np.floor(WX/3)*12.9898)*43758.5453%1))[...,None];A=A*(1-lip)+bar*lip
    a=ss(.55,-.55,w)[...,None];q=q*(1-a)+A*a
    b=b.copy();b[...,:3]=q;return b
'''
for l,(n,e,m_,f_,r0) in PL.items():
    ns=dict(globals());ns['PONTOS']=[(e[0]*1.1,e[1]*1.1,r0+.5),(e[0],e[1],r0),(m_[0],m_[1],8 if r0>12 else 7.5),(f_[0],f_[1],5)];exec(src,ns);salva('irr%d'%l,grade_t(ns['irrigar'](tile(n,'G'),600,600),'G'))
ns=dict(globals());ns['PONTOS']=[(900,900,1),(901,901,1)];exec(src,ns)
# compostos
k_=292/912*.66
pl=lambda i,t='P':grade_t(tile('planicie%d'%i,t),t)
for i in(1,2,3):salva('casa%d'%i,comp(pl(i),casa,AX,AY,505*k_,602*k_))
def esc(n,f):return cv2.resize(OBR[n],None,fx=f,fy=f,interpolation=cv2.INTER_AREA)
sp=esc('camp',.62);salva('camp',comp(pl(1),sp,AX,AY+30,sp.shape[1]/2,sp.shape[0]*.72))
for n,o,t,nn,f,dy in(('barreiro1','pedra','B','obarreiro',.42,58),('pantano1','coleta','S','opantano',.42,86),('montanha1','pedra','M','omontanha',.4,88),('caverna1','pedra','V','ocaverna',.36,92)):
    sp=esc(o,f);salva(nn,comp(grade_t(tile(n,t),t),sp,AX+(0 if n!='caverna1' else -40),AY+dy,sp.shape[1]/2,sp.shape[0]))
# lagos crus e distancia da agua
for n in('lago1','lago2','lago3','oB1'):
    b=tile(n,'L');salva(n,b);q=b[...,:3]
    az=((q[...,0]-q[...,2]>38)&(q[...,0]>95)&(np.min(DE,0)>.06)).astype(np.uint8);az=cv2.morphologyEx(az,cv2.MORPH_CLOSE,np.ones((9,9)));nn,l,k,_=cv2.connectedComponentsWithStats(az);az=(l==1+int(np.argmax(k[1:,4]))).astype(np.uint8)
    wl=cv2.distanceTransform(1-az,cv2.DIST_L2,5)-cv2.distanceTransform(az,cv2.DIST_L2,5);cv2.imwrite(OUT+n+'_d.png',np.clip(wl+128,0,255).astype(np.uint8))
# texturas repetiveis
def rep(t,n=512,b=90):
    a=t[:n+b,:n+b].astype(float);w=np.linspace(0,1,b)[None,:,None];a[:,:b]=a[:,:b]*w+a[:,n:n+b]*(1-w);w=w.transpose(1,0,2);a[:b]=a[:b]*w+a[n:n+b]*(1-w);return a[:n,:n]
for n,t in dict(grama=CHAO['grama'],laranja=CHAO['laranja'],duna=CHAO['duna'],cinza=CHAO['cinza'],areia=AREIA,raso=RASO,lago=LAGO,mar=MAR).items():
    Image.fromarray(rep(t)[...,::-1].clip(0,255).astype(np.uint8)).save(OUT+'t_'+n+'.webp',quality=90)
r_=np.random.default_rng(5)
def per(sg,N=512):
    f=np.fft.fftfreq(N);g=np.exp(-2*(np.pi*sg)**2*(f[:,None]**2+f[None]**2));z=np.fft.ifft2(np.fft.fft2(r_.normal(size=(N,N)))*g).real;return z/z.std()
nzp=per(17)*.62+per(6)*.33+per(1.6)*.2;ralp=per(1.3)
Image.fromarray(np.dstack([np.clip(nzp*32+128,0,255),np.clip(ralp*32+128,0,255),np.zeros((512,512))]).astype(np.uint8)).save(OUT+'ruido.png')
import pessoas
for n in(1,2,3,4):salva('lobos%d'%n,pessoas.lobos(n) if n>1 else pessoas.lobos(2)[:, :62],95)
for a in(None,'machado','lanca','arco'):
    for n in(1,4):salva('bat%d_%s'%(n,a or 'nada'),pessoas.batedores(n,a),95)
