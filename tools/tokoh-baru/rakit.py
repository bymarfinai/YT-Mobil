import numpy as np,pickle,json,subprocess
from PIL import Image
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import bentuk3d as B3
b=pickle.load(open('kerja/turun.pkl','rb'));m=pickle.load(open('kerja/ringan.pkl','rb'));m['bola']=b['bola'];d=np.load('kerja/uv.npz');uv=d['uv']*[1,.8];V,F,B,ex=b['V'],m['F'],b['B'],b['ex']
def nor(V,F):
    N=np.zeros_like(V);n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-15)
def norc(V,F,l):   # normal per sudut, dipisah tiap bagian supaya batas alis/rambut/kaus tajam
    g=np.where((l==8)|(l==1),0,l);k,i=np.unique(np.c_[F.ravel(),np.repeat(g,3)],axis=0,return_inverse=True);n=np.repeat(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),3,0);S=np.zeros((len(k),3));i=i.ravel();np.add.at(S,i,n);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-15;return S[i].reshape(-1,3,3)
l=d['l']
J=np.fromfile('data/J.bin','u2').reshape(-1,4);W=np.fromfile('data/W.bin','f4').reshape(-1,4);old=m['wf'][m['src']]
rk=json.load(open('data/rangka.json'));nama=[t['n'] for t in rk['tulang']];print(list(rk),len(nama));js=rk.get('joints') or rk.get('sendi') or nama;H=[i for i,n in enumerate(js if isinstance(js[0],str) else nama) if n.endswith('Head')][0]
# bobot sendi jari dihaluskan: rata-rata tetangga di jari yang sama saja (tidak menyeberang ke jari lain)
JV=J[old].astype(int);WV=W[old].copy();nb=[n.split(':')[-1] for n in (js if isinstance(js[0],str) else nama)];nT=max(len(nb),JV.max()+1);D=np.zeros((len(V),nT));np.add.at(D,(np.arange(len(V))[:,None],JV),WV)
import re
kel=[re.sub(r'\d+$','',n) if re.search(r'Hand(Index|Middle|Ring|Pinky|Thumb)',n) else '' for n in nb]+['']*(nT-len(nb));gr=sorted(set(kel)-{''});kid=np.array([gr.index(k) if k else -1 for k in kel])
dom=D.argmax(1);jr=kid[dom];E=np.unique(np.sort(np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]],1),axis=0)
def tajam(D):
    a=np.abs(D[E[:,0]]-D[E[:,1]]).sum(1)/2;return int((a>.6).sum())
print('bobot tajam sebelum',tajam(D))
tangan=np.array(['Hand' in n for n in nb]+[False]*(nT-len(nb)));mk=tangan[dom]
ok=mk[E].all(1)&((jr[E[:,0]]==jr[E[:,1]])|(jr[E]==-1).any(1));Eo=E[ok]
for _ in range(4):
    S=np.zeros_like(D);c=np.zeros(len(V))
    for x,y in((0,1),(1,0)):np.add.at(S,Eo[:,x],D[Eo[:,y]]);np.add.at(c,Eo[:,x],1)
    q=(jr>=0)&(c>0);D[q]=.45*D[q]+.55*S[q]/c[q,None]
ur=np.argsort(-D,1)[:,:4];w4=np.take_along_axis(D,ur,1);w4/=w4.sum(1,keepdims=True)
D4=np.zeros_like(D);np.put_along_axis(D4,ur,w4,1);print('bobot tajam sesudah',tajam(D4),'| buangan ke-5 maks',round(float((1-np.sort(D/D.sum(1,keepdims=True),1)[:,-4:].sum(1)).max()),4))
ganti=jr>=0;JV[ganti]=ur[ganti];WV[ganti]=w4[ganti];JV=JV.astype('u2');WV=WV.astype('f4')
# RAMBUT: lima tulang tambahan di bawah Head (poni, jambul, kiri, kanan, belakang) supaya rambut ikut berayun; garis rambut di kulit tetap diam
from scipy.sparse import coo_matrix as _co
from scipy.sparse.csgraph import dijkstra as _dj
RB=[('RambutDepan',(.030,.962,.0)),('RambutAtas',(-.005,.950,.0)),('RambutKiri',(-.01,.945,-.045)),('RambutKanan',(-.01,.945,.045)),('RambutBelakang',(-.045,.940,.0))]
rmb=np.zeros(len(V),bool);rmb[np.unique(F[l==1])]=1;kl=np.zeros(len(V),bool);kl[np.unique(F[(l==0)|(l==8)|(l==2)])]=1
EE=np.unique(np.sort(np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]],1),axis=0);Lg=np.linalg.norm(V[EE[:,0]]-V[EE[:,1]],axis=1);G=_co((np.r_[Lg,Lg],(np.r_[EE[:,0],EE[:,1]],np.r_[EE[:,1],EE[:,0]])),shape=(len(V),)*2).tocsr()
dg=_dj(G,indices=np.nonzero(rmb&kl)[0],min_only=True);ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
g0=ss(.012,.055,dg)*(rmb&~kl)*(V[:,1]>.80)
w5=np.c_[ss(.035,.07,V[:,0])*ss(.86,.90,V[:,1])*1.3, ss(.955,.985,V[:,1])*1.6, ss(.045,.080,-V[:,2]), ss(.045,.080,V[:,2]), ss(.045,.085,-V[:,0])]+1e-9
lb=w5.sum(1);w5=w5*0
for _ in range(6):
    S=np.zeros_like(w5);c=np.zeros(len(V))
    for x,y in((0,1),(1,0)):np.add.at(S,EE[:,x],w5[EE[:,y]]);np.add.at(c,EE[:,x],1)
    w5=np.where((rmb&~kl)[:,None],.5*w5+.5*S/np.maximum(c,1)[:,None],0)
nT0=len(nb);q=w5.sum(1)>.01;DD=np.zeros((len(V),nT0+5));np.add.at(DD,(np.arange(len(V))[:,None],JV.astype(int)),WV);DD[q]*=(1-w5[q].sum(1))[:,None];DD[:,nT0:]=np.where(q[:,None],w5,0)
ur=np.argsort(-DD,1)[:,:4];ww4=np.take_along_axis(DD,ur,1);ww4/=ww4.sum(1,keepdims=True);JV=np.where(q[:,None],ur,JV).astype('u2');WV=np.where(q[:,None],ww4,WV).astype('f4')
print('rambut: titik',int(rmb.sum()),'ikut ayun',int(q.sum()),'per tulang',[(w5[:,i]>.2).sum() for i in range(5)],'maks',w5.sum(1).max().round(2))
print('Head',H,'bobot dominan kulit muka',np.bincount(J[old][(V[:,1]>.86)&(V[:,0]>.05)][:,0]).argmax())
pk_=json.load(open('kerja/petak.json'));isl_=d['isl'];nk=0
for i in np.unique(isl_[l==1]) if os.environ['TOKOH']=='t_lou' else []:   # hanya kepala botak; di kepala berambut jadi bercak kulit
    q=isl_==i;e=np.ptp((d['uv'][q].reshape(-1,2)*2048),axis=0)
    if (l[q]==1).all() and e.min()<14 and V[F[q]][...,1].mean()>.93:uv[q]=pk_['kulit'];nk+=1
print('pulau kecil kulit kepala',nk)
k,ia,iv=np.unique(np.c_[F.ravel(),np.round(uv.reshape(-1,2)*1e6)],axis=0,return_index=True,return_inverse=True);vi=F.ravel()[ia];U=uv.reshape(-1,2)[ia];I=iv.reshape(-1,3)
NC=norc(V,F,l).reshape(-1,3);P0=V[vi];N0=NC[ia];Jn=JV[vi];Wn=WV[vi]
hd=(V[vi][:,1]>.79)&(V[vi][:,0]>.05);print('muka depan bobot Head min',np.where(Jn[hd]==H,Wn[hd],0).sum(1).min().round(3))
# isi mulut: ikut Head penuh supaya gigi & pipi tak pisah
rg=np.zeros(len(V),bool);rg[m['rong'][1:].ravel()]=1
pt=json.load(open('kerja/petak.json'));Ps=[P0];Ns=[N0];Us=[U];Is=[I];jj=[Jn];ww=[Wn];off=len(P0);xt=[]
for nm,kk in(('ga','gigi'),('gb','gigi'),('lidah','lidah')):
    p,f=ex[nm];n=nor(p,f);Ps.append(p);Ns.append(n);Us.append(np.tile(pt[kk],(len(p),1)));Is.append(f+off);xt.append((off,len(p),nm));off+=len(p);jj.append(np.tile([H,0,0,0],(len(p),1)));ww.append(np.tile([1.,0,0,0],(len(p),1)))
# dinding dalam kelopak: dari tepi lubang mata turun ke kulit bola, supaya tak ada celah waktu dilihat dari atas/samping
Eb=np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]];ks=set(map(tuple,Eb));nx={int(a):int(c) for a,c in map(tuple,Eb) if (c,a) not in ks};DL=[]
while nx:
    s0=next(iter(nx));c=[s0];q0=nx.pop(s0)
    while q0!=s0:c.append(q0);q0=nx.pop(q0)
    c=np.array(c);pb=np.array(m['bola'],float);pb[2]=abs(pb[2])*np.sign(V[c][:,2].mean());pj=lambda p,r:pb+(p-pb)/np.linalg.norm(p-pb,axis=1,keepdims=True)*r
    n=len(c);f=np.array([t for i in range(n) for t in((i,(i+1)%n,i+n),((i+1)%n,(i+1)%n+n,i+n))]);f=np.r_[f,f[:,::-1]]
    DL.append((off,n,c,pj));Ps.append(np.r_[V[c],pj(V[c],m['R0']*.985)]);Ns.append(np.tile([.8,.6,0.],(2*n,1)));Us.append(np.tile(pt['kelopak'],(2*n,1)));Is.append(f+off);jj.append(np.tile([H,0,0,0],(2*n,1)));ww.append(np.tile([1.,0,0,0],(2*n,1)));off+=2*n
# tempelan
TP=[];nJ=nT0+5;ij={n:i for i,n in enumerate(nb)};ij.update({n:nT0+i for i,(n,_) in enumerate(RB)});TL=b['petak']
DW=np.zeros((len(V),nJ));np.add.at(DW,(np.arange(len(V))[:,None],JV.astype(int)),WV)
for t in b['tempel']:
    p,f,u=t['P'],t['F'],np.clip(t['U'],0,1);n=B3.nor(p,f);i=TL.index(t['petak']);u=np.c_[(i*256+8+u[:,0]*240)/2048,(2048+8+u[:,1]*496)/2560]
    if 'bobot' in t:W_=np.zeros((len(p),nJ));[W_.__setitem__((slice(None),ij[k]),v) for k,v in t['bobot'].items()]
    elif 'asal' in t:W_=DW[t['asal']]
    else:W_=np.zeros((len(p),nJ));W_[:,H]=1
    ur=np.argsort(-W_,1)[:,:4];wq=np.take_along_axis(W_,ur,1);Ps.append(p);Ns.append(n);Us.append(u);Is.append(f+off);jj.append(ur);ww.append(wq);TP.append((off,len(p),t,n));off+=len(p)
print('tempelan',len(TP),'titik',sum(x[1] for x in TP))
print('dinding kelopak',[x[1] for x in DL])
P,Nn,U,I,Jn,Wn=map(np.concatenate,(Ps,Ns,Us,Is,jj,ww));Wn=Wn/Wn.sum(1,keepdims=True)
P.astype('f4').tofile('kerja/r_p.bin');Nn.astype('f4').tofile('kerja/r_n.bin');U.astype('f4').tofile('kerja/r_u.bin');I.astype('u2').tofile('kerja/r_i.bin');Jn.astype('u1').tofile('kerja/r_j.bin');Wn.astype('f4').tofile('kerja/r_w.bin')
nm=list(B)
for q in nm:
    D=np.zeros_like(P);E=np.zeros_like(P);D[:len(vi)]=B[q][vi];E[:len(vi)]=(norc(V+B[q],F,l).reshape(-1,3)-NC)[ia];r=ex['rahang'].get(q,0)
    for o,n,w in xt:
        if w!='ga':D[o:o+n]=np.array([-.3*r,-r,0])*(1 if w=='gb' else .72)
    for o,n,c,pj in DL:D[o:o+n]=B[q][c];D[o+n:o+2*n]=pj(V[c]+B[q][c],m['R0']*.985)-pj(V[c],m['R0']*.985)
    for o,n,t,n0 in TP:
        if 'ikut' in t:ii,wi=t['ikut'];q_=(B[q][ii]*wi[...,None]).sum(1);D[o:o+n]=q_;E[o:o+n]=B3.nor(t['P']+q_,t['F'])-n0 if abs(q_).max()>2e-5 else 0
    D[np.linalg.norm(D,axis=1)<2e-5]=0;E[np.linalg.norm(E,axis=1)<4e-3]=0;D.astype('f4').tofile(f'kerja/r_d_{q}.bin');E.astype('f4').tofile(f'kerja/r_e_{q}.bin')
# bola mata
R=m['R0'];a,c=np.meshgrid(np.linspace(0,1.95,18),np.linspace(0,2*np.pi,33),indexing='ij');n=np.stack([np.cos(a),np.sin(a)*np.sin(c),np.sin(a)*np.cos(c)],-1).reshape(-1,3);r=np.minimum(a/np.pi,.499);u=np.stack([.5-r*np.cos(c),.5-r*np.sin(c)],-1).reshape(-1,2);ix=np.array([t for i in range(17) for k in range(32) for t in((i*33+k,i*33+k+33,i*33+k+1),(i*33+k+1,i*33+k+33,i*33+k+34))]);t=n[ix];ix=ix if (np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])*t.mean(1)).sum()>0 else ix[:,::-1]
(n*R).astype('f4').tofile('kerja/r_mp.bin');n.astype('f4').tofile('kerja/r_mn.bin');u.astype('f4').tofile('kerja/r_mu.bin');ix.astype('u2').tofile('kerja/r_mi.bin')
for a,s,q in(('warna',2048,90),('normal',2048,86),('kasar',1024,88),('mata',512,92)):(lambda im:im.resize((s,s*im.height//im.width),3))(Image.open(f'kerja/t_{a}.png').convert('RGB')).save(f'kerja/t_{a}.jpg',quality=q,subsampling=0)
json.dump(dict(rambut=[[n,list(p)] for n,p in RB],nama=nm,bola=m['bola'].tolist(),bahu=b['bahu']),open('kerja/r.json','w'));print('titik',len(P),'segitiga',len(I))
