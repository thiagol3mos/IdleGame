# uso: python3 publicar.py N   -> acerta a versão e a lista de arquivos do sw.js
import sys,re,os
v=sys.argv[1];R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/';p=R+'js/ui.js';s=open(p).read();open(p,'w').write(re.sub(r"VERSAO='v\d+'",f"VERSAO='v{v}'",s))
L=sorted(os.path.relpath(os.path.join(d,f),R) for d,_,fs in os.walk(R) for f in fs if f not in('sw.js','README.md') and not f.startswith('.') and '/.git' not in d and '/ferramentas' not in d)
open(R+'sw.js','w').write("// Idle Game: guarda tudo para jogar sem internet. Gerado por publicar.py\nconst CACHE='idlegame-v"+v+"';\nconst FILES="+repr(['./']+['./'+x for x in L]).replace("'",'"')+""";
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('idlegame-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// tudo sai do cache da mesma versão; a versão nova entra na próxima abertura
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(CACHE).then(c=>c.match(e.request.mode==='navigate'?'./index.html':e.request)).then(r=>r||fetch(e.request)))});
""")
print(len(L),'arquivos, versão',v)
