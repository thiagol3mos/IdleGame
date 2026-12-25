// O mundo visto de longe: o mapa plano enrolado numa esfera, com a vila num polo e o grande oceano no outro.
import {K,CEN,MUNDO} from './motor.js';
const R3=Math.sqrt(3),VOLTA=37,XC=R3*(CEN[0]+(CEN[1]&1)/2),ZC=1.5*CEN[1];
const h1=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v)};
const n3=(x,y,z)=>{const f=Math.floor,u=t=>t*t*(3-2*t),X=f(x),Y=f(y),Z=f(z),a=u(x-X),b=u(y-Y),c=u(z-Z),l=(p,q,t)=>p+(q-p)*t;return l(l(l(h1(X,Y,Z),h1(X+1,Y,Z),a),l(h1(X,Y+1,Z),h1(X+1,Y+1,Z),a),b),l(l(h1(X,Y,Z+1),h1(X+1,Y,Z+1),a),l(h1(X,Y+1,Z+1),h1(X+1,Y+1,Z+1),a),b),c)};
const nz=v=>{const n=Math.hypot(...v)||1;return v.map(x=>x/n)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function globoFaz(M,POS){
 // rotação: linhas = direita, cima, frente
 let R=[[1,0,0],[0,1,0],[0,0,1]],sujo=true,chave='',oc=null,ox=null,im=null,geo={cx:0,cy:0,r:1},tempo=0,ultimo=0;
 const paraMapa=(X,Y)=>[(X-M.pos({x:CEN[0],z:CEN[1]})[0])/M.CW*R3,(Y-M.pos({x:CEN[0],z:CEN[1]})[1])/M.RH*1.5];
 const esfera=(u,v)=>{const a=Math.hypot(u,v)/R3,t=Math.min(Math.PI,a/VOLTA*Math.PI),f=Math.atan2(v,u),s=Math.sin(t);return[s*Math.cos(f),-s*Math.sin(f),Math.cos(t)]};
 const plano=w=>{const a=Math.acos(Math.max(-1,Math.min(1,w[2])))/Math.PI*VOLTA*R3,f=Math.atan2(-w[1],w[0]);return[a*Math.cos(f),a*Math.sin(f)]};
 const px=(u,v)=>{const c=M.pos({x:CEN[0],z:CEN[1]});return[c[0]+u/R3*M.CW,c[1]+v/1.5*M.RH]};
 const visto=w=>[dot(R[0],w),dot(R[1],w),dot(R[2],w)],volta=p=>[0,1,2].map(i=>R[0][i]*p[0]+R[1][i]*p[1]+R[2][i]*p[2]);
 const tela=(X,Y)=>{const p=visto(esfera(...paraMapa(X,Y)));return[geo.cx+p[0]*geo.r,geo.cy-p[1]*geo.r,p[2]]};
 function aponta(X,Y){const[u,v]=paraMapa(X,Y),f=esfera(u,v),n=esfera(u,v-.5),d=[0,1,2].map(i=>n[i]-f[i]),k=dot(d,f),c=nz(d.map((x,i)=>x-k*f[i]));R=[cruz(c,f),c,f];sujo=true}
 function gira(dx,dy){const a=dx/geo.r,b=dy/geo.r,[X,Y,Z]=R,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b);const X1=X.map((v,i)=>v*ca+Z[i]*sa),Z1=X.map((v,i)=>-v*sa+Z[i]*ca),Y2=Y.map((v,i)=>v*cb-Z1[i]*sb),Z2=Y.map((v,i)=>v*sb+Z1[i]*cb);R=[nz(X1),nz(Y2),nz(Z2)];sujo=true}
 const frente=()=>px(...plano(R[2]));
 function ponto(x,y){const a=(x-geo.cx)/geo.r,b=-(y-geo.cy)/geo.r,q=a*a+b*b;if(q>1)return null;const[u,v]=plano(volta([a,b,Math.sqrt(1-q)]));return Math.hypot(u,v)/R3>MUNDO?null:px(u,v)}
 const sol=nz([-.5,.55,.78]);
 function pinta(J){const S=J.S,q=2,n=Math.round(geo.r/q),D=2*n+2;if(!oc||oc.width!=D){oc=document.createElement('canvas');oc.width=oc.height=D;ox=oc.getContext('2d');im=ox.createImageData(D,D)}const a=im.data,ne=M.neveAtual();a.fill(0);
  for(let y=0;y<D;y++)for(let x=0;x<D;x++){const X=(x-D/2+.5)/n,Y=-(y-D/2+.5)/n,r=X*X+Y*Y;if(r>1)continue;const Z=Math.sqrt(1-r),w0=R[0][0]*X+R[1][0]*Y+R[2][0]*Z,w1=R[0][1]*X+R[1][1]*Y+R[2][1]*Z,w2=R[0][2]*X+R[1][2]*Y+R[2][2]*Z;
   const an=Math.acos(Math.max(-1,Math.min(1,w2)))/Math.PI*VOLTA*R3,rr=Math.hypot(w0,w1)||1e-6,u=an*w0/rr+XC,v=-an*w1/rr+ZC;
   // hexágono mais perto e quanto falta para o vizinho
   const z0=Math.round(v/1.5);let d1=1e9,d2=1e9,cx=0,cz=0;for(let z=z0-1;z<=z0+1;z++){const xx=Math.round(u/R3-(z&1)/2);for(let i=xx-1;i<=xx+1;i++){const e=(u-R3*(i+(z&1)/2))**2+(v-1.5*z)**2;if(e<d1){d2=d1;d1=e;cx=i;cz=z}else if(e<d2)d2=e}}
   const k=cx+','+cz,c=J.mapa[k],h=c&&S.hex[k];let col;const bor=d2-d1<.42;
   if(h?.rev){const b=M.COR[c.t],br=.92+h1(cx,cz,3)*.16;col=[b[0]*br,b[1]*br,b[2]*br];if(ne&&M.NEVADO.has(c.t)){const f=ne*(c.t=='K'?.45:c.t=='F'?.6:.85);col=[col[0]+(226-col[0])*f,col[1]+(236-col[1])*f,col[2]+(242-col[2])*f]}if(bor)col=col.map(q=>q*(c.t=='~'?.92:.82));if(h.ob&&d1<.35)col=[255,205,110]}
   else{const f=n3(w0*4+7,w1*4,w2*4)*.6+n3(w0*9,w1*9+3,w2*9)*.4,g=108+f*98;col=[g-14,g+2,g+12];if(bor)col=col.map(q=>q*.955)}
   let L=.32+.8*Math.max(0,X*sol[0]+Y*sol[1]+Z*sol[2]);L=Math.round(L*16)/16;const i=(y*D+x)*4;a[i]=col[0]*L;a[i+1]=col[1]*L;a[i+2]=Math.min(255,col[2]*L+(1-L)*12);a[i+3]=255}
  ox.putImageData(im,0,0)}
 function hexa(g,x,y,r,f,b,l){g.beginPath();for(let i=0;i<6;i++){const t=Math.PI/3*i+Math.PI/6;g.lineTo(x+r*Math.cos(t),y+r*Math.sin(t))}g.closePath();g.fillStyle=f;g.fill();if(b){g.strokeStyle=b;g.lineWidth=l;g.stroke()}}
 // planetas distantes: já aparecem no céu desde o começo
 function planeta(g,x,y,r,A,anel){const p=3;for(let j=-r;j<r;j+=p)for(let i=-r;i<r;i+=p){const d=(i*i+j*j)/(r*r);if(d>1)continue;const l=Math.max(.25,Math.min(1,.75-(i+j)/r*.45)),s=n3(i/9+x,j/5+y,1)>.55?1:0;g.fillStyle=`rgb(${A[s].map(v=>v*l|0).join(' ')})`;g.fillRect(x+i|0,y+j|0,p,p)}if(anel){g.save();g.translate(x,y);g.rotate(-.35);g.strokeStyle='rgb(214 190 140/.8)';g.lineWidth=3;g.beginPath();g.ellipse(0,0,r*1.75,r*.42,0,-.15,Math.PI+.15);g.stroke();g.restore()}}
 function desenha(g,W,H,dpr,J,dt){tempo+=dt;const w=W/dpr,h=H/dpr,S=J.S;const r=Math.min(w,h)*.41;if(Math.abs(r-geo.r)>.5||geo.cx!=w/2||geo.cy!=h/2){geo={cx:w/2,cy:h/2,r};sujo=true}
  let n=0;for(const k in S.hex)if(S.hex[k].rev)n++;const ch=n+'|'+M.neveAtual()+'|'+J.obras().length+'|'+S.semente;if(ch!=chave){chave=ch;sujo=true}if(sujo){pinta(J);sujo=false}
  g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#0c1318';g.fillRect(0,0,w,h);for(let i=0;i<240;i++){const b=.2+h1(i,7,1)*.6,t=i%9?b:b*(.6+.4*Math.sin(tempo*1.3+i));g.fillStyle=`rgb(240 232 211/${t.toFixed(2)})`;const s=h1(i,4,4)>.8?3:2;g.fillRect(h1(i,1,1)*w|0,h1(i,9,2)*h|0,s,s)}
  planeta(g,w*.13,h*.30,Math.min(30,w*.045),[[176,84,56],[206,116,76]]);planeta(g,w*.86,h*.70,Math.min(24,w*.04),[[196,170,112],[226,204,150]],1);if(w>700)planeta(g,w*.80,h*.22,12,[[150,160,170],[190,198,205]]);
  const{cx,cy}=geo,a=g.createRadialGradient(cx,cy,r*.96,cx,cy,r*1.12);a.addColorStop(0,'rgb(140 200 220/.42)');a.addColorStop(1,'rgb(140 200 220/0)');g.fillStyle=a;g.beginPath();g.arc(cx,cy,r*1.12,0,7);g.fill();
  g.imageSmoothingEnabled=false;g.drawImage(oc,cx-oc.width,cy-oc.height,oc.width*2,oc.height*2);g.imageSmoothingEnabled=true;
  const marca=(X,Y,f,b,ic,t,q)=>{const[x,y,z]=tela(X,Y);if(z<.12)return;const l=g.createRadialGradient(x,y,2,x,y,q*2.6);l.addColorStop(0,'rgb(255 205 110/.6)');l.addColorStop(1,'rgb(255 190 90/0)');g.fillStyle=l;g.fillRect(x-q*3,y-q*3,q*6,q*6);hexa(g,x,y,q,f,b,Math.max(2,q/7));const p=POS[ic];g.drawImage(M.img('icones'),p[0]*128,p[1]*128,128,128,x-q*.7,y-q*.72,q*1.4,q*1.4);if(t){g.font=`800 ${Math.max(14,q*.72)|0}px N,sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#14100c';g.strokeText(t,x,y+q*1.95);g.fillStyle='#ffd98a';g.fillText(t,x,y+q*1.95)}};
  const b=S.bat,c0=M.pos({x:CEN[0],z:CEN[1]}),e=J.mapa[b.alvo||b.pos];if(b.n&&e&&e.r>2)marca(...M.pos(e),'#3c5a2a','#f1e8d3','batedores','',13);marca(...c0,'#7a4a17','#f4c25a','fogo','Tua vila',Math.min(26,r*.09));
  const T=Object.keys(S.hex).length,pc=n/T*100;g.font='800 22px N,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle='#f1e8d3';const yt=w<900?Math.max(110,cy-r-52):40;g.fillText('O mundo',cx,yt);g.font='400 16px N,sans-serif';g.fillStyle='#d9c9a4';g.fillText(`${pc<1?'Menos de 1%':Math.floor(pc)+'%'} explorado`,cx,yt+22)}
 return{aponta,frente,gira,ponto,desenha}}
