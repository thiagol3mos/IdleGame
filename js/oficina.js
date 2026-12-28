// Oficina: calcula costa, rio, lago e areia em outro núcleo do processador, com as mesmas contas do mapa
globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};
const fila=[];let M=null;const faz=d=>{if(d.tipo=='dados'){M.recebe(d.L);return}try{const r=M.calcula(d);postMessage(r,[r.im,r.mk].filter(Boolean))}catch(e){postMessage({id:d.id,erro:String(e)})}};
onmessage=e=>M?faz(e.data):fila.push(e.data);
import('./mapa.js').then(m=>{M=m;fila.forEach(faz)}).catch(e=>postMessage({morta:String(e)}));
