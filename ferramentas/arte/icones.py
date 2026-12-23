import numpy as np,cv2,base64
from PIL import Image,ImageDraw
import pessoas
S=8;N=32
def novo():im=Image.new('RGBA',(N*S,N*S));return im,ImageDraw.Draw(im)
def P(d,q,c):d.polygon([(x*S,y*S) for x,y in q],fill=c+(255,))
def E(d,a,b,c,e,f):d.ellipse([a*S,b*S,c*S,e*S],fill=f+(255,))
def Ln(d,q,c,w):d.line([(x*S,y*S) for x,y in q],fill=c+(255,),width=int(w*S),joint='curve')
def madeira(d):
    for x,y in((3,17),(9,9)):
        P(d,[(x+2,y),(x+18,y-3),(x+20,y+5),(x+3,y+9)],(126,80,44));P(d,[(x+2,y),(x+18,y-3),(x+18.5,y-.5),(x+2.3,y+3)],(166,112,64));E(d,x-2,y,x+6,y+9,(222,180,122));E(d,x,y+2.4,x+4,y+6.6,(176,122,72))
def fibras(d):
    for i,c in enumerate([(120,142,62),(168,182,86),(142,162,72),(196,204,112),(128,150,64)]):
        x=7+i*4.2;Ln(d,[(16+(x-16)*.25,29),(16+(x-16)*.3,20),(x-1+(i-2)*.8,9),(x+(i-2)*2.2,3)],c,2.6)
    P(d,[(11,19),(21,18.5),(21,22.5),(11,23)],(150,104,58))
def fruta(d):
    E(d,4,9,17,23,(206,72,54));E(d,14,12,28,27,(224,132,48));E(d,6,11,10,15,(240,140,116));E(d,17,14.500,21,18.5,(250,190,112));Ln(d,[(11,10),(12,5)],(96,62,36),1.6);P(d,[(12,6),(19,3),(18,8)],(118,162,70))
def agua(d):
    P(d,[(16,2),(24,14),(25,20),(7,20),(8,14)],(70,148,190));E(d,6.500,12,25.5,30,(70,148,190));E(d,10,17,15,25,(150,206,228))
def fogo(d):
    P(d,[(3,27),(27,22),(29,26),(5,31)],(110,70,40));P(d,[(4,22),(28,27),(27,31),(3,26)],(140,92,52))
    P(d,[(16,1),(22,9),(25,17),(23,24),(9,24),(6,17),(10,11),(12,13)],(214,82,36));P(d,[(16,9),(21,16),(21,23),(11,23),(10,18),(13,15)],(242,152,48));P(d,[(16,15),(19,20),(18,24),(13,24),(13,20)],(252,224,120))
def corda(d):
    for r,c in((12,(150,110,62)),(8.6,(196,154,96)),(5.4,(150,110,62))):d.ellipse([(16-r)*S,(16-r*.86)*S,(16+r)*S,(16+r*.86)*S],outline=c+(255,),width=int(3.3*S))
    Ln(d,[(25,22),(29,28)],(196,154,96),3)
def tocha(d):
    P(d,[(13,15),(19,15),(17.5,31),(14.5,31)],(126,80,44));P(d,[(11.5,13),(20.5,13),(19.500,19),(12.5,19)],(190,160,104));P(d,[(16,0),(22,7),(21,14),(11,14),(10,7),(13,8)],(214,82,36));P(d,[(16,5),(19,10),(18,14),(14,14),(13,10)],(252,206,96))
def vara(d):
    Ln(d,[(4,30),(26,3)],(140,92,52),2.4);Ln(d,[(26,3),(27,21)],(222,214,190),.9);d.arc([23*S,18*S,28*S,25*S],0,190,fill=(236,226,200,255),width=int(1.6*S));Ln(d,[(9,24),(12,20)],(196,154,96),3.6)
def casa(d):pass
F=dict(madeira=madeira,fibras=fibras,fruta=fruta,agua=agua,fogo=fogo,corda=corda,tocha=tocha,vara=vara)
def png(a,f):
    a=np.dstack([a[...,:3].clip(0,255),a[...,3:]*255]).astype(np.uint8);a=cv2.resize(a,None,fx=f,fy=f,interpolation=cv2.INTER_NEAREST);return 'data:image/png;base64,'+base64.b64encode(cv2.imencode('.png',a)[1]).decode()
def todos():
    r={}
    for k,f in F.items():
        im,d=novo();f(d);r[k]=png(pessoas.fim(im),4)
    c=cv2.imread('/home/claude/nb/casa.png',-1).astype(np.float32);c[...,3]/=255;ys,xs=np.where(c[...,3]>.3);c=c[ys.min():ys.max(),xs.min():xs.max()];r['casa']=png(cv2.resize(c,(44,int(44*c.shape[0]/c.shape[1])),interpolation=cv2.INTER_AREA),3)
    return r
