import json,numpy as np
from PIL import Image
A='site/assets/';ks=json.load(open('icones.json'));ic=Image.open(A+'icones.png').convert('RGBA');g=lambda k:ic.crop((ks.index(k)%8*32,ks.index(k)//8*32,ks.index(k)%8*32+32,ks.index(k)//8*32+32))
def comp(nome,itens):
    b=Image.open(A+'planicie1.webp').convert('RGBA')
    for k,x,y,s in itens:
        q=g(k).resize((s,s),Image.NEAREST);b.alpha_composite(q,(155+x-s//2,205+y-s))
    b.save(A+nome+'.webp',quality=90)
comp('cemiterio',[('lapide',-50,10,40),('lapide',5,0,40),('lapide',55,14,40),('lapide',-25,52,44),('lapide',32,56,44)])
comp('monumento',[('pedraerguida',-60,20,56),('pedraerguida',60,20,56),('pedraerguida',0,8,96),('fogo',0,58,42)])
