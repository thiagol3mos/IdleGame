// Regras e números do jogo. Tudo por minuto, salvo indicação.
export const ESTACOES=['Primavera','Verão','Outono','Inverno'];
export const MOD={agua:[1.25,.7,1,.9],frutas:[1,1.25,1.5,.4],peixe:[1.25,1,1,.7],carne:[.75,1,1.25,.85],madeira:[1,1,1.1,.85],ervas:[1.5,1,.75,.3],pedra:[1,1,1,.9],minerio:[1,1,1,.9]};
export const TRANSP=[0,0,-.10,-.20];
export const TERR={A:'Acampamento',P:'Planície',F:'Floresta',O:'Pomar',L:'Lago',R:'Rio',Q:'Pedreira',C:'Campo de caça',G:'Campo fértil',B:'Barreiro',S:'Pântano',M:'Montanha',V:'Caverna',X:'Vulcão',E:'Deserto',D:'Duna',K:'Costa',U:'Ruínas','~':'Mar'};
export const LOBOS={F:.5,C:.45,P:.4,M:.35,V:.35,G:.3,O:.25,U:.25,S:.15,L:.15,R:.15,B:.1,Q:.1,K:.05,D:.05,E:.05,X:0};
export const RES={frutas:['Frutas','fruta'],peixe:['Peixe cru','peixe'],carne:['Carne crua','carne'],graos:['Grãos','graos'],agua:['Água','agua'],madeira:['Madeira','madeira'],fibras:['Fibras','fibras'],pedra:['Pedra','pedra'],sementes:['Sementes','sementes'],couro:['Couro','couro'],ossos:['Ossos','ossos'],argila:['Argila','argila'],ervas:['Ervas','ervas'],juncos:['Juncos','juncos'],aguaimp:['Água impura','aguaimp'],minerio:['Minério de cobre','minerio'],rfarinha:['Farinha','farinha'],rpao:['Pão','pao'],rsuco:['Suco','suco'],rcarne:['Carne assada','carneassada'],rpeixe:['Peixe assado','peixeassado']};
// ordem em que a vila come: pão e suco primeiro, grão cru por último
export const COMIDAS=['rpao','rcarne','rpeixe','rsuco','peixe','carne','frutas','graos'];
export const ORDEM=[['rpao','rcarne','rpeixe'],['peixe','carne','frutas'],['graos']];
export const VALOR={rpao:2.5,rsuco:1,rcarne:2,rpeixe:2};
export const SUCO_AGUA=2;
export const PRODUTOS=['rfarinha','rpao','rsuco','rcarne','rpeixe'];   // feitos em construções, não entram nas misturas
export const CAP0=20;
// Coletas à mão: recurso, terreno necessário, produção por pessoa
export const MAO={frutas:{n:'Frutas',t:'O',p:{frutas:2.5,sementes:.2}},agua:{n:'Água',t:'L',p:{agua:4}},madeira:{n:'Madeira',t:'F',p:{madeira:3}},fibras:{n:'Fibras',t:'P',p:{fibras:3}},pedra:{n:'Pedra',t:'Q',p:{pedra:1}}};
export const MAO_VAGAS=4;
// Construções: t terrenos, req descoberta, img imagem, n2 descoberta para o nível 2
export const OBRAS={
 casa:{n:'Casa',t:'P',img:'casa',c:{madeira:10,fibras:10},s:30,req:'casa',n2:'casa2',d:'Moradia da vila'},
 coleta:{n:'Posto de coleta',t:'O',img:'oA2',c:{madeira:12,fibras:8},s:30,req:'cesto',n2:'cesto2',p:{frutas:3,sementes:.3},d:'Colhe frutas e sementes'},
 pesca:{n:'Cabana de pesca',t:'L',img:'oB1',c:{madeira:15,fibras:5},s:30,req:'vara',n2:'canoa',p:{peixe:3},d:'Pesca o ano todo, até no inverno'},
 lenhador:{n:'Lenhador',t:'F',img:'oA1',c:{madeira:15,pedra:5},s:30,req:'machado',n2:'tabua',p:{madeira:4,fibras:.5},d:'Corta madeira e junta fibras'},
 pedreira:{n:'Extração de pedra',t:'Q',img:'oB2',c:{madeira:15,fibras:5},s:40,req:'lasca',n2:'tabua',p:{pedra:2},d:'Tira pedra da pedreira'},
 caca:{n:'Posto de caça',t:'C',img:'oA3',c:{madeira:20,fibras:10},s:40,req:'lanca',n2:'arco',p:{carne:2,couro:.4,ossos:.4},d:'Traz carne, couro e ossos'},
 argila:{n:'Extração de argila',t:'B',img:'obarreiro',c:{madeira:15,pedra:10},s:40,req:'forno',n2:'tabua',p:{argila:2},d:'Tira argila do barreiro'},
 plantacao:{n:'Plantação',t:'G',img:'ic3',c:{madeira:20,sementes:10},s:60,req:'muda',n2:'enxada',grao:6,d:'Planta na primavera, cresce no verão, colhe no outono'},
 pantano:{n:'Posto do pântano',t:'S',img:'opantano',c:{madeira:15,fibras:10},s:40,req:'cesto',n2:'cesto2',p:{ervas:1,juncos:1,aguaimp:1},d:'Colhe ervas, juncos e água impura'},
 mina:{n:'Mina de cobre',t:'MV',img:'mina',c:{madeira:40,pedra:30},s:90,req:'lasca',n2:'tabua',p:{minerio:1},d:'Tira minério de cobre'},
 armazem:{n:'Armazém',t:'P',img:'oC2',c:{madeira:30,fibras:15},s:45,req:'tabua',n2:'ceramica',d:'Aumenta o estoque da vila'},
 curandeiro:{n:'Curandeiro',t:'P',img:'oC1',c:{madeira:25,fibras:20},s:45,req:'remedio',n2:'ceramica',cura:1,d:'Cura os doentes sozinho. Cada cura gasta 1 erva, 1 água e 2 madeiras'},
 moinho:{n:'Moinho',t:'PR',img:'mo1',c:{madeira:20,pedra:20},s:60,req:'farinha',conv:{de:{graos:4},para:{rfarinha:4}},d:'Transforma grãos em farinha'},
 padaria:{n:'Padaria',t:'P',img:'pad1',c:{madeira:20,pedra:15,argila:20},s:60,req:'pao',n2:'ceramica',conv:{de:{rfarinha:4,agua:2},para:{rpao:4}},d:'Assa pão com farinha e água'},
 adega:{n:'Adega',t:'P',img:'ade1',c:{madeira:20,pedra:10},s:45,req:'suco',n2:'ceramica',conv:{de:{frutas:2,agua:2},para:{rsuco:4}},d:'Faz suco com frutas e água'},
 churrasqueira:{n:'Churrasqueira',t:'P',img:'chu1',c:{madeira:15,pedra:10},s:40,req:'carneassada',req2:'peixeassado',n2:'tabua',assa:6,conv:{de:{carne:6,peixe:6,madeira:1},para:{rcarne:6,rpeixe:6}},d:'Assa carne e peixe'},
 cemiterio:{n:'Cemitério',t:'P',img:'cemiterio',c:{pedra:20,madeira:10},s:40,req:'lapide',max:1,d:'Reduz o luto à metade'},
 monumento:{n:'Monumento',t:'P',img:'monumento',c:{pedra:120,madeira:80,fibras:40},s:300,req:'pedraerguida',max:1,d:'Exigido para passar de época'}};
export const vagas=n=>2+2*n;                       // 4, 6, 8...
export const NIVMAX=5;
// Itens misturados e descobertas: [a, b, resultado]
export const ITENS={
 fogo:['Fogo','Aquece a vila no inverno'],corda:['Corda','Serve para outras misturas'],tocha:['Tocha','Permite explorar cavernas'],casa:['Casa','Libera a construção de casas'],vara:['Vara de pesca','Libera a cabana de pesca'],batedores:['Batedores','Libera a exploração do mapa'],cesto:['Cesto','Libera os postos de coleta e do pântano'],peixeassado:['Peixe assado','Libera a churrasqueira; assado vale o dobro do cru'],frutaseca:['Fruta seca','Fruta alimenta 50% mais'],suco:['Suco','Libera a adega, que faz suco: alimenta e mata a sede'],canoa:['Canoa','Libera a cabana de pesca nível 2'],muda:['Muda','Libera a plantação'],
 machado:['Machado rústico','Libera o lenhador; arma de força 2'],tabua:['Tábua','Libera o armazém e o nível 2 de postos e da churrasqueira'],casa2:['Casa reforçada','Libera a casa nível 2, para 9 pessoas'],balde:['Balde','Água à mão rende o dobro, com 8 vagas'],lasca:['Lasca','Libera a extração de pedra e a mina'],lanca:['Lança','Libera o posto de caça; arma de força 3'],forno:['Forno','Libera a extração de argila'],pedraerguida:['Pedra erguida','Libera o monumento'],
 carneassada:['Carne assada','Libera a churrasqueira; assado vale o dobro do cru'],enxada:['Enxada','Libera o canal e a plantação nível 2'],roupa:['Roupa de pele','Metade das doenças do frio'],lapide:['Lápide','Libera o cemitério'],ceramica:['Cerâmica','Libera o nível 2 de armazém, curandeiro, padaria, adega e moinho de água'],farinha:['Farinha','Libera o moinho; serve para o pão'],pao:['Pão','Libera a padaria, que faz pão: vale 2,5 de comida'],roda:['Roda d\'água','Libera o moinho no rio'],pas:['Pás de vento','Libera o moinho de vento, nível 2 do moinho da planície'],
 arco:['Arco e flecha','Arma de força 4; libera a caça nível 2'],cesto2:['Cesto reforçado','Libera o nível 2 dos postos de coleta e do pântano'],aguaboa:['Água limpa','A água impura vira água para beber'],infusao:['Infusão','Dá mais 5 minutos a um doente'],remedio:['Remédio','Cura um doente; libera o curandeiro'],cobre:['Cobre','Abre a passagem para a Idade dos Metais']};
export const RECEITAS=[['madeira','madeira','fogo'],['fogo','madeira','tocha'],['fibras','fibras','corda'],['madeira','fibras','casa'],['madeira','corda','vara'],['casa','tocha','batedores'],['corda','fibras','cesto'],['fogo','peixe','peixeassado'],['fogo','frutas','frutaseca'],['agua','frutas','suco'],['madeira','agua','canoa'],['sementes','agua','muda'],
 ['pedra','madeira','machado'],['machado','madeira','tabua'],['tabua','fibras','casa2'],['tabua','corda','balde'],['pedra','pedra','lasca'],['lasca','madeira','lanca'],['pedra','fogo','forno'],['pedra','corda','pedraerguida'],
 ['carne','fogo','carneassada'],['ossos','madeira','enxada'],['couro','corda','roupa'],['ossos','pedra','lapide'],['argila','forno','ceramica'],['graos','pedra','farinha'],['farinha','forno','pao'],['tabua','agua','roda'],['tabua','couro','pas'],
 ['madeira','juncos','arco'],['juncos','juncos','cesto2'],['aguaimp','fogo','aguaboa'],['ervas','agua','infusao'],['infusao','fogo','remedio'],['minerio','forno','cobre']];
export const FORCA={machado:2,lanca:3,arco:4};
// Moinho: na planície é pedra de moer (nível 1) e vira moinho de vento (nível 2); no rio, a água faz a força
export const RIO=[1.5,1.05,1.5,1.5],VENTO=1.5;
export const forcaMoinho=(t,nv,est)=>t=='R'?RIO[est]:nv>1?VENTO:1;
export const nomeObra=(id,nv,t)=>id=='churrasqueira'&&nv<2?'Fogo de chão':id!='moinho'?OBRAS[id].n:t=='R'?'Moinho de água':nv>1?'Moinho de vento':'Pedra de moer';
export const pedeNivel=(id,nv,t)=>id=='moinho'?(t=='R'?'ceramica':'pas'):OBRAS[id].n2;
// alguma das descobertas basta
export const liberada=(id,f)=>!!(f[OBRAS[id].req]||f[OBRAS[id].req2]);
export const PASSAGEM={c:{madeira:150,pedra:150,fibras:80},s:1200};
// Textos por nível: saem das mesmas contas do jogo, para nunca ficarem desatualizados
export const lugares=(id,nv)=>id=='casa'?6+3*(nv-1):id=='acampamento'?4+2*(nv-1):0;
export const espaco=(id,nv)=>id=='armazem'?80*nv:id=='acampamento'?20*(nv-1):OBRAS[id]?.p||OBRAS[id]?.grao||OBRAS[id]?.conv?20*nv:0;
const lista=L=>L.length<2?L[0]:L.slice(0,-1).join(', ')+' e '+L.at(-1);
const guardados=d=>lista((d.grao?['graos']:Object.keys(d.p||d.conv.para)).map(r=>RES[r][0].toLowerCase()));
const troca=(d,f)=>{const q=o=>Object.entries(o).map(([r,v])=>String(Math.round(v*f*100)/100).replace('.',',')+' '+({rpao:'pães',rsuco:'sucos',rfarinha:'farinhas'}[r]||RES[r][0].toLowerCase())).join(' + ');return`${q(d.conv.de)} viram ${q(d.conv.para)} por pessoa, por minuto`};
export function descreve(id,nv,t='P'){const d=OBRAS[id],e=espaco(id,nv);if(d?.assa){const n=String(Math.round(d.assa*(1+.1*(nv-1))*10)/10).replace('.',',');return`Assa carne e peixe: ${n} crus + ${String(Math.round((1+.1*(nv-1))*10)/10).replace('.',',')} madeira viram ${n} assados por pessoa, por minuto. O assado vale o dobro. Guarda mais ${e} de ${guardados(d)}`}if(d?.conv){const f=(1+.1*(nv-1))*(id=='moinho'?forcaMoinho(t,nv,0):1);return`${id!='moinho'?d.d:t=='R'?'A correnteza gira a roda, mais fraca no verão':nv>1?'O vento faz a força':'As pessoas empurram a pedra'}: ${troca(d,f)}. Guarda mais ${e} de ${guardados(d)}`}if(id=='casa')return`Abriga ${lugares(id,nv)} pessoas e gera 1 por minuto`;if(id=='acampamento')return`O centro da vila. Abriga ${lugares(id,nv)} pessoas e gera 1 por minuto${e?`. Guarda mais ${e} de cada material`:''}`;if(id=='armazem')return`Guarda mais ${e} de cada material`;return d.d+(e?`. Guarda mais ${e} de ${guardados(d)}`:'')}
export function melhora(id,nv,t='P'){const d=OBRAS[id],e=espaco(id,nv);if(id=='casa'||id=='acampamento')return`Passa a abrigar ${lugares(id,nv)} pessoas${e?` e guarda mais ${e} de cada material`:''}`;if(id=='armazem')return`Passa a guardar mais ${e} de cada material`;if(id=='moinho'&&nv==2&&t!='R')return`Vira moinho de vento: ${vagas(nv)} vagas, cada pessoa rende 65% mais e guarda mais ${e} de farinha`;if(d.cura)return`Passa a ter ${vagas(nv)} vagas e cura mais rápido com todas cheias`;return`${vagas(nv)} vagas, cada pessoa rende ${10*(nv-1)}% mais que no nível 1 e guarda mais ${e} de ${guardados(d)}`}
// Luto: segundos de trabalho mais lento depois de uma morte
export const LUTO=60;
export const nome=k=>ITENS[k]?ITENS[k][0]:RES[k][0];
export const icone=k=>ITENS[k]?k:RES[k][1];
