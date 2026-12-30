# kepala polos: rambut Tony diratakan ke tengkorak yang mulus, garis batas dengan kulit tetap menyatu
import numpy as np,pickle
from scipy.sparse import coo_matrix,diags
from scipy.sparse.linalg import splu
from scipy.spatial import cKDTree
def gundul(V,F,l):
    V=V.copy();ram=np.unique(F[l==1]);lain=np.unique(F[l!=1]);dl=np.setdiff1d(ram,lain);bt=np.intersect1d(ram,lain)
    E=np.unique(np.sort(np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]],1),axis=0);Eh=E[np.isin(E,ram).all(1)]
    # sisa pulau rambut kecil yang tak nyambung ke batas dibiarkan ikut proyeksi
    kul=np.unique(F[l==0]);K=V[kul];q=(K[:,1]>.80)&(abs(K[:,2])<.075);K=K[q]
    # bola lonjong: pas ke dahi, pelipis; belakang dan puncak dari siluet rambut dikurangi tebalnya
    c=np.array([-.004,.880,0.]);dahi=K[(K[:,1]>.912)&(K[:,0]>.03)]
    r=np.array([.083,.085,.0715]);print('dahi thd bola',(np.sqrt((((dahi-c)/r)**2).sum(1))).round(3)[:12],len(dahi))
    pel=K[(K[:,1]>.88)&(abs(K[:,2])>.055)];print('pelipis',len(pel),np.sqrt((((pel-c)/r)**2).sum(1)).round(2)[:10] if len(pel) else '')
    B=V[bt];db=np.linalg.norm(B-c,axis=1);ub=(B-c)/db[:,None];rb=lambda u:(1-.17*np.clip(-u[:,1]-.05,0,.75)*np.clip(-u[:,0]*1.6+.1,0,1))/np.sqrt(((u/r)**2).sum(1));sel=db-rb(ub);print('sisa batas',sel.min().round(4),sel.max().round(4))
    T=cKDTree(ub)
    def permuk(P):
        u=P-c;u/=np.linalg.norm(u,axis=1,keepdims=True);d,i=T.query(u,k=24);w=np.exp(-(d/(d[:,:1]+.05))**2*1.5);k=(sel[i]*w).sum(1)/w.sum(1);k*=np.exp(-(d[:,0]/.55)**2);return c+u*(rb(u)+k)[:,None]
    ix=np.full(len(V),-1);ix[dl]=np.arange(len(dl));A=np.r_[Eh[:,0],Eh[:,1]];Bn=np.r_[Eh[:,1],Eh[:,0]];s=ix[A]>=0
    deg=np.zeros(len(dl));np.add.at(deg,ix[A[s]],1);dd=s&(ix[Bn]>=0);L=diags(deg+1e-9)-coo_matrix((np.ones(dd.sum()),(ix[A[dd]],ix[Bn[dd]])),shape=(len(dl),)*2).tocsr();R=np.zeros((len(dl),3));lu=s&(ix[Bn]<0);np.add.at(R,ix[A[lu]],V[Bn[lu]]);X=splu(L.tocsc()).solve(R)
    # sebar dulu dari titik di depan lembaran (hadap wajah), baru ditempel ke tengkorak
    c0=np.array([.050,.855,0.]);u=X-c0;u/=np.linalg.norm(u,axis=1,keepdims=True)
    a=((u/r)**2).sum(1);o=c0-c;bb=(u*o/r**2).sum(1);cc_=((o/r)**2).sum()-1;t=(-bb+np.sqrt(np.maximum(bb*bb-a*cc_,0)))/a;V[dl]=permuk(c0+u*t[:,None])
    for it in range(400):      # ratakan sebaran titik di permukaan
        S=np.zeros((len(dl),3));np.add.at(S,ix[A[s]],V[Bn[s]]);V[dl]=permuk(.3*V[dl]+.7*S/np.maximum(deg,1)[:,None])
    for it_ in range(40):      # segitiga yang masih terbalik diratakan
        balik_=np.where(l==1)[0];n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);balik_=balik_[(n[balik_]*(V[F[balik_]].mean(1)-c)).sum(1)<0];v=np.intersect1d(np.unique(F[balik_]),dl)
        if not len(v):break
        q_=np.isin(E,v).any(1);v=np.intersect1d(np.unique(E[q_]),dl) if it_%2 else v
        for w in v:nb_=np.r_[E[E[:,0]==w,1],E[E[:,1]==w,0]];V[w]=V[nb_].mean(0)
        V[v]=permuk(V[v])
    # garis sambungan dihaluskan (dahi & tengkuk; telinga tidak disentuh)
    bh=bt[((V[bt][:,1]>.893)|((V[bt][:,0]<-.02)&(abs(V[bt][:,2])<.055)))];ok=np.zeros(len(V),bool);ok[np.unique(F[(l==0)|(l==1)])]=1;ok[np.unique(F[(l!=0)&(l!=1)])]=0;dk=cKDTree(V[bh]).query(V)[0]
    bb_=np.clip(1-dk/.011,0,1)*ok*~((V[:,1]<.888)&(V[:,0]>-.02));Es=np.r_[E,E[:,::-1]];cn=np.zeros(len(V));np.add.at(cn,Es[:,0],1)
    for _ in range(40):
        S=np.zeros_like(V);np.add.at(S,Es[:,0],V[Es[:,1]]);S/=np.maximum(cn,1)[:,None];V=V+(S-V)*(bb_*.6)[:,None]
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);ls=l==1;pc=V[F[ls]].mean(1);bl=((n[ls]*(pc-c)).sum(1)<0);print('segitiga terbalik',bl.sum(),V[F[ls]][bl].mean(1).round(3)[:6].tolist(),'dari',ls.sum(),'batas',len(bt),'dalam',len(dl))
    return V,dl,bt,permuk
if __name__=='__main__':
    b=pickle.load(open('kerja/bentuk.pkl','rb'));l=np.load('kerja/uv.npz')['l'];V,dl,bt,_=gundul(b['V'],b['F'],l)
    from PIL import Image,ImageDraw
    F=b['F'];o=Image.new('RGB',(1500,520),'#d6c7a6')
    n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-15
    W={0:(237,160,120),1:(200,190,170),2:(62,36,24),3:(186,13,29),8:(96,22,26)}
    for k,(rt,up) in enumerate((((0,0,-1),(1,0,0)),((1,0,0),(0,0,1)),((0,0,1),(-1,0,0)))):
        rt=np.array(rt,float);vw=np.array(up,float);d=ImageDraw.Draw(o);q=(V[F][:,:,1].min(1)>.77)&(n@vw>0);id=np.where(q)[0];id=id[np.argsort((V[F[id]].mean(1)@vw))]
        for f in id:
            p=V[F[f]];xy=[(250+k*500+(a@rt)*2300,260-(a[1]-.88)*2300) for a in p];s=.45+.55*max(0,n[f]@(vw*.7+np.array([0,.7,0])));d.polygon(xy,fill=tuple(int(c*s) for c in W.get(int(l[f]),(80,80,80))))
    o.save('t5/gundul.jpg')
