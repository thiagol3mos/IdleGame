// Motor dos hexágonos: cada um é calculado a partir dos 6 vizinhos. Direções 0=L,1=SE,2=SO,3=O,4=NO,5=NE.
// Lados na convenção do Thiago: 1=NE, 2=L, 3=SE, 4=SO, 5=O, 6=NO.
export const lado=d=>(d+1)%6+1;
export const AP=Math.sqrt(3)/2,C=[0,1,2,3,4,5].map(d=>[Math.cos(d*Math.PI/3),Math.sin(d*Math.PI/3)]);
export const LARG={r:.2,c:.105,m:.36};
export const RAIO=6,CEN=[8,8];
export const K=(x,z)=>x+','+z;
export const viz=(x,z)=>z&1?[[x+1,z],[x+1,z+1],[x,z+1],[x-1,z],[x,z-1],[x+1,z-1]]:[[x+1,z],[x,z+1],[x-1,z+1],[x-1,z],[x-1,z-1],[x,z-1]];
const cubo=(x,z)=>[x-(z-(z&1))/2,z];
export const dist=(a,b)=>{const p=cubo(...a),q=cubo(...b),u=p[0]-q[0],v=p[1]-q[1];return Math.max(Math.abs(u),Math.abs(v),Math.abs(u+v))};
export const anel=(x,z)=>dist([x,z],CEN);
export const hexd=(x,z)=>Math.max(...C.map(c=>x*c[0]+z*c[1]));
const hsh=(x,y)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
const ruido=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),f=t=>t*t*(3-2*t),u=f(x-X),v=f(y-Y),a=hsh(X,Y),b=hsh(X+1,Y),c=hsh(X,Y+1),d=hsh(X+1,Y+1);return(a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v-.5};
const smin=(a,b,k)=>{if(k<1e-4)return Math.min(a,b);const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4};
export const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ss=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
const sd=(x,z,a,b,c,d)=>{const vx=c-a,vz=d-b,t=cl(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz||1));return[Math.hypot(x-a-vx*t,z-b-vz*t),t]};
export const preparar=c=>{c.pol=c.lig.map(({a,b,ra,rb})=>{const p=[C[a][0]*AP,C[a][1]*AP],q=b==null?[0,0]:[C[b][0]*AP,C[b][1]*AP],P=[];for(let i=0;i<=14;i++){const t=i/14,u=1-t;P.push(b==null?[p[0]*u,p[1]*u,ra+(rb-ra)*t]:[u*u*p[0]+t*t*q[0],u*u*p[1]+t*t*q[1],ra+(rb-ra)*ss(.1,.9,t)])}return P});
 c.seg=c.mar.map((m,d)=>{if(!m)return null;const t=[-C[d][1],C[d][0]],e=[C[d][0]*AP,C[d][1]*AP];return[e[0]-t[0]/2,e[1]-t[1]/2,e[0]+t[0]/2,e[1]+t[1]/2]}).filter(Boolean);return c};
export const campo=(c,x,z,semCanal)=>{const wx=x+c.ox,wz=z+c.oz,h=hexd(x,z),k=.14*cl((AP-h)/.28);let w=9,s=9;
 for(let j=0;j<c.pol.length;j++){if(semCanal&&c.lig[j].canal)continue;const P=c.pol[j];let m=9;for(let i=1;i<P.length;i++){const A=P[i-1],B=P[i],[q,t]=sd(x,z,A[0],A[1],B[0],B[1]),v=q-(A[2]+(B[2]-A[2])*t);if(v<m)m=v}w=w>8?m:smin(w,m,k)}
 if(w<8)w+=ruido(wx*4,wz*4)*.035;
 for(const g of c.seg)s=Math.min(s,sd(x,z,...g)[0]);if(s<8){const m=s-.4+ruido(wx*2.6+40,wz*2.6)*.13;w=w>8?m:smin(w,m,k*1.6)}
 return[w,s,h]};

// ---------- criação do mundo ----------
// os 6 círculos do começo são sorteados com garantias; dali para fora, o mundo continua por ruído até o grande oceano
export const MUNDO=30;
// v: 4 = vulcão certo até o 6º círculo; 3 = barreiro certo até o 3º círculo, sem lobos; 2 = montanha certa no 4º círculo e caverna certa no 5º, sem lobos; vilas mais velhas continuam com o mapa delas
export function criarMundo(semente,LOBOS,v=1){for(let i=0;i<50;i++){const M=sortear((semente+i*7717)>>>0,LOBOS,v);if(M)return vulcao(ampliar(M,semente,LOBOS,v),v)}throw Error('mundo')}
function vulcao(M,v){if(v<4)return M;const L=Object.values(M).filter(c=>c.r<=6);if(L.some(c=>c.t=='X'))return M;const perto=c=>viz(c.x,c.z).some(p=>'MVED'.includes(M[K(...p)]?.t||'-'));for(const t of['E','F','P','O','U','D']){const q=L.filter(c=>c.t==t&&c.r>4&&!c.lig.length&&(t!='D'&&t!='E'||L.filter(x=>x.t==t).length>1)).sort((a,b)=>perto(b)-perto(a)||b.r-a.r||a.z-b.z||a.x-b.x)[0];if(q){q.t='X';q.lobos=q.lobos0=0;return M}}return M}
const CLIMA={frio:'MMVXFFPQPF',umido:'SSBFFPPLSF',seco:'EDDEPUCEQD',temp:'PPFFCOGPBQPO'},GRUPO={M:'frio',V:'frio',X:'frio',S:'umido',B:'umido',E:'seco',D:'seco',U:'seco'};
function ampliar(M,semente,LOBOS,v){const a=(semente%7919)*1.37,b=(semente%6101)*2.11,f=(x,z,e,o)=>ruido(x/e+a+o,z/e+b-o)+ruido(x/e*2.1+a-o,z/e*2.1+b+o)*.5+ruido(x/e*4.3+o,z/e*4.3+a)*.25,S=(x,z,n)=>hsh(x*31+n*977+(semente&65535),z*57-n*431+(semente>>>16));
 const borda=Object.values(M).filter(c=>c.r==RAIO),novo=[];
 for(let z=CEN[1]-MUNDO;z<=CEN[1]+MUNDO;z++)for(let x=CEN[0]-MUNDO-1;x<=CEN[0]+MUNDO+1;x++){const r=anel(x,z);if(r<=RAIO||r>MUNDO)continue;
  const ox=Math.sqrt(3)*(x+(z&1)/2),oz=1.5*z,p=borda.reduce((m,c)=>{const d=(c.ox-ox)**2+(c.oz-oz)**2;return d<m[0]?[d,c]:m},[1e9])[1],w=Math.max(0,1-(r-RAIO)/5);
  let e=f(ox,oz,11,3)*1.5+.12-ss(MUNDO-7,MUNDO-1,r)*1.6;e+=(p.t=='~'?-.75:.6)*w;
  const viva=viz(x,z).some(q=>{const c=M[K(...q)];return c&&c.r<=RAIO&&c.t!='~'&&c.t!='K'});
  const c={x,z,r,v:1+Math.floor(S(x,z,1)*3),mar:[],lig:[],ox,oz,t:!viva&&(e<0||r>=MUNDO-1)?'~':''};M[K(x,z)]=c;novo.push(c);
  if(c.t)continue;const T=f(ox,oz,13,40),U=f(ox,oz,12,80);let g=T<-.2?'frio':U>.2?'umido':U<-.2?'seco':'temp';if(S(x,z,2)<w&&GRUPO[p.t])g=GRUPO[p.t];const L=CLIMA[g];c.g=L[Math.floor(S(x,z,3)*L.length)]}
 for(const c of novo)if(!c.t)c.t=viz(c.x,c.z).some(p=>M[K(...p)]?.t=='~')?'K':c.g;
 for(const c of Object.values(M))if(c.t=='K'){c.mar=viz(c.x,c.z).map(p=>M[K(...p)]?.t=='~');if(c.r<=RAIO)preparar(c)}
 for(const c of novo){delete c.g;const ch=(LOBOS[c.t]||0)*.7;c.lobos=S(c.x,c.z,4)<ch?(c.r<=12?12:c.r<=20?15:18):0;c.lobos0=c.lobos;preparar(c)}
 return M}
function sortear(semente,LOBOS,v){
 let sd0=semente>>>0||1;const R=()=>{sd0=(Math.imul(sd0,1664525)+1013904223)>>>0;return sd0/4294967296},pick=a=>a[Math.floor(R()*a.length)],emb=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const cells=[];for(let z=0;z<=CEN[1]*2;z++)for(let x=0;x<=CEN[0]*2;x++)if(anel(x,z)<=RAIO)cells.push([x,z]);
 const T={},ang=(x,z)=>Math.atan2((z-CEN[1])*1.5,(x+(z&1)/2-CEN[0])*1.732);
 T[K(...CEN)]='A';const v1=viz(...CEN),tip=emb(['F','L','O','P','P','P']);v1.forEach((p,i)=>T[K(...p)]=tip[i]);
 const lagoDir=tip.indexOf('L'),lago=v1[lagoDir];
 // o mar fica para o lado do lago, com alguma folga
 const aMar=lagoDir*Math.PI/3+(R()-.5)*.9,dif=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 const giro=R()<.5?1:-1;
 for(const [x,z] of cells){const r=anel(x,z),k=K(x,z);if(T[k])continue;const a=ang(x,z);
  if(r>=5&&dif(a,aMar)<.62){T[k]='~';continue}
  if(r==2){T[k]=pick(['P','P','P','F','F','C','O','B','P']);continue}
  const reg=[['frio',aMar+giro*1.75],['umido',aMar+Math.PI],['seco',aMar-giro*1.75]].map(q=>[q[0],dif(a,q[1])]).sort((p,q)=>p[1]-q[1])[0];
  const g=reg[1]<.72?reg[0]:'temp';
  T[k]=g=='frio'?(r<5?pick(['F','F','P','Q','C','P']):pick(['M','M','V','M','X','F'])):g=='umido'?pick(['S','B','P','F','S','P','F']):g=='seco'?(r<4?pick(['P','C','O','P','G']):pick(['E','D','D','E','P','U'])):pick(['P','F','C','O','P','G','P'])}
 // garantias: pedreira no 2º círculo, campo de caça no 2º, pântano no 3º, campo fértil no 3º, montanha ou caverna no 5º
 const garante=(r,tipos,novo,ev=[])=>{const a=cells.filter(p=>anel(...p)==r);if(!a.some(p=>tipos.includes(T[K(...p)]))){const b=a.filter(p=>!('~'+ev.join('')).includes(T[K(...p)])&&dif(ang(...p),aMar)>.8);T[K(...pick(b))]=novo}};
 garante(2,'Q','Q');garante(2,'C','C',['Q']);garante(3,'S','S');garante(3,'G','G',['S']);if(v>2&&!cells.some(p=>[2,3].includes(anel(...p))&&T[K(...p)]=='B'))garante(3,'B','B',['S','G']);if(v>1){garante(4,'M','M',['S','G']);garante(5,'V','V',['M'])}else garante(5,'MV','M');
 // rio do lago até a costa: caminho mais barato
 const vm=(x,z)=>viz(x,z).some(p=>T[K(...p)]=='~'),custo={},de={},fila=[[0,lago]];custo[K(...lago)]=0;let fim=null;
 while(fila.length){fila.sort((a,b)=>a[0]-b[0]);const [c,p]=fila.shift();if(vm(...p)&&anel(...p)>1){fim=p;break}for(const q of viz(...p)){const k=K(...q);if(!T[k]||anel(...q)<2||T[k]=='~'||'QSC'.includes(T[k]))continue;const n=c+1+R()*1.6;if(!(k in custo)||n<custo[k]){custo[k]=n;de[k]=p;fila.push([n,q])}}}
 const rio=[];for(let p=fim;p;p=de[K(...p)])rio.unshift(p);
 rio.slice(1).forEach(p=>T[K(...p)]='R');
 const M={};
 for(const [x,z] of cells){let t=T[K(x,z)];if(t!='~'&&t!='L'&&vm(x,z))t='K';M[K(x,z)]={x,z,r:anel(x,z),t,v:1+Math.floor(R()*3),mar:[],lig:[],ox:Math.sqrt(3)*(x+(z&1)/2),oz:1.5*z}}
 for(const c of Object.values(M))if(c.t=='K')c.mar=viz(c.x,c.z).map(p=>M[K(...p)]?.t=='~');
 // campo fértil perde sentido na costa; garante um vizinho de água doce quando der
 const D=(a,b)=>viz(...a).findIndex(p=>p[0]==b[0]&&p[1]==b[1]);
 rio.forEach((p,i)=>{const c=M[K(...p)],a=i?D(p,rio[i-1]):null,b=i<rio.length-1?D(p,rio[i+1]):null;if(!i)c.saida=[{d:b,ra:LARG.r}];else if(b==null){const S=c.mar.map((m,d)=>m?d:-1).filter(d=>d>=0),e=S.sort((q,r)=>Math.abs(3-((q-a+6)%6))-Math.abs(3-((r-a+6)%6)))[0];c.lig.push({a,b:e,ra:LARG.r,rb:LARG.m})}else c.lig.push({a,b,ra:LARG.r,rb:LARG.r});if(i)c.rioDe=a});
 const mr=rio.slice(1).filter(p=>M[K(...p)].t=='R');
 const viza=mr.flatMap(p=>viz(...p)).map(p=>M[K(...p)]).filter(c=>c&&c.r>=2&&'PFOB'.includes(c.t)&&!c.lig.length);
 if(viza.length&&!viza.some(c=>c.t=='G'))pick(viza).t='G';
 for(const c of Object.values(M)){const ch=c.r>=3?LOBOS[c.t]||0:0;c.lobos=R()<ch?Math.min(4,c.r-1)*3:0;c.lobos0=c.lobos;preparar(c)}
 if(v>1)for(const[r,t]of[[4,'M'],[5,'V']]){const L=Object.values(M).filter(c=>c.r==r&&c.t==t),c=L.find(c=>!c.lobos)||L[0];if(c)c.lobos=c.lobos0=0}
 if(v>2){const L=Object.values(M).filter(c=>c.t=='B'&&c.r<4).sort((a,b)=>a.r-b.r),c=L.find(c=>!c.lobos)||L[0];if(c)c.lobos=c.lobos0=0}
 const A=Object.values(M),q=(r,t)=>A.some(c=>c.r==r&&t.includes(c.t));if(!fim||!q(2,'Q')||!q(2,'C')||!q(3,'S')||v>2&&!A.some(c=>c.t=='B'&&c.r<4)||(v>1?!q(4,'M')||!q(5,'V'):!q(5,'MV'))||!A.some(c=>c.t=='G'&&viz(c.x,c.z).some(p=>'RL'.includes(M[K(...p)]?.t))))return null;
 return M;
}
