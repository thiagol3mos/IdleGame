// Animações do mapa: vento, água e fogo na placa de vídeo; gente e bichos por cima.
import * as M from './mapa.js';
import {K,CEN,viz} from './motor.js';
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
let gl=null,cvg,pr,tx,tk,U={},ok=false;
function ligar(){cvg=document.createElement('canvas');gl=cvg.getContext('webgl2',{alpha:true,premultipliedAlpha:true,preserveDrawingBuffer:true,antialias:false});if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096){gl=null;return}
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};
 pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const u of['cam','tam','mapa','mk','tm','t','liga'])U[u]=gl.getUniformLocation(pr,u);
 const te=i=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x);for(const q of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,q,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);return x};
 tx=te(0);tk=te(1);gl.uniform1i(U.mapa,0);gl.uniform1i(U.mk,1);cvg.addEventListener('webglcontextlost',()=>{gl=null;ok=false})}
let tw=1,th=1;
export function novoMapa(est){if(gl===null&&!cvg)try{ligar()}catch(e){console.warn(e);gl=null}if(!gl)return;tw=est.width;th=est.height;gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
 gl.activeTexture(gl.TEXTURE0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,est);gl.generateMipmap(gl.TEXTURE_2D);gl.activeTexture(gl.TEXTURE1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,M.mascara());ok=true}
// devolve a tela pronta do pedaço visível, ou null se a placa de vídeo não ajuda
export function chao(w,h,cx,cy,z,t){if(!gl||!ok)return null;if(cvg.width!=w||cvg.height!=h){cvg.width=w;cvg.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform4f(U.cam,cx,cy,w/z,h/z);gl.uniform2f(U.tm,tw,th);gl.uniform1f(U.t,t%3600);gl.uniform1f(U.liga,RM.matches?0:1);gl.enable(gl.SCISSOR_TEST);
 const x0=Math.max(0,-cx*z),x1=Math.min(w,(tw-cx)*z),y0=Math.max(0,-cy*z),y1=Math.min(h,(th-cy)*z);if(x1<=x0||y1<=y0)return cvg;gl.scissor(x0|0,h-Math.ceil(y1),Math.ceil(x1-x0),Math.ceil(y1-y0));gl.drawArrays(gl.TRIANGLES,0,3);gl.disable(gl.SCISSOR_TEST);return cvg}
// ---------- bichos e gente ----------
const r1=n=>{const v=Math.sin(n*12.9898+4.1)*43758.5453;return Math.abs(v)%1};
const T=()=>RM.matches?0:tempo;let tempo=0;
function quadro(g,img,W,H,l,c,x,y,e=1,vira=false){g.save();g.translate(x,y);if(vira)g.scale(-1,1);g.drawImage(M.img(img),c*W,l*H,W,H,-W/2*e,-(H-1)*e,W*e,H*e);g.restore()}
function sombra(g,x,y,a,b=a*.36){g.fillStyle='rgb(28 38 16/.30)';g.beginPath();g.ellipse(x,y-1,a,b,0,0,7);g.fill()}
export const CERVOS={caca1:[[-39,3],[39,22],[-43,53]],caca2:[[-45,31],[41,23]],caca3:[[-45,0],[-44,41],[39,32]],oA3:[[13,-66]]};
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
 const par=Math.max(.1,tot-(b.est=='lobos'?100:104)),v=Math.max(46,par/(b.s*.62)),d=b.est=='lobos'?par:Math.min(par,b.p*v);
 // chegou na borda do hexágono novo: procura de um lado para o outro até o tempo acabar
 let i=1;while(i<pts.length-1&&comp[i]<d)i++;const f=(d-comp[i-1])/(comp[i]-comp[i-1]||1);let x=pts[i-1][0]+(pts[i][0]-pts[i-1][0])*f,y=pts[i-1][1]+(pts[i][1]-pts[i-1][1])*f;
 if(b.est=='indo'&&d>=par){const s=(b.p-par/v)*.55;x+=Math.sin(s)*30;y+=Math.sin(s*1.7)*12}return[x,y,b.est=='lobos'?2:1,pts.at(-1)]}
function gente(J,dt,vel){const S=J.S,b=S.bat,n=S.feito.batedores?b.n:0,a=J.armas();while(G.length>n)G.pop();if(!n)return[];const L=lider(J),alvo=L[3],dir=alvo?Math.sign(alvo[0]-L[0])||1:1;
 for(let i=0;i<n;i++){const o=passo[i],parado=L[2]!=1,x=L[0]+(L[2]==2?[0,-16,-4,-30][i]*dir:parado?[0,31,-33,56][i]:o[0]*dir),y=L[1]+(L[2]==2?[-4,-22,16,2][i]:parado?[0,-15,13,6][i]:o[1]);let q=G[i];if(!q)q=G[i]={x,y,d:0,v:dir<0,an:0};const dx=x-q.x,dy=y-q.y,D=Math.hypot(dx,dy),pas=Math.min(D,dt*(58+r1(i)*10)*Math.max(1,vel)*(D>240?3:D>90?1.7:1));
  if(D>.6){q.x+=dx/D*pas;q.y+=dy/D*pas;q.d+=pas;q.an=.12;q.vx=(q.vx||0)*.85+(dx/D*pas/Math.max(dt,.001))*.15;if(Math.abs(q.vx)>5)q.v=q.vx<0}else q.an-=dt;if(q.an<=0){if(L[2]==2)q.v=dir<0}q.l={machado:1,lanca:2,arco:3}[a[i]]||0;q.i=i}return G}
export function vivos(g,J,dt,vel,etiqueta){tempo+=dt;inverno=J.S.est==3;J_EST=J.S.est;ritmo=dt*Math.min(3,vel)*J.fator()*(J.S.est==3?.9:1);const S=J.S,A=[],b=S.bat;
 for(const k in S.hex){const h=S.hex[k];if(!h.rev)continue;const c=J.mapa[k],[X,Y]=M.pos(c);
  if(h.lobos){const q=Math.ceil(h.lobos/3),br=b.alvo==k&&b.est=='lobos'&&G[0]?(G[0].x<X?-1:1):0;A.push([Y+34,()=>alcateia(g,X,Y,q,c.x*17+c.z*5,br)])}
  if(c.t=='C'&&(!h.ob||h.ob.id=='caca'))(CERVOS[h.ob?'oA3':'caca'+c.v]||[]).forEach((p,i)=>A.push([Y+p[1],()=>cervo(g,X+p[0],Y+p[1],c.x*31+c.z*7+i*3)]))
  trabalhadores(A,c,h,X,Y);if(h.ob?.id=='moinho')moinho(A,c,h,X,Y);
  for(const f of M.fogos(c,h))A.push([Y+f[1],()=>fogo(g,X+f[0],Y+f[1],f[2],c.x*3+c.z)])}
 coletores(A,J);
 for(const q of gente(J,dt,vel))A.push([q.y,()=>{sombra(g,q.x,q.y,12);const an=q.an>0&&!RM.matches;quadro(g,'andar',72,66,q.l,an?(q.d/10.5+q.i*1.3|0)%4:1,q.x,q.y,.86,q.v)}]);
 A.sort((x,y)=>x[0]-y[0]).forEach(x=>x[1](g));passaros(g,J);return G[0]?[G.reduce((s,q)=>s+q.x,0)/G.length,Math.min(...G.map(q=>q.y))-54]:null}
// ---------- gente trabalhando ----------
// linhas de trabalho.webp por gesto (a segunda é a mesma tarefa com outra pessoa) e duração de cada quadro
const GESTO={corta:[[0,9],[.5,.1,.36,.26]],colhe:[[1,10],[.7,.45,.6,.5]],pesca:[[2,11],[1.1,.9,0,.8]],quebra:[[3],[.55,.1,.4,.3]],cava:[[5],[.5,.3,.34,.36]],enxada:[[4],[.5,.12,.42,.36]],junta:[[6],[.6,.5,.55,.6]],lanca:[[7],[2.6,.5,.22,.45]],cura:[[8],[.9,.35,.35,.8]],agua:[[12],[.6,.8,.5,.7]],galho:[[13],[.6,.45,.5,.9]],fibra:[[14],[.5,.5,.5,.8]],pedra:[[15],[.6,.5,.5,.7]],empurra:[[16],[.2,.2,.2,.2]],assa:[[17],[.7,.6,.6,.9]],mexe:[[18],[.45,.3,.45,.4]],leva:[[19],[.2,.2,.2,.2]],gira:[[20],[.45,.35,.45,.35]],abana:[[21],[.22,.14,.22,.14]],lenha:[[22],[.2,.2,.2,.2]],bandeja:[[23],[.2,.2,.2,.2]]};
// lugar de até 4 pessoas em cada imagem: [x, y dos pés, -1 = virado para a esquerda, gesto diferente]
const POSTO={oA1:['corta',[[95,64,-1],[-88,52,-1],[30,80,-1],[-42,88,1]]],oA2:['colhe',[[92,54,1],[-92,54,-1],[-58,10,-1],[66,14,1]]],oB1:['pesca',[[70,14,1],[-46,36,-1],[120,57,-1],[36,18,-1]]],oB2:['quebra',[[6,68,1],[112,52,-1],[-72,0,-1],[-24,48,-1]]],
 oA3s:['lanca',[[96,72,1],[-52,90,1],[108,6,1],[-112,28,-1]]],obarreiro:['cava',[[-8,26,1],[60,70,-1],[-34,76,1],[108,28,-1]]],opantano:['junta',[[-98,70,1],[74,22,1],[12,90,1],[112,56,-1]]],omontanha:['quebra',[[8,74,1],[-60,72,-1],[62,88,1],[-34,58,1]]],ocaverna:['quebra',[[-66,84,-1],[96,74,-1],[22,56,1],[44,90,-1]]],
 campo:['enxada',[[4,56,1],[-52,40,1],[56,28,-1],[-28,80,1]]],oC1:['cura',[[-98,54,1],[-10,64,-1,'junta'],[62,92,1],[14,96,1,'junta']]],chu1:['gira',[[-42,34,1],[46,20,-1,'abana'],[96,68,-1,'bandeja',28,88],[-98,66,1,'lenha',-40,84]]],chu2:['gira',[[-30,72,1],[36,52,-1,'abana'],[92,74,-1,'bandeja',22,94],[-102,62,1,'lenha',-66,82]]],
 pad1:['assa',[[-4,30,1],[-92,54,1,'mexe'],[70,70,-1,'leva',-34,84],[104,44,-1,'agua']]],pad2:['assa',[[6,50,1],[116,64,-1],[-70,84,1,'leva',40,94],[-104,34,1,'agua']]],
 ade1:['mexe',[[38,36,-1],[-80,44,1],[-24,74,1,'leva',70,82],[92,52,-1,'agua']]],ade2:['mexe',[[30,72,-1],[-76,86,1],[56,34,1,'agua'],[104,66,-1,'leva',20,92]]],
 mv1:['leva',[[-60,64,1,0,36,88],[70,66,-1,0,-10,100],[-104,40,1,'junta'],[104,34,-1,'junta']]],mv2:['leva',[[-60,64,1,0,24,92],[60,92,-1,0,-30,102],[-112,44,1,'junta'],[112,50,-1,'junta']]],
 curandeiro2:['cura',[[16,62,1],[100,60,-1,'junta'],[-34,88,1],[60,96,-1,'junta']]]};
// quem coleta à mão fica no terreno mais perto do acampamento, de preferência sem construção
const MAOS={frutas:['O','colhe',[[-38,72,-1],[38,72,1],[-42,24,-1],[42,24,1]]],agua:['L','agua',[[-70,56,1],[84,56,-1],[-20,-42,1],[112,16,-1],[-118,12,1],[44,-44,-1]]],madeira:['F','galho',[[-34,58,1],[36,78,-1],[-4,26,1],[58,40,-1]]],fibras:['P','fibra',[[-56,22,1],[52,60,-1],[-14,78,1],[62,-12,-1]]],pedra:['Q','pedra',[[8,58,1],[-56,78,1],[66,72,-1],[-8,18,-1]]]};
const FRENTE=[[-52,94,1],[-14,106,1],[26,104,-1],[62,92,-1]];
const SAI=[[1,0],[.5,.866],[-.5,.866],[-1,0],[-.5,-.866],[.5,-.866]];
function coletores(A,J){const S=J.S;for(const m in MAOS){const q=Math.min(4,S.mao[m]||0);if(!q)continue;const[t,gesto,P]=MAOS[m];let k=null,nota=1e9;for(const i in S.hex){const c=J.mapa[i],h=S.hex[i];if(c.t!=t||!h.rev||h.lobos)continue;const v=c.r+(h.ob||h.obra?50:0);if(v<nota){nota=v;k=i}}if(!k)continue;
  const c=J.mapa[k],h=S.hex[k],[X,Y]=M.pos(c);let L=h.ob||h.obra?FRENTE:P;if(t=='L'&&L==P)L=P.filter(p=>!(c.saida||[]).some(s=>{const n=Math.hypot(p[0],p[1]*1.3);return(p[0]*SAI[s.d][0]+p[1]*1.3*SAI[s.d][1])/n>.9}));L.slice(0,q).forEach((p,i)=>pessoa(A,'m'+m+i,gesto,X+p[0],Y+p[1],p[2],c.x*7+c.z*11+i*5,i))}}
const FT={};let ritmo=1,inverno=false,J_EST=0;
function trabalhadores(A,c,h,X,Y){const o=h.ob;if(!o?.n||h.lobos||(o.id=='plantacao'&&inverno))return;if(o.id=='moinho'&&(c.t=='R'||o.nv<2))return;const anda=!D_CONV.has(o.id)||(o.ef??1)>.05,nm=M.nomeDe(c,h),P=POSTO[o.id=='plantacao'?'campo':nm];if(!P)return;
 const v=r1(c.x+c.z*3)<.5?1:0;for(let i=0;i<Math.min(4,o.n);i++){const [px,py,l,outro,x2,y2]=P[1][i];pessoa(A,c.x+','+c.z+','+i,outro||P[0],X+px,Y+py,l,c.x*13+c.z*29+i*5,i+v,anda,x2!=null?[X+x2,Y+y2]:null)}}
const D_CONV=new Set(['moinho','padaria','adega','churrasqueira']);
// ida e volta entre dois pontos, com uma parada em cada ponta
function passeio(q,x,y,p,ligado){const d=Math.hypot(p[0]-x,p[1]-y),T=d/26,c=2*T+2.4;if(ligado&&!RM.matches)q.w=((q.w??q.v*7)+ritmo)%c;const t=(q.w||0)%c;let f,volta=false,anda=true;if(t<T)f=t/T;else if(t<T+1.2){f=1;anda=false}else if(t<2*T+1.2){f=1-(t-T-1.2)/T;volta=true}else{f=0;anda=false}return[x+(p[0]-x)*f,y+(p[1]-y)*f,(p[0]<x)!=volta,anda?(f*d/10.5|0)%4:1]}
function pessoa(A,id,gesto,x,y,l,s,qual,ligado=true,ate=null){const[L,D]=GESTO[gesto];let q=FT[id];if(!q)q=FT[id]={f:r1(s)*4|0,t:r1(s+2)*1.3,v:.9+r1(s+1)*.25,n:0};
 if(ate){const[a,b,v,f]=passeio(q,x,y,ate,ligado);A.push([b,g=>{sombra(g,a,b,12);quadro(g,'trabalho',104,84,L[0],f,a,b,.86,v)}]);return}
 if(!RM.matches&&ligado){q.t+=ritmo*q.v;let g=0;while(q.t>D[q.f]&&g++<8){q.t-=D[q.f];q.f=(q.f+1)%4;if(!q.f)q.n++;if(gesto=='pesca'&&q.f==2&&(q.n+qual)%4==3)q.t-=1.1}if(q.t>3)q.t=0}
 const ln=L[qual%L.length],f=q.f;A.push([y,g=>{sombra(g,x,y,12);quadro(g,'trabalho',104,84,ln,RM.matches?3:f,x,y,.86,l<0)}])}
// ---------- moinhos ----------
const GIRO={};
function moinho(A,c,h,X,Y){const o=h.ob,k=c.x+','+c.z,liga=o.n>0&&(o.ef??1)>.05&&!RM.matches;let q=GIRO[k];if(!q)q=GIRO[k]={a:r1(c.x*3+c.z)*6,v:0};const n=Math.min(4,o.n);
 if(c.t=='R'){q.v+=((liga?.85+(J_EST==1?-.3:0):0)-q.v)*Math.min(1,ritmo*1.2);q.a+=q.v*ritmo;const m=M.margem(c),g2=o.nv>1,x=X+m.x,y=Y+m.y,f=m.f,casa=M.img(g2?'agua2':'agua1'),roda=M.img(g2?'roda2':'roda1'),[bx,by,tx,ty]=g2?[62,130,110,113]:[54,105,93,85],R=(g2?68:57)*(g2?.62:.6),e=(g2?.62:.6),rx=(tx-bx+3)*f,ry=ty-by+1,fy=ry+R*.92;
  A.push([y+6,g=>{sombra(g,x,y+4,46,16);g.save();g.translate(x,y+12);g.scale(f,1);g.drawImage(casa,-bx,-by);g.restore();
   g.save();g.translate(x+rx,y+12+ry);g.beginPath();g.rect(-R*1.2,-R*1.4,R*2.4,R*2.28);g.clip();g.transform(.72*f,-.34,0,.92,0,0);g.rotate(q.a);g.drawImage(roda,-roda.width/2*e,-roda.height/2*e,roda.width*e,roda.height*e);g.restore();
   // água batendo nas pás
   const cx=x+rx,cy=y+12+fy-6;g.fillStyle='rgb(74 134 172/.55)';g.beginPath();g.ellipse(cx,cy+3,R*.62,6,-.3*f,0,7);g.fill();if(q.v>.1)for(let i=0;i<9;i++){const t=(tempo*1.7+i*.37)%1,s=r1(i*3+Math.floor(tempo*1.7+i*.37));g.fillStyle=`rgb(232 246 250/${.85*(1-t)})`;g.fillRect(Math.round(cx+(s-.5)*R*1.15+t*5*f),Math.round(cy-3-Math.sin(t*3.1)*9*s),2.4,2.4)}}]);
  for(let i=0;i<n&&i<m.p.length;i++){const[a,b,a2,b2]=m.p[i];pessoa(A,'mo'+k+i,'leva',X+a,Y+b,1,c.x*7+c.z*5+i*9,i,liga,[X+a2,Y+b2])}return}
 if(o.nv<2){if(liga)q.a+=.30*ritmo*(.7+n*.12);const B=Math.max(1,Math.ceil(n/2)),P=[];for(let i=0;i<n;i++){const an=q.a+(i%2)*Math.PI+(i>>1)*Math.PI/2;P.push([an,i])}
  const maos=an=>[X+Math.cos(an+.30)*80,Y+4+Math.sin(an+.30)*41-31];
  A.push([Y+2,g=>{for(let i=0;i<B;i++){const an=q.a+i*Math.PI/2,a=maos(an),b=maos(an+Math.PI);for(const[co,w]of[['#2e1b10',8],['#7a4f2b',5],['#a06d3e',2]]){g.strokeStyle=co;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(a[0],a[1]-(w==2?1:0));g.lineTo(b[0],b[1]-(w==2?1:0));g.stroke()}}g.fillStyle='#2e1b10';g.fillRect(X-7,Y-39,14,12);g.fillStyle='#8a5a32';g.fillRect(X-5,Y-37,10,8)}]);
  for(const[an,i]of P){const x=X+Math.cos(an)*80,y=Y+10+Math.sin(an)*41,v=Math.sin(an)>0;A.push([y,g=>{sombra(g,x,y,12);quadro(g,'trabalho',104,84,16,liga?(q.a*80/10.5+i*1.5|0)%4:1,x,y,.86,v)}])}return}
 // pás do moinho de vento
 const raj=.55+.45*Math.sin(tempo*.55-X*.0032-Y*.0016);q.v+=((liga?.55+.5*raj:.04)-q.v)*Math.min(1,ritmo*.8);if(!RM.matches)q.a+=q.v*ritmo;const g3=o.nv>2,p=M.img(g3?'pas2':'pas1'),[tx,ty,e]=g3?[-48,-50,.95]:[-57,-27,.88];
 A.push([Y+46,g=>{g.save();g.translate(X+tx,Y+ty);g.transform(.74,.33,0,.93,0,0);g.rotate(q.a);g.drawImage(p,-p.width/2*e,-p.height/2*e,p.width*e,p.height*e);g.restore()}])}
function fogo(g,x,y,e,n){if(RM.matches)return;const t=T(),l=.75+.25*Math.sin(t*9+n)*Math.sin(t*5.3),R=62*e*(.92+.08*l);g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,2,x,y,R);q.addColorStop(0,`rgb(255 150 50/${.20*l})`);q.addColorStop(1,'rgb(255 120 30/0)');g.fillStyle=q;g.beginPath();g.ellipse(x,y,R,R*.7,0,0,7);g.fill();g.restore();
 for(let i=0;i<5;i++){const f=((t*.23+i/5+n*.13)%1),a=Math.sin(Math.PI*Math.min(1,f*1.15))*.20;if(a<=0)continue;g.fillStyle=`rgb(214 208 196/${a})`;const s=Math.round((2.5+f*8)*e);const px=Math.round(x+(f*f*26+Math.sin(t*1.3+i*2)*3)*e),py=Math.round(y-10-f*66*e);g.beginPath();g.ellipse(px,py,s,s*.8,0,0,7);g.fill()}}
// bandos de pássaros que cruzam o mapa de vez em quando
const BY=[0,0,17,-3];
function passaros(g,J){if(RM.matches)return;const t=T(),c=26,n=Math.floor(t/c),f=(t%c)/15;if(f>1)return;const[X,Y]=M.pos(J.mapa[K(...CEN)]),e=r1(n)<.5?1:-1,yy=Y-260+r1(n+3)*380;for(let i=0;i<4;i++){const l=Math.ceil(i/2)*(i%2?1:-1),x=X+e*(-1000+f*2000-Math.abs(l)*44),y=yy+l*30+Math.sin(t*1.1+i)*7,q=[0,1,2,3][(t*8+i*1.7|0)%4],pl=Math.sin(t*.9+i)>.75?3:q;g.fillStyle='rgb(28 38 16/.16)';g.beginPath();g.ellipse(x,y+120,9,3.4,0,0,7);g.fill();quadro(g,'bichos',84,72,3,pl,x,y+BY[pl]*-1,.62,e<0)}}
export const agora=()=>tempo;
