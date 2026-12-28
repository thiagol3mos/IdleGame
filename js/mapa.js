// Desenho do mapa: monta cada hexágono uma vez e guarda pronto.
import {C,AP,K,viz,hexd,campo,ss,cl,anel,RAIO,MUNDO,CEN,preparar} from './motor.js';
import {SAFRA} from './dados.js';
import {POS} from './icones.js';
// hexágono: meia largura MX2, canto MY1, meia altura MY2
export const W=342,H=394,AX=171,AY=226,CW=321.2,RH=184.25,MX2=160.6,MY1=57.2,MY2=127.6;
export const pos=c=>[CW*(c.x-CEN[0]+RAIO+.55+(c.z&1)/2)+10,225+RH*(c.z-CEN[1]+RAIO)];
const IMG={},DAD={};let NZ,RAL;
// inverno: a mesma arte coberta de neve. frio = o desenho que está sendo montado é o nevado
const NEVE='linho1 linho2 ade1 ade2 agua1 agua2 armazem2 barreiro1 barreiro2 barreiro3 base1 base2 base3 basek caca1s caca2s caca3s camp camp2 casa1 casa2 casa3 casan2 caverna1 caverna2 caverna3 cemiterio chu1 chu2 curandeiro2 fertil1 fertil2 fertil3 floresta1 floresta2 floresta3 ic3 ic32 ilha irr0 irr0b lago1 lago2 lago3 mo1 montanha1 montanha2 montanha3 monumento mv1 mv2 oA1 oA12 oA2 oA22 oA32 oA3s oB1 oB12 oB2 oB22 oC1 oC2 obarreiro obarreiro2 ocaverna ocaverna2 omontanha omontanha2 opantano opantano2 pad1 pad2 pantano1 pantano2 pantano3 pedreira1 pedreira2 pedreira3 pier planicie1 planicie2 planicie3 poco1 poco2 pomar1 pomar2 pomar3 por1 por2 ruinas1 ruinas2 ruinas3 vulcao1 vulcao2 vulcao3'.split(' '),NEV={};let frio=0,nevePronta=false,neveK=0;
const IM=k=>(frio&&NEV[k])||IMG[k],cp=()=>frio?'im1':'img',relva=()=>frio?DAD.neve:DAD.grama;
export const temNeve=()=>nevePronta;
export const neve=k=>{neveK=nevePronta?k:0};export const neveAtual=()=>neveK;
export async function nevar(){if(nevePronta)return;await Promise.all([...NEVE.map(async k=>{NEV[k]=await carrega('assets/neve/'+k+'.webp')}),carrega('assets/t_neve.webp').then(i=>{DAD.neve=dados(i)})]);nevePronta=true}
const TILES=['planicie','floresta','pomar','fertil','pedreira','barreiro','montanha','caverna','pantano','ruinas','vulcao','deserto','duna','base','casa','lago'].flatMap(n=>[1,2,3].map(i=>n+i)).concat(['oA1','oA2','oB1','oB2','oC1','oC2','ic3','irr0','camp','camp2','obarreiro','opantano','omontanha','ocaverna','basek','cemiterio','monumento','andar','andarm','andara','bichos','trabalho','linho1','linho2','mo1','mv1','mv2','pad1','pad2','ade1','ade2','chu1','chu2','oA12','oA22','oA32','oB12','oB22','obarreiro2','ic32','opantano2','omontanha2','ocaverna2','irr0b','poco1','poco2','por1','por2','pier','bpescaf','bpescat','bcargaf','bcargat','bolheirof','bolheirot','ilha','naufragio','peixe1','peixe2','peixe3','agua1','agua2','roda1','roda2','pas1','pas2','caca1s','caca2s','caca3s','oA3s','olaria','oficina','casan2','armazem2','curandeiro2']);
// níveis 3 e 4: cada construção tem outro desenho, o dos metais. Baixado depois que o jogo abre
const MT={acampamento:'centro',casa:'casa',coleta:'coleta',pesca:'pesca',lenhador:'serraria',pedreira:'pedreira',caca:'caca',argila:'argila',plantacao:'fazenda',pantano:'pantano',armazem:'armazem',curandeiro:'curandeiro',padaria:'padaria',adega:'adega',churrasqueira:'churrasqueira',poco:'poco',porto:'porto',fundicao:'fundicao',ferreiro:'ferreiro',curral:'curral',linhal:'linhal'};
const METAL=['fundicao','ferreiro','curral'],MTN=[...Object.values(MT).filter(n=>n!='fazenda').flatMap(n=>[n,n+'2']),'mina','mina2','caverna','caverna2','moinho','moinho2','agua','agua2'],FAZ=['fazenda','fazenda2'].flatMap(n=>['','i'].flatMap(i=>['','p','v'].map(f=>n+i+f)));
// Era Medieval: a vila inteira usa os desenhos da pasta md. Um até o nível 4, outro nos níveis 5 e 6. O linhal continua com o dele
let era=1,mdOk=null,mdPronto=false;export const epoca=e=>{era=e};export const temMedieval=()=>mdPronto;
const MD={...MT,acampamento:'castelo',cemiterio:'cemiterio',monumento:'monumento',vidraria:'vidraria',tecelagem:'tecelagem',olaria:'olaria',mercado:'mercado',engenharia:'engenharia',alquimista:'alquimista',areal:'areal',minaouro:'ouro',extenxofre:'enxofre'};delete MD.linhal;delete MD.plantacao;
const MD1=['cemiterio','monumento'],SEMNEVE=['areal','ouro'],MDN=[...Object.values(MD).flatMap(n=>MD1.includes(n)?[n]:[n,n+'2']),'mina','mina2','caverna','caverna2','moinho','moinho2','agua','agua2'],MDF=['fazenda','fazenda2'].flatMap(n=>['','i'].flatMap(i=>['','p','v','a'].map(f=>n+i+f)));
export const medieval=()=>mdOk||(mdOk=Promise.all([...[...MDN,...MDF].map(async n=>{IMG['md_'+n]=await carrega(`assets/md/${n}.webp`)}),...[...MDN.filter(n=>!SEMNEVE.includes(n.replace('2',''))),'fazenda','fazenda2'].map(async n=>{NEV['md_'+n]=await carrega(`assets/md/n/${n}.webp`)}),...['pesca','pesca2'].map(async n=>{DAD['d_md_'+n]=dados(await carrega(`assets/md/${n}_d.png`))}),carrega('assets/trabalhomd.webp').then(i=>{IMG.trabalhomd=i}),metal()]).then(()=>{mdPronto=true}).catch(e=>{mdOk=null;throw e}));
export const fotosMd=id=>id=='linhal'?null:id=='mina'?['mina','caverna','mina2','caverna2']:id=='moinho'?['moinho','agua','moinho2','agua2']:id=='plantacao'?['fazenda','fazendaa','fazenda2']:MD[id]&&(MD1.includes(MD[id])?[MD[id]]:[MD[id],MD[id]+'2']);
export const folhaT=()=>era>1&&IMG.trabalhomd?'trabalhomd':'trabalho';
let metalOk=null,metalPronto=false;export const temMetal=()=>metalPronto;
export const metal=()=>metalOk||(metalOk=Promise.all([...[...MTN,...FAZ].map(async n=>{IMG['mt_'+n]=await carrega(`assets/mt/${n}.webp`)}),...[...MTN,'fazenda','fazenda2'].map(async n=>{NEV['mt_'+n]=await carrega(`assets/mt/n/${n}.webp`)}),...['pesca','pesca2'].map(async n=>{DAD['d_mt_'+n]=dados(await carrega(`assets/mt/${n}_d.png`))})]).then(()=>{metalPronto=true}).catch(e=>{metalOk=null;throw e}));
export const arquivo=n=>/^m[td]_/.test(n)?n.slice(0,2)+'/'+n.slice(3):n;
export const aguaImg=o=>era>1&&mdPronto?'md_agua'+(o.nv>4?'2':''):metalPronto&&o.nv>2?'mt_agua'+(o.nv>3?'2':''):'agua'+Math.min(2,o.nv);
// nome do desenho dos metais (níveis 3 e 4), ou null se a construção usa o da pedra. Fundição, ferreiro e curral só têm os dos metais: um até o nível 2, outro depois
function nomeMt(c,h){const o=h?.ob;if(!o)return null;if(era>1&&mdPronto){const n=o.id=='moinho'?'moinho':o.id=='mina'?c.t=='V'?'caverna':'mina':o.id=='plantacao'?'fazenda':MD[o.id];if(n)return'md_'+n+(o.nv>4&&!MD1.includes(n)?'2':'')}if(!metalPronto)return null;const so=METAL.includes(o.id);if(!so&&o.nv<3)return null;const b=o.id=='moinho'?'moinho':o.id=='mina'?c.t=='V'?'caverna':'mina':MT[o.id];return b?'mt_'+b+(o.nv>(so?2:3)?'2':''):null}
// canal na plantação e na fazenda: desenhado pela mesma conta do rio, então a água emenda na divisa sem degrau. Ele passa atrás
// das plantas, da cerca e do celeiro (canal.png marca o que fica na frente) e termina na vala. Pontos em px, a partir do centro, com a meia largura
const VAO=.078,VALA=[[[118,3]],[[71,70],[63,38]],[[-69,68],[-54,40]],[[-118,3]],[[-98,-52],[-114,-6]],[[74,-60],[60,-36]]],
 VALAF=[[[155,8],[154,28],[140,46]],[[75,94],[70,82]],[[-75,94],[-70,82]],[[-155,8],[-154,28],[-140,46]],[[-90,-76],[-126,-60],[-149,-48],[-154,-34],[-154,24],[-140,46]],[[90,-76],[126,-60],[149,-48],[154,-34],[154,24],[140,46]]],FZ=new Map();
function*comCanalG(c,b,d,faz,q){let v=FZ.get(q);if(v)return v;const u=([x,y],w)=>[x/MX2*AP,Math.sign(y)*zDe(Math.abs(y)),w],cam=(faz?VALAF:VALA)[d],pol=[[[C[d][0]*AP,C[d][1]*AP,VAO],...cam.map((p,i)=>u(p,faz?.036:i==cam.length-1?.05:.066))]];
 if(faz&&frio)pol.push([[-146,44],[-73,82],[0,108],[73,82],[146,44]].map(p=>u(p,.036)));
 const al=new Float32Array(W*H),f=dados(yield*aguaG({...c,t:'P',v:1,mar:[],seg:[],lig:pol.map(()=>({canal:true})),pol},al)),o=new Uint8ClampedArray(dados(b)),m=DAD.canal||(DAD.canal=dados(IMG.canal)),cel=(faz?2:0)+(q.includes('b')||q.includes('2')?1:0);
 for(let i=0;i<W*H;i++){const a=al[i]*(1-m[((i/W|0)*W*4+cel*W+i%W)*4+(frio?1:0)]/255);if(!a)continue;const t=o[i*4+3]/255,e=a+t*(1-a);for(let k=0;k<3;k++)o[i*4+k]=(f[i*4+k]*a+o[i*4+k]*t*(1-a))/e;o[i*4+3]=e*255}
 v=tela(o);FZ.set(q,v);if(FZ.size>40)FZ.delete(FZ.keys().next().value);return v}
function*fazendaG(c,h,nm){const fs=faseImg(h),ca=h.canal!=null,k=nm+(ca?'i':'')+(fs||(nm[1]=='d'&&h.ob.op=='algodao'?'a':'')),b=frio?NEV[nm]:IMG[k]||IMG[nm];return ca?yield*comCanalG(c,b,h.canal,true,[nm.replace('fazenda','f'),k,frio?'n':'',h.canal,c.x,c.z].join('_').replace('b','')):b}
// fogo de cada desenho dos Metais: [x, y, tamanho]
const FOGO={camp2:[[-36,36,1]],md_castelo:[[30,68,.9]],md_castelo2:[[30,68,.9]],md_mina:[[-107,-3,.5],[128,-45,.5]],md_caverna:[[-121,-57,.55],[-96,-15,.55],[125,-60,.55]],md_caverna2:[[-122,-58,.5],[125,-60,.5]],md_fundicao:[[-52,-8,.9],[24,-20,.7],[60,0,.8]],md_fundicao2:[[-55,-10,.9],[-6,-22,.7],[23,-22,.7],[62,-6,.8]],md_ferreiro:[[-20,-28,.8]],md_ferreiro2:[[-7,12,.7]],md_padaria:[[41,3,.5],[74,15,.5]],md_padaria2:[[41,3,.5],[74,15,.5]],md_churrasqueira:[[37,-37,.7]],md_churrasqueira2:[[35,-37,.7]],md_curandeiro:[[55,38,.6]],md_curandeiro2:[[57,38,.6]],md_vidraria:[[-10,-7,.45],[46,-7,.7]],md_vidraria2:[[0,18,.8],[46,-5,.7]],md_olaria:[[30,-22,.7],[62,-2,.7]],md_olaria2:[[27,-21,.7],[62,-3,.7]],md_argila2:[[107,-10,.5]],md_enxofre:[[5,-110,1]],md_enxofre2:[[5,-110,1],[84,-28,.5]],md_ouro2:[[5,5,.5]],centro:[[2,59,1]],centro2:[[2,58,1]],fundicao:[[22,-10,.9],[-22,25,.8]],fundicao2:[[22,-12,.9],[56,11,.9],[-21,25,.8]],ferreiro:[[-23,-25,.7]],ferreiro2:[[-23,-25,.7]],padaria:[[42,6,.6],[74,19,.6]],padaria2:[[42,6,.6],[74,19,.6]],churrasqueira:[[37,-30,.7]],churrasqueira2:[[37,-31,.7]],curandeiro:[[53,42,.7]],curandeiro2:[[54,42,.7]],mina:[[123,-45,.55],[-107,-3,.55]],mina2:[[124,-46,.55],[-107,-3,.55]],caverna:[[122,-58,.55],[-121,-54,.55],[-96,-15,.55]],caverna2:[[122,-58,.55],[-120,-53,.55],[-95,-16,.55]]};
const TEX=['grama','laranja','duna','cinza','areia','raso','lago','mar'];
const carrega=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('imagem '+src));i.src=src});
const dados=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height).data};
export async function carregar(prog){let n=0;const L=[...TILES.map(t=>[t,t+'.webp']),...TEX.map(t=>['t_'+t,'t_'+t+'.webp']),...['lago1','lago2','lago3','oB1','oB12'].map(t=>['d_'+t,t+'_d.png']),...['ic3','ic32','irr0','irr0b'].flatMap(n=>['p','v'].map(s=>[n+s,'safra/'+n+s+'.webp'])),['ruido','ruido.png'],['icones','icones.webp'],['mascaras','mascaras.png'],['canal','canal.png'],['arvores','arvores.webp']];
 await Promise.all(L.map(async([k,f])=>{IMG[k]=await carrega('assets/'+f);prog&&prog(++n/L.length)}));
 for(const t of TEX)DAD[t]=dados(IMG['t_'+t]);for(const t of['lago1','lago2','lago3','oB1','oB12'])DAD['d_'+t]=dados(IMG['d_'+t]);
 const r=dados(IMG.ruido);NZ=new Float32Array(262144);RAL=new Float32Array(262144);for(let i=0;i<262144;i++){NZ[i]=(r[i*4]-128)/32;RAL[i]=(r[i*4+1]-128)/32}}
const MKN=["floresta1","floresta2","floresta3","pomar1","pomar2","pomar3","fertil1","fertil2","fertil3","pantano1","pantano2","pantano3","ruinas1","ruinas2","ruinas3","caca1s","caca2s","caca3s","oA3s","oA1","oA2","ic3","camp","oC1","opantano","irr0","irr2","irr3","irr4","irr5","irr6","ocaverna","omontanha","olaria","curandeiro2","montanha1","montanha2","montanha3","caverna1","caverna2","caverna3","mo1","mv1","mv2","pad1","pad2","ade1","ade2","chu1","chu2","oA22","oA12","oA32","ic32","opantano2","omontanha2","ocaverna2","irr0b","irr2b","irr3b","irr4b","irr5b","irr6b"],MK={};
const px=k=>{const q=(frio?'n_':'p_')+k;return DAD[q]||(DAD[q]=dados(IM(k)))};
const FAM={P:'planicie',A:'planicie',F:'floresta',O:'pomar',G:'fertil',C:'caca',Q:'pedreira',B:'barreiro',M:'montanha',V:'caverna',S:'pantano',U:'ruinas',X:'vulcao',E:'deserto',D:'duna'};
const CHAO={X:'cinza',D:'duna',E:'laranja'},RANK={X:0,D:1,E:2};
const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return Math.abs(v)%1};
// coordenadas do topo
const zDe=a=>a<=MY1?a/MY1*.5:.5+(a-MY1)/(MY2-MY1)*.5;
const PX=new Float32Array(W*H),PZ=new Float32Array(W*H),HH=new Float32Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=y-AY,a=Math.abs(p);PX[i]=(x-AX)/MX2*AP;PZ[i]=Math.sign(p)*zDe(a);HH[i]=hexd(PX[i],PZ[i])}
const mundoI=(x,y,X,Y)=>((((Y+y-AY)%512+512)%512|0)*512+(((X+x-AX)%512+512)%512|0));
function tela(d){const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').putImageData(new ImageData(d,W,H),0,0);return c}
function grade(o,sem){for(let i=0;i<W*H;i++){if(sem&&sem[i])continue;const l=ss(.013,.006,Math.abs(AP-HH[i]-.002))*.4;if(l&&o[i*4+3]>150){o[i*4]+=(36-o[i*4])*l;o[i*4+1]+=(46-o[i*4+1])*l;o[i*4+2]+=(28-o[i*4+2])*l}}}
// as contas pesadas param no meio (yield), para o jogo montar o mapa aos poucos; drena faz tudo de uma vez
const drena=g=>{let r;do r=g.next();while(!r.done);return r.value};
function*aguaG(c,al){const [X,Y]=pos(c).map(Math.round),kk=c.t=='K',base=px('base'+c.v),b2=kk?px('basek'):base,o=new Uint8ClampedArray(b2),w=new Float32Array(W*H).fill(9),s=new Float32Array(W*H).fill(9),wr=new Float32Array(W*H).fill(9),lim=.874,temC=c.lig.some(l=>l.canal),semG=temC?new Uint8Array(W*H):null; // a divisa não risca a água do canal

 for(let i=0;i<W*H;i++){if(i%4104==0)yield;if(HH[i]<.93){const r=campo(c,PX[i],PZ[i]);w[i]=r[0];s[i]=r[1];if(temC)wr[i]=campo(c,PX[i],PZ[i],true)[0]}}
 const L=DAD.lago,RS=DAD.raso,MR=DAD.mar,AR=DAD.areia,GR=relva(),q=[0,0,0];
 for(let y=0;y<H;y++){if(y%16==0)yield;for(let x=0;x<W;x++){const i=y*W+x,h=HH[i];if(h>=lim)continue;const j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j],wi=w[i],si=s[i],WX=X+x-AX,WY=Y+y-AY,t=j*4,b=i*4;let fz=1,up=y>5?w[i-6*W]:9,lip;
  {const va=base[b+3]<215||h>.835;for(let k=0;k<3;k++)q[k]=va?GR[t+k]:base[b+k]}
  if(kk){const e=ss(.10,.02,AP-h),lm=.80+.10*n;let k=ss(.02,-.02,si-lm);k=Math.max(k,ss(1.2,1.6,r+.4*n)*ss(1.12,.82,si)*.9);k*=1-ss(1.35,1.7,-r)*ss(.6,.8,si)*.95;const sc=ss(.16,0,Math.abs(si-lm))*.3,um=1-ss(.62,.8,si)*.14,SE=[172,158,96];
   for(let m=0;m<3;m++){let g=q[m]*(1-e)+GR[t+m]*e;g=g*(1-sc)+SE[m]*sc;q[m]=g*(1-k)+AR[t+m]*um*k}
   fz=ss(.72,.98,si);const kd=ss(.16,0,wi)*(1-fz)*.38,kb=ss(.075,.055,wi)*fz,mg=.95+.06*n+.08*r,D=[166,132,88],B=[160,132,88];for(let m=0;m<3;m++){q[m]=q[m]*(1-kd)+D[m]*kd;q[m]=q[m]*(1-kb)+B[m]*mg*kb}
   lip=wi<0&&up>0&&fz>.5+.25*Math.sin(WX*.4)}
  else{const cn=temC?ss(.03,.13,wr[i]-wi+.02*n):0,kr=ss(.085,.06,wi+.022*n+.01*r),kt=ss(.095,.05,wi+.022*n+.012*r),k=kr*(1-cn)+kt*cn,mg=.95+.06*n+.08*r,te=.92+.10*n+.13*r,B=[160,132,88],E=[120,84,52];for(let m=0;m<3;m++)q[m]=q[m]*(1-k)+(B[m]*mg*(1-cn)+E[m]*te*cn)*k;lip=wi<0&&up>0&&(cn<.4||HH[i-6*W]<.874);if(cn>.4&&wi<.02)semG[i]=1}
  const a=ss(.012,-.012,wi);
  if(a>0){const mar=ss(.95,.5,si),fu=ss(.24,.1,si),br=1+.1*ss(-.1,-.01,wi),li=Math.exp(-(((wi+.045+.01*n)/.01)**2))*.4*(1-mar),LI=[170,206,222];for(let m=0;m<3;m++){let A=L[t+m]*(1-mar)+RS[t+m]*mar;A=(A*(1-fu)+MR[t+m]*fu)*br;A=A*(1-li)+LI[m]*li;q[m]=q[m]*(1-a)+A*a}
   if(mar>0){const fo=Math.min(1,(Math.exp(-(((wi+.03+.012*Math.sin(WX*.35+WY*.2))/.016)**2))*.95+Math.exp(-(((wi+.15+.02*Math.sin(WX*.21))/.01)**2))*.45)*mar);for(let m=0;m<3;m++)q[m]+=([246,250,248][m]-q[m])*fo}}
  if(lip){const v=.8+.45*rnd(Math.floor(WX/3));q[0]=92*v;q[1]=66*v;q[2]=44*v}
  if(al)al[i]=Math.min(1,Math.max(a,lip?1:0,ss(.095,.05,wi+.022*n+.012*r)));o[b]=q[0];o[b+1]=q[1];o[b+2]=q[2];o[b+3]=255}}
 yield;grade(o,semG);const cv=tela(o);if(c.t=='R')enfeites(cv,c,w);return cv}
function enfeites(cv,c,w){const g=cv.getContext('2d'),P=[];let n=c.x*31+c.z*57;const R=()=>rnd(++n*1.7);
 for(let t=0;t<900&&P.length<5;t++){const x=20+R()*(W-40)|0,y=AY-110+R()*220|0,i=y*W+x;if(w[i]>.01&&w[i]<.06&&HH[i]<.74&&P.every(p=>(p[0]-x)**2+(p[1]-y)**2>900))P.push([x,y])}
 P.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{if(i%3!=1)for(let k=0;k<1+R()*2.4;k++){const a=x+R()*14-7,b=y+R()*6-3,r=3+R()*4;for(const [d,f,co]of[[2,1.15,'#423a26'],[0,1,'#46423a'],[-1,.8,'#8c8a80'],[-2,.45,'#b6b6ac']]){g.fillStyle=co;g.beginPath();g.ellipse(a,b+d,r*f,r*.68*f,0,0,7);g.fill()}}
  else for(let k=0;k<8;k++){const a=x+R()*16-8,h=10+R()*12,d=R()*10-5;g.strokeStyle=(frio?['#7d6238','#967848','#b39a68']:['#46602c','#5c7a34','#789446'])[k%3];g.lineWidth=1.6;g.beginPath();g.moveTo(a,y+3);g.lineTo(a+d,y-h);g.stroke();if(k%3==1){g.strokeStyle='#683a22';g.lineWidth=3;g.beginPath();g.moveTo(a+d,y-h);g.lineTo(a+d,y-h+5);g.stroke()}}})}
// cabana de pesca: madeira, barco e varal ficam sempre por cima da água
const obra=(x,y,r,g,b)=>b<r+22&&r>g-5&&(y<-50?x>-68&&x<52&&y>-114:y<-28?x>-70&&x<99:y<26?x>(y>-6?-91:-70)&&x<113:y<50?x>-91&&x<64:y<62&&x>-72&&x<57);
function lago(c,nome){const [X,Y]=pos(c).map(Math.round),o=new Uint8ClampedArray(px(nome)),O0=nome!='oB1'?null:DAD['p_'+nome]||(DAD['p_'+nome]=dados(IMG[nome])),D=DAD['d_'+nome],L=DAD.lago,S=c.saida||[],UU=new Float32Array(W*H).fill(9),semG=new Uint8Array(W*H);
 if(S.length){const u=UU,M=new Float32Array(W*H),Cn=new Float32Array(W*H);
  for(let i=0;i<W*H;i++){if(HH[i]>.874)continue;const x=i%W,y=i/W|0,n=NZ[mundoI(x,y,X,Y)],wl=(D[i*4]-128)/168.6;let v=wl,mu=0,rio=0;for(const q of S){const e=C[q.d],al=PX[i]*e[0]+PZ[i]*e[1],pe=Math.abs(PX[i]*e[1]-PZ[i]*e[0]);if(al<.22)continue;const lar=q.canal?VAO+.077*ss(.66,.36,al):.2+.16*ss(.66,.36,al),wr=pe-lar+n*.012,k=.16*cl((.866-al)/.28)+1e-6,h=Math.max(k-Math.abs(v-wr),0)/k,nv=Math.min(v,wr)-h*h*k/4,m=ss(0,.012,v-nv)*ss(.34,.42,al);if(m>mu){mu=m;Cn[i]=q.canal?ss(.5,.62,al):0}if(q.canal){if(ss(.34,.42,al)>0)v=nv;else v=Math.min(v,wl)}else{const s=ss(.2,.56,al);v+=(nv-v)*s;rio=1}}u[i]=v;M[i]=ss(0,.02,wl-v)>0?Math.max(rio?0:mu,rio?Math.max(ss(0,.016,wl-v)*ss(-.1,-.02,wl),mu*ss(.3,.62,Math.max(...S.map(q=>PX[i]*C[q.d][0]+PZ[i]*C[q.d][1])))):ss(.22,.27,Math.max(...S.map(q=>PX[i]*C[q.d][0]+PZ[i]*C[q.d][1])))):0;if(nome=='oB1'&&obra((x-AX)/1.1,(y-AY)/1.1,O0[i*4],O0[i*4+1],O0[i*4+2]))M[i]=0;if((nome=='oB12'||nome.startsWith('mt_'))&&D[i*4+1]>128)M[i]=0;if(wl<0)M[i]*=1-ss(0,-.06,wl)*(1-ss(.25,.62,Math.max(...S.map(q=>PX[i]*C[q.d][0]+PZ[i]*C[q.d][1]))))}
  // a margem também precisa entrar na área nova
  for(let i=0;i<W*H;i++){if(!M[i]||HH[i]>.874)continue;const x=i%W,y=i/W|0,j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j],cn=Cn[i],k=ss(.085,.06,u[i]+.022*n+.01*r)*(1-cn)+ss(.095,.05,u[i]+.022*n+.012*r)*cn,mg=.95+.06*n+.08*r,te=.92+.1*n+.13*r,a=ss(.012,-.012,u[i]),up=u[Math.max(0,i-6*W)],lip=(cn>.4&&u[i]<.02&&(semG[i]=1),u[i]<0&&up>0&&HH[Math.max(0,i-6*W)]<=.874),v=.8+.45*rnd(Math.floor((X+x-AX)/3)),li=Math.exp(-(((u[i]+.045+.01*n)/.01)**2))*.4,br=1+.1*ss(-.1,-.01,u[i]);
   for(let m=0;m<3;m++){let q=o[i*4+m];q=q*(1-k)+([160,132,88][m]*mg*(1-cn)+[120,84,52][m]*te*cn)*k;let A=L[j*4+m]*br;A=A*(1-li)+[170,206,222][m]*li;q=q*(1-a)+A*a;if(lip)q=[92,66,44][m]*v;o[i*4+m]=o[i*4+m]*(1-M[i])+q*M[i]}}}
 // a franja de grama do lago não cobre a água do canal na divisa
 for(const q of S)if(q.canal){const e=C[q.d];for(let i=0;i<W*H;i++)if(HH[i]>.874&&PX[i]*e[0]+PZ[i]*e[1]>.8&&Math.abs(PX[i]*e[1]-PZ[i]*e[0])<VAO+.02&&i/W<AY)o[i*4+3]=0}
 grade(o,semG);return tela(o)}
function*secoG(c,mapa){const [X,Y]=pos(c).map(Math.round),o=new Uint8ClampedArray(px(FAM[c.t]+c.v)),N=viz(c.x,c.z).map(p=>mapa[K(...p)]);
 for(let i=0;i<W*H;i++){if(i%32832==32831)yield;if(HH[i]>.885||o[i*4+3]<100)continue;const x=i%W,y=i/W|0,j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j];for(let d=0;d<6;d++){const v=N[d];if(!v||v.t=='~'||v.t==c.t)continue;if(CHAO[v.t]&&RANK[v.t]>RANK[c.t])continue;const D=AP-(PX[i]*C[d][0]+PZ[i]*C[d][1]);if(D>.45)continue;const k=Math.max(ss(-.02,.02,.045+.12*n-D),ss(1.35,1.75,r+.5*n)*ss(.36,.04,D)*.9,ss(.03,.0,D));if(k<=0)continue;const T=CHAO[v.t]&&!(frio&&v.t=='X')?DAD[CHAO[v.t]]:relva();for(let m=0;m<3;m++)o[i*4+m]=o[i*4+m]*(1-k)+T[j*4+m]*k}}
 grade(o);return tela(o)}
// mar aberto: a textura do mundo recortada no hexágono, com a borda e a lateral por cima. Sai na hora, então não precisa ser guardado
let MR=null;
function preparaMar(){const f=n=>{const c=document.createElement('canvas');c.width=W/n;c.height=H/n;return c},forma=new Uint8ClampedArray(W*H*4),capa=new Uint8ClampedArray(W*H*4);
 for(let y=60;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,b=i*4,tp=HH[i]<.876,lad=!tp&&y>AY&&Math.abs(x-AX)<=162&&y<=AY+163-Math.abs(x-AX)*.436;if(!tp&&!lad)continue;forma[b+3]=255;const l=ss(.013,.006,Math.abs(AP-HH[i]-.002))*.4,d=tp?0:.45,a=1-(1-d)*(1-l);if(a){capa[b]=36*l/a;capa[b+1]=46*l/a;capa[b+2]=28*l/a;capa[b+3]=a*255}}
 const cv=f(1),mk=f(2),m2=f(2),g2=m2.getContext('2d');cv.width=W;mk.width=HW;m2.width=HW;g2.drawImage(tela(forma),0,0,HW,HH2);const topo=f(2);topo.width=HW;const gt=topo.getContext('2d'),dt=gt.createImageData(HW,HH2);for(let i=0;i<HW*HH2;i++)if((i/HW|0)*2<AY+121-Math.abs(i%HW*2-AX)*.44)dt.data[i*4+3]=255;gt.putImageData(dt,0,0);
 const tx=document.createElement('canvas');tx.width=tx.height=256;const q=tx.getContext('2d',{willReadFrequently:true});q.drawImage(IMG.t_mar,0,0,256,256);const d=q.getImageData(0,0,256,256),a=d.data;for(let i=0;i<a.length;i+=4){const w=a[i+2]>a[i]+38&&a[i+2]>a[i+1]*1.02&&a[i+2]>95;a[i]=a[i+2]=0;a[i+1]=w?255:0}q.putImageData(d,0,0);
 const g=cv.getContext('2d'),x=mk.getContext('2d');MR={cv,g,mk,x,m2,topo,forma:tela(forma),capa:tela(capa),pt:g.createPattern(IMG.t_mar,'repeat'),pm:x.createPattern(tx,'repeat')}}
function marJa(c){if(!MR)preparaMar();const[X,Y]=pos(c).map(Math.round),{cv,g,forma,capa,pt}=MR,a=X-AX,b=Y-AY;g.globalCompositeOperation='copy';g.fillStyle=pt;g.setTransform(1,0,0,1,-a,-b);g.fillRect(a,b,W,H);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-in';g.drawImage(forma,0,0);g.globalCompositeOperation='source-over';g.drawImage(capa,0,0);return cv}
function mascMar(c){if(!MR)preparaMar();const[X,Y]=pos(c).map(Math.round),{mk,x,m2,topo,pm}=MR,a=(X-AX)/2,b=(Y-AY)/2;x.globalCompositeOperation='copy';x.fillStyle=pm;x.setTransform(1,0,0,1,-a,-b);x.fillRect(a,b,HW,HH2);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-in';x.drawImage(topo,0,0);x.drawImage(m2,0,0);return mk}
// imagem pronta de um hexágono; h = estado salvo dele
// plantação: recém-plantada (p), crescendo (v) e, na colheita, o desenho de sempre; no frio, a neve cobre
export const faseImg=h=>{const o=h?.ob;return o?.id=='plantacao'&&(o.n||o.g)&&!frio?(o.g||0)<SAFRA.planta?'p':(o.g||0)<SAFRA.colhe?'v':'':''};
// terreno sendo plantado: mudas que crescem em 4 passos; no campo fértil, a terra aparece aos poucos
// plantio: cada muda nasce no pé de uma árvore do desenho final (pomar e floresta, 3 versões de cada): [x, y, árvore em arvores.webp]
// 0 macieira, 1 laranjeira, 2 pinheiro, 3 bétula, 4 carvalho; de trás para a frente
const PLA=new Map(),PES={O:[
 [[0,-71,0],[66,-51,0],[-66,-49,1],[-30,-26,1],[31,-26,1],[-112,-26,0],[112,-24,1],[68,2,1],[-74,6,1],[113,38,0],[-112,42,1],[66,65,1],[-66,66,0]],
 [[0,-73,0],[-62,-53,1],[67,-53,1],[30,-32,1],[117,-28,1],[-27,-27,1],[-113,-26,1],[-78,-2,1],[75,2,1],[113,38,0],[-113,40,1],[65,65,1],[-59,68,1]],
 [[0,-72,1],[-63,-52,1],[66,-52,1],[27,-32,1],[-28,-28,1],[-111,-26,0],[113,-24,1],[-75,4,1],[77,4,1],[114,38,0],[-113,40,1],[69,64,1],[-66,66,0]]],F:[
 [[-2,-65,2],[-70,-52,4],[73,-48,3],[33,-41,4],[-37,-35,2],[114,-32,2],[-117,-20,2],[-71,-10,4],[75,-4,4],[114,36,4],[-115,42,4],[76,60,3],[-77,61,2]],
 [[0,-58,4],[54,-54,2],[-74,-50,3],[27,-40,4],[-111,-34,4],[-39,-34,4],[117,-30,3],[82,-14,4],[-83,2,3],[113,36,4],[-118,40,2],[75,58,3],[-83,60,2]],
 [[0,-62,4],[49,-60,2],[-75,-54,4],[84,-45,4],[-28,-37,4],[23,-36,4],[-118,-30,2],[117,-22,3],[74,-4,4],[-78,0,4],[119,35,2],[-117,40,2],[-84,58,3],[82,58,4]]]};
export const plantio=h=>h?.obra?.id=='terra'&&!h.obra.g?h.obra.t+Math.min(3,h.obra.prog*4|0):'';
function plantando(c,h){const e=+plantio(h)[1],t=h.obra.t,q=[t,e,c.v,frio?1:0].join('_');if(PLA.has(q))return PLA.get(q);const v=document.createElement('canvas');v.width=W;v.height=H;const g=v.getContext('2d');g.drawImage(IM('planicie'+c.v),0,0);
 if(t=='G'){g.globalAlpha=.2+e*.2;g.drawImage(IM('fertil'+c.v),0,0)}else for(const[x,y,a]of PES[t][c.v-1]){const X=AX+x,Y=AY+y,z=e?[0,.42,.62,.82][e]:0;g.fillStyle=frio?'rgba(90,130,170,.3)':'rgba(30,40,10,.28)';g.beginPath();g.ellipse(X,Y-1,e?21*z:8,e?8*z:3.2,0,0,7);g.fill();
  // no começo, uma mudinha; depois, a própria árvore do terreno, crescendo
  if(e)g.drawImage(IMG.arvores,a*64,frio?92:0,64,92,X-32*z,Y-86*z,64*z,92*z);else g.drawImage(IMG.icones,POS.muda[0]*128,POS.muda[1]*128,128,128,X-14,Y-26,28,28)}PLA.set(q,v);return v}
export const imagem=(c,h,mapa)=>drena(imagemG(c,h,mapa));
// c.vs muda quando o desenho guardado deixa de valer: uma conta começada antes disso não é guardada
function*imagemG(c,h,mapa){if(c.t=='P'&&plantio(h))return plantando(c,h);const mt='RK~L'.includes(c.t)?null:nomeMt(c,h);if(mt)return/^m[td]_fazenda/.test(mt)?yield*fazendaG(c,h,mt):IM(mt);const fs=faseImg(h);if(h?.canal!=null&&h.ob?.id=='plantacao'){const n=nomeDe(c,h);return yield*comCanalG(c,frio?IM(n):IMG[n+fs],h.canal,false,[n=='irr0b'?'b':'a',fs,frio?'n':'',h.canal,c.x,c.z].join('_'))}if(fs&&c.t=='G')return IMG[nomeDe(c,h)+fs];const ob=h&&h.ob;
 if(c.t=='~')return marJa(c);const q=cp(),vs=c.vs;
 if(c.t=='R'||c.t=='K'){if(c[q])return c[q];const r=yield*aguaG(c);if(c.vs==vs)c[q]=r;return r}
 if(c.t=='L'){const n=ob?nomeMt(c,h)||(ob.nv>=2?'oB12':'oB1'):'lago'+c.v;if(c[q+'N']!=n||!c[q]){c[q+'N']=n;c[q]=lago(c,n)}return c[q]}
 if(CHAO[c.t]){if(c[q])return c[q];const r=yield*secoG(c,mapa);if(c.vs==vs)c[q]=r;return r}
 if(c.t=='A')return IM(nomeDe(c,h));if(c.t=='C'||(ob&&NIVEL[ob.id])||(ob&&ob.nv>=2&&IMG[nomeDe(c,h)]))return IM(nomeDe(c,h));
 if(ob){if(ob.id=='casa')return IM('casa'+c.v);if(ob.id=='plantacao')return h.canal!=null?IM('irr0'):IM('ic3');if(ob.id=='mina')return IM(c.t=='V'?'ocaverna':'omontanha');return IM(OB_IMG[ob.id]||FAM[c.t]+c.v)}
 return IM(FAM[c.t]+c.v)}
const NIVEL={linhal:['linho1','linho2'],moinho:['mo1','mv1','mv2'],padaria:['pad1','pad2'],adega:['ade1','ade2'],churrasqueira:['chu1','chu2'],poco:['poco1','poco2']};
export function nomeDe(c,h){const ob=h?.ob;if(ob&&c.t=='R')return'rio';if(c.t=='K'||c.t=='~')return'costa';const mt=nomeMt(c,h);if(mt)return mt;if(ob&&NIVEL[ob.id])return NIVEL[ob.id][Math.min(ob.nv,NIVEL[ob.id].length)-1];if(c.t=='A')return ob?.nv>1?'camp2':'camp';if(c.t=='C')return ob?ob.nv>=2?'oA32':'oA3s':'caca'+c.v+'s';if(!ob)return FAM[c.t]+c.v;const n2=ob.nv>=2&&{casa:'casan2',armazem:'armazem2',curandeiro:'curandeiro2',coleta:'oA22',pesca:'oB12',lenhador:'oA12',pedreira:'oB22',argila:'obarreiro2',pantano:'opantano2',mina:c.t=='V'?'ocaverna2':'omontanha2',plantacao:h.canal!=null?'irr0b':'ic32'}[ob.id];if(n2)return n2;if(ob.id=='casa')return'casa'+c.v;if(ob.id=='plantacao')return h.canal!=null?'irr0':'ic3';if(ob.id=='mina')return c.t=='V'?'ocaverna':'omontanha';return OB_IMG[ob.id]||FAM[c.t]+c.v}
export const OB_IMG={};
// o contrário: a plantação foi destruída e o canal dela some do rio ou do lago
export function tirarCanal(mapa,c,d){const n=mapa[K(...viz(c.x,c.z)[d])],op=(d+3)%6;if(!n)return;if(n.t=='L')n.saida=(n.saida||[]).filter(q=>!(q.canal&&q.d==op));else if(n.t=='R'){n.lig=n.lig.filter(l=>!(l.canal&&l.b==op));preparar(n)}n.img=n.im1=null;n.vs=(n.vs||0)+1}
export function aplicarCanal(mapa,c,d){const n=mapa[K(...viz(c.x,c.z)[d])],op=(d+3)%6;if(!n)return;if(n.t=='L'){(n.saida??=[]).push({d:op,canal:true})}else if(n.t=='R'){n.lig.push({a:n.rioDe,b:op,ra:.11,rb:VAO,canal:true});preparar(n)}n.img=n.im1=null;n.vs=(n.vs||0)+1}
// ---------- máscaras do movimento (metade do tamanho): R folhas, G água, B fogo ----------
const HW=171,HH2=197;
const vazia=()=>{const c=document.createElement('canvas');c.width=HW;c.height=HH2;return c};
function mascDe(c,h,img){if(c.t=='~')return mascMar(c);const agua='~RKL'.includes(c.t);
 if(agua){if(c.mkDe==img)return c.mk;const v=vazia(),x=v.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,HW,HH2);const d=x.getImageData(0,0,HW,HH2),a=d.data;for(let i=0;i<a.length;i+=4){const r=a[i],g=a[i+1],b=a[i+2],y=(i>>2)/HW|0,xx=(i>>2)%HW,topo=y*2<AY+121-Math.abs(xx*2-AX)*.44;const w=topo&&b>r+38&&b>g*1.02&&b>95?255:0,f=topo&&!w&&r<g*.82&&b<g*.8&&g>50&&g<135?200:0;a[i]=f;a[i+1]=w;a[i+2]=0}x.putImageData(d,0,0);c.mkDe=img;return c.mk=v}
 const nb=nomeDe(c,h);if(/^m[td]_/.test(nb)||nb=='camp2')return mascMt(nb,img);const seco=faseImg(h)=='p',n=nb+(seco?'p':''),k=MKN.indexOf(nb);if(MK[n])return MK[n];const v=vazia(),x=v.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,HW,HH2);const d=x.getImageData(0,0,HW,HH2),a=d.data;let q=null;if(k>=0){const u=vazia().getContext('2d',{willReadFrequently:true});u.drawImage(IMG.mascaras,k%8*HW,(k/8|0)*HH2,HW,HH2,0,0,HW,HH2);q=u.getImageData(0,0,HW,HH2).data}
 const fo=[];for(let i=0;i<a.length;i+=4){a[i]=q&&!seco?q[i]:0;a[i+1]=q?q[i+1]:0;a[i+2]=q?q[i+2]:0;if(a[i+2]>200)fo.push([(i>>2)%HW*2-AX,((i>>2)/HW|0)*2-AY])}x.putImageData(d,0,0);
 const L=[];for(const p of fo){let g=L.find(g=>Math.hypot(g.x/g.n-p[0],g.y/g.n-p[1])<24);if(!g)L.push(g={x:0,y:0,n:0});g.x+=p[0];g.y+=p[1];g.n++}v.fogo=L.filter(g=>g.n>3).map(g=>[g.x/g.n,g.y/g.n,Math.min(1,.45+g.n/90)]);return MK[n]=v}
// metais: folhas e água seguem a cor do desenho dentro da máscara antiga do mesmo terreno; o fogo vem da lista FOGO
const MKV={mt_coleta:'oA22',mt_caca:'oA32',mt_serraria:'oA12',mt_pantano:'opantano2'};
function mascMt(nb,img){if(MK[nb])return MK[nb];const v=vazia(),x=v.getContext('2d',{willReadFrequently:true}),k=MKN.indexOf(MKV[nb.replace(/2$/,'')]);
 if(k>=0){x.drawImage(IMG[nb],0,0,HW,HH2);const d=x.getImageData(0,0,HW,HH2),a=d.data,u=vazia().getContext('2d',{willReadFrequently:true});u.drawImage(IMG.mascaras,k%8*HW,(k/8|0)*HH2,HW,HH2,0,0,HW,HH2);const q=u.getImageData(0,0,HW,HH2).data;for(let i=0;i<a.length;i+=4){const verde=a[i+1]>a[i]*1.12&&a[i+1]>a[i+2]*1.15,agua=a[i+2]>a[i]+4||a[i+1]>a[i]+8;a[i]=verde?q[i]:0;a[i+1]=agua?q[i+1]:0;a[i+2]=0;a[i+3]=255}x.putImageData(d,0,0)}
 const F=FOGO[nb.replace('mt_','')]||[];for(const[fx,fy,e]of F){const X=(fx+AX)/2,Y=(fy+AY)/2,R=10*e,g=x.createRadialGradient(X,Y,1,X,Y,R);g.addColorStop(0,'rgb(0 0 255)');g.addColorStop(1,'rgb(0 0 255/0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R)}
 v.fogo=F;return MK[nb]=v}
export const fogos=(c,h)=>'~RKL'.includes(c.t)?[]:MK[nomeDe(c,h)]?.fogo||[];
// melhor lugar do moinho de água na margem: casa em terra firme, roda dentro do rio
export function margem(c){if(c.lm)return c.lm;const W1=(x,y)=>{const Z=Math.sign(y)*zDe(Math.abs(y)),X=x/MX2*AP;return[campo(c,X,Z)[0],hexd(X,Z)]};let m=null;
 for(let y=-72;y<=86;y+=4)for(let x=-92;x<=92;x+=4)for(const f of[1,-1]){let t=1e9,g=1e9,b=0;for(const[a,d]of[[-46,-12],[-26,6],[0,14],[26,2],[40,-14],[0,-22],[0,0]]){const[w,h]=W1(x+a*f,y+d);t=Math.min(t,w);b=Math.max(b,h)}for(const[a,d]of[[52,20],[66,10],[40,28]]){const[w,h]=W1(x+a*f,y+d);g=Math.min(g,-w);b=Math.max(b,h)}if(b>.8)continue;const n=Math.min(t-.05,g+.03,.09)-Math.abs(x)*.0001+(f>0?.004:0);if(!m||n>m.n)m={x,y,f,n}}
 m=m||{x:0,y:0,f:1,n:-1};const ok=(x,y)=>{const[w,h]=W1(x,y);return w>.05&&h<.86};m.p=[];
 for(const[a,b,a2,b2]of[[-58,26,-10,34],[-66,30,-20,44],[-90,20,-52,40],[-70,2,-62,40],[-104,0,-66,14],[-30,44,-70,50],[-100,34,-60,60],[-110,-14,-70,-4],[-90,-20,-74,20],[-20,58,-60,66],[-50,-34,-100,-20],[0,-40,-50,-44]]){if(m.p.length>3)break;const q=[m.x+a*m.f,m.y+b,m.x+a2*m.f,m.y+b2],O=(x,y)=>{const u=(x-m.x)*m.f,v=y-m.y;return u>-50&&u<44&&v<14&&v>-26};if([0,.25,.5,.75,1].every(t=>{const X=q[0]+(q[2]-q[0])*t,Y=q[1]+(q[3]-q[1])*t;return ok(X,Y)&&!O(X,Y)})&&m.p.every(r=>Math.hypot(r[0]-q[0],r[1]-q[1])>13))m.p.push(q)}
 // margem apertada: qualquer pedacinho de terra ligado à casa serve
 if(m.p.length<2){const L=[];for(let y=-98;y<=110;y+=8)for(let x=-120;x<=120;x+=8){const u=(x-m.x)*m.f,v=y-m.y;if(u>-52&&u<62&&v<16&&v>-60)continue;if(ok(x,y)&&ok(x+16,y+4)&&[.3,.5,.7,.85].every(t=>W1(m.x-10*m.f+(x-m.x+10*m.f)*t,m.y+(y-m.y)*t)[0]>.02))L.push([Math.hypot(x-m.x,y-m.y),x,y])}L.sort((a,b)=>a[0]-b[0]);for(const[,x,y]of L){if(m.p.length>2)break;if(m.p.every(r=>Math.hypot(r[0]-x,r[1]-y)>24&&Math.hypot(r[2]-x,r[3]-y)>24))m.p.push([x,y,x+16,y+4])}}return c.lm=m}
// ---------- oficinas: as contas pesadas vão para outros núcleos; sem elas, o jogo calcula aqui mesmo, aos poucos ----------
let OFI=null,filaO=[],nO=0;const PED=new Map(),dadosDe=k=>k=='NZ'?NZ:k=='RAL'?RAL:DAD[k];
export function abreOficinas(){if(OFI||typeof Worker=='undefined'||typeof OffscreenCanvas=='undefined')return;const n=Math.max(1,Math.min(4,Math.floor((navigator.hardwareConcurrency||2)/2)));OFI=[];
 try{for(let i=0;i<n;i++){const w=new Worker(new URL('./oficina.js',import.meta.url),{type:'module'}),o={w,n:0,tem:new Set()};w.onmessage=e=>e.data.morta?fechaOficinas():volta(o,e.data);w.onerror=fechaOficinas;OFI.push(o);manda(o,[...TEX,'NZ','RAL'])}}catch(e){fechaOficinas()}}
function fechaOficinas(){if(!OFI)return;OFI.forEach(o=>o.w.terminate());OFI=null;for(const j of PED.values())j.c['p'+j.q]=null;PED.clear();filaO=[]}
function manda(o,L){const F=L.filter(k=>!o.tem.has(k)&&dadosDe(k));if(F.length){F.forEach(k=>o.tem.add(k));o.w.postMessage({tipo:'dados',L:F.map(k=>[k,dadosDe(k)])})}}
function distribui(){if(!OFI)return;for(;;){const o=OFI.reduce((a,b)=>b.n<a.n?b:a);if(o.n>1||!filaO.length)return;const j=filaO.shift();manda(o,j.usa);o.n++;o.w.postMessage(j.msg)}}
function volta(o,r){o.n--;const j=PED.get(r.id);PED.delete(r.id);if(j){const{c,q,vs,n}=j;c['p'+q]=null;if(r.erro){console.warn(r.erro);fechaOficinas();return}
  if(c.vs==vs&&(!c[q]||n&&c[q+'N']!=n)){c[q]=r.im;if(n)c[q+'N']=n;if(r.mk){c.mk=r.mk;c.mkDe=r.im}usa(c)}else fecha(r.im)}distribui()}
const fecha=i=>i?.close?.(),nomeLago=(c,h)=>h?.ob?nomeMt(c,h)||(h.ob.nv>=2?'oB12':'oB1'):'lago'+c.v;
// pede o desenho pesado de um hexágono; devolve true enquanto ele não chega
function espera(c,h,mapa,fri){if(!OFI||!c||!('RKL'.includes(c.t)||CHAO[c.t]))return false;const q=fri?'im1':'img',n=c.t=='L'?nomeLago(c,h):null;if(c[q]&&(!n||c[q+'N']==n))return false;if(c['p'+q])return true;
 if(CHAO[c.t]&&nomeMt(c,h))return false;
 const z=fri?'n_':'p_',us=[],P=k=>{frio=fri;px(k);frio=0;us.push(z+k)};if(c.t=='R'||c.t=='K'){P('base'+c.v);if(c.t=='K')P('basek')}else if(CHAO[c.t])P(FAM[c.t]+c.v);else if(n){P(n);us.push('d_'+n);if(n=='oB1'){DAD.p_oB1??=dados(IMG.oB1);us.push('p_oB1')}}if(fri)us.push('neve');
 const id=++nO,m={};for(const k of['x','z','t','v','r','mar','lig','seg','pol','saida','rioDe','ox','oz'])if(c[k]!==undefined)m[k]=c[k];
 const j={c,q,n,vs:c.vs,usa:us,msg:{id,c:m,n,fri,viz:CHAO[c.t]?viz(c.x,c.z).map(p=>mapa[K(...p)]?.t):null}};c['p'+q]=j;PED.set(id,j);filaO.push(j);distribui();return true}
// o que ainda não foi para uma oficina sai da fila quando a câmera muda de lugar
function limpaFila(){for(const j of filaO){j.c['p'+j.q]=null;PED.delete(j.msg.id)}filaO=[]}
export function recebe(L){for(const[k,v]of L)if(k=='NZ')NZ=v;else if(k=='RAL')RAL=v;else DAD[k]=v}
export function calcula({id,c,n,fri,viz:V}){frio=fri;let im;if(n)im=lago(c,n);else if(V){const m={};viz(c.x,c.z).forEach((p,i)=>{if(V[i])m[K(...p)]={t:V[i]}});im=drena(secoG(c,m))}else im=drena(aguaG(c));frio=0;
 const mk=!fri&&'~RKL'.includes(c.t)?mascDe(c,null,im).transferToImageBitmap():null;return{id,im:im.transferToImageBitmap(),mk}}
// só o pedaço em volta da câmera é montado. São duas telas: a que aparece e a que está sendo montada, aos poucos, por trás
let fr=null,tr=null,mt=null;
export let EW=4096,EH=3072;
// o pedaço montado cobre a tela no menor zoom da vila, com folga para arrastar; devolve true se mudou de tamanho
export function janela(w,h,z){const a=Math.max(3072,Math.ceil((w/z+1000)/256)*256),b=Math.max(2560,Math.ceil((h/z+700)/256)*256);if(a==EW&&b==EH)return false;EW=a;EH=b;fr=tr=mt=null;return true}
export const org={x:0,y:0};let vis=[];export const celas=()=>vis;
const nova=()=>{const T={est:document.createElement('canvas'),mkc:document.createElement('canvas')};T.est.width=EW;T.est.height=EH;T.mkc.width=EW/2;T.mkc.height=EH/2;T.ec=T.est.getContext('2d');T.mx=T.mkc.getContext('2d');return T};
function*noFrio(g){for(;;){frio=1;let r;try{r=g.next()}finally{frio=0}if(r.done)return r.value;yield}}
// desenhos calculados que ficam guardados: os usados há mais tempo saem primeiro
let vez=0,GUA=new Set(),deMapa=null;const usa=c=>{if(c.img||c.im1){c.uso=++vez;GUA.add(c)}},larga=c=>{fecha(c.img);fecha(c.im1);fecha(c.mk);c.img=c.im1=c.mk=c.mkDe=null;GUA.delete(c)};
function poda(){const V=new Set(vis);const L=[...GUA].filter(c=>!V.has(c)).sort((a,b)=>b.uso-a.uso);for(const c of L.slice(260))larga(c);if(!neveK)for(const c of GUA)if(c.im1){fecha(c.im1);c.im1=null}}
function trocaMapa(mapa){if(deMapa!=mapa){deMapa=mapa;limpaFila();GUA=new Set();mt=fundo=null}}
function*montaG(mapa,hex,m){const{T,nk,x:ox,y:oy}=m,V=[],R=[],den=(X,Y)=>X>ox-176&&X<ox+EW+176&&Y>oy-176&&Y<oy+EH+240;
 const z0=Math.floor((oy-225)/RH)+CEN[1]-RAIO-2,x0=Math.floor((ox-10)/CW)+CEN[0]-RAIO-2;
 for(let z=z0;z<=z0+EH/RH+5;z++)for(let x=x0;x<=x0+EW/CW+4;x++){const c=mapa[K(x,z)];if(!c)continue;const[X,Y]=pos(c);if(!den(X,Y))continue;V.push(c);if(hex[K(x,z)]?.rev)R.push(c)}
 const P=R.filter(c=>c.t!='~');
 // primeiro os cálculos, depois a pintura
 if(!m.ja){const cx=ox+EW/2,cy=oy+EH/2,D=c=>{const[X,Y]=pos(c);return Math.hypot(X-cx,Y-cy)};for(const c of[...P].sort((a,b)=>D(a)-D(b))){const h=hex[K(c.x,c.z)];if(!plantio(h)){espera(c,h,mapa,0);if(nk)espera(c,h,mapa,1)}}yield}
 for(const c of P){const h=hex[K(c.x,c.z)];if(!m.ja&&!plantio(h))while(espera(c,h,mapa,0)||nk&&espera(c,h,mapa,1))yield'espera';const im=yield*imagemG(c,h,mapa);if(nk)yield*noFrio(imagemG(c,h,mapa));mascDe(c,h,im);usa(c);yield}
 T.ec.clearRect(0,0,EW,EH);T.mx.clearRect(0,0,EW/2,EH/2);yield;
 for(const c of R){const h=hex[K(c.x,c.z)],[X,Y]=pos(c),px=Math.round(X)-AX-ox,py=Math.round(Y)-AY-oy,im=yield*imagemG(c,h,mapa),nv=nk?yield*noFrio(imagemG(c,h,mapa)):null,{ec,mx}=T;
  if(nk<1)ec.drawImage(im,px,py);if(nk){ec.globalAlpha=nk;ec.drawImage(nv,px,py);ec.globalAlpha=1}mx.drawImage(mascDe(c,h,im),px/2,py/2);yield}
 m.vis=V;return m}
function comeca(mapa,hex,nk,cx,cy){const m={mapa,T:tr||(tr=nova()),nk:nevePronta?nk:0,x:cx==null?org.x:Math.round((cx-EW/2)/2)*2,y:cx==null?org.y:Math.round((cy-EH/2)/2)*2};m.g=montaG(mapa,hex,m);return m}
function mostra(m){tr=fr;fr=m.T;org.x=m.x;org.y=m.y;vis=m.vis;neveK=m.nk;fr.nk=m.nk;mt=null;poda();return fr.est}
export const mascara=(T=fr)=>T.mkc;
// de uma vez só: ao abrir a partida
export function redesenhar(mapa,hex,neve=0,cx=null,cy){trocaMapa(mapa);const m=comeca(mapa,hex,neve,cx,cy);m.ja=true;return mostra(drena(m.g))}
// aos poucos: pede um pedaço novo e, a cada quadro, avanca trabalha alguns ms; quando fica pronto, devolve as telas e o jogo chama troca
export const montando=()=>mt,neveMontada=()=>fr?.nk;
export function pede(mapa,hex,nk,cx,cy){trocaMapa(mapa);limpaFila();mt=comeca(mapa,hex,nk,cx,cy)}
export function avanca(ms){if(!mt)return null;if(mt.pronto)return mt.T;const t=performance.now();do{const r=mt.g.next();if(r.done){mt.pronto=true;return mt.T}if(r.value)return null}while(performance.now()-t<ms);return null}
export const troca=()=>mostra(mt);
// miniatura do mundo todo, para a visão da região: cada hexágono é pintado uma vez e guardado pequeno
export const ME=.2,MX0=pos({x:CEN[0]-MUNDO-1,z:CEN[1]-MUNDO})[0]-180,MY0=pos({x:0,z:CEN[1]-MUNDO})[1]-245,MW=Math.ceil((2*MUNDO+3)*CW*ME),MH=Math.ceil(((2*MUNDO+1)*RH+400)*ME);
let mini=null,mc,fundo=null,tMini=0,novos=0;const PQ=new Map();
const chaveP=(c,h,nv)=>nv+nomeDe(c,h)+(h.ob?.op=='algodao'?'a':'')+plantio(h)+(c.t=='G'?faseImg(h):'')+(h.canal??'')+(c.saida?.length||'')+(c.lig.length||'')+(h.ob?.nv||'')+(c.vs||'');
function*miniG(mapa,hex){const nv=neveK>=.5?1:0,L=[];for(const k in hex){const h=hex[k];if(!h.rev)continue;const c=mapa[k],q=PQ.get(k);if(q&&q.c==c&&q.s==chaveP(c,h,nv))continue;L.push(k)}
 for(let i=0;i<L.length;i++){const k=L[i],h=hex[k],c=mapa[k];if(!h?.rev)continue;for(const x of L.slice(i,i+12))espera(mapa[x],hex[x],mapa,nv);while(espera(c,h,mapa,nv))yield'espera';const s=chaveP(c,h,nv),im=nv?yield*noFrio(imagemG(c,h,mapa)):yield*imagemG(c,h,mapa),q=PQ.get(k),cv=q?.cv||document.createElement('canvas');cv.width=Math.ceil(W*ME)+1;cv.height=Math.ceil(H*ME)+1;const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(im,0,0,W*ME,H*ME);PQ.set(k,{s,c,cv});novos++;usa(c);yield}}
export function miniatura(mapa,hex,ms=7){trocaMapa(mapa);if(!mini){mini=document.createElement('canvas');mini.width=MW;mini.height=MH;mc=mini.getContext('2d');mini.n=-1}
 const t0=performance.now();let fim=false;fundo??=miniG(mapa,hex);do{const r=fundo.next();if(r.done){fundo=null;fim=true;break}if(r.value)break}while(performance.now()-t0<ms);
 if(fim){poda();mini.mapa=mapa}
 if((novos||mini.n!=PQ.size)&&(fim||t0-tMini>400)){tMini=t0;novos=0;mini.n=PQ.size;mc.clearRect(0,0,MW,MH);[...PQ.entries()].filter(([k,q])=>q.c==mapa[k]&&hex[k]?.rev).sort((a,b)=>a[1].c.z-b[1].c.z||a[1].c.x-b[1].c.x).forEach(([,q])=>{const[X,Y]=pos(q.c);mc.drawImage(q.cv,(X-AX-MX0)*ME,(Y-AY-MY0)*ME)})}
 mini.falta=!fim;return mini}
// o que já existe da miniatura, para aparecer por baixo enquanto um pedaço novo não fica pronto
export const reserva=mapa=>mini&&deMapa==mapa?mini:null;
// cor média de cada terreno, para o globo
export const COR={P:[139,155,63],A:[150,140,70],F:[76,107,44],O:[120,143,51],G:[160,140,66],C:[146,158,72],Q:[135,137,138],B:[176,96,62],M:[165,172,178],V:[120,122,118],X:[74,62,66],S:[84,106,72],U:[166,160,130],E:[197,102,58],D:[220,183,104],K:[222,205,150],L:[70,140,175],R:[80,145,175],'~':[43,108,145]};
export const NEVADO=new Set('PAFOGCQBMVSUK');
export const HX=[[0,-MY2],[MX2,-MY1],[MX2,MY1],[0,MY2],[-MX2,MY1],[-MX2,-MY1]];
export function achar(mapa,x,y){const zz=Math.round((y-225)/RH)+CEN[1]-RAIO;for(let z=zz-1;z<=zz+1;z++){const xx=Math.round((x-10)/CW-.55-(z&1)/2)+CEN[0]-RAIO;for(let i=xx-1;i<=xx+1;i++){const c=mapa[K(i,z)];if(!c)continue;const [X,Y]=pos(c),p=y-Y,a=Math.abs(p);if(Math.abs(x-X)>MX2+1||a>MY2+1)continue;const Z=Math.sign(p)*zDe(a);if(hexd((x-X)/MX2*AP,Z)<AP)return c}}return null}
// até onde o desenho sobe (ponto mais alto, a partir do centro) e se um ponto do mapa cai em cima dele
const ALT=new WeakMap(),lamina=(c,h,mapa)=>{const im=imagem(c,h,mapa);let q=ALT.get(im);if(!q){const cv=document.createElement('canvas');cv.width=W/2;cv.height=H/2;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W/2,H/2);const a=x.getImageData(0,0,W/2,H/2).data;let t=H/2;for(let y=0;y<H/2&&t==H/2;y++){let n=0;for(let i=W*.12|0;i<W*.38;i++)if(a[(y*W/2+i)*4+3]>150)n++;if(n>2)t=y}q={a,t:t*2-AY};ALT.set(im,q)}return q};
export const topo=(c,h,mapa)=>c.t=='K'?-90:c.t=='R'?-80:Math.max(-AY+4,lamina(c,h,mapa).t);
export function tocaDesenho(c,h,mapa,x,y){if('KR~'.includes(c.t))return false;const[X,Y]=pos(c),i=(x-X+AX)/2|0,j=(y-Y+AY)/2|0;return i>=0&&j>=0&&i<W/2&&j<H/2&&lamina(c,h,mapa).a[(j*W/2+i)*4+3]>150}
export const img=k=>(neveK>=.5&&NEV[k])||IMG[k];
