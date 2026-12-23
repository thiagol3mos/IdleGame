// Save na nuvem: o mesmo banco do Dungeon Quest, em uma pasta só deste jogo.
const BASE='https://dungeonquest-thiagolemos-default-rtdb.firebaseio.com/salas/idlegame',META='idlegame.nuvem.v1',ANT='idlegame.anterior.v1';
const L='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',sorte=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),x=>L[x%32]).join('');
let m={};try{m=JSON.parse(localStorage.getItem(META))||{}}catch(e){}
const guarda=()=>{try{localStorage.setItem(META,JSON.stringify(m))}catch(e){}};
if(!m.jogador)m.jogador=sorte(24);if(!m.aparelho)m.aparelho=sorte(10);guarda();
export const est={situacao:'',quando:0,codigo:null,outro:false,ocupado:false};
async function rede(c,v,op={}){const ab=new AbortController(),r=setTimeout(()=>ab.abort(),op.ms||8000);try{const q=await fetch(`${BASE}/${c}.json`,{cache:'no-store',signal:ab.signal,...(v===undefined?{}:{method:'PUT',body:JSON.stringify(v),keepalive:JSON.stringify(v).length<50000})});if(!q.ok)throw Error('rede '+q.status);return await q.json()}finally{clearTimeout(r)}}
const conta=()=>'contas/'+m.jogador;
const vale=s=>s&&s.v==1&&(s.vilas>1||Object.keys(s.conhec||{}).length>0||(s.falhas||[]).length>0);
export const temAnterior=()=>{try{return!!localStorage.getItem(ANT)}catch(e){return false}};
export const lerAnterior=()=>{try{return JSON.parse(localStorage.getItem(ANT))}catch(e){return null}};
export const porAnterior=s=>{try{localStorage.setItem(ANT,JSON.stringify(s))}catch(e){}};
// Antes de começar: devolve a partida que vale, a deste aparelho ou a da nuvem.
export async function abrir(local,forcar){est.outro=false;try{const c=await rede(conta()+'/info',undefined,{ms:4000});let s=local;
 if(c&&c.q!==m.base&&(forcar||!vale(local)||c.q>(local.quando||0))){const d=JSON.parse(await rede(conta()+'/save'));if(d&&d.v==1){if(vale(local))porAnterior(local);s=d}}
 if(c)m.base=c.q;await rede(conta()+'/dono',m.aparelho);guarda();est.situacao=c?'ok':'';est.quando=c?c.q:0;return s}catch(e){est.situacao='fora';return local}}
// Sobe a partida. Se outro aparelho abriu o jogo depois, não sobe nada e avisa.
export async function subir(s){if(est.ocupado||est.outro||!vale(s))return;est.ocupado=true;try{const d=await rede(conta()+'/dono');if(d&&d!==m.aparelho){est.outro=true;return}if(!d)await rede(conta()+'/dono',m.aparelho);const q=s.quando;await rede(conta()+'/save',JSON.stringify(s));await rede(conta()+'/info',{q});m.base=q;guarda();est.situacao='ok';est.quando=Date.now()}catch(e){est.situacao='fora'}finally{est.ocupado=false}}
export async function conferir(){if(est.outro)return;try{const d=await rede(conta()+'/dono');if(d&&d!==m.aparelho)est.outro=true}catch(e){}}
export async function gerar(s){est.codigo=null;await rede(conta()+'/save',JSON.stringify(s));await rede(conta()+'/info',{q:s.quando});m.base=s.quando;guarda();for(let i=0;i<6;i++){const c=sorte(6);if(await rede('links/'+c)==null){await rede('links/'+c,{p:m.jogador,t:Date.now()});return est.codigo=c}}throw Error('codigo')}
// Devolve a partida da nuvem do outro aparelho, ou null se o código não existe (vale por 1 dia).
export async function usarCodigo(c,local){const r=await rede('links/'+c);if(!r||!r.p||Date.now()-r.t>864e5)return null;if(r.p===m.jogador)return local;const antigo={...m};m.jogador=r.p;m.base=null;const s=await abrir(local,true);if(est.situacao=='fora'){m=antigo;guarda();throw Error('rede')}guarda();rede('links/'+c,null).catch(()=>{});return s}
