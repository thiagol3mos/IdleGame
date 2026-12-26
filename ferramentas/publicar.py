# uso: python3 publicar.py N   -> acerta a versão e a lista de arquivos do sw.js
import sys,re,os
v=sys.argv[1];R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';p=R+'js/ui.js';s=open(p).read();open(p,'w').write(re.sub(r"VERSAO='v\d+'",f"VERSAO='v{v}'",s))
L=sorted(os.path.relpath(os.path.join(d,f),R) for d,_,fs in os.walk(R) for f in fs if f not in('sw.js','README.md') and not f.startswith('.') and '/.git' not in d and '/ferramentas' not in d)
import hashlib,json
H={'./'+x:hashlib.md5(open(R+x,'rb').read()).hexdigest()[:10] for x in L};H['./']=H['./index.html']
open(R+'sw.js','w').write("// Idle Game: guarda tudo para jogar sem internet. Gerado por publicar.py\nconst CACHE='idlegame-v"+v+"',LISTA='./__lista';\nconst FILES="+json.dumps(H)+""";
// só baixa o que mudou: o resto é copiado da versão que já estava no aparelho
async function instala(){const novo=await caches.open(CACHE);let velho=null,tem={};for(const k of await caches.keys())if(k.startsWith('idlegame-')&&k!==CACHE){const c=await caches.open(k),l=await c.match(LISTA);if(l){velho=c;tem=await l.json()}}
 const fila=Object.keys(FILES),um=async()=>{for(let f;f=fila.pop();){if(await novo.match(f)&&f!=='./'&&!f.endsWith('.js')&&!f.endsWith('.css')&&!f.endsWith('.html'))continue;let r=velho&&tem[f]===FILES[f]?await velho.match(f):null;if(!r){r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw Error(f)}await novo.put(f,r)}};
 await Promise.all([...Array(8)].map(um));await novo.put(LISTA,new Response(JSON.stringify(FILES)));return self.skipWaiting()}
self.addEventListener('install',e=>e.waitUntil(instala()));
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('idlegame-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// tudo sai do cache da mesma versão; a versão nova entra ao recarregar
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request)).then(r=>r||fetch(e.request)))});
""")
print(len(L),'arquivos, versão',v)
