# pelanggaran terlihat per rentang waktu, > ambang, tanpa ukuran kulit (siku_samping, lutut_samping)
import sys;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));import rom,numpy as np
fps,t0,cut,O=rom.muat(sys.argv[1]);A=float(sys.argv[3]) if len(sys.argv)>3 else 5
for n in(sys.argv[2].split(',') if len(sys.argv)>2 else O):
    R={};S=rom.langgar(n,O[n],fps,t0);el={k[0]:v for k,v,_,_ in S if k.endswith('bahu_angkat')}
    for k,v,e,l in S:
        if 'samping' in k and('siku' in k or 'lutut' in k) : continue
        if k.endswith('bahu_silang'): e=np.where((el[k[0]]>40)&(el[k[0]]<115),e,0)
        m=(e>A)&l;i=np.nonzero(m)[0];g=[]
        for j in i:
            if g and j-g[-1][1]<=8:g[-1][1]=j
            else:g.append([j,j])
        for a,b in g:
            if b-a>=2:R.setdefault(round(t0+a/fps,2),[]).append('%s–%.2f %s %.0f (+%.0f)'%('',t0+b/fps,k,v[a:b+1][np.argmax(e[a:b+1])],e[a:b+1].max()))
    print('==',n);[print('  ',t,'; '.join(x)) for t,x in sorted(R.items())]
