# turunkan tokoh dari Tony: TOKOH=<modul> dijalankan di t5/<nama>/
import numpy as np,pickle,os,sys,importlib;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import bentuk3d as B3;from gundul import gundul
TK=importlib.import_module(os.environ['TOKOH']);b=pickle.load(open('kerja/bentuk.pkl','rb'));m=pickle.load(open('kerja/ringan.pkl','rb'));l=np.load('kerja/uv.npz')['l'];F=b['F'];V,dl,bt,permuk=gundul(b['V'],F,l)
pickle.dump(dict(V=V,F=F),open('kerja/polos.pkl','wb'))
N=B3.nor(V,F);lt=np.zeros((len(V),9),bool)
for i in range(9):lt[np.unique(F[l==i]),i]=1
J=np.fromfile('data/J.bin','u2').reshape(-1,4);Wj=np.fromfile('data/W.bin','f4').reshape(-1,4);old=m['wf'][m['src']];nmb=[t['n'].split(':')[-1] for t in __import__('json').load(open('data/rangka.json'))['tulang']];rk=__import__('json').load(open('data/rangka.json'));js=rk.get('joints') or rk.get('sendi') or nmb;js=[x.split(':')[-1] if isinstance(x,str) else nmb[x] for x in js];BW=lambda pat:sum(Wj[old][:,c]*np.array([__import__('re').search(pat,n) is not None for n in js]+[False]*40)[J[old][:,c].astype(int)] for c in range(4))
X=dict(V=V,N=N,F=F,l=l,lt=lt,B=b['B'],m=m,BW=BW);
if hasattr(TK,'rata'):   # kerah/lidah kaus diratakan
    r_=TK.rata(X);E=np.unique(np.sort(np.r_[F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]],1),axis=0);E=np.r_[E,E[:,::-1]];c_=np.zeros(len(V));np.add.at(c_,E[:,0],1)
    for _ in range(getattr(TK,'RATA_N',80)):S=np.zeros_like(V);np.add.at(S,E[:,0],V[E[:,1]]);V=V+(S/np.maximum(c_,1)[:,None]-V)*(r_*.6)[:,None]
    N=B3.nor(V,F);X.update(V=V,N=N);pickle.dump(dict(V=V,F=F),open('kerja/polos.pkl','wb'))
G=TK.bengkak(X) if hasattr(TK,'bengkak') else np.zeros(len(V));V1=V+N*G[:,None]
W=getattr(TK,'lengkung',lambda P:P);V2=W(V1.copy());Vw=V2.copy();B={k:W(V1+d)-Vw for k,d in b['B'].items()}
V2=V2+(TK.badan(X,V2) if hasattr(TK,'badan') else 0);ex=dict(b['ex']);
for k in('ga','gb','lidah'):ex[k]=(W(ex[k][0].copy()),ex[k][1])
bola=W(np.array([[m['bola'][0],m['bola'][1],abs(m['bola'][2])]]))[0]
if hasattr(TK,'REDAM'):   # kulit di bawah ikat kepala tidak ikut terangkat
    al=lt[:,2];rd=1-B3.lengkung_halus(*TK.REDAM,V2[:,1]);rd[al]=np.minimum(1,TK.REDAM_ALIS)
    for k in B:
        a_=al&(B[k][:,1]>0);g_=np.where(al&~a_,1,rd);B[k]=B[k]*g_[:,None]
X.update(V=V2,N=B3.nor(V2,F),B=B,bola=bola);T=TK.tempel(X,B3);pickle.dump(dict(V=V2,F=F,l=l,B=B,ex=ex,tempel=T,petak=list(TK.PETAK),bola=bola,bahu=getattr(TK,'BAHU',0)),open('kerja/turun.pkl','wb'));print('jadi',len(T),'tempelan, bola',bola.round(4),'asli',np.round(m['bola'],4))
