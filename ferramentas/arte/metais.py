import re
src=open('encaixa.py').read()
# sem o acabamento de neve nas beiradas
i=src.index("    # beirada de cima");j=src.index("    if rel:print")
src=src[:i]+"""    f0=np.clip((D-20)/50,0,1)[...,None];O3=or_[...,:3];bei=(dentro&(yy<205+116-np.abs(xx-155)*.44))[...,None];c=np.where(bei&(f0<1),q0*f0+O3*(1-f0),c)
"""+src[j:src.index("if __name__=='__main__':")]
exec(src)
from PIL import ImageDraw,ImageFont
B=['camp','casan2','olaria2','oficina2','omontanha2','oA12','ic32','oA32','armazem2'];M=['centro','casa','fundicao','ferreiro','mina','serraria','fazenda','curral','caravana']
for i,(b,m) in enumerate(zip(B,M)):um('M',i,b).save(f'metais/{m}.png')
def bronze(m,R):
    a=np.asarray(Image.open(f'metais/{m}.png')).astype(float).copy();r=a[...,:3];mx=r.max(2);sat=(mx-r.min(2))/np.maximum(mx,1);k=np.zeros(mx.shape)
    for x0,y0,x1,y1 in R:k[y0:y1,x0:x1]=1
    k*=np.clip((.36-sat)/.12,0,1)*np.clip((mx-45)/30,0,1);l=(r@[.3,.59,.11])[...,None]/255
    c=np.clip(np.array([1.2,.84,.44])*l*255*1.08+np.clip(l-.6,0,1)*110,0,255);a[...,:3]=r*(1-k[...,None])+c*k[...,None];Image.fromarray(a.astype('uint8')).save(f'metais/{m}.png')
bronze('ferreiro',[(105,100,216,158),(64,210,142,246),(166,208,196,230)]);bronze('serraria',[(157,172,190,196),(170,222,190,238),(146,260,162,275),(192,243,206,257)])
F=lambda s,b=True:ImageFont.truetype('/usr/share/fonts/truetype/'+('liberation/LiberationSans-Bold.ttf' if b else 'liberation/LiberationSans-Regular.ttf'),s)
A=lambda n:Image.open(f'site/assets/{n}.webp').convert('RGBA')
W=1500;o=Image.new('RGB',(W,2330),'#0f191c');d=ImageDraw.Draw(o)
d.text((30,22),'Idade dos Metais: 9 construções principais',font=F(34),fill='#f1e8d3')
T=[('Centro da vila','O salão do chefe, no lugar das tendas'),('Casa de adobe','Dois andares, cabe mais gente'),('Fundição','Minério e lenha viram barras'),('Ferreiro','Ferramentas, armas e escudos'),('Mina reforçada','Cobre e estanho'),('Serraria','Tábuas com serra de bronze'),('Fazenda com arado','O boi puxa, a colheita cresce'),('Curral','Ovelhas, cabras e vacas'),('Posto de caravanas','De onde partem as viagens')]
for i,(m,(t,s)) in enumerate(zip(M,T)):
    x=30+i%3*485;y=84+i//3*430;d.rectangle((x,y,x+470,y+415),fill='#241b14');z=Image.open(f'metais/{m}.png');z=z.crop((0,20,311,357));z=z.resize((round(311*1.06),round(337*1.06)),Image.LANCZOS);o.paste(z,(x+70,y-34),z)
    d.text((x+18,y+338),t,font=F(25),fill='#e0a43c');d.text((x+18,y+372),s,font=F(19,0),fill='#d9c9a4')
d.text((30,1395),'Como ficariam no mapa',font=F(30),fill='#f1e8d3')
G=[['floresta1','floresta2','oA12:serraria','montanha1','omontanha2:mina','montanha2'],['planicie2','olaria2:fundicao','oficina2:ferreiro','planicie1','pedreira1','floresta3'],['oA32:curral','casan2:casa','camp:centro','casan2:casa','planicie3','pomar1'],['fertil1','planicie1','casan2:casa','armazem2:caravana','planicie2','pomar2'],['ic32:fazenda','ic32:fazenda','planicie3','planicie2','floresta2','pomar3']]
can=Image.new('RGBA',(292*7,167*5+420),(0,0,0,0))
for r,L in enumerate(G):
    for c,n in enumerate(L):
        b,_,m=n.partition(':');z=Image.open(f'metais/{m}.png') if m else A(b);can.alpha_composite(z,(int(292*(c+(r&1)/2)),int(167.5*r)))
can=can.crop((160,150,160+292*5+130,150+167*5-60));e=(W-60)/can.width;can=can.resize((W-60,round(can.height*e)),Image.LANCZOS);o.paste(can,(30,1445),can);o=o.crop((0,0,W,1445+can.height+20));o.save('../previa_metais.png')
