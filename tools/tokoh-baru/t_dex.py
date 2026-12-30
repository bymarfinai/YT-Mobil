import numpy as np
import bentuk3d as B3
sm=B3.lengkung_halus
KULIT=(156,96,60);ALIS=(28,23,22);BAJU=(226,104,28);CELANA=BAJU;SEPATU=(44,41,42);SOL=(36,34,35);RAMBUT=np.array([32,27,27.]);IRIS=(66,40,24)
PETAK={'rambut':(tuple(RAMBUT),.6,B3.helaian(5,5)),'biru':((44,112,214),.8,None),'oranye':((222,101,27),.84,None),'bot':((44,41,42),.6,None)}
def rata(X):
    V,lt=X['V'],X['lt'];x,y,z=V.T;a=X['BW']('Arm|Hand')<.2;return ((y>.67)&(y<.757)&(abs(z)<.026)&(x>0)&(lt[:,3]|lt[:,0]))*1.+(sm(.415,.445,y)*sm(.545,.52,y)*sm(.018,.04,abs(z)+3*np.maximum(y-.455,0))*(lt[:,3]|lt[:,4])*a)
RATA_N=120
REDAM=(.892,.907);REDAM_ALIS=.45
def cat(o):pass
def garisD(x,y,z):return np.abs
def warna(o):
    P,L,C=o['P'],o['L'],o['C'];x,y,z=P.T
    k=((L==1)|((L==0)&(y>.83)&(x<-.013)))&(x<.03);dp=np.interp(y,[.862,.88,.905,.94],[.014,.021,.026,.05]);bt=np.interp(x,[-.09,-.045,-.012,.02],[.826,.828,.866,.862]);g=sm(dp+.0015,dp-.0015,x)*sm(bt,bt+.030,y)*k;C+=(np.array([54,36,29])-C)*(g*.93)[:,None];g2=np.maximum(sm(.90,.93,y)*k,((L==0)|(L==1))&(y>.9405));C+=(RAMBUT-C)*(g2*.9)[:,None]
    rg=np.random.default_rng(5);kl=L==0
    for s in(1,-1):
        for i in range(15):c=np.array([.0,.849+rg.normal()*.0065,s*(.030+rg.normal()*.0095)]);d=np.hypot(y-c[1],z-c[2]);C+=(np.array([92,50,30])-C)*((np.exp(-(d/rg.uniform(.0007,.0012))**2)*.6)*kl*(x>.05))[:,None]
    v=((L==3)&(y>.692)&(abs(z)<.028*(y-.690)/.07)&(x>0))|((L==0)&(y<.757)&(y>.62)&(abs(z)<.05)&(x>-.03));C[v]=(34,32,34)
    b=((L==3)|(L==4))&~v;lg=(L==3)&(abs(z)>.0925)&(y>.585);bd=b&~lg;C[:]=np.where((b&(L==4))[:,None],C,C)
    j=lambda m,k=.62:C.__setitem__(m,C[m]*k)
    j(bd&((abs(y-.576)<.0008)|(abs(y-.553)<.0008)));j(bd&(x>0)&(abs(abs(z)-.0085)<.0007)&(y>.455)&(y<.69));j(bd&(x>0)&(abs(z)<.0006)&(y<.455)&(y>.43))
    u=(y-.475)/.06;zp=.0755-.026*np.clip((y-.480)/.058,0,1);q=bd&(x>-.01)&(y>.480)&(y<.538);j(q&(abs(abs(z)-zp)<.0008));j(q&(abs(abs(z)-zp+.008)<.0007));j(bd&(x>-.01)&(abs(z)<zp+.0005)&(abs(z)>zp-.008)&((abs(y-.480)<.0008)|(abs(y-.538)<.0008)))
    j((L==3)&(abs(abs(z)-(.0925))<.0007)&(y>.64))
    bt=(L==4)&(y<.166);C[bt]=(44,41,42);o['R'][bt]=.6;C[bt&(abs(((y-.095)%.021)-.0105)>.0095)&(x>.0)]*=.62
    s=L==6;an=np.arctan2(abs(z)-.086,x-.012);C[s&(y<.016)&(np.sin(an*16)>.72)]*=.4
def lengkung(P):
    P=B3.warp2(P,(.05,.803,.040),(.035,.020,.022),(1,1,1),(0,0,-.0050));P=B3.warp(P,(.075,.787,0),(.022,.012,.022),(1,1,1),(.001,-.0025,0));P=B3.warp(P,(.090,.851,0),(.014,.012,.016),(1,1,1.08),(0,0,0));return P
def bengkak(X):
    V,lt=X['V'],X['lt'];g=np.zeros(len(V));k=lt[:,0]&(X['BW']('Arm')>.6);g[k]=-.0016;return g
def badan(X,V):
    lt=X['lt'];x,y,z=V.T;D=np.zeros_like(V);a=np.clip(X['BW']('Arm|Hand|Shoulder'),0,1);t=(lt[:,3]|lt[:,4])*(1-sm(.05,.5,a))
    b=np.exp(-((y-.575)/.055)**2);D[:,2]-=t*z*.10*b;D[:,0]-=t*x*.09*b;D[:,2]-=t*z*.05*sm(.52,.60,y)
    p=lt[:,4]&~lt[:,3];w=.006*sm(.33,.22,y)*sm(.160,.180,y)-.0006;w=np.where(y<.16,.0015,w);D+=B3.radial_kaki(V,w*sm(.42,.36,y))*p[:,None]
    f=(lt[:,5]|lt[:,6])&~p;c=np.array([.010,.0,.086]);D[f]+=((np.c_[x,y,abs(z)]-c)*[.05,.10,.12]*np.c_[z*0+1,z*0+1,np.sign(z)])[f];tj=lt[:,5]&~p;D[tj,1]+=(.012*sm(.02,.055,x)*sm(.03,.05,y))[tj];return D
def tempel(X,B):
    V,F,l=X['V'],X['F'],X['l'];lt=X['lt'];T=[];c0=np.array([-.004,.880,0]);KP=np.unique(F[np.isin(l,(0,1))&(V[F].mean(1)[:,1]>.86)]);sk=B.Permukaan(V,F[np.isin(l,(0,1))&(V[F].mean(1)[:,1]>.86)],c0)
    # ikat kepala
    n=73;a=np.linspace(0,2*np.pi,n);R=[];q=np.linspace(0,2*np.pi,15)
    ps=[]
    for y0 in np.linspace(-1,1,5):
        r=[]
        for t in a:
            u=np.array([np.cos(t),0,np.sin(t)]);y=.9310+(np.cos(t)-1)*.0205+y0*.0165;u[1]=(y-c0[1])/.074;r.append(sk.r_(u/np.linalg.norm(u))[0]*np.hypot(u[0],u[2])/np.linalg.norm(u))
        r=np.array(r);r=np.convolve(np.r_[r[-6:-1],r,r[1:6]],np.ones(11)/11,'valid');ps.append(r)
    ps=np.array(ps)
    for x in q:
        w=np.sin(x);k=np.clip((w+1)/2*4,0,3.999);i=int(k);r0=ps[i]*(1-k+i)+ps[i+1]*(k-i);tb=.0062*np.sign(np.cos(x))*abs(np.cos(x))**.5 if np.cos(x)>0 else -.003;R.append(np.c_[c0[0]+(r0+tb)*np.cos(a),.9310+(np.cos(a)-1)*.0205+np.sign(w)*abs(w)**.6*.0178,(r0+tb)*np.sin(a)])
    P,f,u=B.kisi(np.array(R),(0,0));T.append(dict(P=P,F=B.arah(P,f),U=u,petak='biru'))
    bk=np.array(R)[0][36]
    P,f,u=B.helai([bk+[-.001,.010,0],bk+[-.007,.001,0],bk+[-.003,-.010,0]],.0085,.006,lambda c:np.array([-1,0,0.]),n=12,s=13,pangkal=.7,ujung=.6,rata=1);T.append(dict(P=P,F=f,U=u,petak='biru'))
    for s in(1,-1):P,f,u=B.helai([bk+[-.004,-.002,.002*s],bk+[-.012,-.020,.009*s],bk+[-.010,-.044,.016*s]],.0085,.0022,lambda c:np.array([-1,.1,0.]),n=12,s=11,pangkal=.6,ujung=.8,rata=1);T.append(dict(P=P,F=f,U=u,petak='biru',bobot={'Head':np.ones(len(P))}))
    # mohawk
    bar=[((.043,.947),(.018,1.003),.0),((.020,.945),(-.026,1.000),.002),((-.010,.945),(-.064,.982),0),((-.036,.938),(-.080,.953),0),((-.056,.922),(-.088,.921),0)]
    rg=np.random.default_rng(3)
    for i,(p,q,_) in enumerate(bar):
        p,q=np.array(p),np.array(q);tr=np.array([-.05,.875])
        for j,z in enumerate((-.030,-.001,.029)):
            k=(1-.16*abs(j-1)+(.07 if (i+j)%2 else -.03))*(1 if i<3 else .95);e=p+(q-p)*k;m=(p+e)/2+np.array([.010,.006])*(1 if i<3 else .6);zz=z*(1-.06*i);K=[(p[0]-(.010 if i==0 else .002)*abs(j-1),p[1]-.006-(.004 if i==0 else .012)*(abs(z)/.03)**2,zz),(m[0],m[1]-.004*abs(j-1),zz*1.12),(e[0],e[1]-.004*abs(j-1),zz*1.02+rg.normal()*.002)]
            fw=np.array([q[0]-p[0],q[1]-p[1]]);fw/=np.linalg.norm(fw);P,f,u=B.helai(K,.0185,.0155,lambda c,fw=fw:np.array([fw[1],-fw[0],0.]),n=18,s=17,pangkal=.75,ujung=.20,puncak=.35,rata=1);T.append(dict(P=P,F=f,U=u,petak='rambut',bobot={'Head':np.ones(len(P))}))
    # manset lengan, celana masuk bot
    for s in(1,-1):
        hm=np.where(lt[:,3]&lt[:,0]&(V[:,2]*s>.10)&(V[:,1]<.70))[0];c=V[hm].mean(0);d=np.array([.008,-.095,.060*s]);d/=np.linalg.norm(d);kp=np.where(lt[:,3]&(V[:,2]*s>.10)&(abs((V-c)@d)<.02))[0];P,f,u=B.cincin(c-d*.007,d,.03,V,V[kp],.0022,.0125);T.append(dict(P=P,F=f,U=u,petak='oranye',asal=B.ikat(V,P,1,lt[:,3])[0].ravel()))
        for y,tb,lb,pt in((.183,.0045,.018,'oranye'),(.157,.0045,.0105,'bot')):P,f,u=B.cincinkaki(V,lt,y,s,tb,lb);T.append(dict(P=P,F=f,U=u,petak=pt,asal=B.ikat(V,P,1,lt[:,4]&(V[:,2]*s>0))[0].ravel()))
    bd=B.Muka(V,F[np.isin(l,(0,3))],'depan',lambda c:(c[:,1]>.6)&(c[:,1]<.80)&(abs(c[:,2])<.09))
    for sd in(1,-1):
        pl=[(.0285,.757),(.050,.742),(.0405,.731),(.047,.725),(.032,.711),(.001,.684),(.0005,.692)];P,f,u=B.keping([(q[0]*sd,q[1]) for q in pl],bd,.0032,jari=.0022,jarak=.0032,halus=9,angkat=.0008);T.append(dict(P=P,F=f,U=u,petak='oranye',asal=B.ikat(V,P,1,lt[:,3])[0].ravel()))
    return T
