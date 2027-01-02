/* ============ [kit] KIKIS LUMPUR: lapisan (lumpur, salju, debu) di atas benda 3D yang terkikis sedikit demi sedikit ============
   Asal: video 021 "The Sunken Car" Part 1 (2 Jan 2027). Lapisannya aset terpisah (formaAktor), tampilannya tidak diubah: bagian yang terkikis cuma tidak digambar.
     const L = KikisLumpur(A)       A = aktor lapisan; panggil sekali, sesudah formaAktor
     L.kikis([[x, y, z, r], ...])   sampai 18 bola yang terkikis, ruang benda, meter; panggil tiap frame
     L.KIK.uG.value = 0..1          rontok semua dari atas ke bawah
     L.KIK.uBasah.value = 0..1      lapisan basah, lebih gelap
     L.ikut(induk)                  tiap frame sesudah benda dipindah
   Belum dipakai lewat kit ini (021 memakai salinan di dalam adegannya): potret dulu waktu pertama dipakai. */
(root => { root.KikisLumpur = A => {
const KIK = {uInv: {value: new THREE.Matrix4()}, uK: {value: Array.from({length: 18}, () => new THREE.Vector4(0, 0, 0, 0))}, uG: {value: 0}, uBasah: {value: 0}};
FORMA_ANTRE.push(GLB_SIAP.then(() => new Promise(r => setTimeout(r, 0))).then(() => { const sudah = new Set(); A.traverse(m => { if (!m.isMesh || sudah.has(m.material)) return; const a = m.material; sudah.add(a); a.side = THREE.DoubleSide; const lama = a.onBeforeCompile; a.onBeforeCompile = (sh, r) => { if (lama) lama(sh, r); Object.assign(sh.uniforms, KIK);
  sh.vertexShader = 'uniform mat4 uInv;varying vec3 vMb;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vMb=(uInv*modelMatrix*vec4(position,1.)).xyz;');
  sh.fragmentShader = `uniform vec4 uK[18];uniform float uG,uBasah;varying vec3 vMb;
   float kh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float kn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y),mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y),f.z);}
  ` + sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
   float kb=-1.;for(int i=0;i<18;i++){if(uK[i].w>0.)kb=max(kb,uK[i].w-length(vMb-uK[i].xyz));}
   float ns=kn(vMb*9.)*.65+kn(vMb*27.)*.35;float e=kb+(ns-.5)*.16;e=max(e,(uG*2.1-(1.35-vMb.y)*.55-ns*1.05)*.3);
   if(e>0.)discard;diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,.045,-e))*(1.-.35*uBasah);`); }; a.needsUpdate = true; }); }));
const kikis = L => { for (let i = 0; i < 18; i++) { const k = L[i]; k ? KIK.uK.value[i].set(...k) : KIK.uK.value[i].set(0, 0, 0, 0); } };
return {KIK, kikis, ikut: P => { P.updateMatrixWorld(true); KIK.uInv.value.copy(P.matrixWorld).invert(); }}; }; })(typeof window !== 'undefined' ? window : globalThis);
