import * as J from '../js/jogo.js';import * as D from '../js/dados.js';import {K,viz} from '../js/motor.js';
let ok=0;const t=(n,c)=>{if(c)ok++;else console.log('FALHOU',n)},nv=()=>{J.nova(99);return J.S},perto=(a,b,e=.02)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(b));
let S=nv();t('4 pessoas',J.pop()==4&&J.livres()==4);
J.porMao('agua',1);t('agua primavera',perto(J.producaoMao('agua').agua,5));S.est=1;t('agua verao -30',perto(J.producaoMao('agua').agua,2.8));t('consumo verao',perto(J.taxas().agua,2.8-5));
// mistura
S=nv();let r=J.misturar('madeira','madeira');t('fogo',r.r=='ok'&&r.k=='fogo'&&S.res.madeira==8&&S.itens.fogo==1);r=J.misturar('fogo','madeira');t('tocha gasta fogo',S.itens.fogo==0&&S.itens.tocha==1&&S.res.madeira==7);
r=J.misturar('agua','fibras');t('falha gasta',r.r=='falhou'&&S.res.agua==14);r=J.misturar('fibras','agua');t('repetida nao gasta',r.r=='repetida'&&S.res.agua==14);t('ordem',J.receita('madeira','fogo')==J.receita('fogo','madeira'));
let p=J.plano('tocha');t('plano',p.ok&&p.antes[0]=='fogo'&&p.gasto.madeira==3);J.automatico('tocha');t('auto',S.res.madeira==4&&S.itens.tocha==2&&S.itens.fogo==0);S.conhec.vara=1;S.res.fibras=1;p=J.plano('vara');t('auto so conhecidas',!p.ok&&p.falta.corda);S.conhec.corda=1;p=J.plano('vara');t('falta fibra',!p.ok&&p.falta.fibras==1);
// casa: 10+10, gera 1 por min, para sem comida
S=nv();S.feito.casa=1;S.res.madeira=S.res.fibras=20;const k=Object.keys(S.hex).find(k=>J.podeConstruir(k).some(p=>p.id=='casa'));J.construir(k,'casa');J.avancar(16);S.hex[k].obra.pausa=true;const m0=S.res.madeira;J.avancar(10);t('pausa nao gasta',S.res.madeira==m0);t('gasto parcial',m0<16&&m0>13);J.cancelar(k);t('devolve 50%',perto(S.res.madeira,20-(20-m0)/2));
J.construir(k,'casa');J.avancar(31);t('casa pronta',S.hex[k].ob&&perto(S.res.madeira,20-(20-m0)/2-10));for(let i=0;i<3;i++){Object.assign(S.res,{frutas:20,agua:20});J.avancar(60)}t('3 em 3 min',J.pop()==7);S.res.frutas=0;S.res.peixe=0;J.avancar(61);t('sem comida nao nasce',J.pop()<=7);
// lobos
const luta=(n,arma,L)=>{S=nv();S.hex['8,8'].ob.occ=4;S.itens={[arma]:n};S.feito.batedores=1;S.bat.n=n;const k=Object.keys(S.hex).find(k=>J.mapa[k].r==2);S.hex[k].lobos=L;J.explorar(k);J.avancar(41);if(S.bat.est!='lobos')throw Error(S.bat.est);J.atacar();return[J.pop(),S.hex[k].lobos,S.itens[arma]]};
let a=luta(4,'machado',9);t('8x9 morrem todos sobra 1',a[0]==0&&a[1]==1);a=luta(4,'lanca',9);t('12x9 sobram 3',a[0]==3&&a[1]==0&&a[2]==3);a=luta(4,'arco',12);t('16x12 todos',a[0]==4&&a[1]==0);a=luta(4,'lanca',12);t('empate',a[0]==0&&a[1]==0);
// frio, doença
S=nv();S.est=3;S.res.frutas=S.res.agua=20;S.feito.fogo=1;S.res.madeira=20;J.avancar(60);t('lenha 2 por min',perto(S.res.madeira,18));S.res.madeira=0;S.res.frutas=S.res.agua=20;J.avancar(125);t('frio adoece',S.doentes.length==1);t('frio -30%',J.fator()==.7);
S.itens.infusao=1;const d0=S.doentes[0].t;J.tratar('infusao');t('infusao +5min',perto(S.doentes[0].t,d0+300));S.itens.remedio=1;J.tratar('remedio');S.res.frutas=S.res.agua=20;S.res.madeira=20;J.avancar(121);t('remedio cura',S.doentes.length==0&&J.pop()==4);
S=nv();S.doentes=[{t:3,inf:false,cura:0}];J.avancar(5);t('sem remedio morre',J.pop()==3&&S.luto>0);
// fechado
S=nv();const seg=J.avancar(3600,true);t('fechado para na sede',seg<400&&J.pop()==4&&!S.fim);S=nv();S.doentes=[{t:3,inf:false,cura:0}];J.avancar(500,true);t('fechado ninguem morre',J.pop()==4);
// estoque cheio trava só ele
S=nv();S.res.madeira=20;J.porMao('madeira',1);J.porMao('fibras',1);J.avancar(30);t('teto',S.res.madeira==20&&S.res.fibras>10);
// fim guarda enciclopedia
S=nv();S.conhec.fogo=1;J.morre(9,'x');t('fim',S.fim);J.nova(5,S);t('herda',J.S.conhec.fogo&&!J.S.feito.fogo);
// suco
S=nv();Object.assign(S.res,{frutas:20,agua:20,rsuco:10,rpao:10,graos:10});let tx=J.taxas();J.avancar(60);t('suco poupa agua',perto(S.res.agua,20)&&perto(S.res.rsuco,8)&&perto(tx.rsuco,-2)&&perto(tx.agua,0));t('pao antes do resto',perto(S.res.rpao,10-2/2.5)&&perto(S.res.frutas,20)&&perto(S.res.graos,10));
S=nv();Object.assign(S.res,{frutas:0,peixe:0,graos:10,agua:20});J.avancar(60);t('grao cru por ultimo vale 1',perto(S.res.graos,6)&&S.fome==0);
// moinho, padaria e adega
const poe=(id,nv2,T)=>{const k=Object.keys(S.hex).find(k=>J.mapa[k].t==T&&!S.hex[k].ob);S.hex[k].rev=true;S.hex[k].ob={id,nv:nv2,n:0,occ:0};return k},liga=(k,n)=>J.porObra(k,n);
S=nv();{const k=poe('moinho',1,'P');liga(k,1);const f=J.conversao(J.obras().find(b=>b.k==k)).para.rfarinha;Object.assign(S.res,{graos:20,frutas:20,agua:20});J.avancar(60);t('moinho gasta e faz',f>2&&perto(S.res.rfarinha,f)&&perto(S.res.graos,20-f));S.res.graos=0;const a=S.res.rfarinha;J.avancar(30);t('sem grao para',perto(S.res.rfarinha,a)&&S.hex[k].ob.ef<.05);S.res.rfarinha=J.teto('rfarinha');S.res.graos=20;S.res.frutas=20;S.res.agua=20;J.avancar(20);t('cheio nao gasta',perto(S.res.graos,20))}
t('forca do moinho',D.forcaMoinho('P',1,0)==1&&D.forcaMoinho('P',2,1)==1.5&&D.forcaMoinho('R',1,0)==1.5&&D.forcaMoinho('R',1,1)<1.1);
S=nv();{S.feito.farinha=1;const r=Object.keys(S.hex).find(k=>J.mapa[k].t=='R');S.hex[r].rev=true;const v=()=>J.podeConstruir(r).find(p=>p.id=='moinho');t('rio pede roda',v()&&!v().ok&&v().falta=='roda');S.feito.roda=1;t('rio com roda',v().ok);S.hex[r].ob={id:'moinho',nv:1,n:0};t('rio nv2 pede ceramica',J.podeMelhorar(r).falta=='ceramica');const k=poe('moinho',1,'P');t('planicie nv2 pede pas',J.podeMelhorar(k).falta=='pas')}
S=nv();{const k=poe('padaria',1,'P'),q=poe('adega',1,'P');liga(k,1);liga(q,1);Object.assign(S.res,{rfarinha:10,frutas:20,agua:20});J.avancar(30);t('padaria e adega fazem',S.res.rpao>1&&S.res.rsuco>.5)}
S=nv();S.falhas=['agua+frutas','fibras+agua'];const cp=JSON.parse(JSON.stringify(S));J.usar(cp,()=>{});r=J.misturar('agua','frutas');t('suco falha antiga',r.r=='ok'&&r.k=='suco');
// churrasqueira e proibições
S=nv();{const k=poe('churrasqueira',1,'P');liga(k,1);Object.assign(S.res,{carne:12,peixe:6,frutas:20,agua:20,madeira:10});J.proibir('vila','carne');J.proibir('vila','peixe');J.avancar(30);t('assa os dois',S.res.rcarne+S.res.rpeixe>0&&S.res.carne<12&&S.res.peixe<6);t('nao come o proibido',S.res.carne+S.res.peixe>14.5&&S.res.carne+S.res.peixe<16&&!S.apelou);J.proibir('obra','madeira');J.avancar(2);const c=S.res.carne,m=S.res.madeira;J.avancar(20);t('proibir madeira para',S.res.carne==c&&S.res.madeira==m)}
S=nv();for(const r of['frutas','carne'])J.proibir('vila',r);Object.assign(S.res,{frutas:0,carne:10,agua:20});J.avancar(60);t('come o proibido antes da fome',perto(S.res.carne,6)&&S.fome==0&&S.apelou==1);
S=nv();J.proibir('vila','rsuco');Object.assign(S.res,{rsuco:10,agua:20,frutas:20});J.avancar(30);t('suco proibido',S.res.rsuco==10&&S.res.agua<20);S.res.agua=0;J.avancar(10);t('suco na sede',S.res.rsuco<10&&S.sede==0);
S=nv();S.feito.peixeassado=1;t('peixe assado libera',D.liberada('churrasqueira',S.feito)&&J.valor('peixe')==1);
// textos batem com as contas
S=nv();{const kk=Object.keys(S.hex)[0],h=S.hex[kk];let bom=true;for(const id of['acampamento',...Object.keys(D.OBRAS)])for(let n=1;n<=5;n++){const o={id,nv:n,n:0,occ:0};const cp=J.capCasa(o),x=D.descreve(id,n);if(cp&&!x.includes('Abriga '+cp+' '))bom=false;const an={};for(const r in D.RES)an[r]=J.teto(r);const g=JSON.parse(JSON.stringify(S));g.hex[kk].ob=o;J.usar(g,()=>{});const dif=Math.max(...Object.keys(D.RES).map(r=>J.teto(r)-an[r]));if(id!='acampamento'&&dif&&!x.includes('mais '+dif+' de'))bom=false;J.usar(S,()=>{})}t('textos',bom)}
// vagas
t('vagas',D.vagas(1)==4&&D.vagas(2)==6);
console.log(ok,'regras certas');
