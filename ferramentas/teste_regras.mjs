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
S=nv();Object.assign(S.res,{frutas:20,agua:20});S.feito.suco=1;let tx=J.taxas();J.avancar(60);t('suco agua',perto(S.res.agua,20-4/1.5));t('suco frutas',perto(S.res.frutas,20-4/1.5-(4-4/1.5*.75)));t('suco taxa',perto(tx.agua,-4/1.5)&&perto(tx.comida,-(4/1.5+4-2)));
S.suco=false;S.res.agua=20;S.res.frutas=20;J.avancar(60);t('suco desligado',perto(S.res.agua,16)&&perto(S.res.frutas,16));S.suco=true;S.res.frutas=0;S.res.peixe=20;S.res.agua=20;J.avancar(60);t('suco sem fruta',perto(S.res.agua,16)&&perto(S.res.peixe,16));
S=nv();S.falhas=['agua+frutas','fibras+agua'];const cp=JSON.parse(JSON.stringify(S));J.usar(cp,()=>{});r=J.misturar('agua','frutas');t('suco falha antiga',r.r=='ok'&&r.k=='suco');
// textos batem com as contas
S=nv();{const kk=Object.keys(S.hex)[0],h=S.hex[kk];let bom=true;for(const id of['acampamento',...Object.keys(D.OBRAS)])for(let n=1;n<=5;n++){const o={id,nv:n,n:0,occ:0};const cp=J.capCasa(o),x=D.descreve(id,n);if(cp&&!x.includes('Abriga '+cp+' '))bom=false;const an={};for(const r in D.RES)an[r]=J.teto(r);const g=JSON.parse(JSON.stringify(S));g.hex[kk].ob=o;J.usar(g,()=>{});const dif=Math.max(...Object.keys(D.RES).map(r=>J.teto(r)-an[r]));if(id!='acampamento'&&dif&&!x.includes('mais '+dif+' de'))bom=false;J.usar(S,()=>{})}t('textos',bom)}
// vagas
t('vagas',D.vagas(1)==4&&D.vagas(2)==6);
console.log(ok,'regras certas');
