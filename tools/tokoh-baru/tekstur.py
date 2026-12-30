# cat ulang per bagian: warna, kekasaran, normal (tangen). Semua dihitung dari posisi 3D tiap piksel
import numpy as np,pickle,json
from PIL import Image
from scipy.ndimage import gaussian_filter,distance_transform_edt
from scipy.spatial import cKDTree
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));import importlib;TK=importlib.import_module(os.environ['TOKOH'])
b=pickle.load(open('kerja/polos.pkl','rb'));m=pickle.load(open('kerja/ringan.pkl','rb'));d=np.load('kerja/uv.npz');uv,isl,l=d['uv'],d['isl'],d['l'];V,F=b['V'],m['F'];K=2048
def nor(V,F):
    N=np.zeros_like(V);n=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]])
    for k in range(3):np.add.at(N,F[:,k],n)
    return N/(np.linalg.norm(N,axis=1,keepdims=True)+1e-15)
def norc(V,F,l):
    g=np.where((l==8)|(l==1),0,l);k,i=np.unique(np.c_[F.ravel(),np.repeat(g,3)],axis=0,return_inverse=True);n=np.repeat(np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]),3,0);S=np.zeros((len(k),3));i=i.ravel();np.add.at(S,i,n);S/=np.linalg.norm(S,axis=1,keepdims=True)+1e-15;return S[i].reshape(-1,3,3)
NC=norc(V,F,l);T=np.full((K,K),-1,np.int32);BC=np.zeros((K,K,3),'f4');U=uv*K-.5
for f,t in enumerate(U):          # gambar segitiga ke piksel (termasuk tepi tipis)
    x0,y0=np.floor(t.min(0)).astype(int);x1,y1=np.ceil(t.max(0)).astype(int);X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));D=(t[1,0]-t[0,0])*(t[2,1]-t[0,1])-(t[1,1]-t[0,1])*(t[2,0]-t[0,0])
    if abs(D)<1e-9:continue
    a=((t[1,0]-X)*(t[2,1]-Y)-(t[1,1]-Y)*(t[2,0]-X))/D;c=((t[2,0]-X)*(t[0,1]-Y)-(t[2,1]-Y)*(t[0,0]-X))/D;e=1-a-c;q=(a>=-1e-4)&(c>=-1e-4)&(e>=-1e-4);yy,xx=np.clip(Y[q],0,K-1),np.clip(X[q],0,K-1);T[yy,xx]=f;BC[yy,xx]=np.c_[a[q],c[q],e[q]]
isi=T>=0;print('piksel terisi',isi.mean().round(3));idx=distance_transform_edt(~isi,return_distances=False,return_indices=True)
f=T[isi];w=BC[isi];P=(V[F[f]]*w[...,None]).sum(1);Nl=(NC[f]*w[...,None]).sum(1);Nl/=np.linalg.norm(Nl,axis=1,keepdims=True);L=l[f]
# tangen per segitiga
e1=V[F[:,1]]-V[F[:,0]];e2=V[F[:,2]]-V[F[:,0]];u1=uv[:,1]-uv[:,0];u2=uv[:,2]-uv[:,0];dt=u1[:,0]*u2[:,1]-u1[:,1]*u2[:,0];dt=np.where(abs(dt)<1e-14,1e-14,dt)[:,None];Tg=(e1*u2[:,1:2]-e2*u1[:,1:2])/dt
Tv=np.zeros((len(F)*3,3));key=np.unique(np.c_[F.ravel(),np.round(uv.reshape(-1,2)*1e6)],axis=0,return_inverse=True)[1].ravel();A=np.linalg.norm(np.cross(e1,e2),axis=1);S=np.zeros((key.max()+1,3))
Tn=Tg/np.maximum(np.linalg.norm(Tg,axis=1,keepdims=True),1e-12)*A[:,None];np.add.at(S,key,np.repeat(Tn,3,0));Tc=S[key].reshape(-1,3,3);Tc-=(Tc*NC).sum(-1,keepdims=True)*NC;Tc/=np.maximum(np.linalg.norm(Tc,axis=-1,keepdims=True),1e-12)
Tp=(Tc[f]*w[...,None]).sum(1);Tp-=(Tp*Nl).sum(1,keepdims=True)*Nl;Tp/=np.maximum(np.linalg.norm(Tp,axis=1,keepdims=True),1e-12);Bp=np.cross(Nl,Tp)     # arah v naik ke bawah gambar
# normal halus dari model 84 ribu
Vh,Fh,lh=m['Vpad'],m['Fpad'],m['lpad'];Nhc=norc(Vh,Fh,lh);Nn=Nl.copy()
for q in(3,4,5,6):
    vs,_i=np.unique(Fh[lh==q].ravel(),return_index=True);Nq=Nhc[lh==q].reshape(-1,3)[_i];j=np.where(L==q)[0];ds,k=cKDTree(Vh[vs]).query(P[j],k=4,workers=4);ww=1/(ds+2e-4);n=(Nq[k]*ww[...,None]).sum(1);n/=np.linalg.norm(n,axis=1,keepdims=True);c_=(n*Nl[j]).sum(1);t_=np.clip((c_-.93)/.05,0,1)[:,None];n=n*t_+Nl[j]*(1-t_);Nn[j]=n/np.linalg.norm(n,axis=1,keepdims=True)
nt=np.c_[(Nn*Tp).sum(1),(Nn*Bp).sum(1),np.maximum((Nn*Nl).sum(1),.2)];0 and print('beda normal rata derajat',np.degrees(np.arccos(np.clip(nt[:,2],-1,1))).mean().round(2))
# derau 3D sederhana
rg=np.random.default_rng(7)
def derau(p,s):
    p=p*s;i=np.floor(p).astype(int);r=p-i;r=r*r*(3-2*r);o=0
    for a in(0,1):
        for c in(0,1):
            for e in(0,1):
                h=(i+[a,c,e]).astype(np.int64);z=(h[:,0]*73856093^h[:,1]*19349663^h[:,2]*83492791)&0xffff;z=((z*z*15731+789221)&0x7fffffff)/0x7fffffff;o=o+z*np.abs(1-a-r[:,0])*np.abs(1-c-r[:,1])*np.abs(1-e-r[:,2])
    return o-.5
x,y,z=P.T;h=np.zeros(len(P))          # relief dalam satuan model
hr=np.zeros(len(P),bool);ph=np.arctan2(z,x+.01);rad=np.c_[ph*.09,y*.10+0*x,np.hypot(x,z)*.10];h[hr]=(derau(rad,300)*.00030+derau(rad,900)*.00007)[hr]
al=L==2;h[al]=(derau(np.c_[z*.35+y,x*0,y],900)*.0005)[al]
kn=L==3;h[kn]=((np.sin((y)*2600)*np.sin((z+x)*2600))*.000055+derau(P,55)*.0007)[kn]
cl=L==4;h[cl]=(np.sin((y+(z+x)*.9)*2100)*.00006+derau(P*[1,.45,1],60)*.0011)[cl]
sp=L==5;h[sp]=(np.sin(y*2400)*np.sin((x+z)*2400)*.00005)[sp]
kl=(L==0)|(L==1);h[kl]=(derau(P,900)*.00005)[kl]
# garis telapak & ruas jari
TL={t['n'][10:]:np.array(t['w'][12:15]) for t in json.load(open('data/rangka.json'))['tulang']};lipat=np.zeros(len(P))
for s in('Left','Right'):
    J=lambda n:TL[s+'Hand'+n];H=TL[s+'Hand'];tg=np.where(kl&(np.linalg.norm(P-(H+J('Middle1'))/2,axis=1)<.12))[0];p=P[tg];lb=J('Index1')-J('Pinky1');mj=(J('Middle1')-H);sm=np.cross(lb,mj);sm/=np.linalg.norm(sm)
    v0=J('Thumb1')-(H+J('Middle1'))/2;  # sisi telapak = sisi jempol menekuk
    pj=(J('Middle2')-J('Middle1'));sm=sm*np.sign((v0@sm) or 1);tel=(Nl[tg]@sm)>.35
    print(s,'telapak px',tel.sum());C=(H+(J('Index1')+J('Pinky1'))/2)/2;ul=lb/np.linalg.norm(lb);um=mj/np.linalg.norm(mj);W=np.linalg.norm(lb);Mm=np.linalg.norm(mj);q=np.c_[(p-H)@ul/W,(p-H)@um/Mm];q[:,0]-=((J('Index1')+J('Pinky1'))/2-H)@ul/W
    def garis(pts,lbr):
        t=np.linspace(0,1,40)[:,None];p0,p1,p2=map(np.array,pts);g=(1-t)**2*p0+2*t*(1-t)*p1+t*t*p2;return np.exp(-(cKDTree(g*[W,Mm]).query(q*[W,Mm])[0]/lbr)**2)
    c=np.maximum.reduce([garis(((.62,.62),(.15,.62),(-.05,.12)),.0011),garis(((.60,.66),(.1,.70),(-.45,.42)),.0010),garis(((-.62,.66),(-.05,.62),(.28,.92)),.0010)])*tel
    for fg in('Index','Middle','Ring','Pinky','Thumb'):
        for n in('1','2','3'):
            j=J(fg+n);a=J(fg+str(int(n)+1))-j;a/=np.linalg.norm(a);r=p-j;ax=r@a;rd=np.linalg.norm(r-ax[:,None]*a,axis=1);c=np.maximum(c,np.exp(-(ax/.0009)**2)*(rd<.016)*tel*(.8 if n!='1' else .5))
    lipat[tg]=np.maximum(lipat[tg],c)
h-=lipat*.0009
CW={};TK.cat(dict(P=P,N=Nl,L=L,h=h,derau=derau,CW=CW,bobot=lambda D:(D[F[f]]*w).sum(1)))
Hm=np.zeros((K,K));Hm[isi]=h;Hm=Hm[idx[0],idx[1]];Hm=gaussian_filter(Hm,.6);gy,gx=np.gradient(Hm)
j1=np.linalg.norm(Tg,axis=1)/K;Bg=(e2*u1[:,0:1]-e1*u2[:,0:1])/dt;j2=np.linalg.norm(Bg,axis=1)/K;nt[:,0]-=np.clip(gx[isi]/np.maximum(j1[f],1e-5),-.6,.6);nt[:,1]-=np.clip(gy[isi]/np.maximum(j2[f],1e-5),-.6,.6);nt/=np.linalg.norm(nt,axis=1,keepdims=True)
# warna dasar & kekasaran
W0={0:TK.KULIT,1:TK.KULIT,2:TK.ALIS,3:TK.BAJU,4:TK.CELANA,5:TK.SEPATU,6:TK.SOL,8:(96,22,26)};KL_=np.array(TK.KULIT,float)/np.array([237,160,120]);RO={0:.62,1:.62,2:.75,3:.86,4:.82,5:.7,6:.6,8:.45}
C=np.array([W0[int(i)] for i in range(9) if i!=7][:7]+[W0[6],W0[8]],float)[np.where(L==8,8,L)];R=np.array([RO.get(i,.7) for i in range(9)])[L]
vr=derau(P,14)*.05+derau(P,45)*.03;C*=(1+vr*np.where(kl,.35,.8))[:,None];C[hr]*=(1+derau(rad,300)*.13)[hr][:,None]
Bb=lambda c,r:np.exp(-(((P-c)/r)**2).sum(1))
s=-z
for sd in(1,-1):
    k=Bb(np.array([.066,.848,-.036*sd]),np.array([.03,.013,.015]))*kl;C+=((np.array([232,128,100])*KL_)-C)*(k*.42)[:,None]
k=Bb(np.array([.094,.846,0]),np.array([.012,.010,.013]))*kl;C+=((np.array([231,132,102])*KL_)-C)*(k*.38)[:,None]
k=(abs(z)>.0665)*(y>.8)*(y<.882)*(x<.024)*(L==0)*.22;C+=((np.array([225,120,95])*KL_)-C)*k[:,None]
# bibir: dari nomor lingkaran jaring
rk=np.full(len(V),9.);
for i,r in enumerate(m['mul']['ids']):rk[r]=i
Rk=np.where((rk[F]<9).all(1)[f],(rk[F[f]]*w).sum(1),9);bw=(P[:,1]<.8222);t=np.clip((np.where(bw,3.1,2.6)-Rk)/.9,0,1)*kl;t=t*t*(3-2*t);C+=((np.array([205,112,96])*KL_)-C)*(t*.72)[:,None];R=np.where(kl,R*(1-t)+.40*t,R)
# garis bulu mata & kelopak
lk=np.full(len(V),-9.);at=np.zeros(len(V))
for q in m['LID']:
    n=len(q['ids'])
    for i,r in enumerate(q['ids']):lk[r]=i;at[r]=q['atas']
Lk=np.where((lk[F]>-9).all(1)[f],(lk[F[f]]*w).sum(1),-9);At=(at[F[f]]*w).sum(1);top=lk.max();t=np.clip((Lk-(top-np.where(At>.5,1.9,1.15)))/.5,0,1);C+=(np.array([44,24,18])-C)*(t*np.where(At>.5,1,.9))[:,None]
t=np.clip(Lk/top,0,1)*(Lk<top-1);C+=((np.array([222,136,102])*KL_)-C)*(t*.35)[:,None]
TK.warna(dict(P=P,N=Nl,L=L,C=C,R=R,derau=derau,CW=CW,KL=KL_));C*=(1-lipat*.13)[:,None];C[(L==2)]*=(1+derau(np.c_[z*.35+y,x*0,y],900)*.3)[L==2][:,None]
# simpan (petak polos buat gigi & lidah di pojok kosong)
def luas(a,ch):
    o=np.zeros((K,K,ch),'f4');o[isi]=a.reshape(-1,ch);return o[idx[0],idx[1]]
Cm=luas(np.clip(C,0,255),3);Rm=luas(R,1)[...,0];Nm=luas(nt,3)
PT={'gigi':((K-34,K-34),(243,238,226),.28),'lidah':((K-34,K-74),(196,86,88),.38),'kelopak':((K-34,K-114),(150,88,66),.45),'kulit':((K-34,K-154),TK.KULIT,.62)}
for (px,py),c,r in PT.values():assert not isi[py-15:py+15,px-15:px+15].any();Cm[py-15:py+15,px-15:px+15]=c;Rm[py-15:py+15,px-15:px+15]=r;Nm[py-15:py+15,px-15:px+15]=(0,0,1)
Sc=np.zeros((512,K,3),'f4');Sr=np.full((512,K),.7,'f4');Sn=np.zeros((512,K,3),'f4');Sn[...,2]=1
vv,uu=np.mgrid[0:512,0:256]/np.array([511,255.])[:,None,None]
for i,(nm,(wr,ks,fn)) in enumerate(TK.PETAK.items()):
    c=np.ones((512,256,3))*np.array(wr,float);tg=np.zeros((512,256))
    if fn:mu,tg=fn(uu,vv);c=c*mu if mu.ndim==3 and mu.max()<4 else (mu if mu.ndim==3 else c*mu[...,None])
    gy,gx=np.gradient(tg);n=np.dstack([-gx,-gy,np.ones_like(gx)]);n/=np.linalg.norm(n,axis=2,keepdims=True);Sc[:,i*256:i*256+256]=np.clip(c,0,255);Sr[:,i*256:i*256+256]=ks;Sn[:,i*256:i*256+256]=n
Cm=np.r_[Cm,Sc];Rm=np.r_[Rm,Sr];Nm=np.r_[Nm,Sn]
Image.fromarray(Cm.astype('u1')).save('kerja/t_warna.png');Nm[...,1]*=-1;Image.fromarray(np.clip(Nm*127.5+128,0,255).astype('u1')).save('kerja/t_normal.png')
Image.fromarray(np.dstack([np.full(Rm.shape,255),np.clip(Rm*255,0,255),np.zeros(Rm.shape)]).astype('u1')).save('kerja/t_kasar.png')
np.savez('kerja/tangen.npz',Tc=Tc,key=key);json.dump({k:[(v[0][0]+.5)/K,(v[0][1]+.5)/K*.8] for k,v in PT.items()},open('kerja/petak.json','w'))
# mata
q=512;Y,X=np.mgrid[0:q,0:q];r=np.hypot(X-q/2+.5,Y-q/2+.5)/(q/2);an=np.arctan2(Y-q/2,X-q/2);A=r*np.pi/2;E=np.ones((q,q,3))*(244,240,234);E*=(1-.10*np.clip((A-.7)/.8,0,1))[...,None]
sm=lambda a,b,x:np.clip((x-a)/(b-a),0,1);ir=np.array(getattr(TK,'IRIS',(104,62,34)))*(1+.10*np.sin(an*37)*sm(.25,.4,A)+.05*np.sin(an*61+1))[...,None]*(.72+.55*sm(-.2,1,(Y-q/2)/(q/2)/ .36))[...,None]
t=1-sm(.535,.565,A);E+=(ir-E)*t[...,None];t=sm(.46,.53,A)*(1-sm(.545,.575,A));E+=(np.array([40,22,14])-E)*(t*.85)[...,None];t=1-sm(.255,.285,A);E+=(np.array([14,9,8])-E)*t[...,None]
t=1-sm(.075,.095,np.hypot((X-q*.545)/q*np.pi/1,(Y-q*.415)/q*np.pi/1));E+=(255-E)*t[...,None];Image.fromarray(np.clip(E,0,255).astype('u1')).save('kerja/t_mata.png')
