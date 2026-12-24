import asyncio,base64,io
from PIL import Image
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=await b.new_page(reduced_motion='reduce');er=[];g.on('pageerror',lambda e:er.append(str(e)));await g.route('**/*firebaseio.com/**',lambda r:r.abort());await g.goto('http://localhost:8098/');await g.wait_for_function('window.__jogo&&__jogo.J.S&&!document.querySelector("#carga")',timeout=60000)
        u=await g.evaluate('''async()=>{const N=await import('./js/anima.js'),{J,M,D}=__jogo;window.requestAnimationFrame=()=>0;await new Promise(r=>setTimeout(r,200));
        const T=[['casa',1],['casa',2],['coleta',1,'O'],['pesca',1,'L'],['lenhador',1,'F'],['pedreira',1,'Q'],['caca',1,'C'],['argila',1,'B'],['plantacao',1,'G'],['pantano',1,'S'],['mina',1,'M'],['armazem',1],['armazem',2],['curandeiro',1],['curandeiro',2],['moinho',1],['moinho',2],['moinho',3],['moinho',1,'R'],['moinho',2,'R'],['padaria',1],['padaria',2],['adega',1],['adega',2],['churrasqueira',1],['churrasqueira',2],['cemiterio',1],['monumento',1],['coleta',2,'O'],['pesca',2,'L'],['lenhador',2,'F'],['pedreira',2,'Q'],['caca',2,'C'],['argila',2,'B'],['plantacao',2,'G'],['pantano',2,'S'],['mina',2,'M'],['poco',1],['poco',2],['porto',1,'K'],['porto',2,'K']];
        const S=2,cv=document.createElement('canvas');cv.width=7*311;cv.height=6*357;const x=cv.getContext('2d');let R=null;
        const acha=t=>{let m=null;for(let s=1;s<60;s++){J.nova(s);for(const c of Object.values(J.mapa))if(c.t==t&&(t!='K'||c.mar[0]&&c.mar[1])){if(t!='R')return[s,c];const n=M.margem(c).n+(M.margem(c).f>0?.05:0);if(!m||n>m[2])m=[s,c,n]}}return m};
        const falta=[];T.forEach(([id,nv,t='P'],i)=>{const a=acha(t);if(!a){falta.push(id);return}J.nova(a[0]);const c=J.mapa[a[1].x+','+a[1].z];c.v=1;c.img=null;const h={rev:true,ob:{id,nv,n:0,ef:1}},k=c.x+','+c.z,X=i%7*311,Y=(i/7|0)*357;
          x.save();x.beginPath();x.rect(X,Y,311,357);x.clip();x.drawImage(M.imagem(c,h,J.mapa),X,Y);const f={S:{hex:{[k]:h},mao:{},bat:{n:0,est:'livre',pos:'8,8'},feito:{},est:0},mapa:{[k]:c,'8,8':J.mapa['8,8']},armas:()=>[],fator:()=>1},q=M.pos(c);x.translate(X+155-q[0],Y+205-q[1]);N.vivos(x,f,.05,1,()=>{});x.restore()});
        return[falta,cv.toDataURL()]}''')
        print(u[0],er);im=Image.open(io.BytesIO(base64.b64decode(u[1].split(',')[1])));await b.close()
        im=im.resize((7*218,6*250),Image.LANCZOS);im.save('site/assets/predios.webp',quality=90);o=Image.new('RGB',im.size,'#33281e');o.paste(im,(0,0),im);o.save('z.png')
asyncio.run(main())
