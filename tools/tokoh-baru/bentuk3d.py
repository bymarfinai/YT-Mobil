# bahan tempelan: helai pejal, pita, selubung dari kulit, putar bubut, pipa. Satuan model (tinggi 1). x depan, y atas, -z = kiri orang
import numpy as np
from scipy.spatial import cKDTree
def kisi(P,tutup=(1,1),lingkar=True):   # P[r,s,3] → titik, segitiga, uv
    r,s=P.shape[:2];Q=P.reshape(-1,3);u=np.stack(np.meshgrid(np.linspace(0,1,r),np.linspace(0,1,s),indexing='ij'),-1).reshape(-1,2)[:,::-1];f=[]
    for a in range(r-1):
        for b in range(s-1):i=a*s+b;f+=[(i,i+1,i+s),(i+1,i+s+1,i+s)]
    Q=list(map(tuple,Q));u=list(map(tuple,u))
    for k,a in ((0,0),(1,r-1)):
        if tutup[k]:
            c=len(Q);Q.append(tuple(P[a].mean(0)));u.append((.5,k*1.));
            for b in range(s-1):i=a*s+b;f.append((c,i+1,i) if k==0 else (c,i,i+1))
    return np.array(Q),np.array(f),np.array(u)
def arah(P,f):      # pastikan muka menghadap keluar (volume positif)
    t=P[f];v=(np.cross(t[:,0],t[:,1])*t[:,2]).sum();return f if v>0 else f[:,::-1]
def kurva(K,n):     # catmull-rom lewat titik kendali
    K=np.array(K,float);m=len(K);t=np.linspace(0,m-1,n);i=np.minimum(t.astype(int),m-2);u=(t-i)[:,None];g=lambda j:K[np.clip(j,0,m-1)]
    p0,p1,p2,p3=np.where((i==0)[:,None],2*g(i)-g(i+1),g(i-1)),g(i),g(i+1),np.where((i==m-2)[:,None],2*g(i+1)-g(i),g(i+2))
    return .5*((2*p1)+(-p0+p2)*u+(2*p0-5*p1+4*p2-p3)*u*u+(-p0+3*p1-3*p2+p3)*u**3)
def helai(K,lebar,tebal,atas,n=14,s=13,ujung=.12,pangkal=.55,puncak=.4,rata=.45,alur=0,sudut=0):
    """helai rambut pejal: K titik kendali; atas = fungsi titik→arah luar; lebar/tebal puncak; ujung & pangkal = sisa ukuran di ujung"""
    C=kurva(K,n);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);A=np.array([atas(c) for c in C]);A-=(A*T).sum(1,keepdims=True)*T;A/=np.linalg.norm(A,axis=1,keepdims=True);S=np.cross(T,A)
    if sudut:q=np.cos(sudut)*A+np.sin(sudut)*S;S=np.cos(sudut)*S-np.sin(sudut)*A;A=q
    t=np.linspace(0,1,n);e=np.where(t<puncak,pangkal+(1-pangkal)*np.sin(np.pi/2*t/puncak),ujung+(1-ujung)*np.cos(np.pi/2*np.clip((t-puncak)/(1-puncak),0,1))**.85)
    a=np.linspace(0,2*np.pi,s);R=[]
    for i in range(n):
        x=np.cos(a);y=np.sin(a);g=1-alur*np.cos(3*np.pi*x)*(y>0) if alur else 1;y=np.where(y<0,y*rata,y);R.append(C[i]+S[i]*(np.sign(x)*abs(x)**.9*lebar*e[i])[:,None]+A[i]*(y*g*tebal*e[i])[:,None])
    P,f,u=kisi(np.array(R));return P,arah(P,f),u
def pipa(K,r,n=None,s=9,tutup=(1,1),lingkar=False):
    C=kurva(K,n or len(K)*4) if n!=0 else np.array(K,float);T=np.roll(C,-1,0)-np.roll(C,1,0) if lingkar else np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)
    if lingkar:C=np.r_[C,C[:1]];T=np.r_[T,T[:1]]
    A=np.zeros_like(C);A[0]=np.cross(T[0],[.3,.5,.81]);
    for i in range(1,len(C)):A[i]=A[i-1]
    for i in range(len(C)):A[i]=(A[i-1] if i else A[0]);A[i]-=(A[i]@T[i])*T[i];A[i]/=np.linalg.norm(A[i])
    if lingkar:A[-1]=A[0]
    S=np.cross(T,A);a=np.linspace(0,2*np.pi,s);rr=np.broadcast_to(np.asarray(r,float),(len(C),));P=C[:,None]+(A[:,None]*np.cos(a)[None,:,None]+S[:,None]*np.sin(a)[None,:,None])*rr[:,None,None]
    P,f,u=kisi(P,(0,0) if lingkar else tutup);return P,arah(P,f),u
def bubut(prof,c,s=49,ubah=None):    # prof [(r,y)], diputar di sumbu y; ubah(titik,sudut)
    a=np.linspace(0,2*np.pi,s);P=np.array([[(c[0]+r*np.cos(t),c[1]+y,c[2]+r*np.sin(t)) for t in a] for r,y in prof])
    if ubah:P=ubah(P,a)
    P,f,u=kisi(P,(0,0));return P,arah(P,f),u
def selubung(V,F,N,m,tebal,masuk=.0012):
    """kulit luar dari muka badan: m = bobot 0..1 tiap titik, tebal = tinggi di atas kulit. Tepinya tenggelam ke bawah kulit. Kembali P,F,asal"""
    q=(m[F]>0).any(1);f=F[q];a=np.unique(f);ix=np.full(len(V),-1);ix[a]=np.arange(len(a));t=np.where(m>0,tebal*np.sqrt(np.clip(m,0,1))-masuk*(1-np.clip(m*4,0,1)),-masuk)
    return V[a]+N[a]*t[a][:,None],ix[f],a
def gabung(L):
    P=[];F=[];U=[];o=0
    for p,f,u in L:P.append(p);F.append(f+o);U.append(u);o+=len(p)
    return np.concatenate(P),np.concatenate(F),np.concatenate(U)
def nor(P,F):       # normal halus, titik yang berhimpit disatukan
    k,i=np.unique(np.round(P*2e5),axis=0,return_inverse=True);i=i.ravel();n=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]]);S=np.zeros((len(k),3))
    for c in range(3):np.add.at(S,i[F[:,c]],n)
    S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-15;return S[i]
class Permukaan:   # tembak sinar kira-kira: titik kulit terluar ke suatu arah dari pusat
    def __init__(s,V,F,c):
        s.c=np.array(c,float);a=np.unique(F);s.P=V[a];d=s.P-s.c;s.r=np.linalg.norm(d,axis=1);s.T=cKDTree(d/s.r[:,None])
    def r_(s,u):u=np.atleast_2d(u);u=u/np.linalg.norm(u,axis=1,keepdims=True);d,i=s.T.query(u,k=6);w=1/(d+.01)**2;return (s.r[i]*w).sum(1)/w.sum(1)
    def di(s,u,h=0):u=np.array(u,float);u/=np.linalg.norm(u);return s.c+u*(s.r_(u)[0]+h)
    def luar(s,p):d=np.asarray(p)-s.c;return d/np.linalg.norm(d)
# ---- potongan modular ----
from scipy.spatial import Delaunay
from matplotlib.path import Path
def lengkung_halus(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
class Muka:
    """tinggi permukaan dilihat dari satu arah. arah='depan'|'belakang'|'kiri'|'kanan'; koordinat 2D: (z,y) atau (x,y)"""
    def __init__(s,V,F,arah='depan',saring=None):
        s.k,s.sg,s.h={'depan':(0,1,2),'belakang':(0,-1,2),'kiri':(2,-1,0),'kanan':(2,1,0)}[arah]
        if saring is not None:F=F[saring(V[F].mean(1))]
        t=V[F];n=np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]);n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-15;s.t=t[n[:,s.k]*s.sg>.05]
        q=s.t[:,:,[s.h,1]];s.a=q[:,0];s.e1=q[:,1]-q[:,0];s.e2=q[:,2]-q[:,0];s.d=s.e1[:,0]*s.e2[:,1]-s.e1[:,1]*s.e2[:,0];s.lo=q.min(1);s.hi=q.max(1);s.T=cKDTree(q.reshape(-1,2));s.w=s.t[:,:,s.k].ravel()
    def __call__(s,Q):
        o=np.full(len(Q),np.nan)
        for i,q in enumerate(Q):
            j=np.where((s.lo<=q+1e-6).all(1)&(s.hi>=q-1e-6).all(1))[0]
            if len(j):
                r=q-s.a[j];u=(r[:,0]*s.e2[j,1]-r[:,1]*s.e2[j,0])/s.d[j];v=(s.e1[j,0]*r[:,1]-s.e1[j,1]*r[:,0])/s.d[j];ok=(u>=-1e-3)&(v>=-1e-3)&(u+v<=1.002)
                if ok.any():w=s.t[j[ok]][:,:,s.k];o[i]=((w[:,0]+u[ok]*(w[:,1]-w[:,0])+v[ok]*(w[:,2]-w[:,0]))*s.sg).max()
        b=np.isnan(o)
        if b.any():o[b]=s.w[s.T.query(Q[b])[1]]*s.sg
        return o
    def titik(s,Q,h):P=np.zeros((len(Q),3));P[:,s.k]=h*s.sg;P[:,s.h]=Q[:,0];P[:,1]=Q[:,1];return P
def keping(poly,M,tinggi,jari=.004,jarak=.003,masuk=.0015,halus=0,angkat=0,uvk=None,lapis=0):
    """potongan datar menempel di permukaan: poly 2D tertutup, tepi membulat selebar jari, tengah setinggi tinggi"""
    p=np.array(poly,float);p=p if len(p)>40 else p;L=np.r_[p,p[:1]];sg=np.linalg.norm(np.diff(L,axis=0),axis=1);R=[]
    for i in range(len(p)):
        n=max(1,int(round(sg[i]/jarak)));R+=[L[i]+(L[i+1]-L[i])*k/n for k in range(n)]
    R=np.array(R);lo,hi=p.min(0),p.max(0);g=np.stack(np.meshgrid(np.arange(lo[0],hi[0]+jarak,jarak),np.arange(lo[1],hi[1]+jarak,jarak*.87)),-1);g[1::2,:,0]+=jarak/2;g=g.reshape(-1,2);T=cKDTree(np.r_[R]);g=g[Path(p).contains_points(g)];g=g[T.query(g)[0]>jarak*.55]
    Q=np.r_[R,g];D=Delaunay(Q);f=D.simplices;c=Q[f].mean(1);f=f[Path(p).contains_points(c)];q=Q[f];a=(q[:,1,0]-q[:,0,0])*(q[:,2,1]-q[:,0,1])-(q[:,1,1]-q[:,0,1])*(q[:,2,0]-q[:,0,0]);f=f[abs(a)>1e-10]
    Lr=np.r_[R,R[:1]];ds=np.array([segjar(x,Lr) for x in Q]);t=np.clip(ds/jari,0,1);pr=np.sqrt(1-(1-t)**2);h=M(Q)
    if halus:
        KT=cKDTree(Q);dd,ii=KT.query(Q,k=min(halus,len(Q)));h=h[ii].mean(1)
    P=M.titik(Q,h+angkat+tinggi*pr);n=len(R);S=M.titik(R,h[:n]-masuk);P=np.r_[P,S];m=len(Q);f=list(map(tuple,f))
    for i in range(n):j=(i+1)%n;f+=[(i,j,m+i),(j,m+j,m+i)]
    f=np.array(f);fo=np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]])[:,M.k]*M.sg;A=f[:len(f)-2*n];A=np.where((fo[:len(A)]<0)[:,None],A[:,::-1],A);B=f[len(f)-2*n:];cw=((R[:,0]*np.roll(R[:,1],-1)-np.roll(R[:,0],-1)*R[:,1]).sum())
    pc=P[B].mean(1);nb=np.cross(P[B[:,1]]-P[B[:,0]],P[B[:,2]]-P[B[:,0]]);e=R[np.arange(n)]-R[(np.arange(n)+1)%n];no=np.c_[e[:,1],-e[:,0]]*(1 if cw<0 else -1);no=-no if False else no
    ot=np.repeat(no,2,0);dt=nb[:,M.h]*ot[:,0]+nb[:,1]*ot[:,1];B=np.where((dt<0)[:,None],B[:,::-1],B)
    u=(np.r_[Q,R]-lo)/(hi-lo) if uvk is None else uvk(np.r_[Q,R]);return P,np.r_[A,B],u
def segjar(x,L):a=L[:-1];b=L[1:]-a;t=np.clip(((x-a)*b).sum(1)/np.maximum((b*b).sum(1),1e-18),0,1);return np.sqrt(((a+b*t[:,None]-x)**2).sum(1).min())
def gumpal(atas,bawah,lebar,n=34,s=41,alur=None,p=.8,geser=None):
    """massa rambut: garis atas & bawah (x,y) dari depan ke belakang, lebar separuh per titik kendali; alur(t,a) menambah tebal"""
    A=kurva(np.c_[atas,np.zeros(len(atas))],n)[:,:2];B=kurva(np.c_[bawah,np.zeros(len(bawah))],n)[:,:2];W=kurva(np.c_[lebar,np.zeros((len(lebar),2))],n)[:,0];a=np.linspace(0,2*np.pi,s);R=np.zeros((n,s,3))
    for i in range(n):
        c=(A[i]+B[i])/2;h=(A[i]-B[i])/2;x=np.sign(np.cos(a))*abs(np.cos(a))**p;y=np.sign(np.sin(a))*abs(np.sin(a))**p;k=1+(alur(i/(n-1),a) if alur is not None else 0)*(np.sin(a)>-.35);zz=(geser(i/(n-1)) if geser else 0);R[i]=np.c_[c[0]+h[0]*y*k,c[1]+h[1]*y*k,zz+W[i]*x*k]
    P,f,u=kisi(R);return P,arah(P,f),u
def cermin(t):P,f,u=t;return P*[1,1,-1],f[:,::-1],u
def ikat(V,P,k=4,saring=None):   # titik kulit terdekat supaya tempelan ikut mimik
    ix=np.arange(len(V)) if saring is None else np.where(saring)[0];d,i=cKDTree(V[ix]).query(P,k=k);d=d.reshape(len(P),-1);i=i.reshape(len(P),-1);w=1/(d+.002)**2;return ix[i],w/w.sum(1,keepdims=True)
def helaian(k=9,dal=9,s=3):   # pola guratan rambut memanjang v
    def f(u,v):g=sum(np.sin(2*np.pi*u*k*(1+.37*j)+j*1.7+1.2*np.sin(v*3+j))/(1+j) for j in range(s));return 1+.10*g[...,None]*np.ones(3),g*dal*.35
    return f
def warp(P,c,r,skala=(1,1,1),geser=(0,0,0)):   # tarik lembut di sekitar c
    c=np.array(c);w=np.exp(-(((P-c)/np.array(r))**2).sum(1))[:,None];return P+w*((P-c)*(np.array(skala)-1)+np.array(geser))
def warp2(P,c,r,skala=(1,1,1),geser=(0,0,0)):   # kiri-kanan
    c=np.array(c);return warp(warp(P,c,r,skala,geser),c*[1,1,-1],r,skala,np.array(geser)*[1,1,-1])
def kulitluar(V,F,sf,fm,ft,sub=1,masuk=.0015,dorong=None):
    """selubung halus: segitiga sf dibagi sub kali; fm(P)=batas -..+ (0 di tepi, satuan jarak), ft(P)=tebal. kembali P,F,(asal,bobot)"""
    f=F[sf];a=np.unique(f);ix=np.full(len(V),-1);ix[a]=np.arange(len(a));f=ix[f];W=np.eye(len(a)) if len(a)<9000 else None;N=nor(V,F)[a];P=V[a]
    import scipy.sparse as sp;W=sp.identity(len(a),format='csr')
    for _ in range(sub):
        E=np.sort(np.r_[f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]],1);E,i=np.unique(E,axis=0,return_inverse=True);i=i.ravel().reshape(3,-1);n=W.shape[0];M=sp.csr_matrix((np.full(2*len(E),.5),(np.r_[np.arange(len(E)),np.arange(len(E))],np.r_[E[:,0],E[:,1]])),shape=(len(E),n));W=sp.vstack([W,M@W]).tocsr();A,B,C=i[0]+n,i[1]+n,i[2]+n;f=np.r_[np.c_[f[:,0],A,C],np.c_[f[:,1],B,A],np.c_[f[:,2],C,B],np.c_[A,B,C]]
    P0=W@P;N0=W@N;e=np.r_[f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]];ln=np.zeros(len(P0));cn=np.zeros(len(P0));q=np.linalg.norm(P0[e[:,0]]-P0[e[:,1]],axis=1);np.add.at(ln,e[:,0],q);np.add.at(cn,e[:,0],1);ln/=np.maximum(cn,1);n1=N0/np.linalg.norm(N0,axis=1,keepdims=True)
    for _ in range(3):
        d=fm(P0);g=np.stack([(fm(P0+x)-fm(P0-x))/8e-4 for x in np.eye(3)*4e-4],1);g-=(g*n1).sum(1,keepdims=True)*n1;g2=(g*g).sum(1);st=-(d/np.maximum(g2,.05))[:,None]*g;q=(abs(d)/np.sqrt(np.maximum(g2,.05))<.55*ln)&(g2>.05);P0=np.where(q[:,None],P0+st,P0)
    N0/=np.linalg.norm(N0,axis=1,keepdims=True);d=fm(P0);k=np.clip(d/.010,-1,1);t=np.where(k>0,ft(P0)*np.sqrt(np.clip(1-(1-np.clip(k,0,1))**2,0,1)),0)-masuk*(k<=.02);Q=P0+N0*t[:,None]
    if dorong is not None and False:Q=Q+dorong(P0)*np.clip(k,0,1)[:,None]
    if dorong is not None:
        Q=Q+dorong(P0)*np.clip(k,0,1)[:,None];M=sp.csr_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(Q),)*2);dg=np.asarray(M.sum(1)).ravel();bw=np.clip(d/.004,0,1)*.6
        for _ in range(10):Q=Q+((M@Q)/np.maximum(dg,1)[:,None]-Q)*bw[:,None]
    q=(k[f]>-.35).any(1);f=f[q];u=np.unique(f);iy=np.full(len(Q),-1);iy[u]=np.arange(len(u));Wd=W[u].toarray();ii=np.argsort(-Wd,1)[:,:4];wi=np.take_along_axis(Wd,ii,1);return Q[u],iy[f],(a[ii],wi/wi.sum(1,keepdims=True)),P0[u]
def cincin(ps,dirn,r,V,Pp,tebal,lebar,s=33,lapis=9):
    """gulungan lengan: gelang di sekitar poros ps arah dirn, mengikuti penampang titik kulit Pp"""
    d=np.array(dirn,float);d/=np.linalg.norm(d);a=np.cross(d,[1,0,0.]);a/=np.linalg.norm(a);b=np.cross(d,a);q=Pp-ps;an=np.arctan2(q@b,q@a);rr=np.hypot(q@a,q@b);t=np.linspace(0,2*np.pi,s);R=np.array([rr[np.abs(np.angle(np.exp(1j*(an-x))))<.35].max(initial=r) for x in t]);R=(R+np.roll(R[:-1],1).tolist().__add__([R[-2]]) if False else R)
    R[-1]=R[0];R=np.convolve(np.r_[R[-4:-1],R,R[1:4]],np.ones(7)/7,'valid');k=np.linspace(0,2*np.pi,lapis+1);P=np.array([[ps+d*(lebar*np.sin(x))+(a*np.cos(y)+b*np.sin(y))*(R[j]+tebal*np.cos(x)) for j,y in enumerate(t)] for x in k]);P,f,u=kisi(P,(0,0));return P,arah(P,f),u
def bacamata(X,B,xk,yk,cz,W_,H_,r,petak,lensa=None,q=.42,maju=.0035,telinga=.0745,ty=.007,kl=4):
    T=[];xz=lambda z:xk-kl*np.maximum(abs(z)-.012,0)**2;a=np.linspace(0,2*np.pi,48,endpoint=False);b=np.c_[np.sign(np.cos(a))*abs(np.cos(a))**q*W_,np.sign(np.sin(a))*abs(np.sin(a))**q*H_]
    for sd in(1,-1):
        z=cz*sd+b[:,0];P,f,u=pipa(np.c_[xz(z),yk+b[:,1],z],r,n=0,s=9,lingkar=True);T.append(dict(P=P,F=f,U=u,petak=petak))
        if lensa:
            n=len(b);A=np.concatenate([np.c_[xz(cz*sd+b[:,0]*k),yk+b[:,1]*k,cz*sd+b[:,0]*k] for k in(0.,.55,.99)]);f=np.array([t for k in(0,1) for i in range(n) for t in((k*n+i,k*n+(i+1)%n,k*n+n+i),(k*n+(i+1)%n,k*n+n+(i+1)%n,k*n+n+i))]);nn=np.cross(A[f[:,1]]-A[f[:,0]],A[f[:,2]]-A[f[:,0]]);f=np.where((nn[:,0]<0)[:,None],f[:,::-1],f)[np.linalg.norm(nn,axis=1)>1e-12];c=np.tile([.5,.5],(len(A),1));T+=[dict(P=A,F=f,U=c,petak=lensa),dict(P=A-[.0006,0,0],F=f[:,::-1],U=c,petak=lensa)]
        z0=(cz+W_)*sd;P,f,u=pipa([(xz(np.array(z0)),yk+ty,z0),(xk-.016,yk+ty+.0005,(telinga-.013)*sd),(.03,yk+ty,(telinga-.004)*sd),(.004,yk+ty-.002,telinga*sd),(-.012,yk+ty-.006,(telinga-.001)*sd)],r*.85,n=20,s=8);T.append(dict(P=P,F=f,U=u,petak=petak))
    g=cz-W_;P,f,u=pipa([(xk,yk+ty,-g),(xk+.003,yk+ty+.0015,0),(xk,yk+ty,g)],r*.9,n=9,s=8);T.append(dict(P=P,F=f,U=u,petak=petak));return T
def kancing(M,z,y,r=.0048,t=.0022):a=np.linspace(0,2*np.pi,20,endpoint=False);return keping(np.c_[z+r*np.cos(a),y+r*np.sin(a)],M,t,jari=.0014,jarak=.0014,halus=9)

def tulang_kaki(y,sd):   # poros kaki pada tinggi y
    return np.interp(y,[.072,.295,.482],[-.012,.006,.002]),np.interp(y,[.072,.295,.482],[.0795,.0625,.047])*sd
def radial_kaki(V,w,dalam=.35):
    sd=np.sign(V[:,2]);ax,az=tulang_kaki(V[:,1],sd);d=np.c_[V[:,0]-ax,0*ax,V[:,2]-az];r=np.linalg.norm(d,axis=1,keepdims=True);d=d/np.maximum(r,1e-6);k=np.where(d[:,2]*sd<0,1-(1-dalam)*np.minimum(1,abs(d[:,2])*1.3),1);return d*(w*k)[:,None]
def lengan(P):   # koordinat sepanjang lengan: t (0 bahu .. 1 siku .. 2 pergelangan), sudut, jauh
    A=np.array([[-.014,.705,.096],[-.014,.607,.158],[.002,.517,.216]]);p=P*[1,1,0]+np.c_[P[:,0]*0,P[:,0]*0,abs(P[:,2])];o=None
    for i in(0,1):
        d=A[i+1]-A[i];L=np.linalg.norm(d);d=d/L;q=p-A[i];t=q@d;r=q-t[:,None]*d;e=np.cross(d,[1,0,0.]);e/=np.linalg.norm(e);an=np.arctan2(r[:,0],r@e);jr=np.linalg.norm(r,axis=1)
        if i==0:o=[t/L,an,jr]
        else:k=t>0;k&=p[:,1]<.625;o=[np.where(k,1+t/L,np.minimum(o[0],1.0)),np.where(k,an,o[1]),np.where(k,jr,o[2])]
    return o
def cincinkaki(V,lt,y,sd,tebal,lebar,s=33):
    kp=np.where(lt[:,4]&(V[:,2]*sd>0)&(abs(V[:,1]-y)<.022))[0];x,z=V[kp][:,0].mean(),V[kp][:,2].mean();return cincin(np.array([(V[kp][:,0].min()+V[kp][:,0].max())/2,y,(V[kp][:,2].min()+V[kp][:,2].max())/2]),[0,-1.,1e-4],.02,V,V[kp],tebal,lebar,s=s)
def cincinlengan(V,F,X,t0,sd,tebal,lebar,lab):
    t,an,r=lengan(X['V']);a=X['BW']('Arm|Hand')>.5;kp=np.where(a&(V[:,2]*sd>0)&(abs(t-t0)<.13)&(r<.06))[0];A=np.array([[-.014,.705,.096],[-.014,.607,.158],[.002,.517,.216]]);i=0 if t0<1 else 1;d=(A[i+1]-A[i])*[1,1,sd];c=V[kp].mean(0);dn=d/np.linalg.norm(d);c=c+dn*0;return cincin(c,d,.02,V,V[kp],tebal,lebar)+(kp,)
def ratakan_mask(V,lt,kotak):return kotak*1.
def jahit(C,mask,k=.6):C[mask]*=k
