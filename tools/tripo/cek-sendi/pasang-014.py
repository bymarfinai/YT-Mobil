import json,pathlib
R=pathlib.Path('/home/user/YT-Mobil');U='014-uji-gerak';A='014-lima-masalah'
p=R/'motion/episodes'/U/'tentara.json';d=json.load(open(R/'motion/episodes'/A/'tentara.json'))
d['klip']['duduk_tepi']=['tripo:lou_duduk_tepi_halus',0,0,'stern',0,{'tahan':True}];d['klip']['lompat_uji']=['tripo:dex_lompat_uji',0,0,'grin',0,{'tahan':True}]
d['orang']['lou']['klip'].append('duduk_tepi');d['orang']['dex']['klip'].append('lompat_uji')
d['klip']['di_setir']=['tripo:tony_setir',0,0,'happy',0,{'tahan':True}];d['orang']['tony']['klip'].append('di_setir')
for k in('kaget','tepuk','geleng','duduk_ringan'): d['klip']['lou_'+k]=['tripo:lou_'+k,0,0,'neutral',0,{'tahan':True}];d['orang']['lou']['klip'].append('lou_'+k)
for o,k,src in(('dex','dex_kaget','kaget'),('dex','dex_pinggang','pinggang'),('dex','dex_atas','atas'),('lou','lou_takut','takut'),('lou','lou_pikir','pikir'),('lou','lou_atas','atas'),('lou','lou_geleng_lurus','geleng')):
    v=list(d['klip'][src]);v=v+[0]*(5-len(v))+([{}] if len(v)<6 else []);v[5]={**v[5],'puntir':{'tekuk':112} if k=='lou_takut' else 1};d['klip'][k]=v;d['orang'][o]['klip'].append(k)
for k in('dex_baut','dex_gerinda','dex_las','dex_ganti_per','dex_selang','dex_kenop','dex_aba','dex_tutup_atap','lou_sabun','lou_tutup_atap','lou_terperosok'): d['klip'][k]=['tripo:'+k,0,0,'neutral',0,{'tahan':True,**({'alas':0} if k=='lou_terperosok' else {})}];d['orang'][k[:3]]['klip'].append(k)
for k in('duduk_tepi','lou_duduk_ringan','lou_kaget','dex_aba'): d['klip'][k][5]['puntir']=1
def rek(k,i=0):
    import json as J
    b=J.load(open(R/'assets/gerak/tripo'/(k+'.json')))['jejak'];return J.dumps({'f':[[round(x,4) for x in f] for f in b[::2]]},separators=(',',':'))
s=json.dumps(d,indent=1);p.write_text(s);(R/'output/mf'/U/'tentara.json').write_text(s)
KA='kepala: [2.05, 1.36, .25], lihat: () => [2.06, 1.0, .38]';KB=KA
for f in ('scene.html','index.html'):
    h=(R/'output/mf'/A/f).read_text()
    a="  duduk1(t) { louDuduk(t, DUDUK1, 'stern', 'worried');";assert h.count(a)==1,f
    h=h.replace(a,"  duduk1(t) { { const v = t - DUDUK1; P('lou', 'duduk_tepi', t - 26.90, {x: -2.906, y: 0, z: .376, ry: -HX, raut: v < .9 ? 'stern' : 'worried', lirik: ngomong('lou', t), tengok: [.30 * sst(.9, 1.5, v), .03 * Math.sin(t * 5) * ngomong('lou', t)]}); }")
    i=h.index("  lompat(t) { LVAN");j=h.index("if (t > 49.25)",i)
    h=h[:i]+"""  lompat(t) { LVAN.intensity *= 1.5; LVAN.position.set(-1.05, 1.75, .35); for (const m of [47.37, 48.07]) kepul([-1.05, .58, -.03], t - m, 12, .4, .1, .5); P('dex', 'lompat_uji', t - 45.96, {x: -1.05, y: .562, z: -.04, ry: 1.0, raut: t < 47.9 ? 'grin' : 'happy', lirik: ngomong('dex', t)}); """+h[j:]
    a="panggul(30.3, [-4.75, 1.18, .42], [-2.85, 1.12, 0], 48, {ke: [-4.6, 1.2, .38], zoom: 31.0, fov2: 38, s2: [-2.85, 1.12, 0]})";assert h.count(a)==1
    h=h.replace(a,"panggul(30.3, [-4.75, 1.18, .82], [-2.85, 1.12, .38], 48, {ke: [-4.6, 1.2, .78], zoom: 31.0, fov2: 38, s2: [-2.85, 1.12, .38]})")
    a="[32.55, panggul(32.55, [-4.35, 1.25, -.45], [-2.85, 1.22, 0], 42, {ke: [-4.15, 1.26, -.40], k: .7})]";assert h.count(a)==1
    h=h.replace(a,"[32.55, panggul(32.55, [-4.35, 1.25, -.07], [-2.85, 1.22, .37], 42, {ke: [-4.15, 1.26, -.02], k: .7})]")
    TS="const DI = {x: 1.50, y: .546, z: .56, ry: HX}; "
    def ganti(nama,potongan):
        global h
        i=h.index("  "+nama+"(t) {");j=h.index("\n",i);L=h[i:j]
        for a,b in potongan: assert L.count(a)==1,(nama,a[:50],L.count(a)); L=L.replace(a,b)
        h=h[:i]+L+h[j:]
    PG="pegang(O.tony, 'Right', [1.90, 1.085, .769], [.72, .58, .37], {tebal: .016}); ";PL="pegang(O.tony, 'Left', [1.90, 1.085, .351], [.72, .58, -.37], {tebal: .016}); "
    ganti('setir',[("P('tony', 'duduk', t, {...TK, x: TK.x - .022, y: TK.y + .04, z: TK.z + .072, raut: 'happy', lirik: ngomong('tony', t), tengok: [LP(-.05, .65, k), .02]}); tekuk(O.tony, .24 * sst(75.55, 76.0, t)); "+PG+PL,TS+"P('tony', 'di_setir', t - 74, {...DI, raut: t < 75.7 ? 'happy' : 'worried', lirik: ngomong('tony', t)}); ")])
    ganti('kunci',[("P('tony', 'duduk', t, {...TK, x: 1.52, z: .56, raut: 'happy', tengok: [.1, .3]}); "+PG,TS+"P('tony', 'di_setir', t - 74, {...DI, raut: 'worried'}); "),("raih(O.tony, 'Left', [2.06, .97 + .012 * q, .385 - .01 * q], {jari: [1, -.05, .05], telapak: [0, LP(-1, -.88, q), LP(.1, -.42, q)]}); ",""),("nyalakan(t, t); P('tony', 'duduk', t, {...TK, raut: 'worried', tengok: [0, .22]}); ","nyalakan(t, t); ")])
    ganti('mati',[("P('tony', 'duduk', t, {...TK, raut: t < 80.4 ? 'worried' : 'sad', tengok: [LP(0, -.35, sst(78.4, 79, t)) * (1 - sst(80.6, 81, t)), LP(0, .30, sst(80.6, 81.1, t))]}); tekuk(O.tony, .34 * sst(80.6, 81.1, t)); "+PG+PL,TS+"P('tony', 'di_setir', t - 74, {...DI, raut: t < 80.6 ? 'worried' : 'sad'}); ")])
    def satu(a,b):
        global h
        assert h.count(a)==1,(a,h.count(a)); h=h.replace(a,b)
    satu("G('lou', g ? 'geleng' : 'lipat', g ? .2 + (t - 36.15) * 1.3 : 2.6,","G('lou', g ? 'lou_kaget' : 'lipat', g ? t - 36.15 : 2.6,")
    satu("panggul(40.2, [-5.0, 1.25, .30], [-2.9, 1.25, 0], 52, {ke: [-4.75, 1.27, .28], k: 1.4})","panggul(40.2, [-5.0, 1.25, .62], [-2.9, 1.25, .34], 52, {ke: [-4.75, 1.27, .60], k: 1.4})")
    satu("louDuduk(t, DUDUK2, 'stern', 'happy');","{ const v = t - DUDUK2; P('lou', 'lou_duduk_ringan', t - 37, {x: -2.906, y: 0, z: .376, ry: -HX, raut: v < .35 ? 'stern' : 'happy', lirik: ngomong('lou', t), tengok: [.12 * sst(.5, 1, v), .20 * sst(.4, .9, v)]}); }")
    satu("G('lou', 'tepuk', t * 1.4, -3.62","G('lou', 'lou_tepuk', t - 49.25, -3.62")
    satu("G('lou', 'tepuk', n * 1.6, -2.62","G('lou', 'lou_tepuk', n, -2.62")
    satu("G('lou', 'tepuk', n * 1.6, -.35","G('lou', 'lou_tepuk', n, -.35")
    satu("G('lou', 'tepuk', n * 1.6, -.45","G('lou', 'lou_tepuk', n, -.45")
    satu("G('lou', 'geleng', .2 + (t - 74.92) * 1.4,","G('lou', 'lou_geleng', 1.45 + (t - 74.92),")
    satu("G('lou', 'geleng', (t - 80.4) * .9,","G('lou', 'lou_geleng', Math.max(0, t - 80.4),")
    for a,b in (('fov: [48, 40]','fov: [62, 56]'),('fov: [42, 38]','fov: [56, 52]')): x="lihat: () => [2.12, 1.04, .34], ";assert h.count(x+a)==1; h=h.replace(x+a,x+b)
    # bingkai kamera (usul untuk chat Video): muka dan tangan sama-sama terlihat
    satu("letak: [.40, 1.64, .08], luas: [-.66, .95, -.02]","letak: [.40, 1.64, .08], luas: [-.66, 1.25, -.02]")
    satu("pasang: [.10, .62, .74], arah: [-.42, .10, -.22], ikut: 0, fov: [66, 60]","pasang: [.10, .62, .74], arah: [-.42, .25, -.22], ikut: 0, fov: [76, 72]")
    satu("panggul(69.95, [-1.42, 1.44, .22], [-1.80, 1.47, 1.2], 62, {zoom: 70.22, fov2: 46, k: 1.0})","panggul(69.95, [-1.44, 1.46, .20], [-1.42, 1.56, 1.2], 62, {zoom: 70.22, fov2: 56, k: 1.0})")
    satu("VL([-1.22, 1.52, 2.25], [-1.12, 1.44, 1.35], sst(70.2, 71.2, t))","VL([-1.16, 1.62, 2.25], [-1.06, 1.62, 1.45], sst(70.2, 71.2, t))")
    LM="kepala: [1.58, 1.34, .10], lihat: () => [2.12, 1.04, .34]";assert h.count(LM)==2
    h=h.replace(LM,KA,1).replace(LM,KB,1)
    i=h.index("const terperosok = t");j=h.index("\n",i)
    h=h[:i]+"const terperosok = t => P('lou', 'lou_terperosok', t, {x: -.85, y: .537, z: -.05, ry: HX, raut: t < .1 ? 'stern' : t < 2.2 ? 'shock' : 'stern', tengok: [LP(0, .1, sst(2.0, 2.4, t)), 0]});"+h[j:]
    a="const rekam = (k, w) =>";assert h.count(a)==1;h=h.replace(a,"REK.topengdx = "+rek('dex_las')+"; "+a)
    ganti('gerinda',[("const w = t - 24.4, L = pas({o: 'dex', ry: PI}, GERINDA, 'gerinda', w * 1.2, [0, .19, .054], GTITIK(t)); ","const w = t - 24.4, gt = GTITIK(t); "),("position.set(-1.3, L.y - .98, 1.22)","position.set(-1.34, .12, 1.20)"),("kerja(L, 'gerinda', w * 1.2, {raut: 'stern', tengok: [.22 * Math.sin(t * 2.6), .12 * Math.sin(t * 4.2)]});","P('dex', 'dex_gerinda', w, {x: -1.34, y: 1.10, z: 1.14, ry: PI, raut: 'stern'});"),("alat(GERINDA, L, 'gerinda', w * 1.2);","arahkan(GERINDA, [gt[0], 2.108, .572], [-Math.cos(.8), -Math.sin(.8), 0], [0, 0, 1], [0, .19, .056]);")])
    ganti('las',[("const w = (t - 44) * 1.4, L = {o: 'dex', x: -.18, z: .02, ry: -HX, y: .537}","const L = {o: 'dex', x: -.28, z: .08, ry: -HX, y: .537}"),("kerja(L, 'mengelas', w, {raut: 'stern', tengok: [0, .12]}); tekuk(O.dex, .16); arahkan(STANG, tp, [-.62, -.55, 0]","P('dex', 'dex_las', t - 44, {...L, raut: 'stern'}); arahkan(STANG, tp, [-.1, -1, .1]")])
    i=h.index("  las(t) {");a=h.index("const h = STANG.localToWorld",i);b=h.index("const n = Math.floor",a);assert b-a<700;h=h[:a]+"alat(TOPENG, L, 'topengdx', t - 44); "+h[b:]
    i=h.index("  ganti(t) {");a=h.index("    kerja({o: 'dex', x: -1.12",i);b=h.index("P('lou', 'diam'",a);assert b-a<1300;h=h[:a]+"    P('dex', 'dex_ganti_per', t - 36.9, {x: -.87, z: 1.355, ry: -2.6, raut: 'stern'}); "+h[b:]
    ganti('baut',[("kerja({o: 'dex', x: -2.42, z: .06, ry: HX, y: lantaiVan(-2.42, t)}, 'mengelas', t * .5, {raut: 'stern', tengok: [0, .1]}); tekuk(O.dex, .46);","P('dex', 'dex_baut', s, {x: -2.20, y: lantaiVan(-2.42, t), z: .165, ry: 2.6, raut: 'stern'});"),("const h = MOMEN.localToWorld(V3(0, -.01, 0)); pegang(O.dex, 'Right', [h.x, h.y, h.z], ar.map(v => -v), {tebal: .018}); diLutut(O.dex, 'Left', [1, -.2, .1]); ","")])
    i=h.index("  tutup(t) {");a=h.index("P('dex', 'diam', t",i);b=h.index("kepul([-1.15, 2.1, 0]",a);assert b-a<1300
    h=h[:a]+"P('dex', 'dex_tutup_atap', t - 60.35, {x: -1.15, y: .98, z: 1.14, ry: PI, raut: 'stern'}); P('lou', 'lou_tutup_atap', t - 60.35, {x: -1.15, y: .98, z: -1.18, ry: 0, raut: 'stern'}); "+h[b:]
    ganti('tutup',[("LP(3.16, 2.103","LP(2.42, 2.103")])
    i=h.index("  gas(t) {");a=h.index("const e = dm(",i);b=h.index("if (t < 65.9)",a);assert b-a<900
    h=h[:a]+"P('dex', 'dex_selang', t - 65.9, {x: -2.11, y: lantaiVan(-2.27, t), z: .02, ry: 1.25, raut: 'stern'}); MUR.rotateY(-sst(66.38, 66.52, t) * .42 * Math.sin((t - 66.4) * 2 * PI * 1.55)); "+h[b:]
    i=h.index("  sabun(t) {");a=h.index("L = {o: 'lou', x: -2.64",i);b=h.index("const nz = BOTOL",a);assert b-a<1300
    h=h[:a]+"B1 = VL([-2.17, 1.06, .06], [-2.20, 1.07, .06], sst(68.2, 68.6, t)); P('lou', 'lou_sabun', t - 67.5, {x: -2.54, y: lantaiVan(-2.58, t), z: -.115, ry: 1.35, raut: t < 69 ? 'stern' : 'happy', lirik: ngomong('lou', t)}); arahkan(BOTOL, B1, [-.25, 1, 0], [.9, -.35, .12], [0, 0, 0]); "+h[b:]
    i=h.index("  kenop(t) {");a=h.index("P('dex', 'diam', t",i);b=h.index("if (OVEN.userData.parts.kenop)",a);assert b-a<700
    h=h[:a]+"PIJAK[0].visible = t <= 71.62; PIJAK[0].position.set(-1.41, -.65, 1.23); P('dex', 'dex_kenop', t - 69.95, {x: -1.41, y: .33, z: 1.17, ry: PI, raut: 'grin'}); "+h[b:]
    satu("G('dex', 'tuntun', (t - 54.5) * 1.3 + .4,","G('dex', 'dex_aba', t - 54.5,")
    satu("G('dex', 'tuntun', w, -3.35","G('dex', 'dex_aba', 1.95 + u, -3.35")
    satu("G('dex', 'tuntun', t, .05","G('dex', 'dex_aba', .2 + (t - 21.55), .05")
    for o,x in(('dex','kaget'),('dex','pinggang'),('dex','atas'),('lou','takut'),('lou','pikir'),('lou','atas')): assert f"'{o}', '{x}'" in h,x; h=h.replace(f"'{o}', '{x}'",f"'{o}', '{o}_{x}'")
    h=h.replace("'lou', 'geleng'","'lou', 'lou_geleng_lurus'")
    satu("{k, jari: [-.05, 1, 0], telapak: [.1, 0, 1], siku: [-.6, -1, .1]}","{k, jari: [-.05, 1, 0], telapak: [.45, 0, .89], siku: [-.9, -1, .1]}")
    (R/'output/mf'/U/f).write_text(h)
