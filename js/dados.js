// Regras e números do jogo. Tudo por minuto, salvo indicação.
// época da vila aberta: muda nomes, custos e o que algumas construções fazem
export let ERA=1;export const porEra=n=>ERA=n||1;
export const ESTACOES=['Primavera','Verão','Outono','Inverno'];
export const MOD={agua:[1.25,.7,1,.9],frutas:[1,1.25,1.5,.4],peixe:[1.25,1,1,.7],carne:[.75,1,1.25,.85],madeira:[1,1,1.1,.85],ervas:[1.5,1,.75,.3],pedra:[1,1,1,.9],minerio:[1,1,1,.9],mestanho:[1,1,1,.9]};
export const TRANSP=[0,0,-.10,-.20];
export const TERR={A:'Acampamento',P:'Planície',F:'Floresta',O:'Pomar',L:'Lago',R:'Rio',Q:'Pedreira',C:'Campo de caça',G:'Campo fértil',B:'Barreiro',S:'Pântano',M:'Montanha',V:'Caverna',X:'Vulcão',E:'Deserto',D:'Duna',K:'Costa',U:'Ruínas','~':'Mar'};
export const LOBOS={F:.5,C:.45,P:.4,M:.35,V:.35,G:.3,O:.25,U:.25,S:.15,L:.15,R:.15,B:.1,Q:.1,K:.05,D:.05,E:.05,X:0};
export const RES={frutas:['Frutas','fruta'],peixe:['Peixe cru','peixe'],carne:['Carne crua','carne'],graos:['Grãos','graos'],agua:['Água','agua'],madeira:['Madeira','madeira'],fibras:['Fibras','fibras'],pedra:['Pedra','pedra'],sementes:['Sementes','sementes'],couro:['Couro','couro'],ossos:['Ossos','ossos'],argila:['Argila','argila'],ervas:['Ervas','ervas'],juncos:['Juncos','juncos'],aguaimp:['Água impura','aguaimp'],minerio:['Minério de cobre','minerio'],pele:['Pele de lobo','pele'],pelealfa:['Pele de lobo alfa','pelealfa'],rfarinha:['Farinha','farinha'],rpao:['Pão','pao'],rsuco:['Suco','suco'],rcarne:['Carne assada','carneassada'],rpeixe:['Peixe assado','peixeassado'],leite:['Leite','leite'],la:['Lã','la'],mestanho:['Minério de estanho','mestanho'],bcobre:['Barra de cobre','cobre'],bestanho:['Barra de estanho','estanho'],bbronze:['Barra de bronze','bronze'],fcobre:['Ferramenta de cobre','fcobre'],fbronze:['Ferramenta de bronze','fbronze']};
// explicação curta de cada recurso, no cartão que abre com o mouse parado em cima dele
export const EXPL={comida:'Tudo o que a vila pode comer, somado pelo quanto alimenta. Cada pessoa come 1 por minuto.',frutas:'Vêm do pomar. Alimentam a vila e viram suco na adega.',peixe:'Vem do lago e do mar. Assado, vale o dobro.',carne:'Vem da caça. Assada, vale o dobro.',graos:'Vêm da plantação. O moinho faz farinha; crus, a vila só come se não houver mais nada.',agua:'Cada pessoa bebe 1 por minuto, e um pouco mais no verão.',madeira:'Serve para quase toda obra e aquece a vila no inverno.',fibras:'Vêm das planícies e do pântano; o lenhador junta algumas. Servem para cordas, cestos e obras.',pedra:'Vem da pedreira. Serve para ferramentas e obras.',sementes:'Aparecem junto com as frutas. Servem para começar plantações.',couro:'Vem da caça. Serve para roupas e barcos.',ossos:'Vêm da caça. Servem para ferramentas.',argila:'Vem do barreiro. Serve para cerâmica e para a padaria.',ervas:'Vêm do pântano. São a base das infusões e dos remédios.',juncos:'Vêm do pântano. Servem para arcos e cestos reforçados.',aguaimp:'Vem do pântano. Mata a sede, mas adoece quem bebe.',minerio:'Vem da montanha e da caverna. Guarda o segredo dos metais.',pele:'Dos lobos vencidos. Serve para mantos.',pelealfa:'Rara, do líder de uma alcateia grande. Serve para o melhor manto.',rfarinha:'Feita no moinho. A padaria faz pão com ela.',rpao:'Feito na padaria. É a comida que mais alimenta: 2,5 cada.',rsuco:'Feito na adega. Alimenta 1 e mata a sede de 2. A vila bebe o suco primeiro.',rcarne:'Feita na churrasqueira. Alimenta 2.',rpeixe:'Feito na churrasqueira. Alimenta 2.',leite:'Vem do curral. Alimenta 2.',la:'Vem do curral. Serve para mantas.',mestanho:'Vem só da montanha, na Idade dos Metais. A fundição faz barras com ele.',bcobre:'Feita na fundição. Vira ferramenta de cobre e entra no bronze.',bestanho:'Feita na fundição. É a parte menor do bronze.',bbronze:'Feita na fundição. Vira ferramenta de bronze, que dura mais.',fcobre:'Feita no ferreiro. Cada trabalhador pega 1: rende 25% mais por 30 minutos e gasta.',fbronze:'Feita no ferreiro. Cada trabalhador pega 1: rende 50% mais por 60 minutos e gasta.'};
// ordem em que a vila come: pão e suco primeiro, grão cru por último
export const COMIDAS=['rpao','rcarne','rpeixe','leite','rsuco','peixe','carne','frutas','graos'];
export const ORDEM=[['rpao','rcarne','rpeixe','leite'],['peixe','carne','frutas'],['graos']];
export const VALOR={rpao:2.5,rsuco:1,rcarne:2,rpeixe:2,leite:2};
export const SUCO_AGUA=2;
export const PRODUTOS=['rfarinha','rpao','rsuco','rcarne','rpeixe','leite','fcobre','fbronze'];   // feitos em construções, não entram nas misturas
export const CAP0=20;
// Coletas à mão: recurso, terreno necessário, produção por pessoa
export const MAO={frutas:{n:'Frutas',t:'O',p:{frutas:3,sementes:.2}},agua:{n:'Água',t:'L',p:{agua:3}},madeira:{n:'Madeira',t:'F',p:{madeira:2.5}},fibras:{n:'Fibras',t:'P',p:{fibras:4}},pedra:{n:'Pedra',t:'Q',p:{pedra:1}}};
export const MAO_VAGAS={frutas:4,agua:6,madeira:4,fibras:4,pedra:4};
// ferramenta que dobra cada coleta a mao
export const COM_FERR={balde:'balde',machado:'machado',lasca:'lasca'};
export const MAO_FERR={agua:'balde',madeira:'machado',pedra:'lasca'};
// Construções: t terrenos, req descoberta, img imagem, n2 descoberta para o nível 2
export const OBRAS={
 casa:{n:'Casa',t:'P',img:'casa',c:{madeira:10,fibras:10},s:30,req:'casa',n2:'casa2',d:'Moradia da vila'},
 coleta:{n:'Posto de coleta',t:'O',img:'oA2',c:{madeira:12,fibras:8},s:30,req:'cesto',n2:'cesto2',p:{frutas:4,sementes:.3},d:'Colhe frutas e sementes'},
 pesca:{n:'Cabana de pesca',t:'L',img:'oB1',c:{madeira:15,fibras:5},s:30,req:'vara',n2:'canoa',p:{peixe:3},d:'Pesca o ano todo, até no inverno'},
 lenhador:{n:'Lenhador',t:'F',img:'oA1',c:{madeira:15,pedra:5},s:30,req:'machado',n2:'tabua',p:{madeira:6,fibras:.5},d:'Corta madeira e junta fibras'},
 pedreira:{n:'Extração de pedra',t:'Q',img:'oB2',c:{madeira:15,fibras:5},s:40,req:'lasca',n2:'tabua',p:{pedra:3},d:'Tira pedra da pedreira'},
 caca:{n:'Posto de caça',t:'C',img:'oA3',c:{madeira:20,fibras:10},s:40,req:'lanca',n2:'arco',p:{carne:2,couro:.4,ossos:.4},d:'Traz carne, couro e ossos'},
 argila:{n:'Extração de argila',t:'B',img:'obarreiro',c:{madeira:15,pedra:10},s:40,req:'forno',n2:'tabua',p:{argila:2},d:'Tira argila do barreiro'},
 plantacao:{n:'Plantação',t:'G',img:'ic3',c:{madeira:20,sementes:10},s:60,req:'muda',n2:'enxada',grao:20,guarda:80,d:'Uma safra a cada 5 minutos'},
 pantano:{n:'Posto do pântano',t:'S',img:'opantano',c:{madeira:15,fibras:10},s:40,req:'cesto',n2:'cesto2',p:{ervas:1,juncos:1,fibras:2,aguaimp:1},d:'Colhe ervas, juncos, fibras e água impura'},
 mina:{n:'Mina de cobre',t:'MV',img:'mina',c:{madeira:40,pedra:30},s:90,req:'lasca',n2:'tabua',p:{minerio:1},d:'Tira minério de cobre'},
 armazem:{n:'Armazém',t:'P',img:'oC2',c:{madeira:30,fibras:15},s:45,req:'tabua',n2:'ceramica',d:'Aumenta o estoque da vila'},
 curandeiro:{n:'Curandeiro',t:'P',img:'oC1',c:{madeira:25,fibras:20},s:45,req:'remedio',n2:'ceramica',cura:1,d:'Cura os doentes sozinho. Cada cura gasta 1 erva, 1 água e 2 madeiras'},
 moinho:{n:'Moinho',t:'PR',img:'mo1',c:{madeira:20,pedra:20},s:60,req:'farinha',conv:{de:{graos:4},para:{rfarinha:4}},d:'Transforma grãos em farinha'},
 padaria:{n:'Padaria',t:'P',img:'pad1',c:{madeira:20,pedra:15,argila:20},s:60,req:'pao',n2:'ceramica',conv:{de:{rfarinha:4,agua:2},para:{rpao:4}},d:'Assa pão com farinha e água'},
 adega:{n:'Adega',t:'P',img:'ade1',c:{madeira:20,pedra:10},s:45,req:'suco',n2:'ceramica',conv:{de:{frutas:2,agua:2},para:{rsuco:4}},d:'Faz suco com frutas e água'},
 churrasqueira:{n:'Churrasqueira',t:'P',img:'chu1',c:{madeira:15,pedra:10},s:40,req:'carneassada',req2:'peixeassado',n2:'tabua',assa:6,conv:{de:{carne:6,peixe:6,madeira:1},para:{rcarne:6,rpeixe:6}},d:'Assa carne e peixe'},
 poco:{n:'Poço',t:'P',img:'poco1',c:{madeira:15,pedra:20},s:40,req:'balde',n2:'ceramica',p:{agua:10},firme:1,guarda:60,d:'Tira água do fundo da terra, a mesma quantidade em qualquer estação'},
 porto:{n:'Porto',t:'K',img:'porto1',c:{madeira:40,pedra:25,fibras:20},s:90,req:'barco',n2:'ceramica',porto:1,d:'Constrói e abriga barcos de pesca, de transporte e batedores do mar'},
 cemiterio:{n:'Cemitério',t:'P',img:'cemiterio',c:{pedra:20,madeira:10},s:40,req:'lapide',max:1,d:'Reduz o luto à metade'},
 monumento:{n:'Monumento',t:'P',img:'monumento',c:{pedra:120,madeira:80,fibras:40},s:300,req:'pedraerguida',max:1,d:'Exigido para passar de época'},
 // ---------- Idade dos Metais ----------
 fundicao:{n:'Fundição',t:'P',era:2,c:{madeira:60,pedra:60,argila:20},s:90,req:'metais',ops:1,tr:'Fundir',conv:{de:{minerio:1,mestanho:1,madeira:.5},para:{bcobre:.5,bestanho:.5,bbronze:.25}},d:'Derrete minério e faz barras de metal'},
 ferreiro:{n:'Ferreiro',t:'P',era:2,c:{madeira:50,pedra:40},s:90,req:'ferrcobre',ops:1,tr:'Fabricar ferramentas',conv:{de:{bcobre:.5,bbronze:.5},para:{fcobre:.5,fbronze:.5}},d:'Faz ferramentas que aceleram o trabalho, até gastarem'},
 curral:{n:'Curral',t:'CP',era:2,c:{madeira:50,fibras:30},s:60,req:'rebanho',conv:{de:{graos:2},para:{leite:2,la:.5}},sobra:['la'],d:'Cria animais, que comem grãos e dão leite e lã'}};
// o que cada construção com escolha pode fazer, por pessoa, por minuto: [id, nome, gasta, faz, descoberta que libera, observação]
export const OPCOES={
 mina:[['cobre','Cobre',{},{minerio:1}],['estanho','Estanho',{},{mestanho:1}],['tudo','Tudo',{},{minerio:2/3,mestanho:1/3},null,'Na medida certa para o bronze']],
 fundicao:[['cobre','Cobre',{minerio:1,madeira:.5},{bcobre:.5}],['estanho','Estanho',{mestanho:1,madeira:.5},{bestanho:.5},'estanho'],['bronze','Bronze',{minerio:2/3,mestanho:1/3,madeira:.5},{bbronze:1/6},'bronze'],['tudo','Tudo',null,null,null,'Divide o trabalho entre as barras que dá para fazer']],
 ferreiro:[['cobre','De cobre',{bcobre:.5},{fcobre:.5},null,'+25% por 30 minutos'],['bronze','De bronze',{bbronze:.5},{fbronze:.5},'ferrbronze','+50% por 60 minutos'],['tudo','Tudo',null,null,null,'Bronze primeiro. Sem bronze, usa o cobre']]};
// ferramentas de metal: quanto o trabalho rende a mais e quantos segundos duram na mão de quem trabalha
export const FERR={fbronze:{mais:.5,dura:3600},fcobre:{mais:.25,dura:1800}};
// nomes e custos que mudam na Idade dos Metais
export const NOME2={acampamento:'Centro da vila',casa:'Casa de adobe',mina:'Mina reforçada',lenhador:'Serraria',plantacao:'Fazenda com arado'};
export const CUSTO2={mina:{madeira:60,pedra:60}};
export const nomeTipo=id=>ERA>1&&NOME2[id]||(id=='acampamento'?'Acampamento':OBRAS[id].n);
export const custoBase=id=>ERA>1&&CUSTO2[id]||OBRAS[id].c;
// construções que já existem nesta época
export const daEra=id=>(OBRAS[id].era||1)<=ERA;
export const temOpcoes=id=>ERA>1&&!!OPCOES[id];
export const vagas=n=>2+2*n;                       // 4, 6, 8...
export const NIVMAX=5;
// Itens misturados e descobertas: [a, b, resultado]
export const ITENS={
 fogo:['Fogo','Aquece a vila no inverno'],corda:['Corda','Serve para outras misturas'],tocha:['Tocha','Permite explorar cavernas'],casa:['Casa','Libera a construção de casas'],vara:['Vara de pesca','Libera a cabana de pesca'],batedores:['Batedores','Libera a exploração do mapa'],cesto:['Cesto','Libera os postos de coleta e do pântano'],peixeassado:['Peixe assado','Libera a churrasqueira; assado vale o dobro do cru'],frutaseca:['Fruta seca','Fruta alimenta 50% mais'],suco:['Suco','Libera a adega, que faz suco: alimenta e mata a sede'],canoa:['Canoa','Libera a cabana de pesca nível 2'],muda:['Muda','Libera a plantação'],
 machado:['Machado rústico','Libera o lenhador; madeira à mão rende o dobro; arma de força 2'],tabua:['Tábua','Libera o armazém e o nível 2 de postos e da churrasqueira'],casa2:['Casa reforçada','Libera a casa nível 2, para 9 pessoas'],balde:['Balde','Libera o poço; água à mão rende o dobro, com 8 vagas'],lasca:['Lasca','Libera a extração de pedra e a mina; pedra à mão rende o dobro'],lanca:['Lança','Libera o posto de caça; arma de força 3'],forno:['Forno','Libera a extração de argila'],pedraerguida:['Pedra erguida','Libera o monumento'],
 carneassada:['Carne assada','Libera a churrasqueira; assado vale o dobro do cru'],enxada:['Enxada','Libera o canal e a plantação nível 2'],roupa:['Roupa de pele','Metade das doenças do frio'],lapide:['Lápide','Libera o cemitério'],ceramica:['Cerâmica','Libera o nível 2 de armazém, curandeiro, padaria, adega, poço, porto e moinho de água'],farinha:['Farinha','Libera o moinho; serve para o pão'],pao:['Pão','Libera a padaria, que faz pão: vale 2,5 de comida'],barco:['Barco','Libera o porto, no litoral'],roda:['Roda d\'água','Libera o moinho no rio'],pas:['Pás de vento','Libera o moinho de vento, nível 2 do moinho da planície'],
 manto:['Manto de lobo','Cada um dá mais 1 de força a um batedor'],mantoalfa:['Manto de lobo alfa','Cada um dá mais 2 de força a um batedor'],arco:['Arco e flecha','Arma de força 4; libera a caça nível 2'],cesto2:['Cesto reforçado','Libera o nível 2 dos postos de coleta e do pântano'],aguaboa:['Água limpa','A água impura vira água para beber'],infusao:['Infusão','Dá mais 5 minutos a um doente'],remedio:['Remédio','Cura um doente; libera o curandeiro'],cobre:['Cobre','Abre a passagem para a Idade dos Metais'],
 estanho:['Estanho','A fundição já pode fazer barras de estanho'],bronze:['Bronze','A fundição já pode fazer bronze, com 2 partes de cobre e 1 de estanho'],ferrcobre:['Ferramenta de cobre','Libera o ferreiro: quem trabalha com ela rende 25% mais, até gastar'],ferrbronze:['Ferramenta de bronze','O ferreiro já pode fazer: rende 50% mais e dura o dobro da de cobre'],rebanho:['Rebanho','Libera o curral, que dá leite e lã'],manta:['Manta de lã','O frio só adoece um quarto das pessoas']};
export const RECEITAS=[['madeira','madeira','fogo'],['fogo','madeira','tocha'],['fibras','fibras','corda'],['madeira','fibras','casa'],['madeira','corda','vara'],['casa','tocha','batedores'],['corda','fibras','cesto'],['fogo','peixe','peixeassado'],['fogo','frutas','frutaseca'],['agua','frutas','suco'],['madeira','agua','canoa'],['sementes','agua','muda'],
 ['pedra','madeira','machado'],['machado','madeira','tabua'],['tabua','fibras','casa2'],['tabua','corda','balde'],['pedra','pedra','lasca'],['lasca','madeira','lanca'],['pedra','fogo','forno'],['pedra','corda','pedraerguida'],
 ['carne','fogo','carneassada'],['ossos','madeira','enxada'],['couro','corda','roupa'],['pele','corda','manto'],['pelealfa','corda','mantoalfa'],['ossos','pedra','lapide'],['argila','forno','ceramica'],['graos','pedra','farinha'],['farinha','forno','pao'],['tabua','agua','roda'],['tabua','couro','pas'],['canoa','tabua','barco'],
 ['madeira','juncos','arco'],['juncos','juncos','cesto2'],['aguaimp','fogo','aguaboa'],['ervas','agua','infusao'],['infusao','fogo','remedio'],['minerio','forno','cobre'],
 ['mestanho','forno','estanho',2],['bcobre','bestanho','bronze',2],['bcobre','madeira','ferrcobre',2],['bbronze','madeira','ferrbronze',2],['corda','graos','rebanho',2],['la','corda','manta',2]];
// receitas que já valem na época de agora
export const receitas=()=>RECEITAS.filter(r=>(r[3]||1)<=ERA);
export const FORCA={machado:2,lanca:3,arco:4};
export const LOBO=3,MANTO={mantoalfa:2,manto:1};       // força de cada lobo; força a mais de quem veste cada manto, do melhor para o pior
export const GRANDE=12,ALFA=.34;                      // força da alcateia grande e chance de ela dar a pele do alfa
// Moinho: na planície é pedra de moer (nível 1) e vira moinho de vento (nível 2); no rio, a água faz a força
export const RIO=[1.5,1.05,1.5,1.5],VENTO=1.5;
export const forcaMoinho=(t,nv,est)=>t=='R'?RIO[est]:nv>1?VENTO:1;
export const nomeObra=(id,nv,t)=>id=='churrasqueira'&&nv<2&&ERA<2?'Fogo de chão':id!='moinho'?nomeTipo(id):t=='R'?'Moinho de água':nv>1?'Moinho de vento':'Pedra de moer';
export const pedeNivel=(id,nv,t)=>id=='moinho'?(t=='R'?'ceramica':'pas'):OBRAS[id].n2;
// alguma das descobertas basta
export const liberada=(id,f)=>daEra(id)&&!!(f[OBRAS[id].req]||f[OBRAS[id].req2]);
export const PASSAGEM={c:{madeira:150,pedra:150,fibras:80},s:1200};
// Textos por nível: saem das mesmas contas do jogo, para nunca ficarem desatualizados
export const lugares=(id,nv)=>id=='casa'?6+3*(nv-1):id=='acampamento'?4+2*(nv-1):0;
export const espaco=(id,nv)=>id=='porto'?20*nv:id=='armazem'?80*nv:id=='acampamento'?20*(nv-1):OBRAS[id]?.guarda?OBRAS[id].guarda*nv:OBRAS[id]?.p||OBRAS[id]?.grao||OBRAS[id]?.conv?20*nv:0;
const lista=L=>L.length<2?L[0]:L.slice(0,-1).join(', ')+' e '+L.at(-1);
const guardados=d=>lista((d.grao?['graos']:d==OBRAS.mina&&ERA>1?['minerio','mestanho']:Object.keys(d.p||d.conv.para)).map(r=>RES[r][0].toLowerCase()));
const troca=(d,f)=>{const q=o=>Object.entries(o).map(([r,v])=>String(Math.round(v*f*100)/100).replace('.',',')+' '+({rpao:'pães',rsuco:'sucos',rfarinha:'farinhas',leite:'leites'}[r]||RES[r][0].toLowerCase())).join(' + ');return`${q(d.conv.de)} viram ${q(d.conv.para)} por pessoa, por minuto`};
export function descreve(id,nv,t='P'){if(temOpcoes(id)){const d=OBRAS[id];return`${id=='mina'?t=='V'?'Tira cobre da caverna. Estanho só existe na montanha':'Tira cobre e estanho da montanha':d.d}. Guarda mais ${espaco(id,nv)} de cada ${id=='mina'?'minério':id=='fundicao'?'barra':'ferramenta'}`}if(id=='curral')return`${OBRAS.curral.d}: ${troca(OBRAS.curral,1+.1*(nv-1))}. O leite alimenta 2. Guarda mais ${espaco(id,nv)} de ${guardados(OBRAS.curral)}`;if(id=='plantacao'){const q=e=>Math.round(20*vagas(nv)*(1+.1*(nv-1))*SAFRA.est[e]);return`Uma safra a cada 5 minutos: ${q(0)} grãos na primavera, ${q(1)} no verão e ${q(2)} no outono. Fecha no inverno. Guarda mais ${espaco(id,nv)} de grãos`}const d=OBRAS[id],e=espaco(id,nv);if(d?.porto)return`${d.d}. Cabem ${cais(nv)} barcos. Vale como armazém para a distância e guarda mais ${e} de cada material`;if(d?.assa){const n=String(Math.round(d.assa*(1+.1*(nv-1))*10)/10).replace('.',',');return`Assa carne e peixe: ${n} crus + ${String(Math.round((1+.1*(nv-1))*10)/10).replace('.',',')} madeira viram ${n} assados por pessoa, por minuto. O assado vale o dobro. Guarda mais ${e} de ${guardados(d)}`}if(d?.conv){const f=(1+.1*(nv-1))*(id=='moinho'?forcaMoinho(t,nv,0):1);return`${id!='moinho'?d.d:t=='R'?'A correnteza gira a roda, mais fraca no verão':nv>1?'O vento faz a força':'As pessoas empurram a pedra'}: ${troca(d,f)}. Guarda mais ${e} de ${guardados(d)}`}if(id=='casa')return`Abriga ${lugares(id,nv)} pessoas e gera 1 por minuto`;if(id=='acampamento')return`O centro da vila. Abriga ${lugares(id,nv)} pessoas e gera 1 por minuto${e?`. Guarda mais ${e} de cada material`:''}`;if(id=='armazem')return`Guarda mais ${e} de cada material`;return d.d+(e?`. Guarda mais ${e} de ${guardados(d)}`:'')}
export function melhora(id,nv,t='P'){const d=OBRAS[id],e=espaco(id,nv);if(id=='casa'||id=='acampamento')return`Passa a abrigar ${lugares(id,nv)} pessoas${e?` e guarda mais ${e} de cada material`:''}`;if(d?.porto)return`Cabem ${cais(nv)} barcos, que rendem ${10*(nv-1)}% mais que no nível 1. Guarda mais ${e} de cada material`;if(id=='armazem')return`Passa a guardar mais ${e} de cada material`;if(id=='moinho'&&nv==2&&t!='R')return`Vira moinho de vento: ${vagas(nv)} vagas, cada pessoa rende 65% mais e guarda mais ${e} de farinha`;if(d.cura)return`Passa a ter ${vagas(nv)} vagas e cura mais rápido com todas cheias`;return`${vagas(nv)} vagas, cada pessoa rende ${10*(nv-1)}% mais que no nível 1 e guarda mais ${e} ${temOpcoes(id)&&id!='mina'?`de cada ${id=='fundicao'?'barra':'ferramenta'}`:'de '+guardados(d)}`}
// Luto: segundos de trabalho mais lento depois de uma morte
export const LUTO=60;
// ---------- porto ----------
export const GENTE=2;                                  // pessoas por barco
export const cais=nv=>1+nv;                            // barcos que cabem: 2, 3, 4...
export const BARCOS={
 pesca:{n:'Barco de pesca',s:40,c:{madeira:30,fibras:10,couro:4},peixe:5,conserto:.5,d:'10 peixes por minuto. Gasta 1 madeira por minuto em consertos'},
 carga:{n:'Barco de transporte',s:60,c:{madeira:50,fibras:20,couro:8},carga:30,viagem:60,d:'Troca o que sobra pelo que falta na vila da ilha. 1 minuto por viagem'},
 olheiro:{n:'Barco batedor',s:30,c:{madeira:20,fibras:10,couro:4},tempo:30,longe:180,d:'Explora o mar: acha cardumes, naufrágios e a vila da ilha'}};
// quanto vale 1 de cada coisa nas trocas; minério não se troca
export const VALE={madeira:1,fibras:1,frutas:1,peixe:1,graos:1,agua:.5,carne:1.5,pedra:1.5,argila:1.5,rfarinha:1.5,rsuco:1.5,rpeixe:2,rcarne:2.5,rpao:3,leite:2,la:3,ervas:3,juncos:3,couro:4,ossos:4,sementes:4};
export const TROCA=.6,QUER=.9;                         // a ilha devolve 60% do valor, ou 90% no que ela mais quer
export const GOSTOS=['madeira','peixe','carne','graos','pedra','argila','rpao','fibras'];
export const RESERVA=10;                               // o transporte nunca leva os últimos 10
export const nome=k=>ITENS[k]?ITENS[k][0]:RES[k][0];
export const icone=k=>ITENS[k]?k:RES[k][1];

// ---------- diário ----------
export const ARTIGO={fogo:'o fogo',corda:'a corda',tocha:'a tocha',casa:'a casa',vara:'a vara de pesca',batedores:'como formar batedores',cesto:'o cesto',peixeassado:'o peixe assado',frutaseca:'a fruta seca',suco:'o suco',canoa:'a canoa',muda:'a muda',machado:'o machado rústico',tabua:'a tábua',casa2:'a casa reforçada',balde:'o balde',lasca:'a lasca',lanca:'a lança',forno:'o forno',pedraerguida:'a pedra erguida',carneassada:'a carne assada',enxada:'a enxada',roupa:'a roupa de pele',lapide:'a lápide',ceramica:'a cerâmica',farinha:'a farinha',pao:'o pão',barco:'o barco',roda:"a roda d'água",pas:'as pás de vento',arco:'o arco e flecha',manto:'o manto de lobo',mantoalfa:'o manto de lobo alfa',cesto2:'o cesto reforçado',aguaboa:'a água limpa',infusao:'a infusão',remedio:'o remédio',cobre:'o cobre',estanho:'o estanho',bronze:'o bronze',ferrcobre:'a ferramenta de cobre',ferrbronze:'a ferramenta de bronze',rebanho:'como juntar um rebanho',manta:'a manta de lã'};
// jeito de falar de um ingrediente sem dizer o nome dele
const TIPOS={'algo que se come':['frutas','peixe','carne','graos','farinha'],'algo líquido':['agua','aguaimp','infusao'],'algo que vem do chão':['pedra','argila','minerio','mestanho'],'algo orgânico':['madeira','fibras','sementes','ervas','juncos'],'algo que vem dos animais':['couro','ossos','pele','pelealfa','la'],'algo de metal':['bcobre','bestanho','bbronze'],'algo quente':['fogo','forno','tocha']};
export const tipo=k=>Object.keys(TIPOS).find(t=>TIPOS[t].includes(k))||'algo feito por nós';
// 'a corda' vira 'uma corda'; o que não se conta fica sem artigo
const SEMART=['fogo','peixeassado','frutaseca','suco','carneassada','ceramica','farinha','pao','aguaboa','cobre','pas','estanho','bronze'];
export const umNome=k=>SEMART.includes(k)?ARTIGO[k].replace(/^(os|as|o|a) /,''):ARTIGO[k].replace(/^o /,'um ').replace(/^a /,'uma ');
// o que sai de cada terreno, para mostrar no cartão dele
export const SAI={P:['fibras'],F:['madeira','fibras'],O:['frutas','sementes'],L:['agua','peixe'],R:['agua'],Q:['pedra'],C:['carne','couro','ossos'],G:['graos'],B:['argila'],S:['ervas','juncos','fibras','aguaimp'],M:['minerio'],V:['minerio'],K:['peixe']};
export const sai=t=>ERA>1&&t=='M'?['minerio','mestanho']:SAI[t];
export const ESTACAO=30;                              // minutos de cada estação
export const AVISO_INV=2/3;                          // o último terço do outono avisa que o inverno vem
// safra: 5 minutos com todas as vagas cheias. 80 grãos no nível 1, vezes a estação; o canal evita a perda do verão e dá mais 25%
export const SAFRA={s:300,est:[1,.75,1.5,0],planta:.2,colhe:.8,canal:1.25};
export const SOBE=2;                                 // cada nível custa 2 vezes o anterior
export const AFUNDA=60;                              // segundos até o naufrágio esvaziado sumir
export const EPOCAS=['','Idade da Pedra','Idade dos Metais','Antiguidade','Era Medieval','Era Industrial','Era Moderna','Era Espacial'];
export const ESPERA_LEG=.02,ESPERA_MAX=.5;             // cada legado corta 2% da espera entre épocas, até 50%
export const VIAGEM={porCirculo:1};                 // Hex N custa N de comida e N de água, sem reserva para quem fica
export const DICA=600;                                // segundos de jogo sem novidade até o diário dar uma dica
// pistas para o que falta descobrir, sem entregar a receita
export const PISTA={manto:'Quem veste a pele do lobo não teme a alcateia.',mantoalfa:'As alcateias grandes têm um chefe. A pele dele é mais grossa.',fogo:'As noites são frias. Algo comum na floresta poderia nos aquecer.',corda:'Um fio sozinho arrebenta. E vários juntos?',tocha:'Precisamos levar a luz para dentro das cavernas.',casa:'Dormir ao relento não dá mais.',vara:'Os peixes do lago são rápidos demais para as mãos.',batedores:'Quem sai para longe precisa de um lar para voltar e de luz no caminho.',cesto:'As mãos carregam pouco. Dá para trançar algo?',peixeassado:'O peixe cru não agrada a todos.',frutaseca:'A fruta estraga logo. O calor ajudaria a guardar?',suco:'E se desse para beber a fruta?',canoa:'Um tronco que boia pode levar gente.',muda:'O que jogamos no chão molhado às vezes brota.',machado:'Derrubar árvore na mão é impossível. Falta peso na ponta do galho.',tabua:'Com a ferramenta certa, um tronco vira algo plano.',casa2:'As casas balançam no vento. Faltam paredes firmes.',balde:'A água escorre entre os dedos no caminho.',lasca:'Bater duas coisas duras pode dar um fio cortante.',lanca:'Falta algo afiado na ponta de um galho.',forno:'Cercar o calor o deixaria mais forte.',pedraerguida:'Queremos marcar este lugar para sempre. Vai ser preciso puxar.',carneassada:'O cheiro da caça perto da fogueira dá água na boca.',enxada:'Os restos da caça são duros o bastante para cavar.',roupa:'Os animais não sentem frio. Por que será?',lapide:'Quem partiu merece ser lembrado.',ceramica:'O barro muda quando esquenta muito.',farinha:'Os grãos são duros. E se fossem esmagados?',pao:'O pó dos grãos pede calor.',barco:'A canoa é pequena demais para o mar.',roda:'O rio não para nunca. Dá para usar essa força?',pas:'O vento empurra as peles no varal.',arco:'No pântano há uma planta que dobra e não quebra.',cesto2:'A planta do pântano é mais forte que a fibra comum.',aguaboa:'A água do pântano adoece. O calor resolveria?',infusao:'As folhas do pântano soltam gosto na água.',remedio:'A bebida de ervas ajuda, mas ainda é fraca.',cobre:'Há pedras verdes na montanha que suam no calor.',estanho:'A pedra escura da montanha também deve ter um metal dentro.',bronze:'Um metal sozinho é mole. E dois juntos?',ferrcobre:'A barra de cobre pede um cabo.',ferrbronze:'O metal mais duro também merece um cabo.',rebanho:'Os animais seguem quem tem comida. Falta algo para segurar.',manta:'O pelo dos animais esquenta mais do que a pele.'};
