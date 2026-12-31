import numpy as np
KULIT=(222,146,100);ALIS=(22,19,20);BAJU=(107,47,143);CELANA=(34,33,35);SEPATU=(236,232,224);SOL=(226,221,212);RAMBUT=np.array([25,22,24.])
import bentuk3d as B3
PETAK={'rambut':(tuple(RAMBUT),.42,B3.helaian(7,7)),'emas':((214,166,54),.32,None),'lensa':((14,13,16),.12,None),'ungu':((107,47,143),.8,None),'kuning':((240,196,58),.8,None)}
sm=B3.lengkung_halus
def garis(P):   # daerah rambut di kulit kepala: 0 kulit … 1 rambut
    x,y,z=P.T;dp=np.interp(y,[.855,.885,.90,.925,.945,.99],[.012,.016,.020,.018,.010,.055]);bt=np.interp(x,[-.09,-.045,-.012,.02],[.838,.842,.872,.868])
    return sm(dp+.0015,dp-.0015,x)*sm(bt,bt+.045,y)
def cat(o):pass
def warna(o):
    P,L,C=o['P'],o['L'],o['C'];x,y,z=P.T;k=(L==1)|((L==0)&(y>.835)&(abs(z)<.069)&~((abs(x-.002)<.02)&(y<.882)&(abs(z)>.060)))
    g=garis(P)*k;C+=(RAMBUT*1.15-C)*(g*.97)[:,None];o['R'][:]=o['R']*(1-g)+.6*g
    b=(L==3);U,Y=np.array(PETAK['ungu'][0],float),np.array(PETAK['kuning'][0],float);lg=(abs(z)>.0925)&(y>.585);ka=z>0;C[b]=np.where((ka^lg)[:,None],U,Y)[b]*(C[b]/np.array(BAJU))
    v=((y>.688)&(abs(z)<.033*(y-.685)/.08)&(x>.0)&b)|((L==0)&(y<.757)&(y>.65)&(abs(z)<.05)&(x>-.03));C[v]=(26,23,25)
    s=b&(abs(z)<.0009)&(y<.69)&(x>0);C[s]*=.6
def rata(X):V=X['V'];return ((V[:,1]>.66)&(V[:,1]<.757)&(abs(V[:,2])<.026+.0*V[:,1])&(V[:,0]>.0)&(X['lt'][:,3]|X['lt'][:,0]))*1.
def lengkung(P):
    P=B3.warp(P,(.090,.851,0),(.016,.013,.016),(1.12,1.06,1.22),(.0022,0,0));P=B3.warp2(P,(.04,.800,.042),(.035,.022,.022),(1,1,1),(.001,0,.0045));P=B3.warp(P,(.07,.788,0),(.03,.014,.03),(1,1,1),(.003,-.001,0));return P
def tempel(X,B):
    V,F,l,bola=X['V'],X['F'],X['l'],X['bola'];T=[];kep=np.isin(l,(0,2,8));hd=lambda c:c[:,1]>.77
    # jambul
    al=lambda t,a:.03*np.sin(5*(a-1.2*t)+.6)+.02*np.sin(11*(a+.7*t))
    P,f,u=B.gumpal([(.060,.950),(.0765,.968),(.066,.990),(.040,1.001),(.008,.996),(-.026,.981),(-.056,.957),(-.078,.926),(-.087,.893),(-.083,.862),(-.074,.850)],[(.055,.940),(.060,.932),(.042,.934),(.02,.94),(.0,.94),(-.02,.935),(-.035,.92),(-.05,.90),(-.058,.88),(-.066,.866),(-.071,.852)],[.034,.052,.0585,.061,.062,.064,.0645,.060,.050,.036,.012],n=52,s=73,alur=al,geser=lambda t:.004*np.sin(t*5+1))
    P[:,1]+=np.where(P[:,0]>.03,-.003*np.exp(-(P[:,2]/.016)**2)*sm(.965,.94,P[:,1]),0);P[:,0]+=.011*np.exp(-(P[:,2]/.034)**2)*sm(.972,.94,P[:,1])*sm(.02,.045,P[:,0]);P[:,0]-=.004*sm(-.05,-.075,P[:,0])*sm(.90,.87,P[:,1]);T.append(dict(P=P,F=f,U=u,petak='rambut',bobot={'Head':np.ones(len(P))}))
    for sd in(1,-1):   # sayap samping di atas pelipis
        S=[(.021,.912,.0625*sd),(.012,.934,.0655*sd),(-.010,.942,.0655*sd),(-.037,.936,.060*sd),(-.066,.912,.044*sd)];P,f,u=B.helai(S,.021,.0060,lambda c:np.array([0,.25,np.sign(c[2])]),n=26,s=17,pangkal=.25,ujung=.15,puncak=.45,rata=1);T.append(dict(P=P,F=f,U=u,petak='rambut'))
    # kacamata
    fr=B.Muka(V,F[kep],'depan',hd);yk=.8735;xk=max(fr(np.array([[z,y] for z in(-.047,-.03,-.012,.012,.03,.047) for y in(.86,.873,.889)])).max()+.0035,bola[0]+.0275);W_,H_,cz=.0212,.0172,.0292
    def bing(n=48,q=.42):a=np.linspace(0,2*np.pi,n,endpoint=False);return np.c_[np.sign(np.cos(a))*abs(np.cos(a))**q*W_,np.sign(np.sin(a))*abs(np.sin(a))**q*H_]
    xz=lambda z:xk-4*np.maximum(abs(z)-.012,0)**2
    for sd in(1,-1):
        b=bing();z=cz*sd+b[:,0];P,f,u=B.pipa(np.c_[xz(z),yk+b[:,1],z],.0021,n=0,s=9,lingkar=True);T.append(dict(P=P,F=f,U=u,petak='emas'))
        r=np.array([[0],[.5],[.98]]);A=np.concatenate([np.c_[xz(cz*sd+b[:,0]*q)+.0004*(1-q*q),yk+b[:,1]*q,cz*sd+b[:,0]*q] for q in(.0,.55,.99)]);n=len(b);f=np.array([t for k in(0,1) for i in range(n) for t in((k*n+i,k*n+(i+1)%n,k*n+n+i),(k*n+(i+1)%n,k*n+n+(i+1)%n,k*n+n+i))]);nn=np.cross(A[f[:,1]]-A[f[:,0]],A[f[:,2]]-A[f[:,0]]);f=np.where((nn[:,0]<0)[:,None],f[:,::-1],f);f=f[np.linalg.norm(nn,axis=1)>1e-12];T.append(dict(P=A,F=np.r_[f],U=np.tile([.5,.5],(len(A),1)),petak='lensa'))
        A2=A-[.0006,0,0];T.append(dict(P=A2,F=f[:,::-1],U=np.tile([.5,.5],(len(A),1)),petak='lensa'))
        z0=(cz+W_)*sd;P,f,u=B.pipa([(xz(np.array(z0)),yk+.007,z0),(xk-.016,yk+.0075,.0615*sd),(.03,yk+.007,.0705*sd),(.004,yk+.005,.0745*sd),(-.012,yk+.001,.0735*sd)],.0017,n=20,s=8);T.append(dict(P=P,F=f,U=u,petak='emas'))
    g=cz-W_;P,f,u=B.pipa([(xk,yk+.007,-g),(xk+.003,yk+.0085,0),(xk,yk+.007,g)],.0018,n=9,s=8);T.append(dict(P=P,F=f,U=u,petak='emas'))
    # kumis
    a=[(0,.8405),(.008,.8425),(.017,.8385),(.0245,.8315),(.0295,.8255),(.0285,.8245),(.021,.8275),(.012,.8310),(.003,.8330),(0,.8325)];pl=a+[(-q[0],q[1]) for q in a[::-1][1:-1]];P,f,u=B.keping(pl,fr,.0034,jari=.0034,jarak=.0016,halus=7);T.append(dict(P=P,F=f,U=u,petak='rambut',ikut=B.ikat(V,P,saring=X['lt'][:,0]&(V[:,1]>.824))))
    # kerah lebar
    bd=B.Muka(V,F[np.isin(l,(0,3))],'depan',lambda c:(c[:,1]>.6)&(c[:,1]<.80)&(abs(c[:,2])<.09))
    for sd,w in((1,'ungu'),(-1,'kuning')):
        pl=[(.0305,.760),(.052,.744),(.0435,.733),(.050,.727),(.034,.712),(.001,.678),(.0005,.688)];P,f,u=B.keping([(q[0]*sd,q[1]) for q in pl],bd,.0034,jari=.0022,jarak=.0035,halus=9,angkat=.0008);T.append(dict(P=P,F=f,U=u,petak=w,asal=B.ikat(V,P,1,X['lt'][:,3])[0].ravel()))
    return T
