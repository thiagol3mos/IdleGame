# fases da fazenda dos Metais (planta, cresce, colhe; com e sem canal), pedra de moer nova e gravação de tudo em site/assets/mt
import cv2,numpy as np,os,json
from PIL import Image
for n,f in(('S1','36f6135ad3cc09b9'),('S1i','ad447bae505cce19')):Image.open(f'Gemini_Generated_Image_{f}.jpeg').convert('RGB').save(f'neve/r_{n}.jpg',quality=96)
t=open('metais_resto.py').read();a0=open('metais_n2.py').read();i=a0.index("for k,f in dict(");j=a0.index("s0=open(");k=a0.index("A=[(")
p=t.index('b0=a0[j:k]');b=t[p:t.index("    for n,f in F.items()",p)];exec('\n'.join(l.strip() for l in b.split('\n')))
os.makedirs('metais/faz',exist_ok=True)
for q,r in enumerate(('metais/fazenda.png','metais/n2/fazenda.png')):
    for c,s in enumerate('pv '):
        for f,ir in(('S1',''),('S1i','i')):
            n=f"fazenda{'2' if q else ''}{ir}{s.strip()}";im=np.asarray(V['um'](f,q*3+c,r)).copy();a=np.asarray(Image.open(r))[...,3];lim=cv2.dilate(a,np.ones((7,7)));im[...,3]=np.minimum(im[...,3],lim);Image.fromarray(im).save(f'metais/faz/{n}.png')
V['um']('S1',6,'site/assets/mo1.webp').save('metais/faz/moer.png');N['um']('S1i',6,'metais/faz/moer.png').save('metais/faz/moer_n.png')
os.makedirs('site/assets/mt/n',exist_ok=True);NM=[]
def g(src,dst,q=90):Image.open(src).convert('RGBA').save(f'site/assets/mt/{dst}.webp',quality=q,method=6)
B='centro casa fundicao ferreiro mina caverna serraria fazenda curral coleta pesca pedreira argila pantano caca armazem curandeiro moinho padaria adega churrasqueira poco cemiterio monumento porto agua'.split()
for n in B:
    for p,s in(('',''),('n2/','2')):
        if n=='monumento' and s or n=='cemiterio' and s:continue
        if n!='fazenda':g(f'metais/{p}{n}.png',n+s)
        g(f'metais/{p}neve/{n}.png','n/'+n+s)
for f in os.listdir('metais/faz'):
    n=f[:-4]
    if n=='moer_n':g('metais/faz/'+f,'n/moer')
    else:g('metais/faz/'+f,n)
for s in('','2'):Image.open(f'metais/pesca{s}_d.png').save(f'site/assets/mt/pesca{s}_d.png')
