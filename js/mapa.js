// Desenho do mapa: monta cada hexágono uma vez e guarda pronto.
import {C,AP,K,viz,hexd,campo,ss,cl,anel,RAIO,CEN,preparar} from './motor.js';
export const W=311,H=357,AX=155,AY=205,CW=292,RH=167.5,LX=13.6*CW,LY=2420;
export const pos=c=>[CW*(c.x-CEN[0]+RAIO+.55+(c.z&1)/2)+10,225+RH*(c.z-CEN[1]+RAIO)];
const IMG={},DAD={};let NZ,RAL;
const TILES=['planicie','floresta','pomar','fertil','caca','pedreira','barreiro','montanha','caverna','pantano','ruinas','vulcao','deserto','duna','base','casa','lago'].flatMap(n=>[1,2,3].map(i=>n+i)).concat(['oA1','oA2','oA3','oB1','oB2','oC1','oC2','ic3','irr1','irr2','irr3','irr4','irr5','irr6','camp','obarreiro','opantano','omontanha','ocaverna','basek','cemiterio','monumento','lobos1','lobos2','lobos3','lobos4','bat1_nada','bat4_nada','bat4_machado','bat4_lanca','bat4_arco']);
const TEX=['grama','laranja','duna','cinza','areia','raso','lago','mar'];
const carrega=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>no(Error('imagem '+src));i.src=src});
const dados=i=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0);return x.getImageData(0,0,i.width,i.height).data};
export async function carregar(prog){let n=0;const L=[...TILES.map(t=>[t,t+'.webp']),...TEX.map(t=>['t_'+t,'t_'+t+'.webp']),...['lago1','lago2','lago3','oB1'].map(t=>['d_'+t,t+'_d.png']),['ruido','ruido.png'],['icones','icones.png']];
 await Promise.all(L.map(async([k,f])=>{IMG[k]=await carrega('assets/'+f);prog&&prog(++n/L.length)}));
 for(const t of TEX)DAD[t]=dados(IMG['t_'+t]);for(const t of['lago1','lago2','lago3','oB1'])DAD['d_'+t]=dados(IMG['d_'+t]);
 const r=dados(IMG.ruido);NZ=new Float32Array(262144);RAL=new Float32Array(262144);for(let i=0;i<262144;i++){NZ[i]=(r[i*4]-128)/32;RAL[i]=(r[i*4+1]-128)/32}}
const px=k=>DAD['p_'+k]||(DAD['p_'+k]=dados(IMG[k]));
const FAM={P:'planicie',A:'planicie',F:'floresta',O:'pomar',G:'fertil',C:'caca',Q:'pedreira',B:'barreiro',M:'montanha',V:'caverna',S:'pantano',U:'ruinas',X:'vulcao',E:'deserto',D:'duna'};
const CHAO={X:'cinza',D:'duna',E:'laranja'},RANK={X:0,D:1,E:2};
const rnd=n=>{const v=Math.sin(n*12.9898)*43758.5453;return Math.abs(v)%1};
// coordenadas do topo
const PX=new Float32Array(W*H),PZ=new Float32Array(W*H),HH=new Float32Array(W*H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=y-AY,a=Math.abs(p);PX[i]=(x-AX)/146*AP;PZ[i]=Math.sign(p)*(a<=52?a/52*.5:.5+(a-52)/64*.5);HH[i]=hexd(PX[i],PZ[i])}
const mundoI=(x,y,X,Y)=>((((Y+y-AY)%512+512)%512|0)*512+(((X+x-AX)%512+512)%512|0));
function tela(d){const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').putImageData(new ImageData(d,W,H),0,0);return c}
function grade(o){for(let i=0;i<W*H;i++){const l=ss(.013,.006,Math.abs(AP-HH[i]-.002))*.4;if(l&&o[i*4+3]>150){o[i*4]+=(36-o[i*4])*l;o[i*4+1]+=(46-o[i*4+1])*l;o[i*4+2]+=(28-o[i*4+2])*l}}}
function agua(c){const [X,Y]=pos(c).map(Math.round),kk=c.t=='K',base=px('base'+c.v),b2=kk?px('basek'):base,o=new Uint8ClampedArray(b2),w=new Float32Array(W*H).fill(9),s=new Float32Array(W*H).fill(9),wr=new Float32Array(W*H).fill(9),lim=.874,temC=c.lig.some(l=>l.canal);
 for(let i=0;i<W*H;i++)if(HH[i]<.93){const r=campo(c,PX[i],PZ[i]);w[i]=r[0];s[i]=r[1];if(temC)wr[i]=campo(c,PX[i],PZ[i],true)[0]}
 const L=DAD.lago,RS=DAD.raso,MR=DAD.mar,AR=DAD.areia,GR=DAD.grama,q=[0,0,0];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,h=HH[i];if(h>=lim)continue;const j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j],wi=w[i],si=s[i],WX=X+x-AX,WY=Y+y-AY,t=j*4,b=i*4;let fz=1,up=y>5?w[i-6*W]:9,lip;
  {const va=base[b+3]<215||h>.835;for(let k=0;k<3;k++)q[k]=va?GR[t+k]:base[b+k]}
  if(kk){const e=ss(.10,.02,AP-h),lm=.80+.10*n;let k=ss(.02,-.02,si-lm);k=Math.max(k,ss(1.2,1.6,r+.4*n)*ss(1.12,.82,si)*.9);k*=1-ss(1.35,1.7,-r)*ss(.6,.8,si)*.95;const sc=ss(.16,0,Math.abs(si-lm))*.3,um=1-ss(.62,.8,si)*.14,SE=[172,158,96];
   for(let m=0;m<3;m++){let g=q[m]*(1-e)+GR[t+m]*e;g=g*(1-sc)+SE[m]*sc;q[m]=g*(1-k)+AR[t+m]*um*k}
   fz=ss(.72,.98,si);const kd=ss(.16,0,wi)*(1-fz)*.38,kb=ss(.075,.055,wi)*fz,mg=.95+.06*n+.08*r,D=[166,132,88],B=[160,132,88];for(let m=0;m<3;m++){q[m]=q[m]*(1-kd)+D[m]*kd;q[m]=q[m]*(1-kb)+B[m]*mg*kb}
   lip=wi<0&&up>0&&fz>.5+.25*Math.sin(WX*.4)}
  else{const cn=temC?ss(.03,.13,wr[i]-wi+.02*n):0,kr=ss(.085,.06,wi+.022*n+.01*r),kt=ss(.125,.07,wi+.022*n+.012*r),k=kr*(1-cn)+kt*cn,mg=.95+.06*n+.08*r,te=.92+.10*n+.13*r,B=[160,132,88],E=[120,84,52];for(let m=0;m<3;m++)q[m]=q[m]*(1-k)+(B[m]*mg*(1-cn)+E[m]*te*cn)*k;lip=wi<0&&up>0}
  const a=ss(.012,-.012,wi);
  if(a>0){const mar=ss(.95,.5,si),fu=ss(.24,.1,si),br=1+.1*ss(-.1,-.01,wi),li=Math.exp(-(((wi+.045+.01*n)/.01)**2))*.4*(1-mar),LI=[170,206,222];for(let m=0;m<3;m++){let A=L[t+m]*(1-mar)+RS[t+m]*mar;A=(A*(1-fu)+MR[t+m]*fu)*br;A=A*(1-li)+LI[m]*li;q[m]=q[m]*(1-a)+A*a}
   if(mar>0){const fo=Math.min(1,(Math.exp(-(((wi+.03+.012*Math.sin(WX*.35+WY*.2))/.016)**2))*.95+Math.exp(-(((wi+.15+.02*Math.sin(WX*.21))/.01)**2))*.45)*mar);for(let m=0;m<3;m++)q[m]+=([246,250,248][m]-q[m])*fo}}
  if(lip){const v=.8+.45*rnd(Math.floor(WX/3));q[0]=92*v;q[1]=66*v;q[2]=44*v}
  o[b]=q[0];o[b+1]=q[1];o[b+2]=q[2];o[b+3]=255}
 grade(o);const cv=tela(o);if(c.t=='R')enfeites(cv,c,w);return cv}
function enfeites(cv,c,w){const g=cv.getContext('2d'),P=[];let n=c.x*31+c.z*57;const R=()=>rnd(++n*1.7);
 for(let t=0;t<900&&P.length<5;t++){const x=20+R()*(W-40)|0,y=AY-100+R()*200|0,i=y*W+x;if(w[i]>.01&&w[i]<.06&&HH[i]<.74&&P.every(p=>(p[0]-x)**2+(p[1]-y)**2>900))P.push([x,y])}
 P.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{if(i%3!=1)for(let k=0;k<1+R()*2.4;k++){const a=x+R()*14-7,b=y+R()*6-3,r=3+R()*4;for(const [d,f,co]of[[2,1.15,'#423a26'],[0,1,'#46423a'],[-1,.8,'#8c8a80'],[-2,.45,'#b6b6ac']]){g.fillStyle=co;g.beginPath();g.ellipse(a,b+d,r*f,r*.68*f,0,0,7);g.fill()}}
  else for(let k=0;k<8;k++){const a=x+R()*16-8,h=10+R()*12,d=R()*10-5;g.strokeStyle=['#46602c','#5c7a34','#789446'][k%3];g.lineWidth=1.6;g.beginPath();g.moveTo(a,y+3);g.lineTo(a+d,y-h);g.stroke();if(k%3==1){g.strokeStyle='#683a22';g.lineWidth=3;g.beginPath();g.moveTo(a+d,y-h);g.lineTo(a+d,y-h+5);g.stroke()}}})}
function lago(c,nome){const [X,Y]=pos(c).map(Math.round),o=new Uint8ClampedArray(px(nome)),D=DAD['d_'+nome],L=DAD.lago,S=c.saida||[];
 if(S.length){const u=new Float32Array(W*H).fill(9),M=new Float32Array(W*H),Cn=new Float32Array(W*H);
  for(let i=0;i<W*H;i++){if(HH[i]>.874)continue;const x=i%W,y=i/W|0,n=NZ[mundoI(x,y,X,Y)],wl=(D[i*4]-128)/168.6;let v=wl,mu=0;for(const q of S){const e=C[q.d],al=PX[i]*e[0]+PZ[i]*e[1],pe=Math.abs(PX[i]*e[1]-PZ[i]*e[0]);if(al<.22)continue;const lar=q.canal?.105+.05*ss(.66,.36,al):.2+.16*ss(.66,.36,al),wr=pe-lar+n*.012,k=.16*cl((.866-al)/.28)+1e-6,h=Math.max(k-Math.abs(v-wr),0)/k,nv=Math.min(v,wr)-h*h*k/4,m=ss(0,.012,v-nv)*ss(.34,.42,al);if(m>mu){mu=m;Cn[i]=q.canal?ss(.5,.62,al):0}if(ss(.34,.42,al)>0)v=nv;else v=Math.min(v,wl)}u[i]=v;M[i]=ss(0,.02,wl-v)>0?Math.max(mu,ss(.22,.27,Math.max(...S.map(q=>PX[i]*C[q.d][0]+PZ[i]*C[q.d][1])))):0;if(wl<0)M[i]*=1-ss(0,-.06,wl)*(1-ss(.25,.62,Math.max(...S.map(q=>PX[i]*C[q.d][0]+PZ[i]*C[q.d][1]))))}
  // a margem também precisa entrar na área nova
  for(let i=0;i<W*H;i++){if(!M[i]||HH[i]>.874)continue;const x=i%W,y=i/W|0,j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j],cn=Cn[i],k=ss(.085,.06,u[i]+.022*n+.01*r)*(1-cn)+ss(.125,.07,u[i]+.022*n+.012*r)*cn,mg=.95+.06*n+.08*r,te=.92+.1*n+.13*r,a=ss(.012,-.012,u[i]),up=u[Math.max(0,i-6*W)],lip=u[i]<0&&up>0,v=.8+.45*rnd(Math.floor((X+x-AX)/3)),li=Math.exp(-(((u[i]+.045+.01*n)/.01)**2))*.4,br=1+.1*ss(-.1,-.01,u[i]);
   for(let m=0;m<3;m++){let q=o[i*4+m];q=q*(1-k)+([160,132,88][m]*mg*(1-cn)+[120,84,52][m]*te*cn)*k;let A=L[j*4+m]*br;A=A*(1-li)+[170,206,222][m]*li;q=q*(1-a)+A*a;if(lip)q=[92,66,44][m]*v;o[i*4+m]=o[i*4+m]*(1-M[i])+q*M[i]}}}
 grade(o);return tela(o)}
function seco(c,mapa){const [X,Y]=pos(c).map(Math.round),o=new Uint8ClampedArray(px(FAM[c.t]+c.v)),N=viz(c.x,c.z).map(p=>mapa[K(...p)]);
 for(let i=0;i<W*H;i++){if(HH[i]>.885||o[i*4+3]<100)continue;const x=i%W,y=i/W|0,j=mundoI(x,y,X,Y),n=NZ[j],r=RAL[j];for(let d=0;d<6;d++){const v=N[d];if(!v||v.t=='~'||v.t==c.t)continue;if(CHAO[v.t]&&RANK[v.t]>RANK[c.t])continue;const D=AP-(PX[i]*C[d][0]+PZ[i]*C[d][1]);if(D>.45)continue;const k=Math.max(ss(-.02,.02,.045+.12*n-D),ss(1.35,1.75,r+.5*n)*ss(.36,.04,D)*.9,ss(.03,.0,D));if(k<=0)continue;const T=DAD[CHAO[v.t]||'grama'];for(let m=0;m<3;m++)o[i*4+m]=o[i*4+m]*(1-k)+T[j*4+m]*k}}
 grade(o);return tela(o)}
function mar(c){const [X,Y]=pos(c).map(Math.round),o=new Uint8ClampedArray(W*H*4),M=DAD.mar;for(let y=60;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,topo=HH[i]<.876,lad=!topo&&y>AY&&Math.abs(x-AX)<=147&&y<=AY+148-Math.abs(x-AX)*.436;if(!topo&&!lad)continue;const t=mundoI(x,y,X,Y)*4,f=topo?1:.55;o[i*4]=M[t]*f;o[i*4+1]=M[t+1]*f;o[i*4+2]=M[t+2]*f;o[i*4+3]=255}grade(o);return tela(o)}
// imagem pronta de um hexágono; h = estado salvo dele
export function imagem(c,h,mapa){const ob=h&&h.ob;
 if(c.t=='~')return c.img||(c.img=mar(c));
 if(c.t=='R'||c.t=='K')return c.img||(c.img=agua(c));
 if(c.t=='L'){const n=ob?'oB1':'lago'+c.v;if(c.imgN!=n||!c.img){c.imgN=n;c.img=lago(c,n)}return c.img}
 if(CHAO[c.t])return c.img||(c.img=seco(c,mapa));
 if(c.t=='A')return IMG.camp;
 if(ob){if(ob.id=='casa')return IMG['casa'+c.v];if(ob.id=='plantacao')return h.canal!=null?IMG['irr'+((h.canal+1)%6+1)]:IMG.ic3;if(ob.id=='mina')return IMG[c.t=='V'?'ocaverna':'omontanha'];return IMG[OB_IMG[ob.id]]}
 return IMG[FAM[c.t]+c.v]}
export const OB_IMG={};
export function aplicarCanal(mapa,c,d){const n=mapa[K(...viz(c.x,c.z)[d])],op=(d+3)%6;if(!n)return;if(n.t=='L'){(n.saida??=[]).push({d:op,canal:true})}else if(n.t=='R'){n.lig.push({a:n.rioDe,b:op,ra:.16,rb:.105,canal:true});preparar(n)}n.img=null}
let est=null,ec;
export function redesenhar(mapa,hex){if(!est){est=document.createElement('canvas');est.width=Math.ceil(LX);est.height=LY;ec=est.getContext('2d')}ec.clearRect(0,0,est.width,est.height);
 Object.values(mapa).filter(c=>hex[K(c.x,c.z)]?.rev).sort((a,b)=>a.z-b.z||a.x-b.x).forEach(c=>{const [X,Y]=pos(c);ec.drawImage(imagem(c,hex[K(c.x,c.z)],mapa),Math.round(X)-AX,Math.round(Y)-AY)});return est}
export const HX=[[0,-116],[146,-52],[146,52],[0,116],[-146,52],[-146,-52]];
export function achar(mapa,x,y){for(const c of Object.values(mapa)){const [X,Y]=pos(c),p=y-Y,a=Math.abs(p);if(Math.abs(x-X)>147||a>117)continue;const Z=Math.sign(p)*(a<=52?a/52*.5:.5+(a-52)/64*.5);if(hexd((x-X)/146*AP,Z)<AP)return c}return null}
export const img=k=>IMG[k];
