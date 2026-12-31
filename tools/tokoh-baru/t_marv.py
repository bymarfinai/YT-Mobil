import numpy as np
import bentuk3d as B3
sm=B3.lengkung_halus
KULIT=(224,152,108);ALIS=(176,172,170);BAJU=(38,104,96);CELANA=BAJU;SEPATU=(112,60,42);SOL=(84,46,34);RAMBUT=np.array([172,169,168.]);IRIS=(70,46,30)
def jerami(u,v):h=np.sin(v*2*np.pi*26)*1.5+np.sin(u*2*np.pi*40)*np.sin(v*2*np.pi*26)*.8;return 1+.045*np.sin(v*2*np.pi*26)[...,None]*np.ones(3),h
def lajur(u,v):g=(abs(((u*4)%1)-.5)<.035);return np.where(g[...,None],np.array([5.0,1.95,1.75]),1.)*np.ones(3),0*u
PETAK={'perak':(tuple(RAMBUT),.66,B3.helaian(7,8)),'jerami':((226,204,152),.85,jerami),'pita':((38,110,102),.7,None),'jas':((38,104,96),.85,None),'krem':((236,222,190),.8,None),'dasi':((184,82,32),.75,None),'emas':((216,170,62),.35,None)}
TB=np.array([-.418,.908,0]);DP=np.array([.908,.418,0]);CB=np.array([-.006,.9215,0])     # topi: arah atas, arah depan, pusat
def rata(X):V,lt=X['V'],X['lt'];y=V[:,1];return lt[:,4]*~lt[:,5]*sm(.072,.09,y)*sm(.17,.14,y)*.0
def cat(o):pass
def garis_(P,L):   # lajur krem: badan, lengan, kaki
    x,y,z=P.T;t,an,r=B3.lengan(P);lg=(((abs(z)>.0925)&(y>.585))|((L==0)&(abs(z)>.09)))&(y<.74);th=np.arctan2(z,x+.004);f=lambda a,n:abs(((a*n/(2*np.pi)+.5)%1)-.5)*(2*np.pi/n)
    d1=f(th,22)*np.hypot(z,x+.004);d2=f(an,8)*r;sd=np.sign(z);ax,az=B3.tulang_kaki(y,sd);a3=np.arctan2(z-az,x-ax);d3=f(a3,12)*np.hypot(z-az,x-ax);return np.where(L==4,d3,np.where(lg,d2,d1)),t,lg
def warna(o):
    P,L,C=o['P'],o['L'],o['C'];x,y,z=P.T;k=((L==1)|((L==0)&(x<-.012)&(y>.83)))&(x<.03);dp=np.interp(y,[.84,.87,.90,.93],[.016,.019,.024,.04]);bt=np.interp(x,[-.09,-.045,-.012,.02],[.822,.822,.856,.842]);g=sm(dp+.002,dp-.002,x)*sm(bt,bt+.010,y)*k;C+=(RAMBUT*.9-C)*g[:,None]
    d,t,lg=garis_(P,L);sl=(L==0)&(abs(z)>.10)&(y<.70)&(t<1.90);b=(L==3)|(L==4)|sl;W=np.array(BAJU,float);C[sl]=W*(1+o['derau'](P,45)*.05)[sl][:,None];o['R'][sl]=.86;s=np.clip((.00125-d)/.0005,0,1)*b;C+=(np.array([204,204,158])-C)*(s*.85)[:,None]
    j=lambda m,k=.6:C.__setitem__(m,C[m]*k);kr=np.array([238,226,198.])
    hw=np.interp(y,[.612,.64,.70,.745,.765],[0,.010,.031,.043,.049]);v=((L==3)&(x>-.002)&(abs(z)<hw)&(y>.612))|((L==3)&(y>.764)&(abs(z)<.05))|((L==0)&(y<.757)&(y>.6)&(abs(z)<.05)&(x>-.03));C[v]=kr*(1-.0*x[v])[:,None];ck=(L==3)&(x>0)&(abs(abs(z)-(.030-(y-.735)*.35))<.0)&v;C[ck]*=.8
    j((L==3)&(x>0)&~v&(abs(z-.0035)<.0007)&(y<.614),.5);j((L==3)&(abs(abs(z)-.0925)<.0008)&(y>.63),.65);j((L==4)&(abs(z)<.0006)&(x>0)&(y<.5),.6)
    kl=(L==0)&(y>.77);G=lambda a,c,w:np.exp(-((a-c)/w)**2);mk=np.zeros(len(P))
    for yy,w in((.9215,.030),(.9315,.026)):mk+=G(y,yy-.10*z*z*8+.0012*np.sin(z*160),.0008)*sm(w,w-.012,abs(z))*(x>.04)
    for sd in(1,-1):
        zz=z*sd
        mk+=.8*G(np.hypot((zz-.0285)/1.25,y-.879),.0185,.0008)*(y<.872)*(x>.045);mk+=.9*G(zz,.0185+(.850-y)*.62,.0010)*sm(.853,.845,y)*sm(.818,.826,y)*(x>.05)
        for q in(-1,0,1):mk+=.7*G(y,.876+q*(.004+(zz-.052)*.45),.0006)*sm(.0515,.0535,zz)*sm(.0635,.060,zz)*(x>.02)
    C*=(1-.24*np.clip(mk,0,1)*kl)[:,None]
def lengkung(P):
    P=P.copy();x,y,z=P.T;kd=sm(-.015,.045,x)*sm(.70,.77,y);P[:,1]=y-.026*sm(.866,.808,y)*kd;P[:,2]=z*(1-.10*sm(.868,.82,y)*sm(-.03,.03,x)*sm(.75,.77,y));P=B3.warp(P,(.089,.850,0),(.021,.018,.016),(1.1,1.12,1.72),(.0155,-.013,0));P=B3.warp(P,(.108,.838,0),(.013,.012,.016),(1.1,1.22,1.22),(0,0,0));P=B3.warp(P,(.080,.873,0),(.014,.013,.009),(1,1,1.1),(.006,0,0));P=B3.warp(P,(.072,.765,0),(.03,.016,.024),(1,1,1),(.004,-.004,0));return P
def bengkak(X):
    V,lt=X['V'],X['lt'];g=np.zeros(len(V));t,an,r=B3.lengan(V);a=(X['BW']('Arm|Hand')>.5)&lt[:,0]&~lt[:,3];return g
def badan(X,V):
    lt=X['lt'];V=V.copy();t,an,r=B3.lengan(X['V']);m=(X['BW']('Arm|Hand')>.55)&(lt[:,0]|lt[:,3])&(t>.45)&(t<1.99)&(V[:,1]<.74);q=lambda lo,hi:np.percentile(r[m&(t>lo)&(t<hi)],80);R=np.interp(t,[.5,.75,1.,1.4,1.8,1.88,1.95],[q(.5,.6),q(.68,.8),q(.9,1.05)+.0065,q(1.3,1.5)+.0075,q(1.75,1.85)+.0075,q(1.82,1.9)+.0065,0]);rb=np.where(t<1.9,R+(r-np.interp(t,[.5,.75,1.,1.4,1.8,1.9],[q(.5,.6),q(.68,.8),q(.9,1.05),q(1.3,1.5),q(1.75,1.85),q(1.82,1.9)]))*.25*(t>1.05),r);w=sm(.5,.66,t)*m*sm(1.92,1.86,t)
    A=np.array([[-.014,.705,.096],[-.014,.607,.158],[.002,.517,.216]]);sd=np.sign(V[:,2]);p=X['V']*[1,1,0]+np.c_[0*r,0*r,abs(X['V'][:,2])];i2=t>1;pr=np.where(i2[:,None],A[1]+(A[2]-A[1])*(t-1)[:,None],A[0]+(A[1]-A[0])*t[:,None]);n=(p-pr)/np.maximum(r,1e-6)[:,None];V0=V.copy();V+=n*((rb-r)*w)[:,None]*np.c_[0*r+1,0*r+1,sd]
    x,y,z=V.T;D=np.zeros_like(V);a=np.clip(X['BW']('Arm|Hand|Shoulder'),0,1);t=lt[:,3]*(1-sm(.05,.6,a))
    b=np.exp(-((y-.585)/.045)**2);D[:,2]-=t*z*.09*b;D[:,1]-=t*.052*sm(.60,.485,y);n=np.c_[x+.004,0*x,z];n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9;D+=n*(t*.006*sm(.54,.485,y))[:,None]
    p=lt[:,4]&~lt[:,3];w=.0012+.004*sm(.20,.09,y);D+=B3.radial_kaki(V,w*sm(.50,.40,y),.2)*p[:,None];u=np.c_[x+.004,0*x,z];u/=np.linalg.norm(u,axis=1,keepdims=True)+1e-9;D-=u*(p*.010*sm(.462,.478,y))[:,None]
    q=V-CB;h=q@TB;e=q@DP;r=np.hypot(e,z);lim=np.interp(h,[-.012,0,.045,.056],[.09,.0625,.054,.030]);k=(lt[:,1]|lt[:,0])&(h>-.012)&(y>.86);s=np.where(k&(r>lim),lim/np.maximum(r,1e-6),1);hh=np.minimum(h,.050);Vn=CB+np.outer(hh,TB)+np.outer(e*s,DP)+np.c_[0*z,0*z,z*s];D=np.where(k[:,None],Vn-V,D);return D+V-V0
def tempel(X,B):
    V,F,l,bola=X['V'],X['F'],X['l'],X['bola'];lt=X['lt'];T=[];kulit=lt[:,0]&(V[:,1]>.74);fr=B.Muka(V,F[np.isin(l,(0,2,8))],'depan',lambda c:c[:,1]>.75)
    # topi: badan, pita, lingkaran bawah
    def tp(prof,pt,ub=None,s=73):
        a=np.linspace(0,2*np.pi,s);P=np.array([[CB+DP*(r*1.03*np.cos(t))+TB*(h+(ub(r,t) if ub else 0))+np.array([0,0,r*.985*np.sin(t)]) for t in a] for r,h in prof]);P,f,u=B.kisi(P,(0,0));f=B.arah(P,f);T.append(dict(P=P,F=f,U=u,petak=pt))
    tp([(.0700,-.004),(.0690,.012),(.0665,.030),(.0640,.046),(.0620,.0530),(.0580,.0575),(.0520,.0580),(.046,.0560),(.030,.0550),(.0005,.0552)],'jerami')
    T[-1]['F']=(lambda P,f:np.where((np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]])*(P[f].mean(1)-(CB+TB*.02))).sum(1)[:,None]<0,f[:,::-1],f))(T[-1]['P'],T[-1]['F'])
    tp([(.0675,.001),(.0712,.0015),(.0722,.004),(.0700,.0215),(.0690,.0235),(.0655,.0235)],'pita');T[-1]['F']=(lambda P,f:np.where(((np.cross(P[f[:,1]]-P[f[:,0]],P[f[:,2]]-P[f[:,0]]))*(P[f].mean(1)-(CB+TB*.0125)-np.outer((P[f].mean(1)-CB-TB*.0125)@TB,TB)*0)).sum(1)[:,None]<0,f[:,::-1],f))(T[-1]['P'],T[-1]['F'])
    g=lambda r,t:np.clip((r-.070)/.037,0,1)**2*(.0085*np.sin(t)**2-.017*np.maximum(np.cos(t),0)+.006*np.maximum(-np.cos(t),0))
    tp([(.0600,.0015),(.070,.0016),(.085,.0020),(.100,.0030),(.1055,.0040),(.1075,.0030),(.1070,.0010),(.105,.0),(.085,-.0016),(.070,-.0022),(.0600,-.0022)],'jerami',g)
    # rambut samping
    luar=lambda c:np.array([c[0]*.6-.01,.008,c[2]*1.2]);H=lambda K,w,t,**k:T.append(dict(zip('PFU',B.helai(K,w,t,luar,n=22,s=15,**k)),petak='perak'))
    for s in(1,-1):
        H([(.021,.900,.0610*s),(.004,.905,.0665*s),(-.022,.895,.0680*s),(-.048,.873,.0590*s),(-.066,.846,.040*s)],.0150,.0100,pangkal=.35,ujung=.3,rata=.8)
        H([(.018,.878,.0650*s),(.004,.889,.0695*s),(-.018,.880,.0715*s),(-.042,.856,.0600*s),(-.058,.830,.038*s)],.0125,.0095,pangkal=.35,ujung=.3,rata=.8)
        H([(-.018,.868,.0665*s),(-.034,.856,.0650*s),(-.048,.838,.052*s),(-.054,.818,.034*s)],.0130,.0085,pangkal=.35,ujung=.35,rata=.8)
        H([(.0215,.893,.0580*s),(.0200,.875,.0597*s),(.0185,.855,.0600*s),(.0180,.842,.0600*s)],.0085,.0040,pangkal=.7,ujung=.35,rata=.8)
        H([(-.074,.880,.018*s),(-.078,.858,.020*s),(-.070,.834,.018*s),(-.056,.814,.014*s)],.0170,.0085,pangkal=.35,ujung=.4,rata=.8)
    # kumis melingkar
    kx=lambda z,y,h:fr(np.array([[z,y]]))[0]+h
    for s in(1,-1):
        ym=.0;K=[(kx(.002*s,.813,.004),.8130,-.0022*s),(kx(.014*s,.812,.0050),.8105,.014*s),(kx(.028*s,.806,.0055),.8035,.028*s),(kx(.040*s,.806,.0070),.8020,.0405*s),(kx(.044*s,.812,.0100),.8095,.0490*s),(kx(.046*s,.82,.0110),.8195,.0500*s),(kx(.044*s,.822,.0120),.8245,.0450*s),(kx(.042*s,.82,.0125),.8215,.0405*s)]
        P,f,u=B.helai(K,.0095,.0080,lambda c:np.array([1,.05,0.]),n=44,s=15,pangkal=.72,ujung=.20,puncak=.26,rata=.9);T.append(dict(P=P,F=f,U=u,petak='perak',ikut=B.ikat(V,np.c_[P[:,0],np.minimum(P[:,1],.812),np.sign(P[:,2])*np.minimum(abs(P[:,2]),.030)],k=6,saring=kulit&(V[:,1]>.8005))))
    # jas
    bd=B.Muka(V,F[np.isin(l,(0,3))],'depan',lambda c:(c[:,1]>.40)&(c[:,1]<.80)&(abs(c[:,2])<.095));A=lambda P:B.ikat(V,P,1,lt[:,3])[0].ravel();Z=lambda pl,pt,h,**k:(lambda r:T.append(dict(P=r[0],F=r[1],U=r[2],petak=pt,asal=A(r[0]))))(B.keping(pl,bd,h,**k))
    Z([(-.0065,.742),(.0065,.742),(.0085,.732),(.0055,.722),(.0125,.665),(.0,.628),(-.0125,.665),(-.0055,.722),(-.0085,.732)],'dasi',.0050,jari=.0045,jarak=.0032,halus=19,angkat=.0010);Z([(-.0068,.7435),(.0068,.7435),(.0088,.7325),(.0058,.7215),(-.0058,.7215),(-.0088,.7325)],'dasi',.0085,jari=.0050,jarak=.0028,halus=19,angkat=.0012)
    for s in(1,-1):
        Z([(q[0]*s,q[1]) for q in [(.0445,.764),(.0585,.752),(.0620,.722),(.0500,.7195),(.0605,.7085),(.0480,.668),(.0205,.6225),(.002-.001*s,.6065),(-.0005,.618),(.0125,.655),(.0310,.712)]],'jas',.0040 if s>0 else .0046,jari=.0025,jarak=.0038,halus=13,angkat=.0010 if s>0 else .0016)
        Z([(q[0]*s,q[1]) for q in [(.036,.520),(.075,.522),(.077,.497),(.037,.494)]],'jas',.0030,jari=.0022,jarak=.0035,halus=9,angkat=.0004)
        t0=X['V'];
        for tt,tb,lb,pt in((1.80,.0016,.0085,'jas'),(1.905,.0045,.0085,'krem')):
            r=B.cincinlengan(V,F,X,tt,s,tb,lb,0);P=r[0];T.append(dict(P=P,F=r[1],U=r[2],petak=pt,asal=B.ikat(V,P,1,X['BW']('Arm|Hand')>.5)[0].ravel()))
    for y in(.578,.527):P,f,u=B.kancing(bd,0,y,.0080,.0040);T.append(dict(P=P,F=f,U=u,petak='emas',asal=A(P)))
    return T
