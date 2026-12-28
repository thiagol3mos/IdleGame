// Funcionamento do jogo. Sem nada de tela: dá para testar sozinho.
import * as D from './dados.js';
import {RAIO,criarMundo,viz,K,anel,CEN,dist} from './motor.js';
export const eventos=[];// diário: [estação contada desde o começo, tipo, texto, vezes]; guarda as últimas 240 anotações
export const anota=(t,tipo='')=>{if(!S)return;const e=S.ano*4+S.est,u=S.diario.slice(0,4).find(q=>q[2]==t&&q[0]==e);S.nota=(S.nota||0)+1;if(u){u[3]=(u[3]||1)+1;S.diario.splice(S.diario.indexOf(u),1);S.diario.unshift(u)}else S.diario.unshift([e,tipo,t]);S.diario.length=Math.min(S.diario.length,240)};
const diz=(t,tipo='')=>{eventos.push({t,tipo});if(S){S.log.unshift(t);S.log.length=Math.min(S.log.length,40);anota(t,tipo)}};
export let S=null,mapa=null,mudou=true;export const mudouMapa=()=>mudou;export const limpaMudou=()=>{const m=mudou;mudou=false;return m};
const soma=(o,f)=>Object.values(o).reduce((a,v)=>a+f(v),0);
export const hx=k=>S.hex[k];
export function nova(semente,herda){_ff=1;mapa=criarMundo(semente,D.LOBOS,4);D.poeEra(1);
 S={v:1,mv:4,semente,hex:{},est:0,t:0,ano:1,dur:D.ESTACAO,d30:1,safra:1,res:{},itens:{},feito:{},conhec:herda?.conhec||{},falhas:herda?.falhas||[],vilas:(herda?.vilas||0)+1,ordem:herda?.ordem||'desc',fila:herda?.fila||{},legado:herda?.legado||{n:0,rec:1,prof:{},mao:{}},mao:{frutas:0,agua:0,madeira:0,fibras:0,pedra:0},bat:{n:0,est:'livre',pos:K(...CEN),auto:false},doentes:[],luto:0,fome:0,sede:0,frio:0,frioT:0,impT:0,mortos:0,log:[],diario:[],quandoD:{},dicas:{},proib:{vila:{},obra:{}},visto:{},passagem:null,era:1,ferr:[],fim:false,quando:Date.now()};
 for(const k in D.RES)S.res[k]=0;Object.assign(S.res,{frutas:15,agua:15,madeira:10,fibras:10});
 for(const c of Object.values(mapa))S.hex[K(c.x,c.z)]={rev:c.r<=1,lobos:c.lobos};
 sorteiaMar();completa();hx(K(...CEN)).ob={id:'acampamento',nv:1,occ:4,tn:0,n:0};suja();anota(herda?.legou?`Começou a ${S.vilas}ª vila, com o legado de quem veio antes. ${memo()>1?`Tudo anda ${memo()} vezes mais rápido nesta era.`:''}`:S.vilas>1?`Começou a ${S.vilas}ª vila. As receitas antigas não foram esquecidas.`:'Quatro pessoas montaram acampamento. Aqui começa a nossa história.','bom');return S}
export function usar(s,aplicaCanal){S=s;_dep=null;_come=null;S.ferr??=[];if(!S.mv){S.mv=1;velha()}if(!S.d30){if(S.dur==10)S.dur=D.ESTACAO;S.d30=1}if(!S.safra){for(const k in S.hex)if(S.hex[k].ob?.id=='plantacao')S.hex[k].ob.g=0;S.safra=1}for(const k in D.RES)S.res[k]??=0;delete S.suco;S.legado??={n:0,rec:1,prof:{},mao:{}};S.quandoD??={};S.dicas??={};if(!S.diario)S.diario=(S.log||[]).map(t=>[-1,'',t]);S.proib??={vila:{},obra:{}};S.ordem??='desc';S.fila??={};{const v=Object.values(S.conhec);if(v.length>1&&v.every(x=>x===1||x===true))Object.keys(S.conhec).forEach((k,i)=>S.conhec[k]=i+1)}S.visto??={};S.luto=Math.min(S.luto||0,D.LUTO);S.falhas=(S.falhas||[]).filter(f=>!D.receitas().some(r=>f==r[0]+'+'+r[1]||f==r[1]+'+'+r[0]||(Array.isArray(f)&&(f[0]==r[0]&&f[1]==r[1]||f[0]==r[1]&&f[1]==r[0]))));mapa=criarMundo(s.semente,D.LOBOS,S.mv);for(const k in S.hex)delete S.hex[k].via;for(const k in S.hex)if(S.hex[k].t&&mapa[k])mapa[k].t=S.hex[k].t;for(const k in S.hex)if(S.hex[k].canal!=null)aplicaCanal(mapa,mapa[k],S.hex[k].canal);D.poeEra(S.era);if(S.era>1)eraNova();if(!S.quer)sorteiaMar();completa();S.afunda??={};for(const k in S.hex)if(S.hex[k].mar=='naufragio'&&S.hex[k].achado&&!S.afunda[k])S.hex[k].mar='vazio';suja();medeFerr()}
// vila de antes da Antiguidade: Pedra e Metais viraram uma era só. A passagem que estava em curso devolve o material
function velha(){if(S.era>1||S.passagem||S.feito.metais)(S.diario??=[]).unshift([S.ano*4+S.est,'bom','A Pedra e os Metais agora são uma era só: a Antiguidade.']);if(S.passagem)for(const[r,q]of[['madeira',150],['pedra',150],['fibras',80]])S.res[r]=(S.res[r]||0)+q;S.era=1;S.passagem=null;delete S.brilha}
// o que está longe e ninguém tocou não vai para o save: o mundo se refaz pela semente
function completa(){for(const k in mapa)if(!S.hex[k]){const c=mapa[k];S.hex[k]={rev:false,lobos:c.lobos}}for(const k in mapa){const c=mapa[k];if(c.r>RAIO&&c.t=='~'&&!S.hex[k].mar){const n=Math.abs(c.x*7349+c.z*9151+(S.semente&65535))%97;if(n<8)S.hex[k].mar='cardume';else if(n<10)S.hex[k].mar='naufragio'}}}
export function paraSalvar(){const h={};for(const k in S.hex){const c=mapa[k],q=S.hex[k];if(c.r>RAIO&&!q.rev&&!q.ob&&!q.obra&&q.lobos==c.lobos0)continue;h[k]=q}return{...S,hex:h}}
// ---------- consultas ----------
let _come=null;                                      // o que a vila comeu e bebeu por minuto, medido e suavizado
let _ob=null,_can=null,_prox=null;const suja=()=>{_ob=_can=_prox=_dep=null;mudou=true};
// hexágonos com obra: a lista evita percorrer o mundo inteiro a cada passo
const canteiros=()=>_can||(_can=Object.keys(S.hex).filter(k=>S.hex[k].obra));
export const obras=()=>_ob||(_ob=Object.entries(S.hex).filter(([,h])=>h.ob).map(([k,h])=>({k,h,o:h.ob,d:D.OBRAS[h.ob.id]})));
export const capCasa=o=>D.lugares(o.id,o.nv);
export const pop=()=>obras().reduce((a,b)=>a+(b.o.occ||0),0);
export const lotacao=()=>obras().reduce((a,b)=>a+capCasa(b.o),0);
export const temVaga=d=>d&&(d.p||d.grao||d.cura||d.conv||d.porto||d.eng||d.dep);
export const vagasMao=k=>k=='agua'&&S.feito.balde?8:D.MAO_VAGAS[k];
export const trabalhando=()=>soma(S.mao,v=>v)+obras().reduce((a,b)=>a+(temVaga(b.d)?b.o.n||0:0),0)+S.bat.n;
export const livres=()=>pop()-trabalhando()-S.doentes.length;
export const tem=(id)=>obras().some(b=>b.o.id==id);
export const revelado=t=>Object.keys(S.hex).some(k=>S.hex[k].rev&&!S.hex[k].lobos&&t.includes(mapa[k].t));
export function teto(r){if(r=='moedas')return 1e9;if(r=='rroupa')return Math.max(0,Math.ceil(pop()*(1+D.ROUPA.reserva))-vestidos());let c=D.CAP0;for(const b of obras()){if(b.o.id=='acampamento'||b.o.id=='armazem'||b.o.id=='porto'||b.d?.p?.[r]||(r=='graos'&&b.d?.grao)||b.d?.conv?.para[r]||D.OPCOES[b.o.id]?.some(o=>o[3]?.[r]))c+=D.espaco(b.o.id,b.o.nv)}return c}
export const valor=r=>D.VALOR[r]||1;
// o jogador escolhe o que a vila come e o que as construções gastam
export const pode=(q,r)=>!S.proib[q][r];
// fila do que a vila come e bebe: cada um só entra quando o de cima acaba. O jogador arruma na Árvore; o proibido fica de fora
export const fila=q=>{const L=(S.fila[q]||[]).filter(r=>D.FILA[q].includes(r));for(const r of D.FILA[q])if(!L.includes(r))L.push(r);return L};
export const mover=(q,r,i)=>{const L=fila(q),de=L.indexOf(r);if(de<0||i<0||i>=L.length||i==de)return;L.splice(de,1);L.splice(i,0,r);S.fila[q]=L};
export const cardapio=()=>fila('comida').filter(r=>pode('vila',r)).map(r=>[r]);
const sucoAntes=()=>{const L=fila('bebida');return pode('vila','rsuco')&&L.indexOf('rsuco')<L.indexOf('agua')};
export const proibir=(q,r)=>{if(S.proib[q][r])delete S.proib[q][r];else S.proib[q][r]=1};
export const livre=()=>D.COMIDAS.reduce((a,r)=>a+(pode('vila',r)?S.res[r]*valor(r):0),0);
export const comida=()=>D.COMIDAS.reduce((a,r)=>a+S.res[r]*valor(r),0);
export const bebida=()=>S.res.agua+S.res.rsuco*D.SUCO_AGUA;
export const frio=()=>S.est==3&&S.frio>0;
// legado (prestígio): 0,5% por nível, somando todas as construções de cada tipo; soma a cada legado e vale para sempre.
// memória das épocas: época já vencida anda mais rápido, 1 vez a mais por época até a mais avançada já alcançada
// o que a estação muda, só com o que a vila já conhece: [ícone, nome, variação ou texto]
export function efeitosEstacao(){const e=S.est,pr=[],co=[],p=pop(),v=r=>S.visto[r]||['agua','frutas','madeira'].includes(r);
 for(const[r,n]of[['agua','Água, menos no poço'],['frutas','Frutas'],['peixe','Peixe'],['carne','Carne'],['madeira','Madeira'],['ervas','Ervas'],['pedra','Pedra'],['minerio','Minério']])if(v(r)&&D.MOD[r][e]!=1)pr.push([D.RES[r][1],n,Math.round((D.MOD[r][e]-1)*100)]);
 if(S.feito.muda){const g=D.SAFRA.est[e];if(!g)pr.push(['graos','Plantação','fechada']);else if(g!=1)pr.push(['graos',g<1?'Safra sem canal':'Safra',Math.round((g-1)*100)])}
 if(S.feito.roda&&D.RIO[e]!=D.RIO[0])pr.push(['roda','Moinho de água',Math.round((D.RIO[e]/D.RIO[0]-1)*100)]);
 if(D.TRANSP[e])pr.push(['cesto2','Construções longe da vila',Math.round(D.TRANSP[e]*100)]);
 if(e==1)co.push(['agua','A vila bebe mais água',25]);if(e==3){co.push(S.feito.fogo?['fogo','Lenha da fogueira',`${String(Math.round(lenha(p)*10)/10).replace('.',',')} por min`]:['frio','Sem fogo, a vila adoece','perigo']);if(S.feito.batedores)co.push(['lobo','Força dos lobos',50])}
 return{pr,co,falta:(1-S.t)*S.dur*60}}
export const memo=()=>Math.max(1,1+S.legado.rec-S.era);
export const bonus=id=>1+(S.legado.prof[id]||0)/100;
export const bonusMao=k=>1+(S.legado.mao[k]||0)/100;
export const corteEspera=(n=S.legado.n)=>Math.min(D.ESPERA_MAX,n*D.ESPERA_LEG);
export const tempoPassagem=()=>(passagemDe()?.s||0)*(1-corteEspera())/memo();
export const podeLegar=()=>!S.fim&&S.era>1;
export function ganhoLegado(){const prof={},mao={};for(const b of obras())if(temVaga(b.d))prof[b.o.id]=(prof[b.o.id]||0)+b.o.nv*D.LEGADO;for(const k in D.MAO)if(revelado(D.MAO[k].t))mao[k]=D.LEGADO;return{prof,mao}}
export function proximoLegado(){const g=ganhoLegado(),a=S.legado,mais=(x,y)=>{const r={...x};for(const k in y)r[k]=(r[k]||0)+y[k];return r};return{n:a.n+1,rec:Math.max(a.rec,S.era),prof:mais(a.prof,g.prof),mao:mais(a.mao,g.mao)}}
// ---------- ferramentas de metal ----------
// cada trabalhador pega 1 do estoque (o melhor primeiro), usa até gastar e volta à de pedra. Quem não tem trabalho não gasta
let _ff=1;
// produção parada pelo jogador (o.para): as pessoas seguem no posto, mas nada se gasta nem se faz, e as ferramentas delas não se desgastam
export const gente=o=>o.para?0:o.n||0;
export const parar=k=>{const o=hx(k).ob;if(!o||!temVaga(D.OBRAS[o.id]))return;if(o.para)delete o.para;else{o.para=1;delete o.fl;o.ef=1}};
// parar todas de uma vez, no centro da vila: para = 2 marca as paradas por ele, e só essas voltam depois. O curandeiro e a coleta à mão seguem
const produzem=()=>obras().filter(b=>temVaga(b.d)&&!b.d.cura&&!b.d.eng&&!b.d.dep);
export const paradasTodas=()=>{const L=produzem();return{n:L.length,ativas:L.filter(b=>!b.o.para).length,voltam:L.filter(b=>b.o.para==2).length}};
export function pararTodas(){const q=paradasTodas();if(q.voltam)for(const b of produzem()){if(b.o.para==2)delete b.o.para}else for(const b of produzem())if(!b.o.para){b.o.para=2;delete b.o.fl;b.o.ef=1}}
const maos=()=>trabalhando()-S.bat.n-obras().reduce((a,b)=>a+(temVaga(b.d)&&b.o.para?b.o.n||0:0),0);
function medeFerr(){const w=maos();_ff=w>0?1+S.ferr.slice(0,w).reduce((a,x)=>a+D.FERR[x.t].mais,0)/w:1}
function passoFerr(dt){const w=maos(),L=S.ferr;if(L.length<w)for(const t in D.FERR)while(L.length<w&&S.res[t]>=1){S.res[t]--;L.push({t,v:D.FERR[t].dura})}if(!L.length){_ff=1;return}L.sort((a,b)=>D.FERR[b.t].mais-D.FERR[a.t].mais||a.v-b.v);for(let i=0;i<Math.min(w,L.length);i++)L[i].v-=dt;S.ferr=L.filter(x=>x.v>0);medeFerr()}
export function emUso(){const w=Math.max(0,maos()),L=S.ferr.slice(0,w),q=t=>L.filter(x=>x.t==t).length,a=q('fferro'),b=q('fbronze'),c=q('fcobre');return{ferro:a,bronze:b,cobre:c,pedra:w-a-b-c,mais:Math.round((_ff-1)*100)}}
export const fator=()=>(S.luto>0?.8:1)*(frio()?.7:1)*_ff;
// ---------- construções com escolha: mina, fundição e ferreiro ----------
const semEstanho=b=>b.o.id=='mina'&&mapa[b.k].t!='M';
export const opLivre=(b,o)=>!(o[4]&&!S.feito[o[4]])&&!(semEstanho(b)?['estanho','tudo','ferro'].includes(o[0]):b.o.id=='mina'&&o[0]=='salitre');
export const opcao=b=>{const L=D.OPCOES[b.o.id],o=L.find(o=>o[0]==(b.o.op||'tudo'))||L[0];return opLivre(b,o)?o:semEstanho(b)?L[0]:L.find(o=>o[0]=='tudo')||L[0]};
// o que a plantação cultiva: grãos ou, na Era Medieval, algodão
export const cultura=o=>o.op=='algodao'&&D.temOpcoes('plantacao')?'algodao':'graos';
export function escolher(k,op){const o=hx(k).ob;if(D.temOpcoes(o.id)&&D.OPCOES[o.id].some(x=>x[0]==op)){if(o.id=='plantacao'&&cultura(o)!=op){o.g=0;mudou=true}o.op=op;delete o.fl}}
const daMina=b=>opcao(b)[3];
// carvão no lugar da madeira enquanto houver
export const temCarvao=()=>S.res.carvao>.1&&pode('obra','carvao');
const queima=l=>l[2]?.madeira&&temCarvao()?[l[0],l[1],{...l[2],madeira:0,carvao:(l[2].carvao||0)+l[2].madeira/D.CARVAO},l[3]]:l;
// quanto a fogueira do inverno gasta por minuto
const fogueira=p=>temCarvao()?['carvao',lenha(p)/D.CARVAO]:['madeira',lenha(p)];
// roupa: quem veste uma gasta metade da lenha. S.vest = [vestidas neste ano, já usadas 1 inverno]
export const vestidos=()=>S.vest?S.vest[0]+S.vest[1]:0;
const lenha=p=>(p-Math.min(p,vestidos())*D.ROUPA.lenha)*.5;
// linhas de trabalho de agora: em Tudo, a fundição divide entre o que dá para fazer e o ferreiro começa pelo melhor metal
function linhas(b,o=opcao(b)){if(o[3])return[queima(o)];const L=D.OPCOES[b.o.id].filter(x=>x[3]&&opLivre(b,x)).map(queima),da=L.filter(x=>Object.keys(x[2]).every(r=>!x[2][r]||S.res[r]>.02)&&Object.keys(x[3]).every(r=>S.res[r]<teto(r)-.02));if(b.o.id=='ferreiro')return[da.at(-1)||L.at(-1)];return da.length?da:L}
// quanto uma escolha renderia por minuto com a gente que está lá (ou com as vagas cheias, se não há ninguém)
export function preve(b,o){const f=ritmoConv({...b,o:{...b.o,para:0,n:b.o.n||D.vagas(b.o.nv)}}),x=(L,i)=>{const t={};for(const l of L)for(const r in l[i])t[r]=(t[r]||0)+l[i][r]*f/L.length*(D.extrai(b.o.id)?est(r):1);return t};if(b.o.id=='plantacao')return{de:{},para:{[o[0]]:colheita(b)*60/D.SAFRA.s*(b.o.n?ritmoSafra({...b,o:{...b.o,para:0}}):1)}};if(D.extrai(b.o.id))return{de:{},para:x([o],3)};const L=linhas(b,o);return{de:x(L,2),para:x(L,3)}}
// estoque mais perto de uma construção: [distância em hexágonos, acampamento, armazém ou porto]
export function estoquePerto(k){const c=mapa[k];let d=c.r,q='acampamento';for(const b of obras())if(b.o.id=='armazem'||b.o.id=='porto'){const x=dist([c.x,c.z],[mapa[b.k].x,mapa[b.k].z]);if(x<d){d=x;q=b.o.id}}return[Math.max(1,d),q]}
export function distF(k){const d=estoquePerto(k)[0];return d<=1?1:(1-.05*(d-1))*(1+D.TRANSP[S.est])}
// ---------- depósitos ----------
// quanto cada construção rende a mais por ter carregador ao lado: 1 (sem) a DEP.mult (toda a carga levada). Comida e água vão primeiro
let _dep=null;const PRIM=new Set([...D.COMIDAS,'agua','rfarinha']);
export const cargaDe=b=>gente(b.o)*D.DEP.leva*(1+.1*(b.o.nv-1))*D.DEP.est[S.est]*fator()*memo();
function pedeCarga(b){if(!b.d||!gente(b.o)||b.d.porto||b.d.cura||b.d.eng||b.d.dep||fechada(b.o.id))return 0;_dep=new Map();const p=b.d.conv?conversao(b).para:producaoDe(b),e=b.d.conv?Math.max(.05,b.o.ef??1):1;let u=0;for(const r in p)if(S.res[r]<teto(r)-.01)u+=p[r];return{u:u*e*D.DEP.mult,r:Object.keys(p).filter(r=>p[r]>.004).sort((x,y)=>p[y]-p[x])}}
export function depositos(){if(_dep?.pronto)return _dep;const Q=new Map(),L=obras(),pos=new Map(L.map(b=>[b.k,b])),R=new Map(),I=R.I=new Map(),DD=L.filter(b=>b.d?.dep);for(const b of DD)for(const p of viz(mapa[b.k].x,mapa[b.k].z)){const q=pos.get(K(...p));if(q&&!Q.has(q.k)){const{u,r}=pedeCarga(q)||{u:0,r:[]};Q.set(q.k,{k:q.k,u,r,falta:u,prim:q.d&&Object.keys(q.d.p||q.d.conv?.para||{graos:1}).some(r=>PRIM.has(r))})}}
 for(const b of DD){let c=cargaDe(b);const cap=c,V=viz(mapa[b.k].x,mapa[b.k].z).map(p=>Q.get(K(...p))).filter(q=>q&&q.falta>0);const pede=V.reduce((a,q)=>a+q.falta,0),L0=V.map(q=>q.falta);for(const g of[true,false]){const G=V.filter(q=>q.prim==g),t=G.reduce((a,q)=>a+q.falta,0),f=t>0?Math.min(1,c/t):0;for(const q of G){c-=q.falta*f;q.falta*=1-f}}I.set(b.k,{cap,pede,leva:cap-c,V:V.map((q,i)=>({k:q.k,r:q.r,leva:L0[i]-q.falta}))})}
 for(const[k,q]of Q)R.set(k,q.u>0?1+(D.DEP.mult-1)*(1-q.falta/q.u):1);R.pronto=true;return _dep=R}
export const icone=r=>D.RES[r]?.[1];
export const deposito=k=>depositos().I.get(k);
export const ajuda=k=>(_dep||depositos()).get(k)||1;
const est=r=>(D.MOD[r]||[1,1,1,1])[S.est];
export function producaoDe(b){const f=fator()*memo()*bonus(b.o.id)*gente(b.o)*(1+.1*(b.o.nv-1))*distF(b.k)*(b.d.porto?1:ajuda(b.k)),r={};const P=D.extrai(b.o.id)?daMina(b):b.d.p;if(P)for(const k in P)r[k]=P[k]*f*(b.d.firme?1:est(k));if(b.d.grao)r[cultura(b.o)]=gente(b.o)?colheita(b)*ritmoSafra(b)*60/D.SAFRA.s:0;return r}
// tamanho de uma safra (vagas, nível, estação, canal, distância) e o ritmo dela (gente, luto, frio, legado)
export const colheita=b=>b.d.grao*D.vagas(b.o.nv)*(1+.1*(b.o.nv-1))*distF(b.k)*(b.h.canal!=null?Math.max(1,D.SAFRA.est[S.est])*D.SAFRA.canal*(S.est==3?0:1):D.SAFRA.est[S.est]);
export const ritmoSafra=b=>fator()*memo()*bonus(b.o.id)*gente(b.o)/D.vagas(b.o.nv)*ajuda(b.k);
export const faseSafra=o=>(o.g||0)<D.SAFRA.planta?0:(o.g||0)<D.SAFRA.colhe?1:2;
// planta, cresce e, no fim, colhe aos poucos; sem espaço no estoque, a colheita espera
function safra(b,dt){const o=b.o,f0=faseSafra(o);cresce(b,dt);if(faseSafra(o)!=f0)mudou=true}
function cresce(b,dt){const o=b.o;o.g=o.g||0;let q=dt*ritmoSafra(b)/D.SAFRA.s;while(q>1e-9){const c=D.SAFRA.colhe;if(o.g<c-1e-9){const x=Math.min(q,c-o.g);o.g+=x;q-=x;continue}const x=Math.min(q,1-o.g),t=colheita(b)*x/(1-c),q0=cultura(o),v=teto(q0)-S.res[q0],y=t>0?Math.min(1,Math.max(0,v)/t):1;S.res[q0]+=t*y;o.g+=x*y;o.cheio=y<.999;if(o.g>=1-1e-9)o.g=0;if(o.cheio)return;q-=x}o.cheio=false}
// construções que transformam: ritmo cheio, sem olhar o estoque
const ritmoConv=b=>fator()*memo()*bonus(b.o.id)*gente(b.o)*(1+.1*(b.o.nv-1))*distF(b.k)*ajuda(b.k)*(b.o.id=='moinho'?D.forcaMoinho(mapa[b.k].t,b.o.nv,S.est):1);
export function conversao(b){const f=ritmoConv(b);if(b.d.ops){const L=linhas(b),t={de:{},para:{}};for(const l of L){for(const r in l[2])if(l[2][r])t.de[r]=(t.de[r]||0)+l[2][r]*f/L.length;for(const r in l[3])t.para[r]=(t.para[r]||0)+l[3][r]*f/L.length}return t}if(b.d.assa){const n=b.d.assa*f,ok=D.ASSA.filter(r=>pode('obra',r)),L=ok.length?ok:D.ASSA,V=L.map(r=>S.res['r'+r]<teto('r'+r)-.01?S.res[r]:0),T=V.reduce((a,v)=>a+v,0),de={madeira:f},para={};L.forEach((r,i)=>{const w=T>1e-6?V[i]/T:1/L.length;de[r]=n*w;para['r'+r]=n*w});return{de,para}}const x=o=>Object.fromEntries(Object.entries(o).map(([r,v])=>[r,v*f]));return{de:x(b.d.conv.de),para:x(b.d.conv.para)}}
// por que uma construção que transforma está parada: ['proibido'|'cheio'|'falta', recurso]; null se trabalha. A etiqueta do mapa, o cartão e os avisos usam esta mesma resposta
// o aviso não pisca: no limite do estoque, a construção para e volta várias vezes por segundo. Ele só sai depois de FIRME segundos sem motivo,
// ou na hora em que sobra lugar (ou material) de verdade
const FIRME=4,AV=new WeakMap(),CH={};let relogio=0;
export function parada(b){const p=motivo(b),a=AV.get(b.o),por=(m,t)=>{AV.set(b.o,{m,t});return m};if(!a||!a.m||p&&(p[0]=='jogador'||p[0]=='proibido'||p[0]==a.m[0]))return por(p,relogio);
 const[q,r]=a.m,folga=q=='cheio'?S.res[r]<teto(r)*.97-1:q=='falta'?S.res[r]>=5:true;return folga||!b.o.n||relogio-a.t>=FIRME?por(p,relogio):a.m}
function motivo(b){if(b.o.para)return['jogador'];if(!b.d?.conv||!b.o.n)return null;const c=conversao(b),A=b.d.assa&&D.ASSA,de=Object.keys(c.de).filter(r=>c.de[r]>0),cheio=r=>S.res[r]>=teto(r)-.2;
 const pr=A&&!A.some(r=>pode('obra',r))?A[0]:de.find(r=>!(A&&A.includes(r))&&!pode('obra',r));if(pr)return['proibido',pr];if((b.o.ef??1)>=.1)return null;
 if(A){const ok=A.filter(r=>pode('obra',r)),com=ok.filter(r=>S.res[r]>=.2),f=com.length?com:ok;if(f.every(r=>cheio('r'+r)))return['cheio','r'+f[0]];return S.res.madeira<.2?['falta','madeira']:com.length?null:['falta',ok[0],'o que assar']}
 const sai=Object.keys(c.para).filter(r=>!b.d.sobra?.includes(r));if(sai.length&&(b.d.ops?sai.every(cheio):sai.some(cheio)))return['cheio',sai.find(cheio)];
 const f=de.find(r=>S.res[r]<.2);return f?['falta',f]:null}
export const nomeMao=k=>{const f=D.MAO_FERR[k];return'Coleta à mão'+(S.feito[f]?` com ${D.COM_FERR[f]}`:'')};
export function producaoMao(k){const f=fator()*memo()*bonusMao(k)*S.mao[k]*(S.feito[D.MAO_FERR[k]]?2:1),r={};for(const q in D.MAO[k].p)r[q]=D.MAO[k].p[q]*f*est(q);return r}
export function taxas(){const r={};for(const k in D.RES)r[k]=0;const j=p=>{for(const k in p)r[k]+=p[k]};for(const k in S.mao)if(S.mao[k])j(producaoMao(k));for(const b of obras())if(b.o.n&&b.d){j(producaoDe(b));if(b.d.porto)j(ritmoPorto(b));if(b.d.ops&&b.o.fl)j(b.o.fl);else if(b.d.conv){const c=conversao(b),e=b.o.ef??1;for(const k in c.de)r[k]-=c.de[k]*e;for(const k in c.para)r[k]+=c.para[k]*e}}
 if(S.feito.aguaboa){r.agua+=r.aguaimp;r.aguaimp=0}const p=pop();r.comida=D.COMIDAS.reduce((a,k)=>a+r[k]*valor(k),0)-p;const sd=p*(S.est==1?1.25:1);if(!sucoAntes())r.agua-=sd;else if(S.res.rsuco>.05)r.rsuco-=sd/D.SUCO_AGUA;else{const x=Math.max(0,Math.min(r.rsuco,sd/D.SUCO_AGUA));r.rsuco-=x;r.agua-=sd-x*D.SUCO_AGUA}if(S.est==3&&S.feito.fogo){const[q,v]=fogueira(p);r[q]-=v}return r}
// de onde vem e para onde vai um recurso, por minuto. Obras e viagens ficam à parte, porque acabam
export function balanco(r){const vem=[],vai=[],extra=[],p=pop(),nm=b=>D.nomeObra(b.o.id,b.o.nv,mapa[b.k].t),soma2=(L,n,v)=>{if(!(v>1e-6))return;const q=L.find(x=>x[0]==n);if(q){q[1]+=v;q[2]=(q[2]||1)+1}else L.push([n,v,1])},pega=(o,n)=>{for(const k in o){const alvo=k=='aguaimp'&&S.feito.aguaboa?'agua':k;if(alvo==r)soma2(o[k]>0?vem:vai,n,Math.abs(o[k]))}};
 if(r=='comida'){for(const c of D.COMIDAS){const b=balanco(c),v=(b.vem.reduce((a,x)=>a+x[1],0)-b.vai.filter(x=>x[0]!='A vila').reduce((a,x)=>a+x[1],0))*valor(c);soma2(v>0?vem:vai,D.RES[c][0],Math.abs(v))}soma2(vai,'A vila',p);const s=L=>L.reduce((a,x)=>a+x[1],0);return{vem,vai,extra,prod:s(vem),cons:s(vai),tem:comida(),teto:0}}
 for(const k in S.mao)if(S.mao[k])pega(producaoMao(k),nomeMao(k));
 for(const b of obras()){if(!b.d||!b.o.n)continue;pega(producaoDe(b),b.d.grao?nm(b)+' (média da safra)':nm(b));if(b.d.porto)pega(ritmoPorto(b),'Barcos');if(b.d.ops&&b.o.fl)pega(b.o.fl,nm(b));else if(b.d.conv){const c=conversao(b),e=b.o.ef??1;for(const k in c.de)if(k==r)soma2(vai,nm(b),c.de[k]*e);for(const k in c.para)if(k==r)soma2(vem,nm(b),c.para[k]*e)}}
 if(r=='agua')soma2(vai,'A vila',Math.max(0,p*(S.est==1?1.25:1)-(_come?.rsuco||0)*D.SUCO_AGUA-(_come?.aguaimp||0)));else if(_come?.[r])soma2(vai,'A vila',_come[r]);
 if(S.est==3&&S.feito.fogo){const[q,v]=fogueira(p);if(q==r)soma2(vai,'Fogueira',v)}
 const tf=tarefaCura(),cura=tf?.faz&&(tf.ja?D.CURA.c.remedio[r]:{ervas:1,agua:1,madeira:1}[r]);if(cura)for(const b of obras())if(b.d?.cura)soma2(vai,'Curandeiro',gente(b.o)*memo()*bonus('curandeiro')*cura);
 for(const k of canteiros()){const o=S.hex[k].obra;if(o&&!o.pausa&&!o.falta&&o.c[r])soma2(extra,'Obras',o.c[r]/o.s*60)}for(const b of obras())if(b.o.faz&&!b.o.faz.falta&&b.o.faz.c[r])soma2(extra,'Barco em construção',b.o.faz.c[r]/b.o.faz.s*60);
 if(S.bat.est=='indo'&&S.bat.pago?.[r])soma2(extra,'Viagem dos batedores',S.bat.pago[r]/S.bat.s*60);
 const s=L=>L.reduce((a,x)=>a+x[1],0);return{vem,vai,extra,prod:s(vem),cons:s(vai),tem:S.res[r],teto:teto(r)}}
// alguma construção está fazendo este recurso agora
export const produz=r=>obras().some(b=>gente(b.o)&&((!D.extrai(b.o.id)&&b.d?.p?.[r])||(D.extrai(b.o.id)&&producaoDe(b)[r]>0)||(b.d?.ops?b.o.fl?.[r]>.05:b.d?.conv?.para[r]&&(b.o.ef??1)>.05)));
// ---------- pessoas ----------
function tiraTrabalhador(){const L=[];for(const k in S.mao)for(let i=0;i<S.mao[k];i++)L.push(()=>S.mao[k]--);for(const b of obras())if(temVaga(b.d))for(let i=0;i<b.o.n;i++)L.push(()=>{if(b.o.b)for(const t of['olheiro','carga','pesca'])if(b.o.b[t]?.n>0){b.o.b[t].n--;break}b.o.n--});if(S.bat.est=='livre')for(let i=0;i<S.bat.n;i++)L.push(()=>S.bat.n--);if(L.length)L[Math.random()*L.length|0]()}
function tiraMorador(){const c=obras().filter(b=>b.o.occ>0);if(c.length)c[Math.random()*c.length|0].o.occ--}
export function morre(q,como,quem){for(let i=0;i<q;i++){if(pop()<=0)break;tiraMorador();if(quem=='bat')S.bat.n--;else if(quem=='doente'){}else if(S.doentes.length&&Math.random()<S.doentes.length/(pop()+1))S.doentes.pop();S.mortos++}
 while(livres()<0&&trabalhando()>0){const a=trabalhando();tiraTrabalhador();if(trabalhando()==a){if(S.bat.n>0)S.bat.n--;else break}}
 S.luto=tem('cemiterio')?D.LUTO/2:D.LUTO;diz(`${q==1?'Morreu 1 pessoa':'Morreram '+q+' pessoas'} ${como}.`,'ruim');if(pop()<=0&&!S.fim){S.fim=true;diz('A vila acabou.','ruim')}}
// curandeiro: com doente sem tratamento, dá o remédio pronto; sem remédio, a infusão; sem nenhum dos dois, prepara o remédio na hora.
// Sem doentes, prepara e guarda, sempre o que tiver menos (remédio no empate)
export const guardaCura=()=>obras().reduce((x,b)=>x+(b.d?.cura?D.CURA.guarda*b.o.nv:0),0);
const temPara=c=>Object.keys(c).every(r=>S.res[r]>=c[r]),pagaC=c=>{for(const r in c)S.res[r]-=c[r]};
export function tarefaCura(){const I=q=>S.itens[q]||0,D1=S.doentes.filter(d=>!d.cura),C=D.CURA;
 if(D1.length)return I('remedio')>=1?{usa:'remedio'}:I('infusao')>=1&&D1.some(d=>!d.inf)?{usa:'infusao'}:{faz:'remedio',ja:true};
 const m=guardaCura(),q=I('remedio')<=I('infusao')?'remedio':'infusao';return I(q)<m?{faz:q}:null}
function atende(b,w){const o=b.o,C=D.CURA;o.tc=(o.tc||0)+w;for(let n=0;n<200;n++){const t=tarefaCura();if(!t){o.tc=0;return}const s=t.usa?C.usa:C.faz;if(o.tc<s)return;
  if(t.usa)tratar(t.usa);else{if(!temPara(C.c[t.faz])){o.tc=s;return}pagaC(C.c[t.faz]);S.itens[t.faz]=(S.itens[t.faz]||0)+1;if(t.ja)tratar(t.faz)}o.tc-=s}}
function adoece(q){let n=0;for(let i=0;i<q&&S.doentes.length<pop();i++){if(livres()<=0)tiraTrabalhador();if(livres()<=0)break;S.doentes.push({t:300,inf:false,cura:0});n++}if(n)diz(n==1?'1 pessoa adoeceu.':n+' pessoas adoeceram.','ruim')}
export const porMao=(k,d)=>{if(d>0&&(livres()<=0||S.mao[k]>=vagasMao(k)))return;if(d<0&&S.mao[k]<=0)return;S.mao[k]+=d};
// a plantação fecha no inverno: quem estava nela volta para o acampamento e fica livre
export const fechada=id=>!!D.OBRAS[id]?.grao&&S.est==3;
function inverno(){let q=0;for(const b of obras())if(b.d?.grao&&b.o.n){q+=b.o.n;b.o.n=0}if(q){mudou=true;diz(`A plantação fechou para o inverno. ${q==1?'1 pessoa voltou':q+' pessoas voltaram'} para o acampamento.`)}}
export const limpaDep=()=>{_dep=null};export const porObra=(k,d)=>{_dep=null;const o=hx(k).ob;if(fechada(o.id))return;if(D.OBRAS[o.id].porto)return;if(d>0&&(livres()<=0||o.n>=D.vagas(o.nv)))return;if(d<0&&o.n<=0)return;o.n+=d};
export const porBat=d=>{if(S.bat.est!='livre')return;if(d>0&&(livres()<=0||S.bat.n>=4))return;if(d<0&&S.bat.n<=0)return;S.bat.n+=d};
// ---------- construções ----------
export function custo(id,nv){const f=D.SOBE**(nv-2);if(id=='acampamento')return{madeira:Math.round(30*f),fibras:Math.round(30*f),...D.BARRAS[nv]};if(id=='canal')return{madeira:20,fibras:10};const q=D.SOBE**(nv-1)*(nv==1?(id=='armazem'?D.DEP.preco:1.5)**obrasDe(id):1),r={},c=D.custoBase(id);for(const k in c)r[k]=Math.round(c[k]*q);for(const X of[D.BARRAS[nv],D.OBRA_EXTRA[id]?.[nv]])for(const k in X)r[k]=(r[k]||0)+X[k];return r}
const obrasDe=id=>Object.values(S.hex).filter(h=>h.ob?.id==id||(h.obra?.id==id&&h.obra.nv==1)).length;
export const tempoObra=(id,nv)=>(id=='acampamento'?60*1.4**(nv-2):id=='canal'?40:D.OBRAS[id].s*1.4**(nv-1))/memo();
export function podeConstruir(k){const h=hx(k),c=mapa[k];if(!h.rev||h.lobos||h.ob||h.obra)return[];return D.daEra().filter(id=>{const d=D.OBRAS[id];return d.t.includes(c.t)&&!((d.max||d.um)&&obrasDe(id)>=(d.max||d.um))}).map(id=>({id,ok:D.liberada(id,S.feito)&&!(c.t=='V'&&!S.feito.tocha)&&!(c.t=='R'&&!S.feito.roda),falta:!D.liberada(id,S.feito)?D.faltaPara(id,S.feito):c.t=='R'?'roda':'tocha'}))}
export function construir(k,id){const p=podeConstruir(k).find(q=>q.id==id);if(!p?.ok)return;_can=null;hx(k).obra={id,nv:1,prog:0,c:custo(id,1),s:tempoObra(id,1)}}
export function podeMelhorar(k){const h=hx(k),o=h.ob;if(!o||h.obra||o.nv>=D.NIVMAX)return null;const d=D.OBRAS[o.id];if(o.id!='acampamento'&&(d.max||!d))return null;const n2=d&&D.pedeNivel(o.id,o.nv,mapa[k].t),f=o.nv==1&&n2&&!S.feito[n2]?n2:null;return{falta:f,c:custo(o.id,o.nv+1),nv:o.nv+1}}
export function melhorar(k){const p=podeMelhorar(k);if(!p||p.falta)return;const o=hx(k).ob;_can=null;hx(k).obra={id:o.id,nv:p.nv,prog:0,c:p.c,s:tempoObra(o.id,p.nv)}}
export function ladosAgua(k){const c=mapa[k];return viz(c.x,c.z).map((p,d)=>[mapa[K(...p)],d]).filter(([n])=>n&&S.hex[K(n.x,n.z)].rev&&(n.t=='R'||n.t=='L')).map(q=>q[1])}
export function irrigar(k){const h=hx(k);if(h.obra||h.canal!=null||h.ob?.id!='plantacao'||!S.feito.enxada)return;const l=ladosAgua(k);if(!l.length)return;_can=null;h.obra={id:'canal',nv:1,d:l[0],prog:0,c:custo('canal'),s:tempoObra('canal')}}
// ---------- mudar o terreno ----------
const vago=k=>{const h=hx(k);return h.rev&&!h.lobos&&!h.ob&&!h.obra};
export const podeTirar=k=>vago(k)&&!!S.feito.machado&&!!D.TIRAR[mapa[k].t];
export const podePlantar=k=>vago(k)&&!!S.feito.muda&&mapa[k].t=='P';
export const tempoTerra=q=>D.TERRA_S[q]/memo();
// único terreno desse tipo que a vila conhece: sem ele, a coleta à mão para
export const ultimo=k=>!Object.keys(S.hex).some(q=>q!=k&&S.hex[q].rev&&!S.hex[q].lobos&&mapa[q].t==mapa[k].t);
export function tirar(k){if(!podeTirar(k))return;_can=null;const h=hx(k);h.obra={id:'terra',nv:1,t:'P',prog:h.tirou||0,c:{},g:D.TIRAR[mapa[k].t].g,s:tempoTerra('tira')}}
// muda que falta é feita na hora, com 1 semente e 1 água
export const faltaMuda=t=>Math.max(0,(D.PLANTAR[t].muda||0)-(S.itens.muda||0));
// paga tudo na hora: se fosse aos poucos, a vila comeria as frutas antes de o pomar ficar pronto
export function custoPlantar(t){const{muda=0,...c}=D.PLANTAR[t],q=faltaMuda(t);if(q){c.sementes=(c.sementes||0)+q;c.agua=(c.agua||0)+q}return c}
export const temParaPlantar=t=>{const c=custoPlantar(t);return Object.keys(c).every(r=>S.res[r]>=c[r])};
export function plantar(k,t){if(!podePlantar(k)||S.est==3||!D.PLANTAR[t]||!temParaPlantar(t))return;_can=null;const c=custoPlantar(t),usa=(D.PLANTAR[t].muda||0)-faltaMuda(t);if(usa)S.itens.muda-=usa;for(const r in c)S.res[r]-=c[r];hx(k).obra={id:'terra',nv:1,t,prog:0,c:{},pago:c,s:tempoTerra('planta')};mudou=true}
function viraTerra(k,t){const h=hx(k),c=mapa[k],de=c.t;h.t=c.t=t;delete h.tirou;delete h.tirouE;c.img=c.im1=c.mk=c.mkDe=null;suja();for(const m in D.MAO)if(S.mao[m]&&!revelado(D.MAO[m].t))S.mao[m]=0;diz(t=='P'?`${D.TERR[de]} virou planície.`:de=='S'?'O pântano foi drenado e virou campo fértil.':de=='M'?'A montanha caiu e virou pedreira.':`${t=='F'?'A floresta nova cresceu':t=='O'?'O pomar novo já dá frutas':'O campo fértil está pronto'}.`,'bom')}
export function cancelar(k){const o=hx(k).obra;if(!o)return;if(o.g){hx(k).tirou=o.prog;if(o.en)hx(k).tirouE=o.en;hx(k).obra=null;_can=null;diz('O trabalho parou. O que já saiu ficou no estoque.');return}for(const r in o.pago||o.c)S.res[r]=Math.max(S.res[r],Math.min(teto(r),S.res[r]+(o.pago?o.pago[r]:o.c[r]*o.prog)*.5));hx(k).obra=null;diz('Obra cancelada. Metade do que foi gasto voltou.')}
// destruir: só com a produção parada; o terreno volta a ficar livre e nada volta para o estoque. Quem morava ali muda para outras casas
export function podeDestruir(k){const h=hx(k),o=h.ob;if(!o||o.id=='acampamento')return null;const vagas=lotacao()-capCasa(o)-(pop()-(o.occ||0));
 return h.obra?{pq:'obra'}:temVaga(D.OBRAS[o.id])&&!D.OBRAS[o.id].eng&&!o.para&&!fechada(o.id)?{pq:'para'}:(o.occ||0)>vagas?{pq:'gente',n:o.occ-vagas}:{ok:true}}
export function destruir(k){if(!podeDestruir(k)?.ok)return false;const h=hx(k),o=h.ob,nome=D.nomeObra(o.id,o.nv,mapa[k].t);let q=o.occ||0;h.ob=null;_can=null;suja();for(const b of obras()){const x=Math.min(q,capCasa(b.o)-(b.o.occ||0));if(x>0){b.o.occ=(b.o.occ||0)+x;q-=x}}
 if(h.canal!=null){semCanal(mapa,mapa[k],h.canal);delete h.canal}diz(`${nome}: destruição concluída.`);return true}
// quanto do que sai do terreno não cabe no estoque e se perde
export const perdeTirar=(g,f=1)=>Object.fromEntries(Object.entries(g).map(([r,v])=>[r,Math.round(Math.max(0,v*f-Math.max(0,teto(r)-S.res[r])))]).filter(e=>e[1]>0));
export let aoCanal=()=>{};let semCanal=()=>{};export const defCanal=(f,g)=>{aoCanal=f;semCanal=g||semCanal};
function fimObra(k){const h=hx(k),o=h.obra;h.obra=null;mudou=true;if(o.id=='terra'){viraTerra(k,o.t);return}if(o.id=='canal'){h.canal=o.d;aoCanal(mapa,mapa[k],o.d);diz('O canal chegou à plantação.','bom');return}
 if(o.nv==1){h.ob={id:o.id,nv:1,n:0,occ:0,tn:0};if(D.OBRAS[o.id].porto){h.ob.b={};h.ob.troca={leva:'madeira',traz:'pedra'};const p=mapa[k],q=viz(p.x,p.z).map(p=>K(...p)).filter(k=>mapa[k]?.t=='~');q.forEach(revelaMar)}else if(temVaga(D.OBRAS[o.id])&&livres()>0)h.ob.n=1}else h.ob.nv=o.nv;
 _ob=_dep=null;diz(`${D.nomeObra(o.id,o.nv,mapa[k].t)}: ${o.nv==1?'pronto para usar':'chegou ao nível '+o.nv}.`,'bom')}
// ---------- misturas ----------
const USAVEL=new Set([...D.RECEITAS.flatMap(r=>[r[0],r[1]]).filter(k=>D.ITENS[k]),...Object.keys(D.FORCA),...Object.keys(D.MANTO),'infusao','remedio']);
export const guarda=k=>USAVEL.has(k);
export const qtd=k=>D.ITENS[k]?S.itens[k]||0:S.res[k];
const gasta=(k,n=1)=>{if(D.ITENS[k])S.itens[k]-=n;else S.res[k]-=n};
export const receita=(a,b)=>D.receitas().find(r=>(r[0]==a&&r[1]==b)||(r[0]==b&&r[1]==a));
export const par=(a,b)=>[a,b].sort().join('+');
export function misturar(a,b){if(a==b?qtd(a)<2:(qtd(a)<1||qtd(b)<1))return{r:'falta'};if(S.falhas.includes(par(a,b))&&!receita(a,b))return{r:'repetida'};gasta(a);gasta(b);const r=receita(a,b);if(!r){S.falhas.push(par(a,b));anota(`Misturamos ${D.nome(a).toLowerCase()} com ${D.nome(b).toLowerCase()}. Não deu em nada.`,'nada');return{r:'falhou'}}return{r:'ok',k:r[2],...ganha(r[2])}}
// o valor em conhec é a ordem da descoberta: 1, 2, 3...
const proxima=()=>Math.max(0,...Object.values(S.conhec))+1;
// dicas no diário: a cada 10 minutos sem descobrir nada, um convite para testar. Nunca entrega a receita inteira
export function possiveis(){const t=k=>D.ITENS[k]?S.conhec[k]:S.visto[k];return D.receitas().filter(r=>!S.conhec[r[2]]&&t(r[0])&&t(r[1])).map(r=>r[2])}
export function frases(k){const r=D.RECEITAS.find(r=>r[2]==k),m=x=>D.nome(x).toLowerCase(),[a,b]=r,L=[['como',`Como poderíamos ${k=='batedores'?'formar um grupo de batedores':'criar '+D.umNome(k)}?`]];
 if(a==b)L.push(['iguais','Você já tentou misturar dois ingredientes iguais?'],['iguais',`E se a gente juntasse duas porções iguais de ${D.tipo(a)}?`]);
 else L.push(['misto',`Experimente misturar ${m(a)} com ${D.tipo(b)}, para ver o que sai!`],['misto',`Experimente misturar ${m(b)} com ${D.tipo(a)}, para ver o que sai!`],['tipos',`E se a gente juntasse ${D.tipo(a)} com ${D.tipo(b)=='algo'+D.tipo(a).slice(4)?'outra coisa do mesmo tipo':D.tipo(b)}?`]);
 for(const x of new Set([a,b]))L.push(['uso',`Será que já descobrimos tudo o que dá para fazer com ${m(x)}?`]);return L}
export function dica(){const V=S.dicasV??=[],P=possiveis();if(!P.length)return;const T=P.flatMap(k=>frases(k).map(([t,x])=>({k,t,x}))),N=T.filter(q=>!V.includes(q.x)),tipos=[...new Set(N.map(q=>q.t))];if(!N.length){S.dicasV=[];return}
 const t=tipos.filter(t=>t!=S.dicaT);const u=(t.length?t:tipos)[Math.random()*(t.length||tipos.length)|0],C=N.filter(q=>q.t==u),q=C[Math.random()*C.length|0];S.dicaT=u;V.push(q.x);if(u=='como')(S.nomeD??={})[q.k]=1;diz(q.x,'dic')}
function ganha(k){const novo=!S.conhec[k],lib=!S.feito[k];S.conhec[k]??=proxima();S.feito[k]=1;if(guarda(k))S.itens[k]=(S.itens[k]||0)+1;if(novo){S.tDica=0;const r=D.RECEITAS.find(r=>r[2]==k),m=x=>D.nome(x).toLowerCase();S.quandoD[k]=S.ano*4+S.est;diz(`Misturamos ${m(r[0])} com ${m(r[1])} e descobrimos ${D.ARTIGO[k]}! ${D.ITENS[k][1]}.`,'desc')}return{novo,lib}}
// plano do botão automático: tudo que precisa ser misturado antes
export function plano(k){const inv={},cr={},antes=[],falta={},q=x=>x in inv?inv[x]:(inv[x]=Math.floor(qtd(x)+1e-9));let ok=true;
 const quer=(x,topo)=>{if(!topo&&q(x)>=1){inv[x]--;if(!D.ITENS[x])cr[x]=(cr[x]||0)+1;return}if(!D.ITENS[x]){cr[x]=(cr[x]||0)+1;falta[x]=(falta[x]||0)+1;ok=false;return}if(!topo&&!S.conhec[x]){falta[x]=(falta[x]||0)+1;ok=false;return}const r=D.RECEITAS.find(z=>z[2]==x);quer(r[0]);quer(r[1]);if(!topo)antes.push(x)};
 quer(k,true);return{ok,antes,falta,gasto:cr}}
export function automatico(k){if(!S.conhec[k]||!D.receitas().some(r=>r[2]==k))return null;const p=plano(k);if(!p.ok)return p;for(const x of[...p.antes,k]){const r=D.RECEITAS.find(z=>z[2]==x);gasta(r[0]);gasta(r[1]);ganha(x)}return p}
// ---------- doentes ----------
export function tratar(tipo){if((S.itens[tipo]||0)<1)return;const d=tipo=='infusao'?S.doentes.filter(d=>!d.inf&&!d.cura).sort((a,b)=>a.t-b.t)[0]:S.doentes.filter(d=>!d.cura).sort((a,b)=>a.t-b.t)[0];if(!d)return;S.itens[tipo]--;if(tipo=='infusao'){d.inf=true;d.t+=300}else d.cura=120}
// ---------- batedores ----------
export function armas(n=S.bat.n){const L=[];for(const a of['arco','lanca','machado'])for(let i=0;i<(S.itens[a]||0)&&L.length<n;i++)L.push(a);while(L.length<n)L.push(null);return L}
// um manto por batedor, os melhores primeiro
export function mantos(n=S.bat.n){const L=[];for(const m in D.MANTO)for(let i=0;i<(S.itens[m]||0)&&L.length<n;i++)L.push(m);return L}
export const forca=()=>armas().reduce((a,x)=>a+(x?D.FORCA[x]:1),0)+mantos().reduce((a,m)=>a+D.MANTO[m],0);
export const grande=k=>Math.max(hx(k).lobos,mapa[k].lobos0||0)>=D.GRANDE;
export const forcaLobos=k=>Math.ceil(hx(k).lobos*(S.est==3?1.5:1));
export const vizLivre=k=>{const c=mapa[k];return viz(c.x,c.z).some(p=>{const h=S.hex[K(...p)];return h?.rev&&!h.lobos&&mapa[K(...p)].t!='~'})};
export const podeExplorar=k=>{const h=hx(k);return h&&mapa[k].t!='~'&&S.feito.batedores&&S.bat.est=='livre'&&S.bat.n>0&&(!h.rev||h.lobos>0)&&vizLivre(k)};
export const tempoExp=k=>(hx(k).rev?10:20*mapa[k].r/Math.max(1,S.bat.n))/memo();
// mantimentos: valor fixo por círculo. Hex 0 é o acampamento, Hex 1 o primeiro círculo; o Hex N custa N de comida e N de água
export const custoExp=k=>!k||hx(k).rev?0:Math.ceil(mapa[k].r*D.VIAGEM.porCirculo);
const daViagem=r=>pode('vila',r)&&r!='rsuco';
export const comidaViagem=()=>D.COMIDAS.reduce((a,r)=>a+(daViagem(r)?S.res[r]*valor(r):0),0);
export function temMantimento(k){const c=custoExp(k);return!c||comidaViagem()>=c&&S.res.agua>=c}
export const esperaMantimento=()=>S.bat.auto&&S.bat.est=='livre'&&S.bat.n>0&&!!alvoProximo()&&!temMantimento(alvoProximo());
function pagaViagem(c){const g={agua:c};S.res.agua-=c;for(const G of cardapio()){const L=G.filter(daViagem),V=L.reduce((a,r)=>a+S.res[r]*valor(r),0);if(c<=1e-9||V<=0)continue;const f=Math.min(1,c/V);for(const r of L){g[r]=S.res[r]*f;S.res[r]-=g[r]}c-=V*f}return g}
export function explorar(k){if(!podeExplorar(k)||!temMantimento(k))return;S.bat.pago=custoExp(k)?pagaViagem(custoExp(k)):null;S.bat.est='indo';S.bat.alvo=k;S.bat.p=0;S.bat.s=tempoExp(k)}
export function recuar(){if(S.bat.est=='livre')return;if(S.bat.est=='indo'&&S.bat.pago){const f=Math.max(0,1-S.bat.p/(S.bat.s||1));for(const r in S.bat.pago)S.res[r]=Math.max(S.res[r],Math.min(teto(r),S.res[r]+S.bat.pago[r]*f))}S.bat.pago=null;S.bat.est='livre';S.bat.alvo=null;S.bat.auto=false;S.bat.pos=K(...CEN)}
// deixa a alcateia marcada no mapa e fica por perto; explorar sozinhos continua como estava
export function ignorar(){if(S.bat.est!='lobos')return;S.bat.est='livre';S.bat.alvo=null;anota(S.bat.auto?'Os batedores contornaram os lobos e seguiram explorando.':'Os batedores se afastaram dos lobos e esperam por perto.')}
export function atacar(){if(S.bat.est!='lobos')return;const k=S.bat.alvo,L=forcaLobos(k),F=forca(),n=S.bat.n,A=armas(),M=mantos(),gr=grande(k),sob=F>L?Math.min(n,F-L):0,mortos=n-sob;
 A.slice(sob).forEach(a=>a&&S.itens[a]--);M.slice(sob).forEach(m=>S.itens[m]--);S.bat.est='livre';S.bat.alvo=null;
 _prox=null;if(F>=L)hx(k).lobos=0;else hx(k).lobos=Math.max(1,Math.round((L-F)/(S.est==3?1.5:1)));
 if(F>L)diz(`Vitória contra os lobos! ${sob==n?'Ninguém morreu.':''}`,'bom');else if(F==L)diz('Os lobos morreram, mas nenhum batedor voltou.','ruim');else diz('Os lobos venceram. Nenhum batedor voltou.','ruim');
 if(mortos)morre(mortos,'na luta','bat');if(sob){S.bat.pos=k;const traz=r=>{if(S.res[r]>teto(r)-1)return false;S.res[r]++;return true};if(traz('pele'))diz('Os batedores trouxeram uma pele de lobo.','bom');if(gr&&Math.random()<D.ALFA&&traz('pelealfa'))diz('Era a alcateia de um alfa! Os batedores trouxeram a pele dele.','desc');achado(k)}else{S.bat.pos=K(...CEN);S.bat.auto=false}mudou=true}
function achado(k){const h=hx(k);if(mapa[k].t!='U'||h.achado)return;h.achado=1;const r=D.receitas().filter(x=>!S.conhec[x[2]]);if(r.length&&Math.random()<.6){const x=r[Math.random()*Math.min(8,r.length)|0];S.dicas[x[2]]=1;diz(`Desenho nas ruínas: ${D.nome(x[0])} com ${D.nome(x[1]).toLowerCase()} faz alguma coisa.`,'bom')}else{for(const x of['madeira','pedra','fibras'])S.res[x]=Math.min(teto(x),S.res[x]+30);diz('As ruínas guardavam madeira, pedra e fibras.','bom')}}
function chega(){const k=S.bat.alvo,h=hx(k),c=mapa[k];if(!h.rev){h.rev=true;_prox=null;mudou=true;if('QSMVGC'.includes(c.t)&&!S['viu'+c.t]){S['viu'+c.t]=1;diz('MV'.includes(c.t)?`Os batedores acharam ${c.t=='M'?'uma montanha':'uma caverna'} com pedras esverdeadas: é minério de cobre!`:`Os batedores acharam: ${D.TERR[c.t].toLowerCase()}.`,'bom')}}if(h.lobos){S.bat.est='lobos';diz('Lobos avistados! Os batedores esperam a sua ordem.','ruim')}else{S.bat.est='livre';S.bat.pos=k;S.bat.alvo=null;achado(k)}}
// o terreno que os batedores escolhem sozinhos: o círculo mais perto da vila e, nele, o mais perto deles
export function alvoProximo(){if(_prox&&_prox.pos==S.bat.pos)return _prox.k;const p=mapa[S.bat.pos]||mapa[K(...CEN)];let m=null,v=1e9;for(const k in S.hex){if(S.hex[k].rev||mapa[k].t=='~')continue;const c=mapa[k],q=c.r*1000+dist([p.x,p.z],[c.x,c.z]);if(q<v&&vizLivre(k)){m=k;v=q}}_prox={pos:S.bat.pos,k:m};return m}
function proximo(){const k=alvoProximo();if(!k){S.bat.auto=false;return}if(temMantimento(k))explorar(k)}
// ---------- porto e mar ----------
// 13 casas de mar: 4 cardumes, 2 naufrágios e a vila da ilha, sempre longe da costa quando dá
function sorteiaMar(){let r=(S.semente^0x5bd1e995)>>>0||1;const R=()=>(r=(Math.imul(r,1664525)+1013904223)>>>0)/2**32,L=Object.keys(mapa).filter(k=>mapa[k].t=='~'&&mapa[k].r<=RAIO).sort(),mix=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
 const costa=k=>viz(mapa[k].x,mapa[k].z).filter(p=>mapa[K(...p)]?.t=='K').length;mix(L).sort((a,b)=>costa(a)-costa(b));if(L.length)S.hex[L[0]].mar='vila';const M=mix(L.slice(1));M.slice(0,4).forEach(k=>S.hex[k].mar='cardume');M.slice(4,6).forEach(k=>S.hex[k].mar='naufragio');S.quer=mix([...D.GOSTOS]).slice(0,2);for(const k of L)if(S.hex[k].rev&&S.hex[k].mar=='naufragio')S.hex[k].achado=1}
export const achadosMar=t=>Object.keys(S.hex).filter(k=>S.hex[k].mar==t&&S.hex[k].rev);
export const temIlha=()=>achadosMar('vila').length>0;
function revelaMar(k){const h=hx(k);if(!h||h.rev)return;h.rev=true;_prox=null;mudou=true;if(h.mar=='cardume')diz('O mar mostrou um cardume: cabe mais 1 barco de pesca com rede cheia.','bom');if(h.mar=='vila')diz(`Uma vila numa ilha! Eles querem ${S.quer.map(r=>D.RES[r][0].toLowerCase()).join(' e ')}.`,'bom');if(h.mar=='naufragio'&&!h.achado){h.achado=1;(S.afunda??={})[k]=D.AFUNDA;for(const[r,q]of[['madeira',40],['fibras',20],['couro',10]])S.res[r]=Math.max(S.res[r],Math.min(teto(r),S.res[r]+q));diz('Um naufrágio! Os barcos trouxeram madeira, fibras e couro.','bom')}}
const bc=(b,t)=>b.o.b?.[t]||{q:0,n:0};
export const barco=(k,t)=>hx(k).ob.b?.[t]||{q:0,n:0};
export const totalBarcos=k=>Object.values(hx(k).ob.b||{}).reduce((a,x)=>a+x.q,0);
export const custoBarco=t=>D.BARCOS[t].c;
export function fazerBarco(k,t){const o=hx(k).ob;if(o.faz||totalBarcos(k)>=D.cais(o.nv))return;o.faz={t,prog:0,s:D.BARCOS[t].s/memo(),c:custoBarco(t)}}
export function cancelarBarco(k){const o=hx(k).ob,f=o.faz;if(!f)return;for(const r in f.c)S.res[r]=Math.min(teto(r),S.res[r]+f.c[r]*f.prog*.5);o.faz=null}
export function desmancharBarco(k,t){const o=hx(k).ob,x=o.b?.[t];if(!x?.q)return;x.q--;while(x.n>x.q*D.GENTE){x.n--;o.n--}if(t=='carga'&&!x.q)x.v=null;S.res.madeira=Math.max(S.res.madeira,Math.min(teto('madeira'),S.res.madeira+D.BARCOS[t].c.madeira/2))}
export function porBarco(k,t,d){const o=hx(k).ob,x=o.b?.[t];if(!x||(d>0?livres()<=0||x.n>=x.q*D.GENTE:x.n<=0))return;x.n+=d;o.n+=d}
const forcaPorto=b=>fator()*memo()*bonus('porto')*(1+.1*(b.o.nv-1));
// rede cheia: 1 barco na costa e mais 1 por cardume achado; os outros pescam metade
export function pescaMar(b){const n=bc(b,'pesca').n,cheias=D.GENTE*(1+achadosMar('cardume').length);let antes=0;for(const q of obras()){if(q.k==b.k)break;if(q.d?.porto)antes+=bc(q,'pesca').n}const v=Math.max(0,Math.min(n,cheias-antes));return(v+(n-v)*.5)*D.BARCOS.pesca.peixe*forcaPorto(b)*est('peixe')*(S.res.madeira>.05?1:.5)}
export function frete(b){const o=b.o,{leva,traz}=o.troca,x=bc(b,'carga'),at=Math.ceil(x.n/D.GENTE),v=D.BARCOS.carga.carga*(1+.1*(o.nv-1))*at,ql=v/D.VALE[leva],qt=v*(S.quer.includes(leva)?D.QUER:D.TROCA)/D.VALE[traz];return{leva,traz,ql,qt}}
export const ritmoCarga=b=>bc(b,'carga').n/(Math.max(1,Math.ceil(bc(b,'carga').n/D.GENTE))*D.GENTE)*fator()*memo()*bonus('porto');
function ritmoPorto(b){if(b.o.para)return{};const r={},p=pescaMar(b),x=bc(b,'carga');if(p){r.peixe=p;r.madeira=-bc(b,'pesca').n*D.BARCOS.pesca.conserto}if(x.v&&x.n){const v=60/D.BARCOS.carga.viagem*ritmoCarga(b);r[x.v.leva]=(r[x.v.leva]||0)-x.v.ql*v;r[x.v.traz]=(r[x.v.traz]||0)+x.v.qt*v}return r}
const alvoMar=b=>{const L=Object.keys(S.hex).filter(k=>mapa[k].t=='~'&&!S.hex[k].rev);if(!L.length)return null;const c=mapa[b.k],perto=L.filter(k=>viz(mapa[k].x,mapa[k].z).some(p=>{const q=K(...p);return mapa[q]?.t=='~'&&S.hex[q].rev}));return(perto.length?perto:L).sort((p,q)=>(mapa[p].r>RAIO)-(mapa[q].r>RAIO)||dist([c.x,c.z],[mapa[p].x,mapa[p].z])-dist([c.x,c.z],[mapa[q].x,mapa[q].z])||(p<q?-1:1))[0]};
function passoPorto(b,dt){const o=b.o,m=dt/60;
 if(o.faz){const z=o.faz,f=Math.min(dt/z.s,1-z.prog);z.falta=null;for(const r in z.c)if(S.res[r]<z.c[r]*f-1e-9)z.falta=r;if(!z.falta){for(const r in z.c)S.res[r]-=z.c[r]*f;z.prog+=f;if(z.prog>=1-1e-9){const x=(o.b??={})[z.t]??={q:0,n:0};x.q++;for(let i=0;i<D.GENTE;i++)porBarco(b.k,z.t,1);o.faz=null;diz(`${D.BARCOS[z.t].n} pronto.`,'bom')}}}
 if(o.para)return;const p=bc(b,'pesca');if(p.n){const q=pescaMar(b)*m;if(S.res.peixe<teto('peixe')){S.res.peixe=Math.min(teto('peixe'),S.res.peixe+q);S.res.madeira=Math.max(0,S.res.madeira-p.n*D.BARCOS.pesca.conserto*m)}}
 const x=o.b?.carga;if(x?.n){x.pare=null;if(!x.v){const z=frete(b);if(!temIlha())x.pare='ilha';else if(z.leva==z.traz)x.pare='igual';else if(S.res[z.leva]<z.ql+D.RESERVA)x.pare='carga';else if(S.res[z.traz]>=teto(z.traz)-1)x.pare='cheio';else{S.res[z.leva]-=z.ql;x.v=z;x.p=0}}else{x.p+=dt*ritmoCarga(b)/D.BARCOS.carga.viagem;if(x.p>=1){const z=x.v;S.res[z.traz]=Math.max(S.res[z.traz],Math.min(teto(z.traz),S.res[z.traz]+z.qt));x.v=null}}}
 const y=o.b?.olheiro;if(y?.n){if(!y.alvo||(y.alvo!='longe'&&S.hex[y.alvo].rev)){y.alvo=alvoMar(b)||'longe';y.p=0}const T=y.alvo=='longe'?D.BARCOS.olheiro.longe:D.BARCOS.olheiro.tempo;y.p+=dt*y.n/D.GENTE*forcaPorto(b)/T;if(y.p>=1){if(y.alvo=='longe'){const L=['couro','ossos','sementes','ervas'],r=L[Math.random()*4|0];S.res[r]=Math.max(S.res[r],Math.min(teto(r),S.res[r]+8));diz(`O barco batedor voltou de longe com 8 de ${D.RES[r][0].toLowerCase()}.`,'bom')}else revelaMar(y.alvo);y.alvo=null}}}
// ---------- passagem de época ----------
export const passagemDe=()=>D.PASSAGENS[S.era]||null;
// ---------- Era Medieval: roupa, Mercado e Posto de Engenharia ----------
const limpaFalhas=()=>{S.falhas=S.falhas.filter(f=>!D.receitas().some(r=>f==par(r[0],r[1])))};   // o que falhou numa era pode dar certo na seguinte
function eraNova(){limpaFalhas();S.vest??=[0,0];S.merc??={t:D.MERCADO.s,c:{},v:{},p:{}};if(!Object.keys(S.merc.p).length)renova()}
// quem não tem roupa pega 1 do estoque; no fim do inverno, a que já fez 2 invernos acaba
function veste(){const q=Math.min(pop()-vestidos(),Math.floor(S.res.rroupa+1e-6));if(q>0){S.vest[0]+=q;S.res.rroupa=Math.max(0,S.res.rroupa-q)}}
function gastaRoupa(){if(!S.vest)return;const v=S.vest[1];S.vest=[0,S.vest[0]];if(v)diz(v==1?'1 roupa ficou velha demais para outro inverno.':v+' roupas ficaram velhas demais para outro inverno.')}
// Mercado: estoque limitado que se renova a cada 15 minutos. O que rende menos na estação fica mais caro; a venda varia só a metade, para revender não dar lucro
function renova(){const m=S.merc;m.t=D.MERCADO.s;m.c={};m.v={};for(const r in D.VENDA)m.p[r]=1+(Math.random()*2-1)*D.MERCADO.sorte}
function passoMerc(dt){S.merc.t-=dt;if(S.merc.t<=0)renova()}
const estMerc=r=>Math.max(D.MERCADO.min,Math.min(D.MERCADO.max,1/(({graos:[1,1,.75,1.2],algodao:[1,1,.8,1.1]})[r]||D.MOD[r]||[1,1,1,1])[S.est]));
const c1=v=>Math.max(.1,Math.round(v*10)/10);
export const nvMerc=()=>Math.max(0,...obras().filter(b=>b.d?.merc).map(b=>b.o.nv));
export const preco=r=>{const f=estMerc(r)*(S.merc.p[r]||1);return{compra:c1(D.VENDA[r]*D.MERCADO.compra*f),venda:c1(D.VENDA[r]*(1+(f-1)/2)),f}};
export const lote=r=>Math.max(1,Math.round(D.MERCADO.base*(1+D.MERCADO.maisNv*(nvMerc()-1))/D.VENDA[r]));
export const restaC=r=>Math.max(0,lote(r)-(S.merc.c[r]||0)),restaV=r=>Math.max(0,lote(r)-(S.merc.v[r]||0));
export const quantoC=(r,q)=>Math.max(0,Math.min(q,restaC(r),Math.floor(S.res.moedas/preco(r).compra+1e-6),Math.floor(teto(r)-S.res[r]+1e-6)));
export const quantoV=(r,q)=>Math.max(0,Math.min(q,restaV(r),Math.floor(S.res[r]+1e-6)));
export function comprar(r,q){if(!nvMerc()||!(r in D.VENDA))return 0;q=quantoC(r,q);if(!q)return 0;S.res.moedas=Math.max(0,S.res.moedas-q*preco(r).compra);S.res[r]+=q;S.merc.c[r]=(S.merc.c[r]||0)+q;return q}
export function vender(r,q){if(!nvMerc()||!(r in D.VENDA))return 0;q=quantoV(r,q);if(!q)return 0;S.res[r]=Math.max(0,S.res[r]-q);S.res.moedas+=q*preco(r).venda;S.merc.v[r]=(S.merc.v[r]||0)+q;return q}
// Posto de Engenharia: 1 trabalho de terreno por posto. Os que só ele faz passam na frente; derrubar e plantar andam sem ele, mas mais devagar
const postos=()=>obras().filter(b=>b.d?.eng);
const velEng=b=>1+gente(b.o)/D.vagas(b.o.nv)*D.forcaEng(b.o.nv);
const terras=()=>canteiros().filter(k=>{const o=S.hex[k].obra;return o?.id=='terra'&&!o.pausa}).sort((a,b)=>!!S.hex[b].obra.en-!!S.hex[a].obra.en||(S.hex[b].obra.prog>0)-(S.hex[a].obra.prog>0)||S.hex[b].obra.prog-S.hex[a].obra.prog);
export function ajudaEng(k){const i=terras().indexOf(k),P=postos().map(velEng).sort((a,b)=>b-a);return i>=0&&P[i]||1}
export const velPosto=k=>velEng(obras().find(b=>b.k==k));
// velocidade que um trabalho novo teria agora
export const velNova=()=>postos().map(velEng).sort((a,b)=>b-a)[terras().length]||1;
export const trabalhosEng=()=>Object.keys(S.hex).filter(k=>S.hex[k].obra?.en);
export const opEng=k=>{const h=hx(k),t=mapa[k].t;if(S.era<2||!postos().length||h.ob||h.obra||!h.rev||h.lobos)return[];return Object.keys(D.ENG).filter(e=>e[0]==t&&!(D.ENG[e].req&&!S.feito[D.ENG[e].req])&&!(h.tirouE&&h.tirouE!=e)).map(e=>({e,...D.ENG[e],pq:D.UNICO.includes(t)&&ultimo(k)?'ultimo':trabalhosEng().length>=postos().length?'posto':null}))};
export function fazerEng(k,e){const o=opEng(k).find(o=>o.e==e);if(!o||o.pq)return false;_can=null;hx(k).obra={id:'terra',en:e,nv:1,t:o.v,prog:hx(k).tirou||0,c:{...o.c},g:o.g,s:o.s/memo()};return true}
export function requisitos(){const P=passagemDe();if(!P)return[];const c=P.c,n5=P.niv?obras().filter(b=>b.o.nv>=P.niv[1]).length:0;return[S.era>1?['Descobrir a pólvora',!!S.feito.polvora]:['Descobrir o ferro',!!S.feito.ferro],[S.era>1?'Torre do relógio de pé':'Erguer o monumento',tem('monumento')],[`${P.gente} pessoas`,pop()>=P.gente],...(P.niv?[[`${P.niv[0]} construções no nível ${P.niv[1]}${n5>=P.niv[0]?'':` (${n5} de ${P.niv[0]})`}`,n5>=P.niv[0]]]:[]),...Object.keys(c).map(r=>[r=='bbronze'?`${c[r]} barras de bronze`:r=='baco'?`${c[r]} barras de aço`:`${c[r]>=1000?c[r].toLocaleString('pt-BR'):c[r]} de ${D.RES[r][0].toLowerCase()}`,S.res[r]>=c[r]])]}
export function iniciarPassagem(){const P=passagemDe();if(S.passagem||!P||requisitos().some(r=>!r[1]))return;for(const r in P.c)S.res[r]-=P.c[r];S.passagem={t:0,s:tempoPassagem()};diz(`Começou a passagem para a ${D.EPOCAS[S.era+1]}.`,'bom')}
// ---------- tempo ----------
// fora = jogo fechado: devolve false quando a crise deve esperar o jogador
export function passo(dt,fora){if(S.fim)return false;const m=dt/60;relogio+=dt;_dep=null;
 if(fora){if(bebida()<=.01&&!(S.res.aguaimp>1)||comida()<=.01)return false;if(S.est==3&&(!S.feito.fogo||S.res.madeira<=.01&&S.res.carvao<=.01))return false;if(S.doentes.some(d=>!d.cura&&d.t<=dt+1))return false;const tx=taxas(),pr=Object.keys(D.RES).filter(r=>tx[r]>.001);if(!canteiros().some(k=>S.hex[k].obra)&&!S.passagem&&S.bat.est!='indo'&&!pr.some(r=>S.res[r]<teto(r)-.01)&&!(lotacao()>pop()))return false}
 const t0=S.t;S.t+=m/S.dur;if(S.est==2&&t0<D.AVISO_INV&&S.t>=D.AVISO_INV)diz('O inverno se aproxima. É hora de estocar comida!');if(S.t>=1){S.t-=1;S.est=(S.est+1)%4;if(S.est==0){S.ano++;gastaRoupa()}if(S.est==3)for(const b of obras())b.o.g=0;S.frioT=0;diz(`Começou: ${D.ESTACOES[S.est].toLowerCase()}.`);if(S.est==0&&obras().some(b=>b.d?.grao))diz('A plantação reabriu: é hora de plantar.','bom')}
 if(S.est==3)inverno();
 // com a água limpa descoberta, a água impura guardada é fervida e vai para a água, conforme couber
 if(S.feito.aguaboa&&S.res.aguaimp>0){const x=Math.min(S.res.aguaimp,Math.max(0,teto('agua')-S.res.agua));S.res.agua+=x;S.res.aguaimp-=x}
 passoFerr(dt);if(S.era>1){veste();passoMerc(dt)}
 // produção
 const add=p=>{for(const k in p){if(k=='aguaimp'&&S.feito.aguaboa)S.res.agua=Math.min(teto('agua'),S.res.agua+p[k]*m);else if(S.res[k]<teto(k))S.res[k]=Math.min(teto(k),S.res[k]+p[k]*m)}};
 for(const k in S.mao)if(S.mao[k])add(producaoMao(k));
 for(const b of obras()){if(!b.d)continue;if(!gente(b.o))continue;if(b.d.grao)safra(b,dt);else add(producaoDe(b))}
 // moinho, padaria e adega: gastam e fazem ao mesmo tempo; sem ingrediente ou com o estoque cheio, param
 for(const id of['moinho','padaria','adega','churrasqueira','curral','fundicao','ferreiro','vidraria','tecelagem','olaria','alquimista'])for(const b of obras())if(b.o.id==id){if(!gente(b.o)){b.o.ef=1;delete b.o.fl;continue}if(b.d.ops){fazLinhas(b,m);continue}const c=conversao(b);let e=1;for(const r in c.de)if(c.de[r]>0)e=!pode('obra',r)?0:Math.min(e,S.res[r]/(c.de[r]*m));for(const r in c.para)if(c.para[r]>0&&!b.d.sobra?.includes(r))e=Math.min(e,(teto(r)-S.res[r])/(c.para[r]*m));e=Math.max(0,Math.min(1,e));for(const r in c.de)S.res[r]=Math.max(0,S.res[r]-c.de[r]*m*e);for(const r in c.para)S.res[r]=b.d.sobra?.includes(r)?Math.max(S.res[r],Math.min(teto(r),S.res[r]+c.para[r]*m*e)):S.res[r]+c.para[r]*m*e;b.o.ef=media(b.o.ef,e,dt)}
 for(const b of obras())if(b.d?.porto)passoPorto(b,dt);
 for(const r in S.res)if(S.res[r]>.01)S.visto[r]=1;if(!fora){S.tDica=(S.tDica||0)+dt;if(S.tDica>=D.DICA){S.tDica=0;dica()}}
 // consumo: o proibido só entra quando não há mais nada
 const an0={};for(const r of D.COMIDAS)an0[r]=S.res[r];an0.agua=S.res.agua;an0.aguaimp=S.res.aguaimp;
 const p=pop();let quer=p*m,ag=p*m*(S.est==1?1.25:1);{const x=Math.max(0,Math.min((sucoAntes()?ag:ag-S.res.agua-(pode('vila','rsuco')?0:S.res.aguaimp))/D.SUCO_AGUA,S.res.rsuco));S.res.rsuco-=x;quer-=x;ag=Math.max(0,ag-x*D.SUCO_AGUA)}S.apelou=0;
 for(const g of[...cardapio(),D.COMIDAS.filter(r=>r!='rsuco'&&!pode('vila',r))]){const V=g.reduce((a,r)=>a+S.res[r]*valor(r),0);if(quer<=0||V<=0)continue;const f=Math.min(1,quer/V);if(g.some(r=>!pode('vila',r)))S.apelou=1;for(const r of g)S.res[r]-=S.res[r]*f;quer-=V*f}if(quer>1e-9)S.fome+=dt;else S.fome=0;
 if(S.res.agua>=ag){S.res.agua-=ag;S.sede=0;S.impT=0}else{ag-=S.res.agua;S.res.agua=0;if(S.res.aguaimp>=ag){S.res.aguaimp-=ag;S.sede=0;S.impT+=dt;if(S.impT>=120){S.impT=0;adoece(Math.max(1,Math.floor(p/6)))}}else S.sede+=dt}
 {const a=_come?1-Math.exp(-dt/3):1;_come??={};for(const r in an0)_come[r]=(_come[r]||0)*(1-a)+(an0[r]-S.res[r])/m*a}
 if(S.fome>=90){S.fome=30;morre(1,'de fome')}if(S.sede>=75){S.sede=30;morre(1,'de sede')}
 // frio
 if(S.est==3){const[c,v]=fogueira(p),l=v*m;if(S.feito.fogo&&S.res[c]>=l){S.res[c]-=l;S.frio=0}else{S.frio=1;S.frioT+=dt;if(S.frioT>=120){S.frioT=0;let q=Math.max(1,Math.floor(p/6));if(S.feito.manta){S.mantaA=((S.mantaA||0)+1)%4;q=q==1?(S.mantaA?0:1):Math.ceil(q/4)}else if(S.feito.roupa){S.roupaA=!S.roupaA;q=q==1?(S.roupaA?1:0):Math.ceil(q/2)}adoece(q)}}}else S.frio=0;
 if(S.luto>0)S.luto=Math.max(0,S.luto-dt);
 // doentes
 let cur=0;for(const d of S.doentes){if(d.cura>0){d.cura-=dt;if(d.cura<=0){d.fim=1;cur++}}else{d.t-=dt;if(d.t<=0)d.morto=1}}
 const mo=S.doentes.filter(d=>d.morto).length;S.doentes=S.doentes.filter(d=>!d.fim&&!d.morto);if(cur)diz(cur==1?'1 pessoa se curou.':cur+' pessoas se curaram.','bom');if(mo)morre(mo,'de doença','doente');
 for(const b of obras())if(b.d?.cura&&gente(b.o))atende(b,dt*b.o.n*memo()*bonus('curandeiro'));
 // gente nova
 if(comida()>.01&&bebida()>.01)for(const b of obras()){const c=capCasa(b.o);if(c&&b.o.occ<c){b.o.tn=(b.o.tn||0)+dt*memo();if(b.o.tn>=60){b.o.tn=0;b.o.occ++;const n=pop();if(n%10==0&&n>(S.maior||0)){S.maior=n;diz(`A vila chegou a ${n} pessoas!`,'bom')}}}}
 // obras
 for(const k of canteiros()){const o=S.hex[k].obra;if(!o||o.pausa)continue;const v=o.id=='terra'?ajudaEng(k):1;o.semEng=!!o.en&&v<=1;if(o.semEng){o.falta=null;continue}const f=Math.min(dt/o.s*v,1-o.prog);o.falta=null;for(const r in o.c)if(S.res[r]<o.c[r]*f-1e-9)o.falta=r;if(o.falta)continue;delete o.cheio;if(o.g){for(const r in o.g)S.res[r]=Math.max(S.res[r],Math.min(teto(r),S.res[r]+o.g[r]*f))}for(const r in o.c)S.res[r]-=o.c[r]*f;if(o.id=='terra'&&!o.g&&(o.prog*4|0)!=((o.prog+f)*4|0))mudou=true;o.prog+=f;if(o.prog>=1-1e-9)fimObra(k)}
 // batedores
 if(S.bat.n<=0&&S.bat.est!='livre'){S.bat.est='livre';S.bat.alvo=null}
 if(S.bat.est=='indo'){S.bat.p+=dt;if(S.bat.p>=S.bat.s)chega()}else if(S.bat.est=='livre'&&S.bat.auto&&S.bat.n>0&&S.feito.batedores)proximo();
 // naufrágio já esvaziado: afunda aos poucos e some do mapa
 if(S.afunda)for(const k in S.afunda)if((S.afunda[k]-=dt)<=0){delete S.afunda[k];hx(k).mar='vazio';mudou=true}
 if(S.passagem){S.passagem.t+=dt;if(S.passagem.t>=S.passagem.s){S.passagem=null;S.era++;D.poeEra(S.era);eraNova();suja();diz(S.era==2?'A vila chegou à Era Medieval! As construções mudaram de cara, e já dá para deixar um legado.':`A vila chegou à ${D.EPOCAS[S.era]}!`,'bom')}}
 return !S.fim}
// ritmo médio dos últimos segundos, igual em qualquer velocidade de tela
const media=(a,e,dt)=>(a??1)+(e-(a??1))*(1-Math.exp(-dt/1.5));
// fundição e ferreiro: cada linha gasta e faz por conta própria; o que saiu de verdade fica em fl, suavizado, para a barra e o cartão
function fazLinhas(b,m){const L=linhas(b),f=ritmoConv(b)/L.length,x={},a=Math.min(1,m*60/4);let t=0;for(const l of L){let e=1;for(const r in l[2])if(l[2][r])e=!pode('obra',r)?0:Math.min(e,S.res[r]/(l[2][r]*f*m));for(const r in l[3])e=Math.min(e,(teto(r)-S.res[r])/(l[3][r]*f*m));e=Math.max(0,Math.min(1,e));t+=e/L.length;for(const r in l[2]){S.res[r]=Math.max(0,S.res[r]-l[2][r]*f*m*e);x[r]=(x[r]||0)-l[2][r]*f*e}for(const r in l[3]){S.res[r]+=l[3][r]*f*m*e;x[r]=(x[r]||0)+l[3][r]*f*e}}
 const F=b.o.fl||(b.o.fl={...x});for(const r of new Set([...Object.keys(F),...Object.keys(x)])){F[r]=(F[r]||0)*(1-a)+(x[r]||0)*a;if(Math.abs(F[r])<.003)delete F[r]}b.o.ef=media(b.o.ef,t,m*60)}
export function avancar(seg,fora){let r=seg;const q=fora?2:1;while(r>0){const d=Math.min(q,r);if(!passo(d,fora))break;r-=d}return seg-r}

// ---------- avisos em hexágono ----------
// cada um: id, tipo (cor), ícone, relógio de 0 a 1 (quanto já passou), número no canto, título, texto e aonde ir
// quantas pessoas a água produzida agora sustenta (o suco conta, se a vila pode beber)
export function sustentaAgua(tx=taxas()){const sd=S.est==1?1.25:1,liq=tx.agua+(pode('vila','rsuco')?tx.rsuco*D.SUCO_AGUA:0);return Math.max(0,Math.floor((liq+pop()*sd)/sd+1e-6))}
export function alertas(){const L=[],p=pop();if(!p||S.fim)return L;const tx=taxas(),nm=r=>D.RES[r][0].toLowerCase(),lig=b=>D.nomeObra(b.o.id,b.o.nv,mapa[b.k].t);
 if(S.bat.est=='lobos')L.push({id:'lobos',tipo:'perigo',ic:'lobo',n:forcaLobos(S.bat.alvo),t:'Lobos à frente',d:`Alcateia com força ${forcaLobos(S.bat.alvo)}. Seus batedores têm força ${forca()}.`,k:S.bat.alvo});
 const seca=bebida()<=.01&&!(S.res.aguaimp>1),fome=comida()<=.01;
 if(seca)L.push({id:'agua',tipo:'perigo',ic:'semagua',r:Math.min(1,S.sede/75),t:'Acabou a água',d:'Quando o relógio fechar, alguém morre de sede.',lado:1});
 if(fome)L.push({id:'comida',tipo:'perigo',ic:'semcomida',r:Math.min(1,S.fome/90),t:'Acabou a comida',d:'Quando o relógio fechar, alguém morre de fome.',lado:1});
 const dt=S.doentes.filter(d=>!d.cura);if(S.doentes.length){const g=[...dt].sort((a,b)=>a.t-b.t)[0];L.push({id:'doente',tipo:dt.length?'perigo':'calmo',ic:'doente',r:g?1-Math.max(0,Math.min(1,g.t/300)):0,n:S.doentes.length,t:S.doentes.length==1?'1 pessoa doente':S.doentes.length+' pessoas doentes',d:dt.length?'O relógio mostra o tempo que resta ao caso mais grave.':'Todos já estão em tratamento.',lado:1})}
 if(frio())L.push({id:'frio',tipo:'frio',ic:'frio',r:Math.min(1,S.frioT/120),t:'A vila está com frio',d:S.feito.fogo?'Falta madeira ou carvão para a fogueira. Quando o relógio fechar, alguém adoece.':'Ninguém sabe fazer fogo. Misture materiais na Enciclopédia.',lado:1});
 // vai faltar em menos de 2 minutos
 if(!seca){const v=tx.agua,q=S.res.agua+(tx.rsuco<0?S.res.rsuco*D.SUCO_AGUA:0);if(v<-.05&&q/-v<2)L.push({id:'agua',tipo:'aviso',ic:'agua',r:1-q/-v/2,t:'A água está acabando',d:`No ritmo de agora, dura ${Math.max(1,Math.round(q/-v*60))} segundos.`,lado:1})}
 // ainda vai nascer gente, e a água não dá para mais ninguém
 if(!L.some(a=>a.id=='agua')&&lotacao()>p){const q=sustentaAgua(tx);if(q<p+1)L.push({id:'cresce',tipo:'aviso',ic:'gente',t:`A água só dá para ${q} ${q==1?'pessoa':'pessoas'}`,d:`A vila tem ${p} e vai crescer até ${lotacao()}. ${S.mao.agua<vagasMao('agua')||obras().some(b=>b.o.id=='poco'&&b.o.n<D.vagas(b.o.nv))?'Ponha mais gente na água antes que falte.':S.feito.balde?'Os lugares na água estão cheios: construa ou melhore um poço.':'Os lugares na água estão cheios. Precisamos de um jeito melhor de carregá-la.'}`,lado:1})}
 if(!fome){const v=tx.comida,q=comida();if(v<-.05&&q/-v<2)L.push({id:'comida',tipo:'aviso',ic:'frutas',r:1-q/-v/2,t:'A comida está acabando',d:`No ritmo de agora, dura ${Math.max(1,Math.round(q/-v*60))} segundos.`,lado:1})}
 if(S.est==2&&S.t>=D.AVISO_INV){const q=Math.max(1,Math.ceil((1-S.t)*S.dur));L.push({id:'inverno',tipo:'frio',ic:'inverno',r:(S.t-D.AVISO_INV)/(1-D.AVISO_INV),t:'O inverno se aproxima',d:`${q==1?'Falta 1 minuto':`Faltam ${q} minutos`}. Estoque comida: a plantação fecha e quase não há frutas.`,lado:1})}
 if(S.luto>0)L.push({id:'luto',tipo:'luto',ic:'luto',r:1-S.luto/(tem('cemiterio')?D.LUTO/2:D.LUTO),t:'Vila de luto',d:'O trabalho fica 20% mais lento até o relógio fechar.'});
 // material que trava obra ou construção
 const F={},poe=(r,k,x)=>{(F[r]??={k,q:[]}).q.push(x)};for(const k in S.hex){const o=S.hex[k].obra;if(o&&!o.pausa&&o.falta)poe(o.falta,k,'obra: '+(o.id=='terra'?D.TERR[o.t].toLowerCase():o.id=='canal'?'canal':D.nomeTipo(o.id).toLowerCase()))}
 for(const b of obras()){if(b.o.faz?.falta)poe(b.o.faz.falta,b.k,'barco no porto');{const m=parada(b);if(m?.[0]=='falta')poe(m[1],b.k,lig(b).toLowerCase())}if(b.d?.cura&&gente(b.o)&&dt.length&&tarefaCura()?.ja)for(const[r,q]of[['ervas',1],['agua',1],['madeira',2]])if(S.res[r]<q&&!(seca&&r=='agua')){poe(r,b.k,'curandeiro');break}}
 for(const r in F){if(L.some(a=>a.id==r))continue;L.push({id:'f-'+r,tipo:'falta',ic:r,n:F[r].q.length>1?F[r].q.length:0,t:'Falta '+nm(r),d:'Parado por isso: '+[...new Set(F[r].q)].join(', ')+'.',k:F[r].k})}
 // coisas a fazer, sem pressa
 const cheio=Object.keys(D.RES).filter(r=>{const v=S.res[r]>=teto(r)-.01&&(tx[r]>.05||Object.keys(S.mao).some(m=>S.mao[m]&&D.MAO[m].p[r]>1)||obras().some(b=>gente(b.o)&&b.d?.p?.[r]>=1));if(v)CH[r]=relogio;return v||relogio-(CH[r]??-9)<FIRME&&relogio>=CH[r]&&S.res[r]>=teto(r)*.97-1});if(cheio.length)L.push({id:'cheio',tipo:'dica',ic:'cheio',n:cheio.length,t:'Estoque cheio',d:`${cheio.map(r=>D.RES[r][0]).join(', ')}. O que passa do limite se perde.`,lado:1});
 const l=livres();if(l>0)L.push({id:'livre',tipo:'dica',ic:'parado',n:l,t:l==1?'1 pessoa sem trabalho':l+' pessoas sem trabalho',d:'Escolha uma tarefa para elas.',lado:1});
 if((S.era==1?S.feito.ferro:S.feito.polvora)&&!S.passagem&&passagemDe()&&!requisitos().some(r=>!r[1]))L.push({id:'passagem',tipo:'bom',ic:S.era>1?'torre':'pedraerguida',t:`Pronto para a ${D.EPOCAS[S.era+1]}`,d:'A vila já pode começar a passagem de era.',lado:1});
 return L}
