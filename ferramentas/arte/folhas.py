# folhas 3x3 (2048) com os desenhos atuais, para o Gemini cobrir de neve
from PIL import Image
G={'A':'planicie1 planicie2 planicie3 floresta1 floresta2 floresta3 pomar1 pomar2 pomar3','B':'fertil1 fertil2 fertil3 ic3 ic32 pedreira1 pedreira2 pedreira3 oB2','C':'montanha1 montanha2 montanha3 caverna1 caverna2 caverna3 omontanha omontanha2 ocaverna','D':'vulcao1 vulcao2 vulcao3 ruinas1 ruinas2 ruinas3 pantano1 pantano2 pantano3','E':'caca1s caca2s caca3s casa1 casa2 casa3 camp casan2 cemiterio','F':'oA1 oA2 oA3s oA12 oA22 oA32 oB22 obarreiro obarreiro2','G':'lago1 lago2 lago3 oB1 oB12 opantano opantano2 ocaverna2 monumento','H':'barreiro1 barreiro2 barreiro3 oC1 curandeiro2 oC2 armazem2 poco1 poco2','I':'pad1 pad2 ade1 ade2 chu1 chu2 mo1 mv1 mv2','J':'irr1 irr2 irr3 irr4 irr5 irr6 base1 base2 base3','K':'irr1b irr2b irr3b irr4b irr5b irr6b basek planicie1 planicie2'}
G={k:v.split() for k,v in G.items()};G['V']=['vulcao1','vulcao2','vulcao3'];E=1.62;CX=(341,1024,1707)
def lugar(i):                       # canto do desenho na folha
    return round(CX[i%3]-155*E),round(CX[i//3]-(205-18)*E)
if __name__=='__main__':
    for k,L in list(G.items())[:11]:
        o=Image.new('RGB',(2048,2048),'#1b3035')
        for i,n in enumerate(L):
            im=Image.open(f'site/assets/{n}.webp').convert('RGBA');z=im.resize((round(311*E),round(357*E)),Image.LANCZOS);o.paste(z,lugar(i),z)
        o.save(f'neve/folha_{k}.jpg',quality=95)
    print(len({n for L in G.values() for n in L}))
