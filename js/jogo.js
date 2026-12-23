// Funcionamento do jogo. Sem nada de tela: dá para testar sozinho.
import * as D from './dados.js';
import {criarMundo,viz,K,anel,CEN,dist} from './motor.js';
export const eventos=[];const diz=(t,tipo='')=>{eventos.push({t,tipo});S&&(S.log.unshift(t),S.log.length=Math.min(S.log.length,40))};
export let S=null,mapa=null,mudou=true;export const limpaMudou=()=>{const m=mudou;mudou=false;return m};
const soma=(o,f)=>Object.values(o).reduce((a,v)=>a+f(v),0);
export const hx=k=>S.hex[k];
export function nova(semente,herda){mapa=criarMundo(semente,D.LOBOS);
 S={v:1,semente,hex:{},est:0,t:0,ano:1,dur:10,res:{},itens:{},feito:{},conhec:herda?.conhec||{},falhas:herda?.falhas||[],vilas:(herda?.vilas||0)+1,mao:{frutas:0,agua:0,madeira:0,fibras:0,pedra:0},bat:{n:0,est:'livre',pos:K(...CEN),auto:false},doentes:[],luto:0,fome:0,sede:0,frio:0,frioT:0,impT:0,mortos:0,log:[],proib:{vila:{},obra:{}},visto:{},passagem:null,era:1,fim:false,quando:Date.now()};
 for(const k in D.RES)S.res[k]=0;Object.assign(S.res,{frutas:15,agua:15,madeira:10,fibras:10});
 for(const c of Object.values(mapa))S.hex[K(c.x,c.z)]={rev:c.r<=1,lobos:c.lobos};
 hx(K(...CEN)).ob={id:'acampamento',nv:1,occ:4,tn:0,n:0};suja();return S}
export function usar(s,aplicaCanal){S=s;for(const k in D.RES)S.res[k]??=0;delete S.suco;S.proib??={vila:{},obra:{}};S.visto??={};S.luto=Math.min(S.luto||0,D.LUTO);S.falhas=(S.falhas||[]).filter(f=>!D.RECEITAS.some(r=>f==r[0]+'+'+r[1]||f==r[1]+'+'+r[0]||(Array.isArray(f)&&(f[0]==r[0]&&f[1]==r[1]||f[0]==r[1]&&f[1]==r[0]))));mapa=criarMundo(s.semente,D.LOBOS);for(const k in S.hex)if(S.hex[k].canal!=null)aplicaCanal(mapa,mapa[k],S.hex[k].canal);suja()}
// ---------- consultas ----------
let _ob=null;const suja=()=>{_ob=null;mudou=true};
export const obras=()=>_ob||(_ob=Object.entries(S.hex).filter(([,h])=>h.ob).map(([k,h])=>({k,h,o:h.ob,d:D.OBRAS[h.ob.id]})));
export const capCasa=o=>D.lugares(o.id,o.nv);
export const pop=()=>obras().reduce((a,b)=>a+(b.o.occ||0),0);
export const lotacao=()=>obras().reduce((a,b)=>a+capCasa(b.o),0);
export const temVaga=d=>d&&(d.p||d.grao||d.cura||d.conv);
export const vagasMao=k=>k=='agua'&&S.feito.balde?8:D.MAO_VAGAS;
export const trabalhando=()=>soma(S.mao,v=>v)+obras().reduce((a,b)=>a+(temVaga(b.d)?b.o.n||0:0),0)+S.bat.n;
export const livres=()=>pop()-trabalhando()-S.doentes.length;
export const tem=(id)=>obras().some(b=>b.o.id==id);
export const revelado=t=>Object.keys(S.hex).some(k=>S.hex[k].rev&&!S.hex[k].lobos&&t.includes(mapa[k].t));
export function teto(r){let c=D.CAP0;for(const b of obras()){if(b.o.id=='acampamento'||b.o.id=='armazem'||b.d?.p?.[r]||(r=='graos'&&b.d?.grao)||b.d?.conv?.para[r])c+=D.espaco(b.o.id,b.o.nv)}return c}
export const valor=r=>D.VALOR[r]?D.VALOR[r]:r=='frutas'&&S.feito.frutaseca?1.5:1;
// o jogador escolhe o que a vila come e o que as construções gastam
export const pode=(q,r)=>!S.proib[q][r];
export const proibir=(q,r)=>{if(S.proib[q][r])delete S.proib[q][r];else S.proib[q][r]=1};
export const livre=()=>D.COMIDAS.reduce((a,r)=>a+(pode('vila',r)?S.res[r]*valor(r):0),0);
export const comida=()=>D.COMIDAS.reduce((a,r)=>a+S.res[r]*valor(r),0);
export const bebida=()=>S.res.agua+S.res.rsuco*D.SUCO_AGUA;
export const frio=()=>S.est==3&&S.frio>0;
export const fator=()=>(S.luto>0?.8:1)*(frio()?.7:1);
export function distF(k){const c=mapa[k];let d=c.r;for(const b of obras())if(b.o.id=='armazem')d=Math.min(d,dist([c.x,c.z],[mapa[b.k].x,mapa[b.k].z]));d=Math.max(1,d);return d<=1?1:(1-.05*(d-1))*(1+D.TRANSP[S.est])}
const est=r=>(D.MOD[r]||[1,1,1,1])[S.est];
export function producaoDe(b){const f=fator()*(b.o.n||0)*(1+.1*(b.o.nv-1))*distF(b.k),r={};if(b.d.p)for(const k in b.d.p)r[k]=b.d.p[k]*f*est(k);if(b.d.grao)r.graos=S.est==2?b.d.grao*f*((b.o.g||0)/2)*(b.h.canal!=null?1.25:1):0;return r}
// construções que transformam: ritmo cheio, sem olhar o estoque
export function conversao(b){const f=fator()*(b.o.n||0)*(1+.1*(b.o.nv-1))*distF(b.k)*(b.o.id=='moinho'?D.forcaMoinho(mapa[b.k].t,b.o.nv,S.est):1);if(b.d.assa){const q=(r,a)=>pode('obra',r)&&S.res[a]<teto(a)-.01?S.res[r]:0,C=q('carne','rcarne'),P=q('peixe','rpeixe'),T=C+P,w=T>1e-6?C/T:.5,n=b.d.assa*f;return{de:{carne:n*w,peixe:n*(1-w),madeira:f},para:{rcarne:n*w,rpeixe:n*(1-w)}}}const x=o=>Object.fromEntries(Object.entries(o).map(([r,v])=>[r,v*f]));return{de:x(b.d.conv.de),para:x(b.d.conv.para)}}
export function producaoMao(k){const f=fator()*S.mao[k]*(k=='agua'&&S.feito.balde?2:1),r={};for(const q in D.MAO[k].p)r[q]=D.MAO[k].p[q]*f*est(q);return r}
export function taxas(){const r={};for(const k in D.RES)r[k]=0;const j=p=>{for(const k in p)r[k]+=p[k]};for(const k in S.mao)if(S.mao[k])j(producaoMao(k));for(const b of obras())if(b.o.n&&b.d){j(producaoDe(b));if(b.d.conv){const c=conversao(b),e=b.o.ef??1;for(const k in c.de)r[k]-=c.de[k]*e;for(const k in c.para)r[k]+=c.para[k]*e}}
 if(S.feito.aguaboa){r.agua+=r.aguaimp;r.aguaimp=0}const p=pop();r.comida=D.COMIDAS.reduce((a,k)=>a+r[k]*valor(k),0)-p;const sd=p*(S.est==1?1.25:1);if(S.res.rsuco>.05&&pode('vila','rsuco'))r.rsuco-=sd/D.SUCO_AGUA;else r.agua-=sd;if(S.est==3&&S.feito.fogo)r.madeira-=p*.5;return r}
// ---------- pessoas ----------
function tiraTrabalhador(){const L=[];for(const k in S.mao)for(let i=0;i<S.mao[k];i++)L.push(()=>S.mao[k]--);for(const b of obras())if(temVaga(b.d))for(let i=0;i<b.o.n;i++)L.push(()=>b.o.n--);if(S.bat.est=='livre')for(let i=0;i<S.bat.n;i++)L.push(()=>S.bat.n--);if(L.length)L[Math.random()*L.length|0]()}
function tiraMorador(){const c=obras().filter(b=>b.o.occ>0);if(c.length)c[Math.random()*c.length|0].o.occ--}
export function morre(q,como,quem){for(let i=0;i<q;i++){if(pop()<=0)break;tiraMorador();if(quem=='bat')S.bat.n--;else if(quem=='doente'){}else if(S.doentes.length&&Math.random()<S.doentes.length/(pop()+1))S.doentes.pop();S.mortos++}
 while(livres()<0&&trabalhando()>0){const a=trabalhando();tiraTrabalhador();if(trabalhando()==a){if(S.bat.n>0)S.bat.n--;else break}}
 S.luto=tem('cemiterio')?D.LUTO/2:D.LUTO;diz(`${q==1?'Morreu 1 pessoa':'Morreram '+q+' pessoas'} ${como}.`,'ruim');if(pop()<=0&&!S.fim){S.fim=true;diz('A vila acabou.','ruim')}}
function adoece(q){let n=0;for(let i=0;i<q&&S.doentes.length<pop();i++){if(livres()<=0)tiraTrabalhador();if(livres()<=0)break;S.doentes.push({t:300,inf:false,cura:0});n++}if(n)diz(n==1?'1 pessoa adoeceu.':n+' pessoas adoeceram.','ruim')}
export const porMao=(k,d)=>{if(d>0&&(livres()<=0||S.mao[k]>=vagasMao(k)))return;if(d<0&&S.mao[k]<=0)return;S.mao[k]+=d};
export const porObra=(k,d)=>{const o=hx(k).ob;if(d>0&&(livres()<=0||o.n>=D.vagas(o.nv)))return;if(d<0&&o.n<=0)return;o.n+=d};
export const porBat=d=>{if(S.bat.est!='livre')return;if(d>0&&(livres()<=0||S.bat.n>=4))return;if(d<0&&S.bat.n<=0)return;S.bat.n+=d};
// ---------- construções ----------
export function custo(id,nv){if(id=='acampamento'){const f=1.6**(nv-2);return{madeira:Math.round(30*f),fibras:Math.round(30*f)}}if(id=='canal')return{madeira:20,fibras:10};const f=1.6**(nv-1)*(nv==1?1.5**obrasDe(id):1),r={};for(const k in D.OBRAS[id].c)r[k]=Math.round(D.OBRAS[id].c[k]*f);return r}
const obrasDe=id=>Object.values(S.hex).filter(h=>h.ob?.id==id||(h.obra?.id==id&&h.obra.nv==1)).length;
export const tempoObra=(id,nv)=>id=='acampamento'?60*1.4**(nv-2):id=='canal'?40:D.OBRAS[id].s*1.4**(nv-1);
export function podeConstruir(k){const h=hx(k),c=mapa[k];if(!h.rev||h.lobos||h.ob||h.obra)return[];return Object.keys(D.OBRAS).filter(id=>{const d=D.OBRAS[id];return d.t.includes(c.t)&&!(d.max&&obrasDe(id)>=d.max)}).map(id=>({id,ok:D.liberada(id,S.feito)&&!(c.t=='V'&&!S.feito.tocha)&&!(c.t=='R'&&!S.feito.roda),falta:!D.liberada(id,S.feito)?D.OBRAS[id].req:c.t=='R'?'roda':'tocha'}))}
export function construir(k,id){const p=podeConstruir(k).find(q=>q.id==id);if(!p?.ok)return;hx(k).obra={id,nv:1,prog:0,c:custo(id,1),s:tempoObra(id,1)}}
export function podeMelhorar(k){const h=hx(k),o=h.ob;if(!o||h.obra||o.nv>=D.NIVMAX)return null;const d=D.OBRAS[o.id];if(o.id!='acampamento'&&(d.max||!d))return null;const n2=d&&D.pedeNivel(o.id,o.nv,mapa[k].t),f=o.nv==1&&n2&&!S.feito[n2]?n2:null;return{falta:f,c:custo(o.id,o.nv+1),nv:o.nv+1}}
export function melhorar(k){const p=podeMelhorar(k);if(!p||p.falta)return;const o=hx(k).ob;hx(k).obra={id:o.id,nv:p.nv,prog:0,c:p.c,s:tempoObra(o.id,p.nv)}}
export function ladosAgua(k){const c=mapa[k];return viz(c.x,c.z).map((p,d)=>[mapa[K(...p)],d]).filter(([n])=>n&&S.hex[K(n.x,n.z)].rev&&(n.t=='R'||n.t=='L')).map(q=>q[1])}
export function irrigar(k){const h=hx(k);if(h.obra||h.canal!=null||h.ob?.id!='plantacao'||!S.feito.enxada)return;const l=ladosAgua(k);if(!l.length)return;h.obra={id:'canal',nv:1,d:l[0],prog:0,c:custo('canal'),s:40}}
export function cancelar(k){const o=hx(k).obra;if(!o)return;for(const r in o.c)S.res[r]=Math.min(teto(r),S.res[r]+o.c[r]*o.prog*.5);hx(k).obra=null;diz('Obra cancelada. Metade do que foi gasto voltou.')}
export let aoCanal=()=>{};export const defCanal=f=>aoCanal=f;
function fimObra(k){const h=hx(k),o=h.obra;h.obra=null;mudou=true;if(o.id=='canal'){h.canal=o.d;aoCanal(mapa,mapa[k],o.d);diz('O canal chegou à plantação.','bom');return}
 if(o.nv==1){h.ob={id:o.id,nv:1,n:0,occ:0,tn:0};if(temVaga(D.OBRAS[o.id])&&livres()>0)h.ob.n=1}else h.ob.nv=o.nv;
 _ob=null;diz(`${o.id=='acampamento'?'Acampamento':D.OBRAS[o.id].n}: ${o.nv==1?'pronto para usar':'chegou ao nível '+o.nv}.`,'bom')}
// ---------- misturas ----------
const USAVEL=new Set([...D.RECEITAS.flatMap(r=>[r[0],r[1]]).filter(k=>D.ITENS[k]),...Object.keys(D.FORCA),'infusao','remedio']);
export const guarda=k=>USAVEL.has(k);
export const qtd=k=>D.ITENS[k]?S.itens[k]||0:S.res[k];
const gasta=(k,n=1)=>{if(D.ITENS[k])S.itens[k]-=n;else S.res[k]-=n};
export const receita=(a,b)=>D.RECEITAS.find(r=>(r[0]==a&&r[1]==b)||(r[0]==b&&r[1]==a));
export const par=(a,b)=>[a,b].sort().join('+');
export function misturar(a,b){if(a==b?qtd(a)<2:(qtd(a)<1||qtd(b)<1))return{r:'falta'};if(S.falhas.includes(par(a,b)))return{r:'repetida'};gasta(a);gasta(b);const r=receita(a,b);if(!r){S.falhas.push(par(a,b));return{r:'falhou'}}return{r:'ok',k:r[2],...ganha(r[2])}}
function ganha(k){const novo=!S.conhec[k],lib=!S.feito[k];S.conhec[k]=1;S.feito[k]=1;if(guarda(k))S.itens[k]=(S.itens[k]||0)+1;if(novo)diz(`Descoberta: ${D.ITENS[k][0]}. ${D.ITENS[k][1]}.`,'bom');return{novo,lib}}
// plano do botão automático: tudo que precisa ser misturado antes
export function plano(k){const inv={},cr={},antes=[],falta={},q=x=>x in inv?inv[x]:(inv[x]=Math.floor(qtd(x)+1e-9));let ok=true;
 const quer=(x,topo)=>{if(!topo&&q(x)>=1){inv[x]--;if(!D.ITENS[x])cr[x]=(cr[x]||0)+1;return}if(!D.ITENS[x]){cr[x]=(cr[x]||0)+1;falta[x]=(falta[x]||0)+1;ok=false;return}if(!topo&&!S.conhec[x]){falta[x]=(falta[x]||0)+1;ok=false;return}const r=D.RECEITAS.find(z=>z[2]==x);quer(r[0]);quer(r[1]);if(!topo)antes.push(x)};
 quer(k,true);return{ok,antes,falta,gasto:cr}}
export function automatico(k){if(!S.conhec[k])return null;const p=plano(k);if(!p.ok)return p;for(const x of[...p.antes,k]){const r=D.RECEITAS.find(z=>z[2]==x);gasta(r[0]);gasta(r[1]);ganha(x)}return p}
// ---------- doentes ----------
export function tratar(tipo){if((S.itens[tipo]||0)<1)return;const d=tipo=='infusao'?S.doentes.filter(d=>!d.inf&&!d.cura).sort((a,b)=>a.t-b.t)[0]:S.doentes.filter(d=>!d.cura).sort((a,b)=>a.t-b.t)[0];if(!d)return;S.itens[tipo]--;if(tipo=='infusao'){d.inf=true;d.t+=300}else d.cura=120}
// ---------- batedores ----------
export function armas(n=S.bat.n){const L=[];for(const a of['arco','lanca','machado'])for(let i=0;i<(S.itens[a]||0)&&L.length<n;i++)L.push(a);while(L.length<n)L.push(null);return L}
export const forca=()=>armas().reduce((a,x)=>a+(x?D.FORCA[x]:1),0);
export const forcaLobos=k=>Math.ceil(hx(k).lobos*(S.est==3?1.5:1));
export const vizLivre=k=>{const c=mapa[k];return viz(c.x,c.z).some(p=>{const h=S.hex[K(...p)];return h?.rev&&!h.lobos})};
export const podeExplorar=k=>{const h=hx(k);return h&&S.feito.batedores&&S.bat.est=='livre'&&S.bat.n>0&&(!h.rev||h.lobos>0)&&vizLivre(k)};
export const tempoExp=k=>hx(k).rev?10:20*mapa[k].r/Math.max(1,S.bat.n);
export function explorar(k){if(!podeExplorar(k))return;S.bat.est='indo';S.bat.alvo=k;S.bat.p=0;S.bat.s=tempoExp(k)}
export function recuar(){if(S.bat.est=='livre')return;S.bat.est='livre';S.bat.alvo=null;S.bat.auto=false;S.bat.pos=K(...CEN)}
export function atacar(){if(S.bat.est!='lobos')return;const k=S.bat.alvo,L=forcaLobos(k),F=forca(),n=S.bat.n,A=armas(),sob=F>L?Math.min(n,F-L):0,mortos=n-sob;
 A.slice(sob).forEach(a=>a&&S.itens[a]--);S.bat.est='livre';S.bat.alvo=null;
 if(F>=L)hx(k).lobos=0;else hx(k).lobos=Math.max(1,Math.round((L-F)/(S.est==3?1.5:1)));
 if(F>L)diz(`Vitória contra os lobos! ${sob==n?'Ninguém morreu.':''}`,'bom');else if(F==L)diz('Os lobos morreram, mas nenhum batedor voltou.','ruim');else diz('Os lobos venceram. Nenhum batedor voltou.','ruim');
 if(mortos)morre(mortos,'na luta','bat');if(sob){S.bat.pos=k;achado(k)}else{S.bat.pos=K(...CEN);S.bat.auto=false}mudou=true}
function achado(k){const h=hx(k);if(mapa[k].t!='U'||h.achado)return;h.achado=1;const r=D.RECEITAS.filter(x=>!S.conhec[x[2]]);if(r.length&&Math.random()<.6){const x=r[Math.random()*Math.min(8,r.length)|0];diz(`Desenho nas ruínas: ${D.nome(x[0])} com ${D.nome(x[1]).toLowerCase()} faz alguma coisa.`,'bom')}else{for(const x of['madeira','pedra','fibras'])S.res[x]=Math.min(teto(x),S.res[x]+30);diz('As ruínas guardavam madeira, pedra e fibras.','bom')}}
function chega(){const k=S.bat.alvo,h=hx(k),c=mapa[k];if(!h.rev){h.rev=true;mudou=true;if('QSMVGC'.includes(c.t)&&!S['viu'+c.t]){S['viu'+c.t]=1;diz(`Os batedores acharam: ${D.TERR[c.t].toLowerCase()}.`,'bom')}}if(h.lobos){S.bat.est='lobos';diz('Lobos avistados! Os batedores esperam a sua ordem.','ruim')}else{S.bat.est='livre';S.bat.pos=k;S.bat.alvo=null;achado(k)}}
function proximo(){const L=Object.keys(S.hex).filter(k=>!S.hex[k].rev&&vizLivre(k));if(!L.length){S.bat.auto=false;return}const p=mapa[S.bat.pos]||mapa[K(...CEN)];L.sort((a,b)=>mapa[a].r-mapa[b].r||dist([p.x,p.z],[mapa[a].x,mapa[a].z])-dist([p.x,p.z],[mapa[b].x,mapa[b].z]));explorar(L[0])}
// ---------- passagem de época ----------
export function requisitos(){const c=D.PASSAGEM.c;return[['Descobrir o cobre',!!S.feito.cobre],['Erguer o monumento',tem('monumento')],...Object.keys(c).map(r=>[`${c[r]} de ${D.RES[r][0].toLowerCase()}`,S.res[r]>=c[r]])]}
export function iniciarPassagem(){if(S.passagem||S.era>1||requisitos().some(r=>!r[1]))return;for(const r in D.PASSAGEM.c)S.res[r]-=D.PASSAGEM.c[r];S.passagem={t:0,s:D.PASSAGEM.s};diz('Começou a passagem para a Idade dos Metais.','bom')}
// ---------- tempo ----------
// fora = jogo fechado: devolve false quando a crise deve esperar o jogador
export function passo(dt,fora){if(S.fim)return false;const m=dt/60;
 if(fora){if(bebida()<=.01&&!(S.res.aguaimp>1)||comida()<=.01)return false;if(S.est==3&&(!S.feito.fogo||S.res.madeira<=.01))return false;if(S.doentes.some(d=>!d.cura&&d.t<=dt+1))return false;const tx=taxas(),pr=Object.keys(D.RES).filter(r=>tx[r]>.001);if(!Object.values(S.hex).some(h=>h.obra)&&!S.passagem&&S.bat.est!='indo'&&!pr.some(r=>S.res[r]<teto(r)-.01)&&!(lotacao()>pop()))return false}
 S.t+=m/S.dur;if(S.t>=1){S.t-=1;S.est=(S.est+1)%4;if(S.est==0)S.ano++;if(S.est==3)for(const b of obras())b.o.g=0;S.frioT=0;diz(`Começou: ${D.ESTACOES[S.est].toLowerCase()}.`)}
 // produção
 const add=p=>{for(const k in p){if(k=='aguaimp'&&S.feito.aguaboa)S.res.agua=Math.min(teto('agua'),S.res.agua+p[k]*m);else if(S.res[k]<teto(k))S.res[k]=Math.min(teto(k),S.res[k]+p[k]*m)}};
 for(const k in S.mao)if(S.mao[k])add(producaoMao(k));
 for(const b of obras()){if(!b.d)continue;if(b.o.n)add(producaoDe(b));if(b.d.grao&&S.est<2)b.o.g=Math.min(S.est+1,(b.o.g||0)+b.o.n/D.vagas(b.o.nv)*m/S.dur)}
 // moinho, padaria e adega: gastam e fazem ao mesmo tempo; sem ingrediente ou com o estoque cheio, param
 for(const id of['moinho','padaria','adega','churrasqueira'])for(const b of obras())if(b.o.id==id){if(!b.o.n){b.o.ef=1;continue}const c=conversao(b);let e=1;for(const r in c.de)if(c.de[r]>0)e=!pode('obra',r)?0:Math.min(e,S.res[r]/(c.de[r]*m));for(const r in c.para)if(c.para[r]>0)e=Math.min(e,(teto(r)-S.res[r])/(c.para[r]*m));e=Math.max(0,Math.min(1,e));for(const r in c.de)S.res[r]=Math.max(0,S.res[r]-c.de[r]*m*e);for(const r in c.para)S.res[r]+=c.para[r]*m*e;b.o.ef=(b.o.ef??1)*.8+e*.2}
 for(const r in S.res)if(S.res[r]>.01)S.visto[r]=1;
 // consumo: o proibido só entra quando não há mais nada
 const p=pop();let quer=p*m,ag=p*m*(S.est==1?1.25:1);{const x=Math.max(0,Math.min((pode('vila','rsuco')?ag:ag-S.res.agua-S.res.aguaimp)/D.SUCO_AGUA,S.res.rsuco));S.res.rsuco-=x;quer-=x;ag=Math.max(0,ag-x*D.SUCO_AGUA)}S.apelou=0;
 for(const g of[...D.ORDEM.map(g=>g.filter(r=>pode('vila',r))),D.COMIDAS.filter(r=>r!='rsuco'&&!pode('vila',r))]){const V=g.reduce((a,r)=>a+S.res[r]*valor(r),0);if(quer<=0||V<=0)continue;const f=Math.min(1,quer/V);if(g.some(r=>!pode('vila',r)))S.apelou=1;for(const r of g)S.res[r]-=S.res[r]*f;quer-=V*f}if(quer>1e-9)S.fome+=dt;else S.fome=0;
 if(S.res.agua>=ag){S.res.agua-=ag;S.sede=0;S.impT=0}else{ag-=S.res.agua;S.res.agua=0;if(S.res.aguaimp>=ag){S.res.aguaimp-=ag;S.sede=0;S.impT+=dt;if(S.impT>=120){S.impT=0;adoece(Math.max(1,Math.floor(p/6)))}}else S.sede+=dt}
 if(S.fome>=90){S.fome=30;morre(1,'de fome')}if(S.sede>=75){S.sede=30;morre(1,'de sede')}
 // frio
 if(S.est==3){const l=p*.5*m;if(S.feito.fogo&&S.res.madeira>=l){S.res.madeira-=l;S.frio=0}else{S.frio=1;S.frioT+=dt;if(S.frioT>=120){S.frioT=0;let q=Math.max(1,Math.floor(p/6));if(S.feito.roupa){S.roupaA=!S.roupaA;q=q==1?(S.roupaA?1:0):Math.ceil(q/2)}adoece(q)}}}else S.frio=0;
 if(S.luto>0)S.luto=Math.max(0,S.luto-dt);
 // doentes
 let cur=0;for(const d of S.doentes){if(d.cura>0){d.cura-=dt;if(d.cura<=0){d.fim=1;cur++}}else{d.t-=dt;if(d.t<=0)d.morto=1}}
 const mo=S.doentes.filter(d=>d.morto).length;S.doentes=S.doentes.filter(d=>!d.fim&&!d.morto);if(cur)diz(cur==1?'1 pessoa se curou.':cur+' pessoas se curaram.','bom');if(mo)morre(mo,'de doença','doente');
 for(const b of obras())if(b.d?.cura&&b.o.n){b.o.tc=(b.o.tc||0)+dt*b.o.n;if(b.o.tc>=60){const d=S.doentes.filter(x=>!x.cura).sort((x,y)=>x.t-y.t)[0];if(d&&S.res.ervas>=1&&S.res.agua>=1&&S.res.madeira>=2){S.res.ervas--;S.res.agua--;S.res.madeira-=2;d.cura=120;b.o.tc=0}else b.o.tc=60}}
 // gente nova
 if(comida()>.01&&bebida()>.01)for(const b of obras()){const c=capCasa(b.o);if(c&&b.o.occ<c){b.o.tn=(b.o.tn||0)+dt;if(b.o.tn>=60){b.o.tn=0;b.o.occ++}}}
 // obras
 for(const k in S.hex){const o=S.hex[k].obra;if(!o||o.pausa)continue;const f=Math.min(dt/o.s,1-o.prog);o.falta=null;for(const r in o.c)if(S.res[r]<o.c[r]*f-1e-9)o.falta=r;if(o.falta)continue;for(const r in o.c)S.res[r]-=o.c[r]*f;o.prog+=f;if(o.prog>=1-1e-9)fimObra(k)}
 // batedores
 if(S.bat.n<=0&&S.bat.est!='livre'){S.bat.est='livre';S.bat.alvo=null}
 if(S.bat.est=='indo'){S.bat.p+=dt;if(S.bat.p>=S.bat.s)chega()}else if(S.bat.est=='livre'&&S.bat.auto&&S.bat.n>0&&S.feito.batedores)proximo();
 if(S.passagem){S.passagem.t+=dt;if(S.passagem.t>=S.passagem.s){S.passagem=null;S.era=2;diz('A vila chegou à Idade dos Metais!','bom')}}
 return !S.fim}
export function avancar(seg,fora){let r=seg;const q=fora?2:1;while(r>0){const d=Math.min(q,r);if(!passo(d,fora))break;r-=d}return seg-r}
