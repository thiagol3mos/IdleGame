import numpy as np,cv2
from PIL import Image,ImageDraw
S=8
def fim(im):
    a=np.array(im).astype(np.float32);al=a[...,3]/255;w=cv2.resize(np.dstack([a[...,2::-1]*al[...,None],al]),None,fx=1/S,fy=1/S,interpolation=cv2.INTER_AREA);al=w[...,3];rgb=w[...,:3]/np.maximum(al,1e-3)[...,None]
    b=cv2.dilate((al>.45).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3)))
    o=np.zeros(rgb.shape)+np.array([24,28,34.]);k=np.clip((al-.3)/.4,0,1)[...,None];return np.dstack([rgb*k+o*(1-k),b.astype(float)])
def lobo(d,x,y,vira,tom):
    c=lambda *p:[(int((x+(-a if vira else a))*S),int((y+b)*S)) for a,b in p]
    esc,med,cla=[tuple(int(v*tom) for v in q) for q in((72,76,86),(112,118,130),(176,180,186))]
    P=lambda q,f:d.polygon(q,fill=f+(255,))
    P(c((-17,-17),(-25,-20),(-30,-13),(-27,-8),(-21,-12)),esc)
    for a in(-13,9):P(c((a,-9),(a+5,-9),(a+4,0),(a+6,1),(a,1)),esc)
    P(c((-18,-19),(-6,-22),(8,-23),(15,-20),(15,-10),(4,-7),(-10,-9),(-18,-11)),med)
    P(c((-18,-19),(-6,-22),(8,-23),(15,-20),(6,-18),(-10,-16)),esc)
    P(c((-12,-10),(4,-8),(12,-9),(4,-6),(-9,-7)),cla)
    for a in(-17,5):P(c((a,-11),(a+6,-11),(a+4,-1),(a+7,1),(a,1)),med)
    P(c((9,-24),(12,-28),(14,-33),(18,-28),(21,-32),(22,-26),(26,-22),(32,-20),(32,-17),(24,-15),(17,-13),(11,-15)),med)
    P(c((24,-19),(32,-19),(32,-17),(24,-15),(17,-13),(18,-17)),cla);P(c((30,-21),(33,-20),(32,-18),(30,-19)),(30,30,36))
    P(c((13,-29),(14,-32),(16,-28)),(60,52,58));P(c((21,-24),(24,-23),(22,-22)),(240,196,60));P(c((24,-17),(30,-17),(25,-15)),(236,232,224))
def lobos(n):
    W,H={2:(104,64),3:(118,74),4:(132,84)}[n];im=Image.new('RGBA',(W*S,H*S));d=ImageDraw.Draw(im)
    pp={2:[(36,38,0,.9),(66,60,0,1)],3:[(40,40,0,.88),(84,50,1,1.02),(50,70,0,1)],4:[(40,40,0,.86),(92,46,1,.95),(36,68,0,1.04),(92,79,1,1)]}[n]
    for x,y,v,t in pp:lobo(d,x,y,v,t)
    return fim(im)
def pessoa(d,x,y,arma,i):
    R=lambda a,b,c,e,f:d.rounded_rectangle([int((x+a)*S),int((y+b)*S),int((x+c)*S),int((y+e)*S)],int(1.5*S),fill=f+(255,))
    P=lambda q,f:d.polygon([(int((x+a)*S),int((y+b)*S)) for a,b in q],fill=f+(255,))
    pele=[(196,140,98),(168,112,76),(210,158,116),(142,94,64)][i%4];ro=[(146,92,50),(122,78,46),(166,112,64),(108,72,48)][i%4];cab=[(58,38,26),(34,26,22),(110,66,34),(40,30,26)][i%4]
    if arma=='lanca':P([(8,-34),(9.6,-34),(9.6,0),(8,0)],(116,80,46));P([(6.6,-33),(8.8,-41),(11,-33)],(176,184,188))
    if arma=='arco':d.arc([int((x+3)*S),int((y-29)*S),int((x+14)*S),int((y-3)*S)],-90,90,fill=(126,82,42,255),width=int(1.8*S));d.line([int((x+8.5)*S),int((y-29)*S),int((x+8.5)*S),int((y-3)*S)],fill=(226,216,190,255),width=int(.6*S));P([(-8,-24),(-5,-25),(-4,-13),(-7,-12)],(96,58,34));P([(-8,-28),(-5,-28),(-5,-24),(-8,-24)],(214,206,190))
    R(-4,-9,-.6,0,pele);R(.6,-9,4,0,pele);R(-4.4,-2.4,-.3,.6,(74,48,32));R(.3,-2.4,4.4,.6,(74,48,32))
    P([(-5.5,-21),(5.5,-21),(6.4,-7),(3,-5.4),(0,-7.4),(-3,-5.4),(-6.4,-7)],ro);P([(-5.5,-21),(-1,-21),(5.8,-11),(6,-8)],tuple(int(v*.78) for v in ro))
    R(-7.6,-20,-5,-10,pele);R(5,-20,7.6,-10,pele)
    d.ellipse([int((x-4.6)*S),int((y-30)*S),int((x+4.6)*S),int((y-20.6)*S)],fill=pele+(255,));d.pieslice([int((x-5.4)*S),int((y-31.4)*S),int((x+5.4)*S),int((y-20.4)*S)],170,370,fill=cab+(255,));R(-5.4,-27,-3.4,-21,cab)
    if arma=='machado':P([(7,-23),(8.6,-23),(8.6,-6),(7,-6)],(116,80,46));P([(6.4,-25),(13.4,-26),(14,-19),(6.4,-20)],(152,158,160))
def batedores(n,arma):
    W,H=(96,62) if n>1 else (40,48);im=Image.new('RGBA',(W*S,H*S));d=ImageDraw.Draw(im)
    for i,(x,y) in enumerate([(26,46),(52,44),(38,58),(68,57)] if n>1 else [(18,45)]):pessoa(d,x,y,arma,i)
    return fim(im)
if __name__=='__main__':
    b=[lobos(2),lobos(3),lobos(4)]+[batedores(4,a) for a in(None,'machado','lanca','arco')];C=np.zeros((90,900,3))+np.array([60,140,125.]);x=5
    for q in b:h,w=q.shape[:2];C[85-h:85,x:x+w]=C[85-h:85,x:x+w]*(1-q[...,3:])+q[...,:3]*q[...,3:];x+=w+8
    cv2.imwrite('v.png',cv2.resize(C.clip(0,255).astype(np.uint8),None,fx=2,fy=2,interpolation=cv2.INTER_NEAREST))
