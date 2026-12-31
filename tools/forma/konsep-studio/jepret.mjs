// Rancangan kasar studio baru (pilihan A, B, C), hanya untuk memilih bentuk; bukan aset jadi.
// Pakai: node tools/forma/konsep-studio/jepret.mjs C <awalan-keluar> '[[x,y,z, lihat x,y,z, lensa, "siang"|"malam"|"dalam"]]'
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
import {STOK} from '../stok-cerita.mjs';
const D=import.meta.dirname,ROOT=path.resolve(D,'../../..'),[mana,keluar,kam]=process.argv.slice(2);
let kit=fs.readFileSync(ROOT+'/motion/kit/forma.js','utf8');kit=kit.slice(0,kit.indexOf('/* ============ [kit] HIAS FORMA'));
const info=Object.fromEntries(STOK.map(s=>[s.kunci,{halus:s.halus,kotor:s.kotor,poros:s.poros,anak:s.anak,buka:s.buka}]));
const H=`<!DOCTYPE html><meta charset="utf-8"><canvas id="c"></canvas><script src="/engine/three.iife.min.js"></script><script src="/engine/three-gltf.iife.min.js"></script><script>
var V3=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),DEG=Math.PI/180,C=h=>new THREE.Color(h);
var rng=s=>{let a=s*7919+13;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
var kanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};var tekstur=c=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
</script><script src="/kit.js"></script><script src="/st/alat.js"></script><script src="/st/desain.js"></script><script>
const INFO=${JSON.stringify(info)};
const cv=document.getElementById('c'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;
const S=new THREE.Scene(),langit=new THREE.HemisphereLight('#dfe9f2','#8a7a62',1.4),surya=new THREE.DirectionalLight('#fff1d8',3.4),cam=new THREE.PerspectiveCamera(50,16/10,.05,400);S.add(langit,surya,surya.target);surya.castShadow=true;surya.shadow.mapSize.set(4096,4096);surya.shadow.bias=-.0004;surya.shadow.normalBias=.04;Object.assign(surya.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:120});
window.bangun=async(n)=>{G=new THREE.Group();S.add(G);halaman();DESAIN[n]();zonaTetap();for(const[g,k,x,y,z,r,o]of antre){if(!GLB[k]){const b=await(await fetch('/assets/forma/'+k+'.glb')).arrayBuffer();GLB[k]=await new Promise((o,g)=>new THREE.GLTFLoader().parse(b,'',o,g))}const s=INFO[k],a=formaAktor(k,s);await Promise.all(FORMA_ANTRE.splice(0));if(s.buka?.length)formaBuka(a,s.buka,true);const w=new THREE.Group();w.add(a);w.position.set(x,y,z);w.rotation.y=r*DEG;g.add(w)}};
window.foto=(q)=>{const[x,y,z,a,b,c,l,m]=q;R.setSize(1360,850,false);const malam=m==='malam',dalam=m==='dalam';S.background=C(malam?'#10182b':'#a9c6d6');S.fog=new THREE.Fog(malam?'#10182b':'#a9c6d6',60,160);langit.intensity=malam?.22:dalam?1.0:1.5;langit.color.set(malam?'#6f86c0':'#dfe9f2');surya.intensity=malam?.35:dalam?2.6:3.3;surya.color.set(malam?'#8fa6e0':'#fff1d8');surya.position.set(-26,34,30);R.toneMappingExposure=malam?1.25:dalam?1.05:1.0;S.traverse(o=>{if(o.isPointLight)o.intensity=o.userData.dasar*(malam?1.5:dalam?1.15:.7)});
cam.fov=l;cam.position.set(x,y,z);cam.lookAt(a,b,c);cam.updateProjectionMatrix();R.render(S,cam);return cv.toDataURL('image/jpeg',.92)};window.siap=1;</script>`;
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')return r.writeHead(200,{'content-type':'text/html'}),r.end(H);if(u==='/kit.js')return r.end(kit);const p=u.startsWith('/st/')?path.join(D,u.slice(4)):path.join(ROOT,u);if(!fs.existsSync(p)){r.writeHead(404);return r.end()}fs.createReadStream(p).pipe(r)}).listen(0,'127.0.0.1');await new Promise(o=>srv.on('listening',o));
const {chromium}=createRequire(import.meta.url)('playwright');
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'}),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()==='error'&&!/404/.test(m.text())&&console.log('ERR',m.text().slice(0,300)));
await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForFunction(()=>window.siap,null,{timeout:30000});await p.evaluate(n=>bangun(n),mana);
const KS=eval(kam);for(let i=0;i<KS.length;i++){const d=await p.evaluate(q=>foto(q),KS[i]);fs.writeFileSync(`${keluar}${i}.jpg`,Buffer.from(d.split(',')[1],'base64'))}await b.close();srv.close();
