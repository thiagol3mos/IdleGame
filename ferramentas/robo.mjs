import * as J from '../js/jogo.js';import * as D from '../js/dados.js';import {K,CEN,viz} from '../js/motor.js';
J.defCanal(()=>{});
const DEPO=process.env.DEPO=='1';const vz=k=>viz(J.mapa[k].x,J.mapa[k].z).map(p=>K(...p)).filter(q=>J.S.hex[q]);
const COL='LFQOCBSGMVDEX',perto=k=>vz(k).some(q=>J.S.hex[q].ob?.id=='armazem');
const lugarN=(k,id)=>{const r=J.mapa[k].r;if(!DEPO||id=='casa'||id=='monumento'||id=='cemiterio')return r+(DEPO&&id=='casa'&&perto(k)?4:0);if(id=='armazem')return r*.5-vz(k).filter(q=>S0().hex[q].rev&&(COL.includes(J.mapa[q].t)?1:0)).length*1.2-vz(k).filter(q=>S0().hex[q].ob&&J.temVaga(J.S.hex[q].ob&&D.OBRAS[J.S.hex[q].ob.id])).length*1.5;return r-(perto(k)?20:0)};const S0=()=>J.S;
// 1 carregador a mais enquanto a carga dos vizinhos não couber
const carrega=()=>{if(!DEPO)return false;J.limpaDep();J.depositos();let m=null,v=0;for(const b of J.obras())if(b.d?.dep&&b.o.n<D.vagas(b.o.nv)){const um=D.DEP.leva*(1+.1*(b.o.nv-1))*D.DEP.est[J.S.est],f=b.o.pede-b.o.n*um;if(f>um*.55&&f>v){v=f;m=b}}if(!m)return false;const a=m.o.n;J.porObra(m.k,1);return m.o.n>a};
let seed=+process.argv[2]||1;const verb=process.argv[3];
let rs=seed;Math.random=()=>{rs=(rs*16807)%2147483647;return rs/2147483647};
function roda(seed){J.nova(seed*991);const S=J.S;let T=0;const marco={};const M=k=>{if(!marco[k])marco[k]=(T/60).toFixed(1)};
 const alvo=(k,n)=>{while(S.mao[k]>n)J.porMao(k,-1);while(S.mao[k]<n&&J.livres()>0){const a=S.mao[k];J.porMao(k,1);if(a==S.mao[k])break}};
 const RECS=['fogo','corda','vara','casa','tocha','batedores','cesto','lasca','machado','tabua','casa2','lanca','balde','muda','frutaseca','peixeassado','forno','canoa','pedraerguida','carneassada','enxada','roupa','lapide','arco','cesto2','infusao','remedio','aguaboa','ceramica','farinha','suco','pao','roda','barco','pas','cobre','ferrcobre','estanho','bronze','ferrbronze','ferro','ferrferro'];
 let mortosM=0,viagens=0;const marca={};const pm={};
 while(T<3600*5&&!S.fim&&S.era==1){
  // descobertas
  for(const k of RECS)if(!S.feito[k]){const r=D.RECEITAS.find(x=>x[2]==k);const need=r[0]==r[1]?J.qtd(r[0])>=2:J.qtd(r[0])>=1&&J.qtd(r[1])>=1;if(need){J.misturar(r[0],r[1]);M(k)}else if(need===false)for(const i of r.slice(0,2))if(D.ITENS[i]&&S.conhec[i]&&(S.itens[i]||0)<(r[0]==r[1]?2:1))J.automatico(i);break}
  for(const a of['arco','lanca','machado'])if(S.conhec[a]&&J.armas(4).filter(x=>x&&D.FORCA[x]>=D.FORCA[a]).length<4&&S.res.madeira>8)J.automatico(a);
  // obras
  const emObra=Object.values(S.hex).filter(h=>h.obra).length,cont=id=>J.obras().filter(b=>b.o.id==id).length;
  if(emObra<1){const inv=S.est==2&&S.t>.4||S.est==3;const quero=[['pesca',1],['casa',1],['coleta',1],['lenhador',1],['pedreira',1],['armazem',1],['casa',2],['poco',1],['churrasqueira',1],['caca',1],['pesca',2],['casa',3],['pantano',1],['armazem',2],['curandeiro',1],['argila',1],['plantacao',1],['moinho',1],['padaria',1],['adega',1],['plantacao',2],['coleta',2],['casa',4],['porto',1],['mina',1],['fundicao',1],['ferreiro',1],['casa',5],...(DEPO?[['armazem',4]]:[]),['mina',2],['lenhador',2],['pedreira',2],['poco',2],['monumento',1],['casa',7]];
   for(const [id,n] of quero)if(cont(id)<n&&D.liberada(id,S.feito)){const k=Object.keys(S.hex).filter(k=>J.podeConstruir(k).some(p=>p.id==id&&p.ok)).sort((a,b)=>lugarN(a,id)-lugarN(b,id))[0];if(k&&!(id=='casa'&&J.comida()<8)){J.construir(k,id);break}}
   if(!Object.values(S.hex).some(h=>h.obra)){for(const b of J.obras()){const p=J.podeMelhorar(b.k);if(p&&!p.falta&&p.nv<=(S.feito.ferro?4:2)&&(!p.c.bcobre||S.res.bcobre>=4)&&(!p.c.bbronze||S.res.bbronze>=2)&&['armazem','acampamento','pedreira','poco','fundicao','pesca','lenhador','coleta','casa','moinho'].includes(b.o.id)){J.melhorar(b.k);break}}}}
  // gente
  for(const k in S.mao)S.mao[k]=0;for(const b of J.obras())if(J.temVaga(b.d))b.o.n=0;J.limpaDep?.();if(S.bat.est=='livre')S.bat.n=0;
  const p=J.pop(),ob=id=>J.obras().filter(b=>b.o.id==id);const poe=(id)=>{for(const b of ob(id)){const a=b.o.n;J.porObra(b.k,1);if(b.o.n>a)return true}return false},mao=k=>{const a=S.mao[k];J.porMao(k,1);return S.mao[k]>a};
  if(process.env.CADEIA!='0'){const ch=(id,r,min)=>{const b=ob(id)[0];if(b&&Object.entries(b.d.conv.de).every(([x])=>S.res[x]>min)&&S.res[r]<J.teto(r)*.9)poe(id)};ch('padaria','rpao',3);ch('moinho','rfarinha',3);ch('adega','rsuco',8);if(S.res.carne+S.res.peixe>8&&S.res.madeira>4)poe('churrasqueira');if(ob('moinho').length&&J.comida()>p&&ob('plantacao').length&&S.est<3&&S.res.graos<J.teto('graos')*.9){poe('plantacao');poe('plantacao')}}
  if(process.env.PORTO!='0')for(const b of ob('porto')){const o=b.o,q=t=>o.b?.[t]?.q||0;if(!o.faz&&J.totalBarcos(b.k)<D.cais(o.nv))J.fazerBarco(b.k,!q('olheiro')&&!J.temIlha()?'olheiro':!q('pesca')?'pesca':J.temIlha()&&!q('carga')?'carga':'pesca');for(const t of['pesca','olheiro','carga'])for(let i=0;i<2;i++)J.porBarco(b.k,t,1);if(q('olheiro')&&J.temIlha()&&Object.keys(S.hex).every(k=>J.mapa[k].t!='~'||S.hex[k].rev))J.desmancharBarco(b.k,'olheiro');const X=Object.keys(D.VALE).filter(r=>J.S.visto[r]&&r!='agua').sort((a,c)=>S.res[c]/J.teto(c)-S.res[a]/J.teto(a));o.troca.leva=X[0];o.troca.traz=X.filter(r=>['madeira','pedra','fibras','carne'].includes(r)).at(-1)||'pedra';if(o.b?.carga?.q)viagens=Math.max(viagens,o.b.carga.q);if(!marca.porto){marca.porto=1}}
  const cob=()=>J.taxas();let g=0;const folga=S.est==2?1.4:1.1;
  while(J.livres()>0&&g++<90){if(carrega())continue;const t=cob();const cA=S.res.agua/J.teto('agua'),cF=Math.min(1,J.comida()/30);
   if(t.agua<(cA>.8?-1:.3)&&(poe('poco')||mao('agua')))continue;if(t.comida<(cF>=1&&S.est!=3&&S.est!=2?-1:.5)&&(poe('pesca')||poe('caca')||poe('coleta')||mao('frutas')))continue;
   if(S.est==3&&S.feito.fogo&&t.madeira<0&&S.res.madeira<p*.5*8&&(poe('lenhador')||mao('madeira')))continue;
   if(S.feito.batedores&&S.bat.est=='livre'&&S.bat.n<(p>12?4:p>9?2:p>5?1:0)){J.porBat(1);continue}
   if(ob('curandeiro').length&&ob('curandeiro')[0].o.n<1&&S.doentes.length&&poe('curandeiro'))continue;
   const L=[['fibras',()=>mao('fibras')],['madeira',()=>poe('lenhador')||mao('madeira')],['pedra',()=>poe('pedreira')||(J.revelado('Q')&&mao('pedra'))],['minerio',()=>poe('mina')],['mestanho',()=>poe('mina')],['mferro',()=>S.feito.ferrbronze&&poe('mina')],['bbronze',()=>poe('fundicao')],['bcobre',()=>S.res.minerio>2&&poe('fundicao')],['ervas',()=>poe('pantano')],['argila',()=>S.res.argila<10&&poe('argila')],['graos',()=>S.est<3&&poe('plantacao')],['couro',()=>poe('caca')]].filter(([r])=>S.res[r]<J.teto(r)*.98).sort((a,b)=>(S.res[a[0]]+4*t[a[0]])/J.teto(a[0])-(S.res[b[0]]+4*t[b[0]])/J.teto(b[0]));let f=false;for(const [,fn] of L)if(fn()){f=true;break}if(!f&&!(poe('pesca')||poe('coleta')||mao('frutas')))break}
  {const F=S.feito,mi=ob('mina'),R=S.res;mi.forEach((b,i)=>J.escolher(b.k,!F.cobre?'tudo':J.mapa[b.k].t=='V'?(R.carvao<10?'carvao':'cobre'):F.ferrbronze&&R.mferro<12?'ferro':R.carvao<6&&F.cobre?'carvao':R.mestanho<R.minerio/2?'estanho':'tudo'))}
  // batedores
  if(S.bat.est=='lobos'){if(J.forca()>=J.forcaLobos(S.bat.alvo)+Math.min(2,S.bat.n-0))J.atacar();else J.recuar()}
  if(S.bat.est=='livre'&&S.bat.n>0){const al=Object.keys(S.hex).filter(k=>J.podeExplorar(k)&&(!S.hex[k].rev||J.forca()>=J.forcaLobos(k)+S.bat.n-1)).sort((a,b)=>J.dist0?0:(+S.hex[a].rev-+S.hex[b].rev)||0);const m=al.map(k=>[k,parseInt(k)]).sort((a,b)=>rk(a[0])-rk(b[0]))[0];if(m)J.explorar(m[0])}
  if(S.doentes.length){if(S.itens.remedio>0)J.tratar('remedio');else if(S.conhec.remedio)J.automatico('remedio');else if(S.itens.infusao>0)J.tratar('infusao')}
  if(J.obras().some(b=>b.o.id=='plantacao'&&b.h.canal==null&&J.ladosAgua(b.k).length&&S.feito.enxada)){const b=J.obras().find(b=>b.o.id=='plantacao');J.irrigar(b.k)}
  if(!S.passagem)J.iniciarPassagem();if(S.passagem)M('PASSAGEM');if(J.tem('monumento'))M('monumento');
  J.avancar(5);T+=5;if(T%60==0)for(const r of['rfarinha','rpao','rsuco','graos','agua'])pm[r]=(pm[r]||0)+(S.res[r]>1);for(const r in S.res)if(!(S.res[r]>=-1e-6))throw Error('neg '+r+S.res[r]);if(J.livres()<0)throw Error('livres '+J.livres());
  if(verb&&T%300==0){const t=J.taxas();console.log((T/60)|0,D.ESTACOES[S.est],S.ano,'pop',J.pop()+'/'+J.lotacao(),'com',J.comida().toFixed(0),t.comida.toFixed(1),'ag',S.res.agua.toFixed(0),'mad',S.res.madeira.toFixed(0),'fib',S.res.fibras.toFixed(0),'ped',S.res.pedra.toFixed(0),'mort',S.mortos,'rev',Object.values(S.hex).filter(h=>h.rev).length,JSON.stringify(S.mao),J.obras().map(b=>b.o.id.slice(0,4)+b.o.nv+':'+(b.o.n||0)).join(' '))}
 }
 return{barcos:J.obras().filter(b=>b.d?.porto).map(b=>JSON.stringify(Object.fromEntries(Object.entries(b.o.b||{}).map(([t,x])=>[t,x.q])))).join(' '),pm,fim:S.fim,era:S.era,min:(T/60)|0,mortos:S.mortos,pop:J.pop(),marco,log:S.log.slice(0,6)}}
const rk=k=>{const [x,z]=k.split(',').map(Number),q=x-(z-(z&1))/2,dq=q-4,dr=z-8;return Math.max(Math.abs(dq),Math.abs(dr),Math.abs(dq+dr))};
if(verb)console.log(JSON.stringify(roda(seed),null,0));else{const R=[];const t0=Date.now();for(let i=1;i<=12&&Date.now()-t0<150000;i++)R.push(roda(i));R.forEach(r=>console.log(r.fim?'FIM':'era'+r.era,r.min+'min','mortos',r.mortos,'pop',r.pop,'vara',r.marco.vara,'bat',r.marco.batedores,'mach',r.marco.machado,'arco',r.marco.arco,'cobre',r.marco.cobre,'pao',r.marco.pao,'mon',r.marco.monumento,'pas',r.marco.PASSAGEM,JSON.stringify(r.pm),r.barcos,r.fim?r.log[1]:''))}
