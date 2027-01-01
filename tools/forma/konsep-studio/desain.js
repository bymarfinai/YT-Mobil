const pintuKaca=(x,w,h,z,m=MERAH,buka=0)=>{K(x,0,z,0,()=>{B(.18,h+.18,.4,-w/2-.09,0,0,BAJA);B(.18,h+.18,.4,w/2+.09,0,0,BAJA);B(w+.36,.2,.4,0,h,0,BAJA);if(buka){J(w,h*.28,0,h*.72,-.1,0,4,2,m)}else{J(w,h,0,0,-.1,0,4,5,m);B(w,h/5,.07,0,0,-.1,m)}})};
const garis=[[8.4,6.2,-10.2,-6.3],[8.4,5.4,10.2,-6.7],[6.4,6,-11.2,1.4],[6.4,6.8,11.2,1]];
const zonaTetap=()=>{taruh('van-panjang-butut',0,0,90);taruh('panggung-roda',0,-7.3);taruh('gerai-marv',-10.2,-6.5,0);taruh('ruang-cat',11.4,1,-90);taruh('pojok-wawancara',-11.2,8.1,180);taruh('derek-mesin',1.6,3.1,180);taruh('lampu-sorot-studio',-5.2,3.4,140);taruh('lampu-sorot-studio',5.2,-3.6,-50);taruh('mesin-las',-12.6,.2,60);taruh('jackstand',-2.4,1.6);taruh('dongkrak-lantai',-3.6,1.3,100)};
/** dipakai semua pilihan: area rencana Lou, las, alat */
const kerja=(xk=14.7,xr=-14.7)=>{mejaAlat(10.4,-9.75,0,4.6,0,1.7);papanJadwal(6.4,1.3,-9.7,0,2.2,1.7);lemariAlat(13.6,-9.3,0);B(2,.08,1.1,9.6,.85,-6.4,KAYU);for(const s of[-1,1])B(.1,.85,1,9.6+s*.9,0,-6.4,BAJA);B(1.3,.012,.8,9.6,.935,-6.4,M('#dfe8ee'));
 mejaAlat(xk,7,-Math.PI/2,4.8);lift(9.3,7.4,Math.PI/2);kompresor(13.9,9.3);selang(xk-.05,2.2,4.3,-Math.PI/2);
 rak(xr+.35,-.4,Math.PI/2,2.6,2.6,0,1);rak(xr+.35,3.2,Math.PI/2,2.6,2.6);B(2.2,.08,1.1,-11,.85,1.8,ABU);for(const s of[-1,1])B(.1,.85,1,-11+s*.95,0,1.8,BAJA);for(let i=0;i<6;i++)B(A(.2,.5),.1,A(.1,.5),-11.8+i*.33,.93,1.8,ABU);selang(xr+.05,2.4,1.5,Math.PI/2,MERAH);
 ban(-6.2,0,-2.6,4);ban(-6.8,0,-3,2);ban(6.3,0,8.8,5);ban(6.9,0,8.4,3);monitor(5.4,8.2,Math.PI*.95);kakiTiga(-3.2,5.3,Math.PI*.9);kakiTiga(4.6,5,-2.5);peti(3.2,8.7,.1,1,.6);peti(-5.6,9,.2,1.1,.7);peti(-5.6,9,.05,.9,.5,.6,.7);
 // kabel di lantai
 for(const P of[[[5.4,8],[3,6.6],[4.6,5]],[[5.4,8],[1,7],[-3.2,5.3]],[[-5.2,3.4],[-5.8,6],[-5.6,8.6]]]){const c=new THREE.CatmullRomCurve3(P.map(p=>V3(p[0],.03,p[1])));tm(new THREE.Mesh(new THREE.TubeGeometry(c,30,.022,6),HITAM))}};
const pipaDinding=(x,z0,z1,y)=>{L([x,y,z0],[x,y,z1],.07,MERAH);L([x,y+.25,z0],[x,y+.25,z1],.045,BIRU);for(let z=z0;z<z1;z+=2.5)B(.12,.5,.05,x,y-.1,z,ABU)};
const ruangKendali=(x,y,z,ry,w,d,h=2.5)=>K(x,y,z,ry,()=>{B(w,.9,.1,0,0,d/2,SENGB);J(w,h-1,0,.9,d/2,0,Math.round(w/1.1),1);B(w,.12,.14,0,h-.1,d/2);for(const s of[-1,1]){B(.1,.9,d,s*w/2,0,0,SENGB);J(d,h-1,s*w/2,.9,0,Math.PI/2,2,1)}B(w+.3,.1,d+.3,0,h,0,SENGG);B(w-.6,.8,.5,0,0,d/2-.5,HITAM);for(let i=0;i<Math.floor(w/.8);i++)B(.6,.38,.04,-w/2+.7+i*.8,.85,d/2-.55,LAYAR);lampuTitik(0,h-.5,0,9,'#a9dcff',7)});

const DESAIN={
 // A: pabrik roti tua, atap gigi gergaji, menara tandon air, cerobong bata
 A(){const H=6.3,P=9.6,n=4,w=7.5,z1=10,gigi=[[-15,0]];for(let i=0;i<n;i++)gigi.push([-15+i*w,P],[-15+(i+1)*w,H]);gigi.push([15,0]);
  const jd=[-10.4,10.4],lub=[Kt(-6.1,.02,4.4,4.2),Kt(0,.02,5,4.4),Kt(6.1,.02,4.4,4.2),...[-12.6,-9.9,9.9,12.6].map(u=>Lk(u,1.2,1.7,3))];
  D(gigi,lub,.4,BATA,0,0,z1+.4);D(gigi,[-11.6,-8.6,8.6,11.6].map(u=>Lk(u,4.6,1.9,1.5)),.4,BATA,0,0,-z1);
  for(const u of[-12.6,-9.9,9.9,12.6])J(1.7,3,u,1.2,z1+.15,0,3,4);
  for(let i=0;i<n;i++)B(7.5,.22,.5,-11.25+i*7.5,H-.9,z1+.2,KRIM);
  const lk=[-6.6,-2.2,2.2,6.6].map(u=>Lk(u,2.6,2.4,2.6));D([[-10,0],[-10,H],[10,H],[10,0]],lk,.4,BATA,15.4,0,0,Math.PI/2);D([[-10,0],[-10,H],[10,H],[10,0]],[Kt(-6.6,.02,5,3.6),Lk(2.2,2.6,2.4,2.6),Lk(6.6,2.6,2.4,2.6)],.4,BATA,-15,0,0,Math.PI/2);
  for(const u of[-6.6,-2.2,2.2,6.6]){J(2.4,2.5,15.2,2.6,-u,Math.PI/2,3,3);if(u>0)J(2.4,2.5,-15.2,2.6,-u,Math.PI/2,3,3)}
  // atap: sisi kaca tegak (kiri gigi) + sisi miring seng; kuda-kuda
  for(let i=0;i<n;i++){const x0=-15+i*w,x1=x0+w;B(.12,.5,20.8,x0+.02,H,0,BAJA);J(20.6,P-H-.5,x0+.02,H+.45,0,Math.PI/2,14,2);const l=Math.hypot(w,P-H),a=Math.atan2(P-H,w),o=B(l+.3,.14,21.4,0,0,0,SENGG);o.position.set((x0+x1)/2,(P+H)/2+.08,0);o.rotation.z=-a;for(let z=-10;z<=10.1;z+=5){L([x0,P-.15,z],[x1,H-.05,z],.08,BAJA,1);L([x0,H,z],[x1,H,z],.09,BAJA,1);for(let k=1;k<4;k++)L([x0+w*k/4,H,z],[x0+w*k/4,P-(P-H)*k/4-.1,z],.04);L([x0,H,z],[x0+w/4,P-(P-H)/4-.1,z],.04);L([x0+w/4,H,z],[x0+w/2,(P+H)/2-.1,z],.04)}}
  for(const x of[-7.5,7.5])for(const z of[-5,5]){B(.3,H,.3,x,0,z,BAJA);B(.5,.05,.5,x,0,z,ABU);for(const s of[-1,1]){L([x,H-1.2,z],[x+s*1.2,H,z],.06,BAJA,1)}}
  // menara + tandon (depan kiri), ceruk kru di bawahnya
  const mx=-18.1,mz=6.6;K(mx,0,mz,0,()=>{D([[-3,0],[-3,11.5],[3,11.5],[3,0]],[Kt(-.2,.02,1.4,2.5),Lk(0,4.6,2.2,2.6),Lk(0,8.2,2.2,2.2)],.4,BATAG,0,0,3.4);D([[-3.4,0],[-3.4,11.5],[3.4,11.5],[3.4,0]],[Lk(0,4.6,2.2,2.6),Lk(0,8.2,2.2,2.2)],.4,BATAG,-2.8,0,0,Math.PI/2);D([[-3.4,3.6],[-3.4,11.5],[3.4,11.5],[3.4,3.6]],[],.4,BATAG,3,0,0,Math.PI/2);B(6.2,11.5,.4,0,0,-3.2,BATAG);B(6.9,.4,7.4,0,11.4,0,KRIM);B(6.6,.3,7.1,0,3.7,0,KRIM);J(2.2,2.5,0,4.6,3.2,0,3,3);J(2.2,2,0,8.2,3.2,0,3,3);J(1.4,2.4,-.2,0,3.2,0,1,3,HIJAU);B(5.8,.1,6.4,0,3.55,0,KAYUG);
   for(const s of[-1,1])for(const t of[-1,1])L([s*1.7,11.8,t*1.7],[s*1.4,14.2,t*1.4],.1);L([-1.7,11.8,1.7],[1.4,14.2,1.4],.04);L([1.7,11.8,1.7],[-1.4,14.2,1.4],.04);T(2.1,.15,0,14.2,0,BAJA);T(1.95,2.8,0,14.35,0,KAYU,1.95,32);for(let i=0;i<4;i++)T(2,.08,0,14.7+i*.7,0,BAJA,2,32);T(2.2,1.2,0,17.15,0,SENGM,.1,32);kru(0,.2,Math.PI/2);lampuTitik(0,3,0,16)});kopi(-15.9+.7,.9,0);
  // cerobong
  T(1.15,17,12.3,0,-13,BATAG,.75,28);T(.95,.6,12.3,16.4,-13,KRIM,.95,28);T(1.02,.4,12.3,14.6,-13,KRIM,1.0,28);
  // kanopi + papan nama di rangka baja
  B(17.6,.16,2.8,0,4.75,z1+1.75,SENGM);B(17.6,.3,.12,0,4.6,z1+3.15,KUNING);for(let x=-8;x<=8;x+=2.65){L([x,6.6,z1+.4],[x,4.9,z1+3],.03);}for(let i=0;i<36;i++)tm(set(new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),BOHLAM),-8.5+i*.486,4.72,z1+3.24));
  papan(11,2.1,0,6.75,z1+1.1);for(const s of[-4.5,0,4.5])for(const y of[6.9,8.5])L([s,y,z1+.4],[s,y,z1+1],.06);
  pintuKaca(-6.1,4.4,4.2,z1+.2,HIJAU);pintuKaca(0,5,4.4,z1+.2,HIJAU,1);pintuKaca(6.1,4.4,4.2,z1+.2,HIJAU);for(const x of[-3.05,3.05])lampuTitik(x,4.3,z1+1.8,22,'#ffc98a',9);
  // tangga luar kanan + balkon, pipa, AC
  B(1.5,.1,3,16.3,4,-1,ABU);pagar([[15.6,4.1,.5],[17,4.1,.5],[17,4.1,-2.5]]);tangga(16.4,0,6.6,Math.PI,4.1,6.1);B(1,2.1,.08,15.45,4.1,-1,HIJAU,Math.PI/2);for(const z of[7.6,8.2])L([15.6,0,z],[15.6,6.2,z],.09,z>8?ABU:M('#8a4a2a'));kotakAC(15.75,1.2,3.4,Math.PI/2,1.2);kotakAC(-12.2,4.75,z1+.7);kotakAC(12.2,4.75,z1+.7);
  // dalam: mezanin L kanan + belakang kanan
  lantai(30,20,{garis,alas:[[8,6,0,0,'#4a4946'],[6.6,8,-11.6,-6.6,'#6a5a4c']]});
  lantaiAtas(8.1,14.9,-9.9,8.5,4.1,[[8.3,-5],[8.3,0],[8.3,5],[8.3,8.3]]);pagar([[8.15,4.1,-5.4],[8.15,4.1,6.9]]);pagar([[8.15,4.1,8.45],[14.9,4.1,8.45]]);tangga(7.3,0,1.0,0,4.1,6.2,1.0);B(1.2,.1,1.5,7.7,4,7.7,ABU);pagar([[6.9,4.1,8.45],[8.15,4.1,8.45]]);pagar([[6.9,4.1,7.2],[6.9,4.1,8.45]]);
  ruangKendali(11.4,4.1,-7.6,-Math.PI/2,4.4,6.4,2.1);rak(14.5,-1.5,-Math.PI/2,2.6,1.9,4.1);rak(14.5,2,-Math.PI/2,2.6,1.9,4.1,1);sofa(12,5.6,Math.PI,2.1,HIJAU,4.1);peti(9.2,1,.2,1,.6,.6,4.1);
  kerja();jamBesar(-3.75+3.75,7.9,-9.7,0,1.15);relStudio(9,6.4,5.2,6.4);for(const[x,z]of[[-11,-2.5],[-11,3],[-6,7.5],[3,7.6],[11.2,6.6],[-3.5,-4]])gantung(x,x>8?3.1:4.6,z,x>8?3.8:6.3);lampuTitik(10.5,3.4,-6.5,16);lampuTitik(11,6,2,16);pipaDinding(-14.85,-9.8,4,4.5);
  for(const[x,m]of[[-11.5,HIJAU],[-8.6,KUNING]])B(1.4,.02,2.2,x,3.9-.1,-9.93,m)},

 // B: hanggar lengkung, muka kaca kipas, kontainer bertumpuk, teras atap
 B(){const h0=3.2,R=15,q=7.4,Y=x=>h0+q*Math.sqrt(Math.max(0,1-(x/R)**2)),busur=(r,n=40)=>{const P=[];for(let i=0;i<=n;i++){const a=Math.PI-Math.PI*i/n;P.push([r*R*Math.cos(a),h0+q*r*Math.sin(a)])}return P};
  // muka: seng + kipas kaca
  const kp=[];for(let i=0;i<=24;i++){const a=Math.PI-Math.PI*i/24;kp.push([9.4*Math.cos(a),5.5+3.9*Math.sin(a)])}
  D([[-15,0],...busur(1),[15,0]],[kp,Kt(0,.02,6,4.5),Kt(-6.6,.02,4.6,4),Kt(6.6,.02,4.6,4)],.35,SENGB,0,0,10.35);D([[-15,0],...busur(1),[15,0]],[Kt(-6,6.2,3,1.7),Kt(6,6.2,3,1.7)],.35,SENG,0,0,-10);
  {const s=new THREE.Shape(kp.map(p=>new THREE.Vector2(...p)));tm(set(new THREE.Mesh(new THREE.ShapeGeometry(s),KACA),0,0,10.15))}for(let i=0;i<=12;i++){const a=Math.PI*i/12;L([1.6*Math.cos(a),5.5+.7*Math.sin(a),10.18],[9.4*Math.cos(a),5.5+3.9*Math.sin(a),10.18],.05,KRIM,1)}for(const k of[.17,.55,1.0])for(let i=0;i<30;i++){const a=Math.PI*i/30,b=Math.PI*(i+1)/30;L([9.4*k*Math.cos(a),5.5+3.9*k*Math.sin(a),10.18],[9.4*k*Math.cos(b),5.5+3.9*k*Math.sin(b),10.18],k>.9?.09:.05,KRIM,1)}B(18.9,.16,.3,0,5.4,10.2,KRIM);
  // kulit lengkung + rusuk
  {const g=new THREE.CylinderGeometry(1,1,20.8,64,1,true,-Math.PI/2,Math.PI),m=new THREE.MeshStandardMaterial({color:'#a9b3b6',map:seng().clone(),roughness:.5,metalness:.3,side:2});m.map.repeat.set(9,3);m.map.needsUpdate=true;const o=tm(new THREE.Mesh(g,m));o.scale.set(R+.1,1,q+.1);o.rotation.x=-Math.PI/2;o.position.set(0,h0,0);o.updateMatrix()}
  for(let z=-10;z<=10;z+=2.5)for(const[r,e]of[[.985,.1]]){const P=busur(r,26);for(let i=1;i<P.length;i++)L([P[i-1][0],P[i-1][1],z],[P[i][0],P[i][1],z],e,z%5?BAJA:KUNING,1);const P2=busur(.93,26);if(z%5===0)for(let i=1;i<P2.length;i++){L([P2[i-1][0],P2[i-1][1],z],[P2[i][0],P2[i][1],z],.06,KUNING,1);L([P[i][0],P[i][1],z],[P2[i-1][0],P2[i-1][1],z],.03,KUNING)}for(const s of[-1,1])B(.3,h0,.3,s*14.7,0,z,z%5?BAJA:KUNING)}
  for(let i=0;i<5;i++){const x=(i-2)*1;}for(const z of[-6.25,-1.25,3.75])for(const s of[-1,1]){const o=B(3,.12,2,0,0,0,LAMPU);const x=s*4.6;o.position.set(x,Y(x)+.12,z);o.rotation.z=-s*Math.atan2(Y(4.1)-Y(5.1),1)}
  for(const s of[-1,1])D([[-10,0],[-10,h0+.1],[10,h0+.1],[10,0]],s<0?[Kt(-4,.02,9,2.9)]:[Kt(-6,1.3,3,1.4),Kt(6,1.3,3,1.4)],.35,BATA,s<0?-15:15.35,0,0,Math.PI/2);for(const z of[-6,6])J(3,1.4,15.2,1.3,z,Math.PI/2,4,2);
  // sayap bata kiri: kru + kopi, atapnya teras
  D([[-3,0],[-3,3.6],[3,3.6],[3,0]],[Kt(-.9,.9,3,1.9),Kt(1.8,.02,1.1,2.4)],.35,BATA,-18.2,0,9.35);J(3,1.9,-19.1,.9,9.2,0,4,2);J(1.1,2.3,-16.4,0,9.2,0,1,3,MERAH);B(.35,3.6,10,-21,0,4.2,BATA);B(6,3.6,.35,-18.2,0,-.8,BATA);B(6.4,.25,10.5,-18.2,3.5,4.2,BETON);pagar([[-15.6,3.75,9.3],[-21.2,3.75,9.3],[-21.2,3.75,-.7]]);tangga(-22,0,9.0,Math.PI,3.75,5.6);B(1.4,.1,1.6,-21.7,3.65,2.7,ABU);
  for(const[x,z]of[[-18.8,5.6],[-17.6,2]]){T(.04,2.3,x,3.75,z,ABU);T(1.4,.45,x,5.9,z,x<-18?MERAH:KUNING,.05,16);T(.5,.05,x,4.5,z,KAYU);}for(let i=0;i<20;i++)tm(set(new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),BOHLAM),-21+i*.29,6+.35*Math.abs(Math.cos(i*.5)),9.1));for(const x of[-21,-15.6])T(.04,2.6,x,3.75,9.1,BAJA);
  kru(-18.6,5,Math.PI/2);kopi(-18.6,-.2,0);lampuTitik(-18,3,4,24);
  // kontainer: luar kanan bertumpuk + ruang kendali di dalam
  const kont=(x,y,z,ry,m,l=6.1)=>K(x,y,z,ry,()=>{B(l,2.5,2.4,0,.05,0,m);for(const s of[-1,1])for(const t of[-1,1])B(.16,2.6,.16,s*(l/2-.05),0,t*1.18,BAJA);for(const t of[-1,1])for(const yy of[0,2.48])B(l,.14,.1,0,yy,t*1.2,BAJA)});
  kont(18.6,0,7.6,0,SENGM);kont(18.2,2.62,7.2,.12,SENGK);kont(19.4,0,4.4,0,SENGB);kont(16.7,5.24,8.2,Math.PI/2+.05,SENGB,6.1);J(2,1.5,16.7,5.8,11.32,.05,2,2);
  // kanopi sayap + papan nama melengkung di atas kipas
  B(19,.14,2.6,0,4.75,11.6,SENGM);for(let x=-9;x<=9;x+=3)L([x,4.8,12.8],[x,4.0,10.4],.05);B(19,.25,.1,0,4.62,12.92,KUNING);
  papan(12.5,2.0,0,11.3,9.6,0,M('#d9682a'));for(let x=-6;x<=6;x+=2){L([x,Y(x)-.1,9.4],[x,13.3,9.4],.06);L([x,Y(x)-.1,7.6],[x,13,9.4],.045)}L([-6,11.1,9.4],[6,11.1,9.4],.06);
  for(const s of[-1,1]){const g=K(s*11.6,7.9,10.45,0,()=>kotakAC(0,-4.6+.5,.2));}T(.3,2.2,-7,Y(-7)-.1,-4,ABU);T(.42,.3,-7,Y(-7)+2,-4,ABU);T(.3,2.2,7,Y(7)-.1,0,ABU);T(.42,.3,7,Y(7)+2,0,ABU);
  pintuKaca(-6.6,4.6,4,10.2,KRIM);pintuKaca(0,6,4.5,10.2,KRIM,1);pintuKaca(6.6,4.6,4,10.2,KRIM);for(const x of[-5,5])lampuTitik(x,4.2,11.8,24,'#ffc98a',10);
  lantai(30,20,{w:'#8a8479',garis,alas:[[8,6,0,0,'#474645'],[6.4,6.8,11.2,1,'#7d8a8c']]});
  // dalam: panggung kontainer kanan + jembatan ke belakang
  lantaiAtas(8.4,13.6,-9.8,5.5,3.8,[[8.6,-4.6],[8.6,1],[8.6,5.3],[13.4,5.3]]);pagar([[8.45,3.8,-9.8],[8.45,3.8,4.2]]);pagar([[8.45,3.8,5.45],[13.6,3.8,5.45]]);tangga(7.7,0,-1.6,0,3.8,5.8,1.0);B(1.3,.1,1.4,7.8,3.7,4.8,ABU);pagar([[7.2,3.8,5.45],[8.45,3.8,5.45]]);
  K(11.3,3.8,-3.4,Math.PI/2,()=>{B(6.1,2.5,.06,0,0,1.15,SENGK);B(.06,2.5,2.4,-3.05,0,0,SENGK);B(.06,2.5,2.4,3.05,0,0,SENGK);B(6.1,.08,2.4,0,2.5,0,SENGK);B(6.1,.8,.06,0,0,-1.2,SENGK);J(5.8,1.5,0,.85,-1.2,0,5,1);for(let i=0;i<5;i++)B(.7,.42,.04,-2+i,.95,-.8,LAYAR);lampuTitik(0,2,0,9,'#a9dcff',7)});
  rak(11.8,-9.3,0,3,2,3.8);sofa(11.6,3.4,-Math.PI/2,2,JERUK,3.8);
  kerja();jamBesar(0,7.4,-9.8,0,1.4);for(const s of[-1,1])B(1.6,3.2,.03,s*2.9,5.2,-9.9,s<0?KUNING:MERAH);relStudio(9,6.4,6.4,9.6);for(const[x,z]of[[-10.5,-3],[-10.5,3.4],[-5.5,7.4],[4,7.4],[-3.6,-4.5]])gantung(x,4.9,z,Y(x)-.3,JERUK);lampuTitik(11,3.2,7,16);lampuTitik(10.4,3.3,-6.5,16);lampuTitik(10,6.2,1,16);
  // saluran udara bulat
  {const o=T(.42,19,0,0,0,ABU);o.rotation.x=Math.PI/2;o.position.set(-6.4,8.2,0);for(let z=-8;z<=8;z+=4)T(.2,.5,-6.4,7.6,z,ABU,.3)}pipaDinding(-14.6,-9.8,-1,2.9)},

 // C: depo bertingkat gaya bioskop lama, ruang tengah tinggi, balkon tiga sisi
 C(){const N=8,Ht=11.6,Hs=7.4,z1=10,DEKO=M('#d9cfb8',{t:'beton',r:.85}),DEKOG=M('#355f5c',{t:'beton',r:.7}),lis=M('#b8402f');
  const muka=[[-8,0],[-8,10.6],[-5.6,10.6],[-5.6,12.2],[-3.2,12.2],[-3.2,13.6],[3.2,13.6],[3.2,12.2],[5.6,12.2],[5.6,10.6],[8,10.6],[8,0]];
  D(muka,[Kt(0,.02,6,4.6),...[-5.7,5.7].map(u=>Kt(u,1,2,3))],.5,DEKO,0,0,z1+.9);for(const u of[-5.7,5.7])J(2,3,u,1,z1+.6,0,2,3);
  D([[-8,Hs],[-8,Ht],[8,Ht],[8,Hs]],[Kt(-4.5,8.5,5,2),Kt(4.5,8.5,5,2)],.4,DEKO,0,0,-z1);B(30.8,Hs,.4,0,0,-z1-.2,BATA);J(5,2,-4.5,8.5,-z1-.2,0,6,2);J(5,2,4.5,8.5,-z1-.2,0,6,2);
  // sayap kiri kanan depan: dua pintu kaca tiap sayap lantai bawah, jendela pita di atas
  for(const s of[-1,1]){D([[-3.65,0],[-3.65,Hs],[3.65,Hs],[3.65,0]],[Kt(0,.02,5.4,3.9),Kt(0,5.2,5.8,1.4)],.4,s<0?BATA:BATA,s*11.6,0,z1+.4);s<0?J(5.4,3.9,s*11.6,0,z1+.2,0,6,3,lis):pintuKaca(s*11.6,5.4,3.9,z1+.2,lis);J(5.8,1.4,s*11.6,5.2,z1+.2,0,7,2,KRIM);B(7.5,.35,.6,s*11.6,Hs-.05,z1+.2,KRIM);B(7.4,.2,.12,s*11.6,4.75,z1+.48,lis);
   D([[-10,0],[-10,Hs],[10,Hs],[10,0]],s<0?[Kt(-6.4,.02,5.6,3.6),...[-6.6,-2.2,2.2,6.6].map(u=>Kt(u,5.3,3,1.4)),Kt(3.6,1.4,2.6,2)]:[...[-6.6,-2.2,2.2,6.6].map(u=>Kt(u,5.3,3,1.4)),Kt(-6.6,1.4,2.6,2)],.4,BATA,s<0?-15:15.4,0,0,Math.PI/2);for(const u of[-6.6,-2.2,2.2,6.6])J(3,1.4,s*15.2,5.3,-u,Math.PI/2,4,2,KRIM);J(2.6,2,s*15.2,1.4,s<0?-3.6:6.6,Math.PI/2,3,2,KRIM);
   // atap sayap + dinding atas ruang tengah berjendela
   const o=B(7.6,.16,21.2,0,0,0,SENGG);o.position.set(s*11.7,Hs+.25,0);o.rotation.z=-s*.07;for(let z=-7.5;z<=7.6;z+=3.75)J(3.2,2.3,s*8,Hs+1.1,z,Math.PI/2,4,3,KRIM);B(.3,.95,20.4,s*8,Hs+.2,0,DEKO);B(.3,.7,20.4,s*8,Ht-.85,0,DEKO);for(let z=-9.4;z<=9.5;z+=3.75)B(.32,3.6,.5,s*8,Hs+.5,z,DEKO)}
  // atap tengah pelana landai + kuda-kuda
  for(const s of[-1,1]){const o=B(8.5,.16,20.4,0,0,0,SENGG);o.position.set(s*4.1,Ht+.62,0);o.rotation.z=-s*.14}for(let z=-10;z<=10;z+=4){L([-8,Ht-.2,z],[8,Ht-.2,z],.1,BAJA,1);for(const s of[-1,1]){L([s*8,Ht-.1,z],[0,Ht+1.05,z],.09,BAJA,1);for(let k=1;k<4;k++){L([s*2*k,Ht-.2,z],[s*2*k,Ht+1.05-k*.28,z],.045);L([s*2*k,Ht-.2,z],[s*2*(k-1),Ht+1.05-(k-1)*.28,z],.04)}}}
  for(const z of[-10,10.35])D([[-8,Ht-.05],[0,Ht+1.15],[8,Ht-.05]],[],.35,SENGG,0,0,z);
  // tiang ruang tengah
  for(const s of[-1,1])for(const z of[-6,-1,4,9]){B(.36,Hs+.6,.36,s*8,0,z,HIJAU);B(.6,.3,.6,s*8,0,z,KUNING);for(const d of[-1,1])L([s*8,3.6,z],[s*8,4.75,z+d*1.2],.06,HIJAU,1)}
  // muka: kanopi bioskop, sirip, bilah papan tegak + papan utama, neon
  B(15.2,.75,3.4,0,4.95,z1+2.4,lis);B(15.0,.05,3.2,0,4.9,z1+2.4,KRIM);for(let i=0;i<30;i++)for(let j=0;j<5;j++)if((i+j)%2)tm(set(new THREE.Mesh(new THREE.SphereGeometry(.06,6,5),BOHLAM),-7.2+i*.497,4.86,z1+1.1+j*.62));for(const y of[5.15,5.5])B(15.24,.06,3.44,0,y,z1+2.4,NEON);
  papan(10.5,2.3,0,6.6,z1+1.2,0,DEKOG);for(const u of[-2.7,-2.15,2.15,2.7])B(.28,3.2,.35,u,9.5,z1+1.0,Math.abs(u)>2.5?DEKOG:lis);for(const s of[-1,1]){for(const k of[0,.35,.7])B(.1,5,.1,s*(6.4+k),5.8,z1+1.0,k===.35?NEONB:DEKOG)}jamBesar(0,11.35,z1+.95,0,1.45);
  K(8.35,4.6,z1+2.3,0,()=>{B(.5,8.2,2.0,0,0,0,DEKOG);for(const s of[-1,1]){B(.06,7.6,1.5,s*.27,.3,0,KRIM);const n=17;for(let i=0;i<=n;i++)for(const t of[-.88,.88])tm(set(new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),BOHLAM),s*.29,.2+i*7.8/n,t))}B(.7,.5,2.4,0,8.2,0,lis)});for(const y of[7,11])L([8.0,y,z1+.9],[8.1,y,z1+1.6],.08);
  pintuKaca(0,6,4.6,z1+.65,lis,1);for(const x of[-4,0,4])lampuTitik(x,4.4,z1+2.6,20,'#ffd08a',9);
  // luar: tangga kanan, pipa, AC, cerobong
  tangga(16.5,0,7.4,Math.PI,4.9,7.2);B(1.6,.1,2,16.4,4.8,-.8,ABU);pagar([[17.1,4.9,.2],[17.1,4.9,-1.8],[15.6,4.9,-1.8]]);B(1,2.1,.08,15.45,4.9,-.8,lis,Math.PI/2);kotakAC(15.75,2.2,8.6,Math.PI/2,1.2);kotakAC(11,Hs+.35,3,0,1.5);kotakAC(13,Hs+.2,-1,0,1.3);T(.35,4.6,-13,Hs,-6,ABU);T(.5,.4,-13,Hs+4.5,-6,ABU);L([-15.6,0,9.4],[-15.6,7,9.4],.09,ABU);
  // sayap kiri belakang luar: ceruk kru menonjol
  B(.35,3.7,6.6,-19,0,6.4,BATA);D([[-2,0],[-2,3.7],[2,3.7],[2,0]],[Kt(0,.9,2.6,1.9)],.35,BATA,-17,0,9.9);J(2.6,1.9,-17,.9,9.75,0,3,2,KRIM);B(4,3.7,.35,-17,0,3.1,BATA);B(4.4,.25,7.2,-17.1,3.65,6.4,BETON);kru(-16.9,6.4,Math.PI/2);lampuTitik(-17,3,6.4,16);kopi(-14.7+.1,3.4,Math.PI/2);
  lantai(30,20,{w:'#857f78',garis,alas:[[16,20,0,0,'#7b7672'],[8,6,0,0,'#454443']]});
  // balkon tiga sisi 4,9 m
  const y=4.9;lantaiAtas(8.1,14.9,-9.9,9.8,y);lantaiAtas(-14.9,-8.1,-9.9,9.8,y);lantaiAtas(-8.1,8.1,-9.9,-7.4,y);pagar([[8.05,y,-7.3],[8.05,y,9.8]]);pagar([[-8.05,y,-7.3],[-8.05,y,6.2]]);pagar([[-8.05,y,7.6],[-8.05,y,9.8]]);pagar([[-8.05,y,-7.35],[-3.2,y,-7.35]]);pagar([[3.2,y,-7.35],[8.05,y,-7.35]]);
  for(const s of[-1,1])B(.2,.42,20,s*8.02,y-.42,0,lis);B(16,.42,.2,0,y-.42,-7.38,lis);
  tangga(-7.35,0,-.9,0,y,7.4,1.1);B(1.4,.1,1.4,-7.4,y-.1,7,ABU);
  ruangKendali(0,y,-8.3,0,6,2.3,2.5);jamBesar(0,8.9,-9.7,0,1.2);
  rak(14.4,-6,-Math.PI/2,2.6,2,y);rak(14.4,-2.5,-Math.PI/2,2.6,2,y,1);sofa(11.5,3,Math.PI/2,2.1,JERUK,y);rak(-14.4,-6,Math.PI/2,2.6,2,y,1);rak(-14.4,-2,Math.PI/2,2.6,2,y);peti(-9.5,-4,.1,1,.6,.6,y);for(const s of[-1,1])for(const z of[-3.5,1.5])B(.03,1.6,1.2,s*7.98+s*-.12,y-2.1,z,s<0?KUNING:M('#2f7f86'));
  kerja();relStudio(9,6.4,6.6,11.4);for(const[x,z]of[[-11,-3],[-11,3],[11,-5.5],[11,6.6]])gantung(x,3.5,z,4.5,lis,14);for(const[x,z]of[[-4,6.5],[4,6.5],[-4,-3.5],[4,-3.5]])gantung(x,6.6,z,11.4,lis,20);for(const s of[-1,1])for(const z of[-5,4])lampuTitik(s*11.5,7,z,12);}
};
