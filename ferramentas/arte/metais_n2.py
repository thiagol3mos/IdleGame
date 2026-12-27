# nível 2 das construções dos Metais e a mina da caverna, com e sem neve
import cv2,numpy as np
from PIL import Image
for k,f in dict(N2A='27ccb715bb43bce3',N2An='7be7000648635109',N2B='290475ef45bb3733',N2Bn='3ba09f1dde64d39f').items():Image.open(f'Gemini_Generated_Image_{f}.jpeg').convert('RGB').save(f'neve/r_{k}.jpg',quality=96)
s0=open('encaixa.py').read();s0=s0[:s0.index("def peca(")].replace("f'site/assets/{nome}.webp'","nome")
i=s0.index("    # beirada de cima");j=s0.index("    if rel:print")
verde=s0[:i]+"""    f0=np.clip((D-20)/50,0,1)[...,None];O3=or_[...,:3];bei=(dentro&(yy<205+116-np.abs(xx-155)*.44))[...,None];c=np.where(bei&(f0<1),q0*f0+O3*(1-f0),c)
"""+s0[j:]
V={};exec(verde,V);N={};exec(s0,N)
A=[('caverna','site/assets/ocaverna2.webp',''),('caverna','site/assets/ocaverna2.webp','n2/')]+[(m,f'metais/{m}.png','n2/') for m in 'mina fundicao ferreiro serraria fazenda curral caravana'.split()]
B=[(m,f'metais/{m}.png','n2/') for m in('centro','casa')]
for f,L in(('N2A',A),('N2B',B)):
    for i,(m,ref,p) in enumerate(L):
        v=f'metais/{p}{m}.png';V['um'](f,i,ref).save(v)
        im=np.asarray(N['um'](f+'n',i,v)).copy();a=np.asarray(Image.open(v))[...,3]   # sem fumaça: só onde já havia desenho
        lim=cv2.dilate(a,np.ones((5,5)));im[...,3]=np.where(N['yy']<205,np.minimum(im[...,3],lim),im[...,3]);Image.fromarray(im).save(f'metais/{p}neve/{m}.png')
# metal com a cor da época (regra do Thiago): bigorna, serra e trilhos que saíram cinza
def bronze(p,R,claro=255,azul=0):
    a=np.asarray(Image.open(p)).astype(float).copy();r=a[...,:3];mx=r.max(2);sat=(mx-r.min(2))/np.maximum(mx,1);k=np.zeros(mx.shape)
    for x0,y0,x1,y1 in R:k[y0:y1,x0:x1]=1
    k*=np.clip((.42-sat)/.12,0,1)*np.clip((mx-22)/20,0,1)*np.clip((claro-mx)/14,0,1)*(np.clip((r[...,2]-r[...,0]+4)/8,0,1) if azul else 1);l=(r@[.3,.59,.11])[...,None]/255;c=np.clip(np.array([1.24,.84,.46])*l*255*1.05+14,0,255)
    a[...,:3]=r*(1-k[...,None])+c*k[...,None];Image.fromarray(a.astype('uint8')).save(p)
bronze('metais/n2/ferreiro.png',[(146,234,188,262)]);bronze('metais/n2/neve/ferreiro.png',[(146,234,188,262)],150)
bronze('metais/n2/serraria.png',[(78,214,132,246)]);bronze('metais/n2/neve/serraria.png',[(78,214,132,246)],205,1)
bronze('metais/neve/caverna.png',[(30,216,140,258)],168);bronze('metais/n2/neve/caverna.png',[(28,216,132,262)],168);bronze('metais/n2/neve/mina.png',[(26,218,92,264)],168)
