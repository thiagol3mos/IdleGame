// Animações do mapa: vento, água e fogo na placa de vídeo; gente e bichos por cima.
import * as M from './mapa.js';
import {K,CEN,viz} from './motor.js';
import {POS} from './icones.js';
const RM=matchMedia('(prefers-reduced-motion:reduce)');
const VS=`#version 300 es
in vec2 a;uniform vec4 cam;uniform vec2 tam;out vec2 p;void main(){p=cam.xy+(a*.5+.5)*vec2(1.,1.)*cam.zw;gl_Position=vec4(a.x,-a.y,0,1);}`;
const FS=`#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform sampler2D mapa,mk;uniform vec2 tm;uniform float t,liga;
void main(){vec3 m=texture(mk,p/tm).rgb*liga;
 float raj=.55+.45*sin(t*.55-p.x*.0032-p.y*.0016);
 float v=(sin(t*1.5-p.x*.011-p.y*.007)*1.5+sin(t*2.7-p.x*.031)*.6)*raj+raj*.9;
 vec2 d=vec2(v,sin(t*3.1+p.x*.13+p.y*.09)*.45*raj)*m.r;
 d+=m.g*vec2(sin(p.y*.10+t*1.25)*1.15+sin(p.y*.21-t*.8)*.5,sin(p.x*.065+t)*.75);
 d+=m.b*vec2(sin(t*8.+p.y*.35)*1.7,sin(t*11.+p.x*.5)*1.3+1.);
 vec4 c=texture(mapa,(p+d)/tm);
 vec2 q=floor(p/2.)*2.;
 float n=sin(q.x*.048+q.y*.145+t*.75)*sin(q.x*.081-q.y*.067-t*.6)+.35*sin(q.x*.19+q.y*.31+t*1.3);
 c.rgb+=m.g*c.a*(smoothstep(.78,1.05,n)*vec3(.13,.17,.18)-smoothstep(.7,1.1,-n)*vec3(.03,.035,.03));
 c.rgb*=1.+m.r*.05*sin(t*1.5-p.x*.011-p.y*.007)*raj;
 c.rgb*=1.+m.b*(.10+.16*sin(t*12.7)*sin(t*7.3+p.x*.05));
 o=c;}`;
let te,gl=null,cvg,pr,tx,tk,U={},ok=false;
function ligar(){cvg=document.createElement('canvas');gl=cvg.getContext('webgl2',{alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096){gl=null;return}
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const u of['cam','tam','mapa','mk','tm','t','liga'])U[u]=gl.getUniformLocation(pr,u);
 te=i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);return x};
 tx=te(0);tk=te(1);gl.uniform1i(U.mapa,0);gl.uniform1i(U.mk,1);cvg.addEventListener('webglcontextlost',()=>{gl=null;ok=false})}
let tw=1,th=1;
// duas texturas de cada: a nova sobe para a placa de vídeo em quadros separados e só então toma o lugar da que aparece
const LEVA=[];let vezT=0,sub=0;
function poe(i,src,T,k){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T[k]);const d=k+'d',n=src.width+'x'+src.height;if(T[d]==n)gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);T[d]=n}}
const mostraT=T=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T.a);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T.b)};
// devolve true quando terminou de subir
export function sobeMapa(est,mk){if(gl===null&&!cvg)try{ligar()}catch(e){console.warn(e);gl=null}if(!gl)return true;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);if(!LEVA.length)LEVA.push({a:tx,b:tk},{a:te(0),b:te(1)});const T=LEVA[vezT^1];
 if(sub==0)poe(0,est,T,'a');else if(sub==1)gl.generateMipmap((gl.activeTexture(gl.TEXTURE0),gl.bindTexture(gl.TEXTURE_2D,T.a),gl.TEXTURE_2D));else poe(1,mk,T,'b');
 if(++sub<3){mostraT(LEVA[vezT]);return false}sub=0;vezT^=1;mostraT(T);tw=est.width;th=est.height;ok=true;return true}
export function novoMapa(est){sub=0;while(!sobeMapa(est,M.mascara()));}
export const recomecaSubida=()=>{sub=0};
// devolve a tela pronta do pedaço visível, ou null se a placa de vídeo não ajuda
export function chao(w,h,cx,cy,z,t){if(!gl||!ok)return null;if(cvg.width!=w||cvg.height!=h){cvg.width=w;cvg.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(U.cam,cx,cy,w/z,h/z);gl.uniform2f(U.tm,tw,th);gl.uniform1f(U.t,t%3600);gl.uniform1f(U.liga,RM.matches?0:1);gl.enable(gl.SCISSOR_TEST);
 const x0=Math.max(0,-cx*z),x1=Math.min(w,(tw-cx)*z),y0=Math.max(0,-cy*z),y1=Math.min(h,(th-cy)*z);if(x1<=x0||y1<=y0)return cvg;gl.scissor(x0|0,h-Math.ceil(y1),Math.ceil(x1-x0),Math.ceil(y1-y0));gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);return cvg}
// ---------- bichos e gente ----------
const r1=n=>{const v=Math.sin(n*12.9898+4.1)*43758.5453;return Math.abs(v)%1};
const T=()=>RM.matches?0:tempo;let tempo=0;
function quadro(g,img,W,H,l,c,x,y,e=1,vira=false){g.save();g.translate(x,y);if(vira)g.scale(-1,1);g.drawImage(M.img(img),c*W,l*H,W,H,-W/2*e,-(H-1)*e,W*e,H*e);g.restore()}
function sombra(g,x,y,a,b=a*.36){g.fillStyle='rgb(28 38 16/.30)';g.beginPath();g.ellipse(x,y-1,a,b,0,0,7);g.fill()}
export const CERVOS={caca1:[[-39,3],[39,22],[-43,53]],caca2:[[-45,31],[41,23]],caca3:[[-45,0],[-44,41],[39,32]],oA3:[[13,-66]],oA32:[[-62,-52]],md:[[96,64]]};
function cervo(g,x,y,n){const t=T()/1+r1(n)*20,c=9+r1(n+1)*6,f=t%c,q=f<c*.3?0:f<c*.3+.25?1:f<c*.72?((f*1.6|0)%5==4?1:2):f<c*.72+.25?1:f>c*.93&&f<c*.97?3:0;sombra(g,x,y,23);quadro(g,'bichos',84,72,2,q,x,y,.86,r1(n+2)<.5)}
const PAR=[[[0,0]],[[-26,-6],[24,8]],[[-36,-8],[30,-14],[2,14]],[[-38,-16],[30,-20],[-22,14],[36,12]]];
function alcateia(g,X,Y,q,n,bravo){PAR[Math.min(4,q)-1].map((p,i)=>[p,i]).sort((a,b)=>a[0][1]-b[0][1]).forEach(([p,i])=>{const s=n+i*7.3,t=T()+r1(s)*30,c=11+r1(s+1)*5,f=t%c;let x=X+p[0],y=Y+34+p[1],l=1,q=0,vira=(r1(s+2)<.5);const par=Math.floor(t/c)%2;
  if(bravo){q=(t*.7|0)%4==0?0:3;vira=bravo<0}
  else if(f<2.6){const an=f/2.6,D=22;x+=(par?1-an:an)*D-D/2;vira=!!par;l=0;q=(an*D/5.5|0)%4}
  else{x+=(par?0:1)*22-11;vira=!!par;q=f>7&&f<8.7&&i==0?2:(f*2|0)%4==1&&f>4?1:0}
  sombra(g,x,y,21);quadro(g,'bichos',84,72,l,q,x,y,.82,vira)})}
// caminho dos batedores: segue pelos hexágonos conhecidos e evita a água
function rota(mapa,hex,a,b){if(a==b)return[b];const D={[a]:0},P={},A=[a];while(A.length){A.sort((x,y)=>D[x]-D[y]);const k=A.shift();if(k==b)break;const c=mapa[k];for(const p of viz(c.x,c.z)){const q=K(...p),m=mapa[q];if(!m||(!hex[q]?.rev&&q!=b))continue;const d=D[k]+('L~'.includes(m.t)?9:m.t=='R'?3:'MX'.includes(m.t)?3:hex[q]?.ob?2.2:'FO'.includes(m.t)?1.3:1);if(D[q]===undefined||d<D[q]){D[q]=d;P[q]=k;if(!A.includes(q))A.push(q)}}}const r=[b];while(r[0]!=a&&P[r[0]])r.unshift(P[r[0]]);return r[0]==a?r:[a,b]}
let rk='',pts=[],comp=[],tot=0;const G=[];export const grupo=()=>G.map(q=>({x:q.x,y:q.y,v:q.v}));
const passo=[[0,0],[-25,-13],[-31,11],[-57,-3]];
function lider(J){const b=J.S.bat,mapa=J.mapa,cen=K(...CEN);if(!b.alvo){const p=M.pos(mapa[b.pos]||mapa[cen]);return(b.pos==cen||!b.pos)?[p[0]+62,p[1]+72,0]:[p[0]+10,p[1]+46,0]}
 const id=b.pos+'>'+b.alvo;if(id!=rk){rk=id;pts=rota(mapa,J.S.hex,b.pos||cen,b.alvo).map(k=>{const p=M.pos(mapa[k]);return[p[0],p[1]+40]});if((b.pos||cen)==cen)pts[0]=[pts[0][0]+72,pts[0][1]+30];comp=[0];for(let i=1;i<pts.length;i++)comp.push(comp[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));tot=comp.at(-1)}
 if(pts.length<2)return[pts[0][0],pts[0][1],b.est=='lobos'?2:0,pts[0]];
 const par=Math.max(.1,tot-(b.est=='lobos'?100:104)),v=Math.max(46,par/(b.s*.62)),d=b.est=='lobos'?par:Math.min(par,b.p*v);
 // chegou na borda do hexágono novo: procura de um lado para o outro até o tempo acabar
 let i=1;while(i<pts.length-1&&comp[i]<d)i++;const f=(d-comp[i-1])/(comp[i]-comp[i-1]||1);let x=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,y=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;
 if(b.est=='indo'&&d>=par){const s=(b.p-par/v)*.55;x+=Math.sin(s)*30;y+=Math.sin(s*1.7)*12}return[x,y,b.est=='lobos'?2:1,pts.at(-1)]}
function gente(J,dt,vel){const S=J.S,b=S.bat,n=S.feito.batedores?b.n:0,a=J.armas(),mt=J.mantos();while(G.length>n)G.pop();if(!n)return[];const L=lider(J),alvo=L[3],dir=alvo?Math.sign(alvo[0]-L[0])||1:1;
 for(let i=0;i<n;i++){const o=passo[i],parado=L[2]!=1,x=L[0]+(L[2]==2?[0,-16,-4,-30][i]*dir:parado?[0,31,-33,56][i]:o[0]*dir),y=L[1]+(L[2]==2?[-4,-22,16,2][i]:parado?[0,-15,13,6][i]:o[1]);let q=G[i];if(!q)q=G[i]={x,y,d:0,v:dir<0,an:0};const dx=x-q.x,dy=y-q.y,D=Math.hypot(dx,dy),pas=Math.min(D,dt*(58+r1(i)*10)*Math.max(1,vel)*(D>240?3:D>90?1.7:1));
  if(D>.6){q.x+=dx/D*pas;q.y+=dy/D*pas;q.d+=pas;q.an=.12;q.vx=(q.vx||0)*.85+(dx/D*pas/Math.max(dt,.001))*.15;if(Math.abs(q.vx)>5)q.v=q.vx<0}else q.an-=dt;if(q.an<=0){if(L[2]==2)q.v=dir<0}q.l={machado:1,lanca:2,arco:3}[a[i]]||0;q.m={manto:1,mantoalfa:2}[mt[i]]||0;q.i=i}return G}
let erroA='';                                        // um desenho com defeito é pulado; os outros continuam
export function vivos(g,J,dt,vel,etiqueta){tempo+=Math.max(0,dt);inverno=J.S.est==3;J_EST=J.S.est;AFU=J.S.afunda;ritmo=dt*Math.min(3,vel)*J.fator()*(J.S.est==3?.9:1);const S=J.S,A=[],b=S.bat;
 for(const c of M.celas()){const k=K(c.x,c.z),h=S.hex[k];if(!h?.rev)continue;const[X,Y]=M.pos(c);
  if(h.lobos){const q=Math.ceil(h.lobos/3),br=b.alvo==k&&b.est=='lobos'&&G[0]?(G[0].x<X?-1:1):0;A.push([Y+34,()=>alcateia(g,X,Y,q,c.x*17+c.z*5,br)])}
  if(c.t=='C'&&(!h.ob||h.ob.id=='caca'))(CERVOS[h.ob?M.nomeDe(c,h).startsWith('md_')?'md':h.ob.nv>1?'oA32':'oA3':'caca'+c.v]||[]).forEach((p,i)=>A.push([Y+p[1],()=>cervo(g,X+p[0],Y+p[1],c.x*31+c.z*7+i*3)]))
  trabalhadores(A,c,h,X,Y);if(h.ob?.id=='armazem')carregadores(A,J,c,h,X,Y);if(h.ob?.id=='moinho')moinho(A,c,h,X,Y);if(h.ob?.id=='porto')porto(A,J,k,c,h,X,Y,dt*Math.min(4,vel));if(c.t=='~'&&h.mar)noMar(A,c,h,X,Y);
  for(const f of M.fogos(c,h))A.push([Y+f[1],()=>fogo(g,X+f[0],Y+f[1],f[2],c.x*3+c.z)])}
 coletores(A,J);
 for(const q of gente(J,dt,vel))A.push([q.y,()=>{sombra(g,q.x,q.y,12);const an=q.an>0&&!RM.matches;quadro(g,['andar','andarm','andara'][q.m||0],72,q.m?76:66,q.l,an?(q.d/10.5+q.i*1.3|0)%4:1,q.x,q.y,.86,q.v)}]);
 A.sort((x,y)=>x[0]-y[0]).forEach(x=>{const m=g.getTransform();try{x[1](g)}catch(e){for(let i=0;i<9;i++)g.restore();g.setTransform(m);g.globalAlpha=1;if(erroA!=e.message){erroA=e.message;console.error(e)}}});passaros(g,J);return G[0]?[G.reduce((s,q)=>s+q.x,0)/G.length,Math.min(...G.map(q=>q.y))-54]:null}
// ---------- gente trabalhando ----------
// linhas de trabalho.webp por gesto (a segunda é a mesma tarefa com outra pessoa) e duração de cada quadro
const GESTO={corta:[[0,9],[.5,.1,.36,.26]],colhe:[[1,10],[.7,.45,.6,.5]],pesca:[[2,11],[1.1,.9,0,.8]],quebra:[[3],[.55,.1,.4,.3]],cava:[[5],[.5,.3,.34,.36]],enxada:[[4],[.5,.12,.42,.36]],junta:[[6],[.6,.5,.55,.6]],lanca:[[7],[2.6,.5,.22,.45]],cura:[[8],[.9,.35,.35,.8]],agua:[[12],[.6,.8,.5,.7]],galho:[[13],[.6,.45,.5,.9]],fibra:[[14],[.5,.5,.5,.8]],pedra:[[15],[.6,.5,.5,.7]],empurra:[[16],[.2,.2,.2,.2]],assa:[[17],[.7,.6,.6,.9]],mexe:[[18],[.45,.3,.45,.4]],leva:[[19],[.2,.2,.2,.2]],gira:[[20],[.45,.35,.45,.35]],abana:[[21],[.22,.14,.22,.14]],lenha:[[22],[.2,.2,.2,.2]],bandeja:[[23],[.2,.2,.2,.2]],martela:[[24],[.5,.09,.32,.3]],funde:[[25],[.9,.3,1,.5]],fole:[[26],[.34,.18,.34,.2]],mineira:[[27],[.55,.1,.4,.3]],serra:[[28],[.22,.14,.22,.14]],semeia:[[29],[.55,.2,.4,.35]],feno:[[30],[.5,.25,.3,.45]],caixa:[[31],[.2,.2,.2,.2]],dupla:[[32],[.34,.2,.34,.2]],cobre:[[33,34],[.5,.1,.36,.26]]};
// lugar de até 4 pessoas em cada imagem: [x, y dos pés, -1 = virado para a esquerda, gesto diferente]
// construções dos Metais: as que mantêm o terreno usam os lugares do nível 2 da Pedra
const IGUAL={coleta:'oA22',pesca:'oB12',pedreira:'oB22',argila:'obarreiro2',pantano:'opantano2',caca:'oA32',curandeiro:'curandeiro2',padaria:'pad2',adega:'ade2',churrasqueira:'chu2',poco:'poco2',moinho:'mv2'};
const lugares=n=>{if(!/^m[td]_/.test(n))return POSTO[n];const b=n.slice(3).replace(/2$/,'');return POSTO[n]||POSTO[n.slice(0,3)+b]||POSTO['mt_'+b]||POSTO[IGUAL[b]]};
const POSTO={md_coleta:['colhe',[[88,16,1],[-66,20,-1],[40,66,1],[-6,40,-1]]],md_coleta2:['colhe',[[88,16,1],[-72,18,-1],[40,68,1],[-8,54,-1]]],md_pedreira:['quebra',[[-20,36,-1],[16,50,1],[-78,82,1],[62,88,-1]]],md_argila:['cava',[[-14,46,1],[44,34,-1],[-84,64,1],[70,82,-1]]],md_pantano:['junta',[[-114,58,1],[104,60,-1],[36,22,1],[66,40,-1]]],md_caca:['lanca',[[42,42,1],[62,64,1],[-20,60,-1],[14,86,1]]],md_curandeiro:['cura',[[28,62,1],[92,56,-1,'junta'],[-104,62,1,'junta'],[62,84,-1,'junta']]],
 md_padaria:['assa',[[14,50,1],[98,48,-1],[-60,64,1,'leva',20,80],[-84,42,1,'mexe']]],md_padaria2:['assa',[[16,46,1],[106,60,-1],[-70,78,1,'leva',-26,92],[-30,60,1,'mexe']]],md_adega:['mexe',[[2,72,-1],[-60,74,1],[60,60,1,'agua'],[98,50,-1,'leva',40,84]]],md_churrasqueira:['gira',[[18,52,-1],[54,36,-1,'abana'],[80,76,-1,'bandeja',10,90],[-118,56,1,'lenha',-70,82]]],md_poco:['agua',[[-58,28,1],[-16,66,1],[-74,72,1,'leva',-10,98],[112,16,-1]]],
 md_fundicao:['funde',[[16,40,-1],[92,36,-1,'fole'],[-96,66,1,'leva',-30,90],[116,56,-1,'lenha',50,88]]],md_fundicao2:['funde',[[16,36,-1],[92,32,-1,'fole'],[70,82,-1,'leva',20,100],[120,54,-1,'lenha',90,72]]],md_ferreiro:['martela',[[-16,46,-1],[-94,50,1],[44,82,-1],[2,20,-1,'fole']]],md_ferreiro2:['martela',[[2,76,-1],[-62,76,1],[84,76,-1],[22,26,-1,'fole']]],
 md_mina:['mineira',[[-20,40,-1],[-40,74,1],[4,88,1],[88,70,-1]]],md_mina2:['mineira',[[-30,36,1],[-60,72,1],[60,82,-1],[98,64,-1]]],md_caverna:['mineira',[[-4,36,-1],[-46,78,1],[62,84,-1],[104,64,-1]]],md_serraria:['corta',[[-24,86,1],[22,72,1],[-66,42,1],[104,62,-1,'lenha',40,92]]],md_curral:['feno',[[-30,12,1],[86,32,-1],[-10,54,1],[50,68,-1,'agua']]],md_fazenda:['semeia',[[-30,26,1],[44,24,-1],[-74,66,1,'enxada'],[66,76,-1]]],md_fazenda2:['semeia',[[-30,26,1],[44,42,-1],[-74,66,1,'enxada'],[56,80,-1]]],
 md_vidraria:['assa',[[24,38,1],[66,54,-1,'mexe'],[-34,66,1,'cava'],[86,72,-1,'leva',20,90]]],md_vidraria2:['assa',[[26,54,-1],[94,32,-1,'mexe'],[-34,66,1,'cava'],[70,80,-1,'leva',4,96]]],md_tecelagem:['fibra',[[20,54,1],[70,66,-1],[-40,72,1,'leva',10,92],[-88,56,1,'junta']]],md_olaria:['mexe',[[10,26,1],[40,36,-1,'assa'],[66,82,-1,'leva',10,98],[-90,64,1,'lenha',-40,92]]],md_olaria2:['mexe',[[-12,52,-1],[46,36,1,'assa'],[8,80,1],[-100,62,1,'lenha',-60,82]]],
 md_engenharia:['martela',[[2,84,-1],[-62,84,1],[66,42,1,'serra'],[96,70,-1,'leva',44,92]]],md_engenharia2:['martela',[[20,82,-1],[-58,74,1],[96,68,-1,'quebra'],[-90,52,1,'leva',-62,84]]],md_alquimista:['mexe',[[36,76,1],[90,72,-1],[-10,66,1,'junta'],[-70,62,1,'leva',-10,92]]],md_alquimista2:['mexe',[[46,90,1],[96,68,-1],[-14,60,1,'junta'],[-80,64,1,'leva',-30,88]]],
 md_areal:['cava',[[-44,46,-1],[-12,22,1],[14,76,-1],[100,60,-1,'leva',70,82]]],md_ouro:['mineira',[[6,32,-1],[-100,66,1,'junta'],[-62,84,1,'junta'],[90,68,-1,'leva',20,94]]],md_enxofre:['junta',[[-30,62,-1],[-88,52,1],[20,84,1],[104,56,-1]]],
linho1:['colhe',[[-66,62,1],[34,72,-1],[96,46,-1,'fibra'],[-112,24,1]]],linho2:['colhe',[[58,14,-1,'fibra'],[104,20,-1],[-34,66,1],[64,56,-1]]],mt_linhal:['colhe',[[-34,24,1],[46,22,-1],[-74,66,1],[76,68,-1,'fibra']]],mt_fundicao:['funde',[[-18,20,1],[72,22,-1,'fole'],[-92,70,1,'leva',-40,88],[112,50,-1,'lenha',44,90]]],mt_fundicao2:['funde',[[-18,20,1],[8,62,1,'fole'],[-92,70,1,'leva',-40,88],[112,50,-1,'lenha',44,90]]],mt_ferreiro:['martela',[[-22,72,1],[52,52,-1],[-98,38,1],[20,20,-1,'fole']]],mt_mina:['mineira',[[-62,50,-1],[-12,58,1],[-34,86,1],[92,66,-1]]],mt_caverna:['mineira',[[-74,60,1],[20,66,-1],[-20,90,1],[100,68,-1]]],
 mt_serraria:['cobre',[[-94,40,1],[-4,40,-1],[14,84,1],[104,56,-1,'lenha',46,92]]],mt_serraria2:['dupla',[[-58,50,1],[0,0,1,'nada'],[34,80,1,'serra'],[104,56,-1,'lenha',60,94]]],mt_fazenda:['semeia',[[-30,26,1],[44,24,-1],[-74,66,1,'enxada'],[70,74,-1]]],mt_curral:['feno',[[-72,26,1],[50,44,-1],[6,0,1],[-14,60,-1,'agua']]],
 oA1:['corta',[[95,64,-1],[-88,52,-1],[30,80,-1],[-42,88,1]]],oA2:['colhe',[[92,54,1],[-92,54,-1],[-58,10,-1],[66,14,1]]],oB1:['pesca',[[70,14,1],[-46,36,-1],[120,57,-1],[36,18,-1]]],oB2:['quebra',[[6,68,1],[112,52,-1],[-72,0,-1],[-24,48,-1]]],
 oA3s:['lanca',[[96,72,1],[-52,90,1],[108,6,1],[-112,28,-1]]],obarreiro:['cava',[[-8,26,1],[60,70,-1],[-34,76,1],[108,28,-1]]],opantano:['junta',[[-98,70,1],[74,22,1],[12,90,1],[112,56,-1]]],omontanha:['quebra',[[8,74,1],[-60,72,-1],[62,88,1],[-34,58,1]]],ocaverna:['quebra',[[-66,84,-1],[96,74,-1],[22,56,1],[44,90,-1]]],
 campo:['enxada',[[4,56,1],[-52,40,1],[56,28,-1],[-28,80,1]]],oC1:['cura',[[-98,54,1],[-10,64,-1,'junta'],[62,92,1],[14,96,1,'junta']]],chu1:['gira',[[-42,34,1],[46,20,-1,'abana'],[96,68,-1,'bandeja',28,88],[-98,66,1,'lenha',-40,84]]],chu2:['gira',[[-30,72,1],[36,52,-1,'abana'],[92,74,-1,'bandeja',22,94],[-102,62,1,'lenha',-66,82]]],
 oA22:['colhe',[[-80,14,-1],[82,14,1],[8,40,1],[16,86,1]]],oA12:['corta',[[-32,76,1],[74,64,-1],[-84,54,1],[14,26,1]]],oB12:['pesca',[[92,24,1],[-94,60,1],[58,8,1],[-60,4,-1]]],oB22:['quebra',[[-10,32,-1],[76,66,-1],[-6,2,1],[-52,88,-1]]],
 oA32:['lanca',[[10,36,1],[100,66,1],[-12,86,-1],[50,62,1]]],obarreiro2:['cava',[[0,40,1],[48,36,-1],[-78,74,1],[84,74,-1]]],ic32:['enxada',[[12,26,1],[54,14,-1],[-56,42,1],[88,34,-1]]],opantano2:['junta',[[-60,76,1],[102,62,-1],[18,92,-1],[74,36,-1]]],omontanha2:['quebra',[[-62,50,-1],[-12,58,1],[-34,86,1],[92,66,-1]]],ocaverna2:['quebra',[[-74,60,1],[20,66,-1],[-20,90,1],[100,68,-1]]],
 poco1:['agua',[[-46,26,1],[44,44,-1],[-14,64,1],[84,30,-1]]],poco2:['agua',[[-50,40,1],[-4,56,1],[-74,68,1,'leva',-28,88],[106,26,-1]]],
 pad1:['assa',[[-4,30,1],[-92,54,1,'mexe'],[70,70,-1,'leva',-34,84],[104,44,-1,'agua']]],pad2:['assa',[[6,50,1],[116,64,-1],[-70,84,1,'leva',40,94],[-104,34,1,'agua']]],
 ade1:['mexe',[[38,36,-1],[-80,44,1],[-24,74,1,'leva',70,82],[92,52,-1,'agua']]],ade2:['mexe',[[30,72,-1],[-76,86,1],[56,34,1,'agua'],[104,66,-1,'leva',20,92]]],
 mv1:['leva',[[-60,64,1,0,36,88],[70,66,-1,0,-10,100],[-104,40,1,'junta'],[104,34,-1,'junta']]],mv2:['leva',[[-60,64,1,0,24,92],[60,92,-1,0,-30,102],[-112,44,1,'junta'],[112,50,-1,'junta']]],
 curandeiro2:['cura',[[16,62,1],[100,60,-1,'junta'],[-34,88,1],[60,96,-1,'junta']]]};
// quem coleta à mão fica no terreno mais perto do acampamento, de preferência sem construção
const MAOS={frutas:['O','colhe',[[-38,72,-1],[38,72,1],[-42,24,-1],[42,24,1]]],agua:['L','agua',[[-70,56,1],[84,56,-1],[-20,-42,1],[112,16,-1],[-118,12,1],[44,-44,-1]]],madeira:['F','galho',[[-34,58,1],[36,78,-1],[-4,26,1],[58,40,-1]]],fibras:['P','fibra',[[-56,22,1],[52,60,-1],[-14,78,1],[62,-12,-1]]],pedra:['Q','pedra',[[8,58,1],[-56,78,1],[66,72,-1],[-8,18,-1]]]};
const FRENTE=[[-52,94,1],[-14,106,1],[26,104,-1],[62,92,-1]];
const SAI=[[1,0],[.5,.866],[-.5,.866],[-1,0],[-.5,-.866],[.5,-.866]];
function coletores(A,J){const S=J.S;for(const m in MAOS){const q=Math.min(4,S.mao[m]||0);if(!q)continue;const[t,gesto,P]=MAOS[m];let k=null,nota=1e9;for(const i in S.hex){const c=J.mapa[i],h=S.hex[i];if(c.t!=t||!h.rev||h.lobos)continue;const v=c.r+(h.ob||h.obra?50:0);if(v<nota){nota=v;k=i}}if(!k)continue;
  const c=J.mapa[k],h=S.hex[k],[X,Y]=M.pos(c);let L=h.ob||h.obra?FRENTE:P;if(t=='L'&&L==P)L=P.filter(p=>!(c.saida||[]).some(s=>{const n=Math.hypot(p[0],p[1]*1.3);return(p[0]*SAI[s.d][0]+p[1]*1.3*SAI[s.d][1])/n>.9}));const e=t=='L'&&L!=FRENTE?1.1:1;L.slice(0,q).forEach((p,i)=>pessoa(A,'m'+m+i,gesto,X+p[0]*e,Y+p[1]*e,p[2],c.x*7+c.z*11+i*5,i))}}
const FT={};let ritmo=1,inverno=false,J_EST=0,AFU=null;
function trabalhadores(A,c,h,X,Y){const o=h.ob;if(!o?.n||h.lobos||(o.id=='plantacao'&&inverno))return;if(o.id=='moinho'&&(c.t=='R'||o.nv<2&&!M.nomeDe(c,h).startsWith('md_')))return;const anda=!o.para&&(!D_CONV.has(o.id)||(o.ef??1)>.05),nm=M.nomeDe(c,h),P=lugares(o.id=='plantacao'&&nm!='ic32'&&!/^m[td]_/.test(nm)?'campo':nm);if(!P)return;const e=o.id=='plantacao'||o.id=='pesca'?1.1:1; // lago e campo crescem com o hexágono
 const v=r1(c.x+c.z*3)<.5?1:0;for(let i=0;i<Math.min(4,o.n);i++){const [px,py,l,outro,x2,y2]=P[1][i];if(outro!='nada')pessoa(A,c.x+','+c.z+','+i,outro||P[0],X+px*e,Y+py*e,l,c.x*13+c.z*29+i*5,i+v,anda,x2!=null?[X+x2*e,Y+y2*e]:null)}}
// carregadores do armazém: saem com o caixote vazio e voltam com a carga do vizinho. O caminho passa pela beira das construções, igual dos dois lados
const VAO=[[[80,76],[-80,76]],[[48,92],[-112,8]],[[-48,92],[112,8]],[[-80,76],[80,76]],[[-112,8],[48,92]],[[112,8],[-48,92]]];
function carregadores(A,J,c,h,X,Y){const o=h.ob,k=c.x+','+c.z,I=J.deposito(k);if(!o.n||!I)return;const V=I.V.filter(q=>q.leva>.05),n=Math.min(6,o.n),L=viz(c.x,c.z).map(p=>K(...p)),liga=!o.para&&V.length>0;
 for(let i=0;i<n;i++){const id=k+'c'+i;let q=FT[id];if(!q)q=FT[id]={a:i,w:i/n*4};if(!liga){const x=X-50+i*20,y=Y+88+(i%2)*6;pessoa(A,id+'p','caixa',x,y,1,1,0,false);continue}
  const v=V[q.a%V.length],d=L.indexOf(v.k),[p,z]=VAO[d],[X2,Y2]=M.pos(J.mapa[v.k]),x0=X+p[0],y0=Y+p[1],x1=X2+z[0],y1=Y2+z[1],T=Math.hypot(x1-x0,y1-y0)/38,C=2*T+1.6;if(!RM.matches)q.w+=ritmo;if(q.w>=C){q.w-=C;q.a+=n;if(V.length>1&&n%V.length==0)q.a++}
  const t=Math.min(q.w,C-.01);let f,volta=false,anda=true;if(t<T)f=t/T;else if(t<T+.8){f=1;anda=false}else if(t<2*T+.8){f=1-(t-T-.8)/T;volta=true}else{f=0;anda=false;volta=true}
  const x=x0+(x1-x0)*f+(volta?5:-5),y=y0+(y1-y0)*f+(volta?4:-4),vira=(x1<x0)!=volta,cel=anda?(f*T*38/10.5|0)%4:1,ic=POS[J.icone(v.r[(q.a/V.length|0)%v.r.length])];
  A.push([y,g=>{sombra(g,x,y,12);if(volta&&ic)g.drawImage(M.img('icones'),ic[0]*128,ic[1]*128,128,128,x+(vira?-1:1)*16-14,y-53,28,28);quadro(g,M.folhaT(),104,84,31,cel,x,y,.86,vira)}])}}
const D_CONV=new Set(['moinho','padaria','adega','churrasqueira','curral','fundicao','ferreiro','vidraria','tecelagem','olaria','alquimista']);
// ida e volta entre dois pontos, com uma parada em cada ponta
function passeio(q,x,y,p,ligado){const d=Math.hypot(p[0]-x,p[1]-y),T=d/26,c=2*T+2.4;if(ligado&&!RM.matches)q.w=((q.w??q.v*7)+ritmo)%c;const t=(q.w||0)%c;let f,volta=false,anda=true;if(t<T)f=t/T;else if(t<T+1.2){f=1;anda=false}else if(t<2*T+1.2){f=1-(t-T-1.2)/T;volta=true}else{f=0;anda=false}return[x+(p[0]-x)*f,y+(p[1]-y)*f,(p[0]<x)!=volta,anda?(f*d/10.5|0)%4:1]}
function pessoa(A,id,gesto,x,y,l,s,qual,ligado=true,ate=null){const[L,D]=GESTO[gesto];let q=FT[id];if(!q)q=FT[id]={f:r1(s)*4|0,t:r1(s+2)*1.3,v:.9+r1(s+1)*.25,n:0};
 if(ate){const[a,b,v,f]=passeio(q,x,y,ate,ligado);A.push([b,g=>{sombra(g,a,b,12);quadro(g,M.folhaT(),104,84,L[0],f,a,b,.86,v)}]);return}
 if(!RM.matches&&ligado){q.t+=ritmo*q.v;let g=0;while(q.t>D[q.f]&&g++<8){q.t-=D[q.f];q.f=(q.f+1)%4;if(!q.f)q.n++;if(gesto=='pesca'&&q.f==2&&(q.n+qual)%4==3)q.t-=1.1}if(q.t>3)q.t=0}
 const ln=L[qual%L.length],f=q.f;A.push([y,g=>{sombra(g,x,y,12);quadro(g,M.folhaT(),104,84,ln,RM.matches?3:f,x,y,.86,l<0)}])}
// ---------- porto, barcos e o que há no mar ----------
// píer: [espelhado, começo na terra, ponta no mar] dentro do desenho de 133x89
const PIER={bd:[0,[10,24],[124,74]],be:[1,[123,24],[9,74]],cd:[1,[9,74],[123,24]],ce:[0,[124,74],[10,24]]};
export function ondePier(c){const m=c.mar||[];let q,s;if(m[0]||m[1]){q='bd';s=m[0]&&m[1]?[14,4]:m[0]?[40,-16]:[-14,34]}else if(m[2]||m[3]){q='be';s=m[2]&&m[3]?[-14,4]:m[3]?[-40,-16]:[14,34]}else if(m[5]){q='cd';s=[-6,-34]}else{q='ce';s=[6,-34]}s=s.map(v=>v*1.1);
 const[v,a,b]=PIER[q],d=[b[0]-a[0],b[1]-a[1]];return{v,a,ini:s,fim:[s[0]+d[0],s[1]+d[1]],casa:[s[0]-Math.sign(d[0])*30,s[1]+(d[1]>0?4:24)],lado:q[1]=='e'}}
const FROTA={};
function rotaMar(J,de,para){const F=[de],V={[de]:null};while(F.length){const k=F.shift();if(k==para)break;const c=J.mapa[k];for(const p of viz(c.x,c.z)){const n=K(...p);if(J.mapa[n]?.t=='~'&&!(n in V)){V[n]=k;F.push(n)}}}if(!(para in V))return[];const L=[];for(let k=para;k;k=V[k])L.unshift(k);return L}
function porto(A,J,k,c,h,X,Y,dt){const o=h.ob,P=ondePier(c),g2=o.nv>1,casa=M.img(M.folhaT()=='trabalhomd'&&M.temMedieval()?'md_porto'+(o.nv>4?'2':''):o.nv>2&&M.temMetal()?'mt_porto'+(o.nv>3?'2':''):g2?'por2':'por1'),pier=M.img('pier'),S=J.S;
 A.push([Y+P.ini[1]-40,g=>{g.save();g.translate(X+P.ini[0],Y+P.ini[1]);if(P.v)g.scale(-1,1);const ax=P.v?133-P.a[0]:P.a[0];g.drawImage(pier,-ax,-P.a[1]);g.restore()}]);
 const cx=X+P.casa[0],cy=Y+P.casa[1]+20;A.push([cy-8,g=>{sombra(g,cx,cy-8,casa.width>120?62:50,17);g.save();g.translate(cx,cy);if(P.lado)g.scale(-1,1);g.drawImage(casa,-casa.width/2,-casa.height);g.restore()}]);
 const vz=viz(c.x,c.z).map(p=>K(...p)),mar=vz.filter(n=>J.mapa[n]?.t=='~');if(!mar.length||!o.b)return;const ponta=[X+P.fim[0],Y+P.fim[1]],dist=n=>{const p=M.pos(J.mapa[n]);return Math.hypot(p[0]-ponta[0],p[1]-ponta[1])},casaMar=mar.sort((a,b)=>dist(a)-dist(b))[0];
 const card=Object.keys(S.hex).filter(n=>S.hex[n].mar=='cardume'&&S.hex[n].rev).sort((a,b)=>dist(a)-dist(b)),ilha=Object.keys(S.hex).find(n=>S.hex[n].mar=='vila'&&S.hex[n].rev);let ord=0;
 for(const t of['pesca','carga','olheiro']){const x=o.b[t],n=x?Math.ceil(x.n/2):0;for(let i=0;i<n;i++){const id=k+t+i,vaga=ord++;let q=FROTA[id];if(!q)q=FROTA[id]={x:ponta[0]+(vaga-1)*20,y:ponta[1]+22+vaga*9,em:casaMar,f:r1(vaga+c.x)*18,vx:1,vy:1};q.f+=dt;
  // para onde vai
  let alvo=null;if(t=='pesca')alvo=q.f%26<20?card[(i-1+card.length)%Math.max(1,card.length)]&&i>0?card[i-1]||casaMar:casaMar:null;else if(t=='carga')alvo=x.v&&ilha&&x.p<.5?ilha:null;else alvo=x.alvo=='longe'?(x.p<.85?'longe':null):x.alvo;
  const des=[(vaga%3-1)*42,(vaga%2)*30-8];let fim=null,L=[];if(alvo=='longe'){const O=M.pos(J.mapa['8,8']),fora=n=>{const p=M.pos(J.mapa[n]);return Math.hypot(p[0]-O[0],p[1]-O[1])},n=Object.keys(J.mapa).filter(n=>J.mapa[n].t=='~'&&J.mapa[n].r<=7).sort((a,b)=>fora(b)-fora(a)||(a<b?-1:1))[0],p=M.pos(J.mapa[n]),d=fora(n);fim=[p[0]+(p[0]-O[0])/d*300,p[1]+(p[1]-O[1])/d*300];L=rotaMar(J,q.em,n)}else if(alvo){const a=rotaMar(J,q.em,alvo);L=a;const p=M.pos(J.mapa[alvo]);fim=t=='carga'?[p[0]+78,p[1]+66]:[p[0]+des[0],p[1]+des[1]+(S.hex[alvo].mar=='cardume'?40:12)]}else{L=rotaMar(J,q.em,casaMar);fim=[ponta[0]+(vaga%2?34:-30)*(P.lado?-1:1),ponta[1]+18+vaga*15]}
  // próximo ponto do caminho
  let px=fim[0],py=fim[1];if(L.length>1){const p=M.pos(J.mapa[L[1]]);px=p[0]+des[0]*.6;py=p[1]+des[1]*.6;if(L[1]==alvo&&fim){px=fim[0];py=fim[1]}}
  let dx=px-q.x,dy=py-q.y,D=Math.hypot(dx,dy);if(D<34&&L.length>1){q.em=L[1]}const v=(t=='olheiro'?62:t=='carga'?44:38)*dt;if(D>3&&!RM.matches){q.x+=dx/D*Math.min(v,D);q.y+=dy/D*Math.min(v,D);q.vx=q.vx*.94+dx/D*.06;q.vy=q.vy*.94+dy/D*.06;q.r=1}else q.r=(q.r||0)*.95;
  if(t=='olheiro'&&D<=30&&alvo){const s=tempo*.5;q.x+=Math.cos(s)*.35;q.vx=q.vx*.96-Math.sin(s)*.04}
  const x0=q.x,y0=q.y,im=M.img('b'+t+(q.vy>=-.05?'f':'t')),e=q.vx<0,r=q.r,bal=Math.sin(tempo*1.9+vaga*2)*1.6;
  A.push([y0+4,g=>{g.fillStyle='rgb(16 52 82/.32)';g.beginPath();g.ellipse(x0,y0-6,im.width*.42,10,0,0,7);g.fill();if(r>.3){g.strokeStyle='rgb(232 246 250/.55)';g.lineWidth=2;const s=e?1:-1,u=q.vy>=-.05?-1:1;for(let j=0;j<3;j++){const w=(tempo*1.4+j/3)%1;g.globalAlpha=(1-w)*.8;g.beginPath();g.moveTo(x0+s*(im.width*.34+w*26),y0-6+u*(10+w*12)-4);g.lineTo(x0+s*(im.width*.34+w*26+9),y0-6+u*(10+w*12)+u*7);g.stroke()}g.globalAlpha=1}
   g.save();g.translate(x0,y0+bal);if(e)g.scale(-1,1);g.rotate(Math.sin(tempo*1.3+vaga)*.02);g.drawImage(im,-im.width/2,-im.height+6);g.restore()}])}}}
function noMar(A,c,h,X,Y){if(h.mar=='vila'){const i=M.img('ilha');A.push([Y-60,g=>{g.fillStyle='rgb(150 205 215/.30)';g.beginPath();g.ellipse(X,Y+8,i.width*.53,i.height*.40+Math.sin(tempo)*2,0,0,7);g.fill();g.drawImage(i,X-i.width/2,Y-i.height*.56)}])}
 else if(h.mar=='naufragio'){const i=M.img('naufragio'),f=AFU?.[c.x+','+c.z]!=null?Math.max(0,Math.min(1,AFU[c.x+','+c.z]/40)):1;A.push([Y+30,g=>{g.fillStyle=`rgb(16 52 82/${.35*f})`;g.beginPath();g.ellipse(X,Y+28,60,18,0,0,7);g.fill();g.save();g.globalAlpha=f;g.drawImage(i,X-i.width/2,Y+44-i.height+(1-f)*16);g.restore()}])}
 else if(h.mar=='cardume'){const s=Math.abs(c.x*7+c.z*3);A.push([Y+10,g=>{g.fillStyle='rgb(14 48 76/.42)';for(let j=0;j<7;j++){const a=tempo*.45+j*.9+s,rx=46+8*Math.sin(j*2.1);g.save();g.translate(X+Math.cos(a)*rx,Y+Math.sin(a)*rx*.45);g.rotate(Math.atan2(Math.cos(a)*.45,-Math.sin(a)));g.beginPath();g.ellipse(0,0,8,3,0,0,7);g.fill();g.beginPath();g.moveTo(-7,0);g.lineTo(-12,-3.5);g.lineTo(-12,3.5);g.fill();g.restore()}
  const t=(tempo+s*1.7)%5;if(t<1.5){const i=M.img('peixe'+(1+Math.abs(Math.floor((tempo+s*1.7)/5)+s)%3));g.globalAlpha=Math.min(1,t*6,(1.5-t)*6);g.drawImage(i,X-i.width/2,Y+22-i.height-Math.sin(t/1.5*3.14)*12);g.globalAlpha=1}}])}}
// ---------- moinhos ----------
const GIRO={};
function moinho(A,c,h,X,Y){const o=h.ob,k=c.x+','+c.z,liga=o.n>0&&!o.para&&(o.ef??1)>.05&&!RM.matches;let q=GIRO[k];if(!q)q=GIRO[k]={a:r1(c.x*3+c.z)*6,v:0};const n=Math.min(4,o.n);
 if(c.t=='R'){q.v+=((liga?.85+(J_EST==1?-.3:0):0)-q.v)*Math.min(1,ritmo*1.2);q.a+=q.v*ritmo;const m=M.margem(c),g2=o.nv>1||M.aguaImg(o).startsWith('md_'),x=X+m.x,y=Y+m.y,f=m.f,casa=M.img(M.aguaImg(o)),roda=M.img(g2?'roda2':'roda1'),md=M.aguaImg(o).startsWith('md_'),[bx,by,tx,ty]=md?[62,casa.height-15,110,casa.height-32]:g2?[62,130,110,113]:[54,105,93,85],R=(g2?68:57)*(g2?.62:.6),e=(g2?.62:.6),rx=(tx-bx+3)*f,ry=ty-by+1,fy=ry+R*.92;
  A.push([y+6,g=>{sombra(g,x,y+4,46,16);g.save();g.translate(x,y+12);g.scale(f,1);g.drawImage(casa,-bx,-by);g.restore();
   g.save();g.translate(x+rx,y+12+ry);g.beginPath();g.rect(-R*1.2,-R*1.4,R*2.4,R*2.28);g.clip();g.transform(.72*f,-.34,0,.92,0,0);g.rotate(q.a);g.drawImage(roda,-roda.width/2*e,-roda.height/2*e,roda.width*e,roda.height*e);g.restore();
   // água batendo nas pás
   const cx=x+rx,cy=y+12+fy-6;g.fillStyle='rgb(74 134 172/.55)';g.beginPath();g.ellipse(cx,cy+3,R*.62,6,-.3*f,0,7);g.fill();if(q.v>.1)for(let i=0;i<9;i++){const t=(tempo*1.7+i*.37)%1,s=r1(i*3+Math.floor(tempo*1.7+i*.37));g.fillStyle=`rgb(232 246 250/${.85*(1-t)})`;g.fillRect(Math.round(cx+(s-.5)*R*1.15+t*5*f),Math.round(cy-3-Math.sin(t*3.1)*9*s),2.4,2.4)}}]);
  for(let i=0;i<n&&i<m.p.length;i++){const[a,b,a2,b2]=m.p[i];pessoa(A,'mo'+k+i,'leva',X+a,Y+b,1,c.x*7+c.z*5+i*9,i,liga,[X+a2,Y+b2])}return}
 const md=M.nomeDe(c,h).startsWith('md_');if(o.nv<2&&!md){if(liga)q.a+=.30*ritmo*(.7+n*.12);const B=Math.max(1,Math.ceil(n/2)),P=[];for(let i=0;i<n;i++){const an=q.a+(i%2)*Math.PI+(i>>1)*Math.PI/2;P.push([an,i])}
  const maos=an=>[X+Math.cos(an+.30)*80,Y+4+Math.sin(an+.30)*41-31];
  A.push([Y+2,g=>{for(let i=0;i<B;i++){const an=q.a+i*Math.PI/2,a=maos(an),b=maos(an+Math.PI);for(const[co,w]of[['#2e1b10',8],['#7a4f2b',5],['#a06d3e',2]]){g.strokeStyle=co;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]-(w==2?1:0));g.lineTo(b[0],b[1]-(w==2?1:0));g.stroke()}}g.fillStyle='#2e1b10';g.fillRect(X-7,Y-39,14,12);g.fillStyle='#8a5a32';g.fillRect(X-5,Y-37,10,8)}]);
  for(const[an,i]of P){const x=X+Math.cos(an)*80,y=Y+10+Math.sin(an)*41,v=Math.sin(an)>0;A.push([y,g=>{sombra(g,x,y,12);quadro(g,M.folhaT(),104,84,16,liga?(q.a*80/10.5+i*1.5|0)%4:1,x,y,.86,v)}])}return}
 // pás do moinho de vento
 const raj=.55+.45*Math.sin(tempo*.55-X*.0032-Y*.0016);q.v+=((liga?.55+.5*raj:.04)-q.v)*Math.min(1,ritmo*.8);if(!RM.matches)q.a+=q.v*ritmo;const g3=o.nv>2||md,p=M.img(g3?'pas2':'pas1'),[tx,ty,e]=md?[-44,-143,.95]:g3?[-48,-50,.95]:[-57,-27,.88];
 A.push([Y+46,g=>{g.save();g.translate(X+tx,Y+ty);g.transform(.74,.33,0,.93,0,0);g.rotate(q.a);g.drawImage(p,-p.width/2*e,-p.height/2*e,p.width*e,p.height*e);g.restore()}])}
function fogo(g,x,y,e,n){if(RM.matches)return;const t=T(),l=.75+.25*Math.sin(t*9+n)*Math.sin(t*5.3),R=62*e*(.92+.08*l);g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,2,x,y,R);q.addColorStop(0,`rgb(255 150 50/${.20*l})`);q.addColorStop(1,'rgb(255 120 30/0)');g.fillStyle=q;g.beginPath();g.ellipse(x,y,R,R*.7,0,0,7);g.fill();g.restore();
 for(let i=0;i<5;i++){const f=((t*.23+i/5+n*.13)%1),a=Math.sin(Math.PI*Math.min(1,f*1.15))*.20;if(a<=0)continue;g.fillStyle=`rgb(214 208 196/${a})`;const s=Math.round((2.5+f*8)*e);const px=Math.round(x+(f*f*26+Math.sin(t*1.3+i*2)*3)*e),py=Math.round(y-10-f*66*e);g.beginPath();g.ellipse(px,py,s,s*.8,0,0,7);g.fill()}}
// bandos de pássaros que cruzam o mapa de vez em quando
const BY=[0,0,17,-3];
function passaros(g,J){if(RM.matches)return;const t=T(),c=26,n=Math.floor(t/c),f=(t%c)/15;if(f>1)return;const[X,Y]=M.pos(J.mapa[K(...CEN)]),e=r1(n)<.5?1:-1,yy=Y-260+r1(n+3)*380;for(let i=0;i<4;i++){const l=Math.ceil(i/2)*(i%2?1:-1),x=X+e*(-1000+f*2000-Math.abs(l)*44),y=yy+l*30+Math.sin(t*1.1+i)*7,q=[0,1,2,3][(t*8+i*1.7|0)%4],pl=Math.sin(t*.9+i)>.75?3:q;g.fillStyle='rgb(28 38 16/.16)';g.beginPath();g.ellipse(x,y+120,9,3.4,0,0,7);g.fill();quadro(g,'bichos',84,72,3,pl,x,y+BY[pl]*-1,.62,e<0)}}
export const agora=()=>tempo;

// flocos de neve: ficam na frente do mapa e acompanham um pouco a câmera
const FL=[];let nf=0;
export function flocos(g,w,h,d,k,dt,cam){nf+=(k-nf)*Math.min(1,dt*.8);if(nf<.02||RM.matches)return;const W=w/d,H=h/d,n=Math.min(110,W*H/7000)*nf|0;while(FL.length<n)FL.push({x:Math.random(),y:Math.random(),r:.9+Math.random()*1.7,f:Math.random()*7});g.save();g.setTransform(d,0,0,d,0,0);g.fillStyle='rgb(255 255 255/.85)';const z=cam.z;for(let i=0;i<n;i++){const p=FL[i];p.y+=dt*(.035+p.r*.022);p.x+=dt*(.008+Math.sin(tempo*.7+p.f)*.012);const X=((p.x*W-cam.x*z*.25*p.r)%W+W)%W,Y=((p.y*H-cam.y*z*.25*p.r)%H+H)%H;g.beginPath();g.arc(X,Y,p.r,0,7);g.fill()}g.restore()}
