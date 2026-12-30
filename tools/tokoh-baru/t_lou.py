import numpy as np
import bentuk3d as B3
sm=B3.lengkung_halus
KULIT=(236,164,128);ALIS=(62,57,58);BAJU=(150,30,32);CELANA=(72,84,102);SEPATU=(72,50,42);SOL=(112,80,70);RAMBUT=np.array([142,133,128.]);IRIS=(74,48,32);BAHU=.030
PETAK={'abu':(tuple(RAMBUT),.72,B3.helaian(6,8)),'bingkai':((40,34,36),.4,None),'kancing':((46,44,46),.5,None),'merah':((134,30,32),.85,None),'janggut':((146,137,131),.74,B3.helaian(11,7))}
def rata(X):V=X['V'];return ((V[:,1]>.68)&(V[:,1]<.757)&(abs(V[:,2])<.026)&(V[:,0]>.0)&(X['lt'][:,3]|X['lt'][:,0]))*1.
def cat(o):pass
def warna(o):
    P,L,C=o['P'],o['L'],o['C'];x,y,z=P.T
    k=((L==1)|((L==0)&(x<-.012)&(y>.83)))&(x<.016);g=sm(.930,.918,y)*sm(.018,.008,x)*sm(.838,.848,y)*np.where(y<.878,sm(.0665,.0635,abs(z)),1)*k;C+=(RAMBUT*.92-C)*g[:,None]
    b=L==3;lg=(abs(z)>.0925+.02*np.clip((.68-y)/.05,0,1))&(y>.585);th=np.arctan2(z,x+.004);u=th/(np.pi/8);v=y/.0385
    ax=np.array([0,-.098,.062]);ax/=np.linalg.norm(ax);q=np.c_[x+.014,y-.705,abs(z)-.096];t=q@ax;r=q-t[:,None]*ax;an=np.arctan2(r[:,0],r@np.cross(ax,[1,0,0]));u=np.where(lg,an/(np.pi/3),u+.5);v=np.where(lg,t/.036,v)
    tp=lambda w:sm(-.03,.03,np.sin(np.pi*w));a,c=tp(u),tp(v);R_=np.array([158,32,34.]);H_=np.array([46,36,37.]);M_=np.array([98,28,31.]);W_=(a*c)[:,None]*R_+((1-a)*(1-c))[:,None]*H_+(a*(1-c)+c*(1-a))[:,None]*M_
    pk=b&(abs(z)<.0095)&(x>0)&~lg;W_[pk]=[138,31,33];kr=b&(abs(abs(z)-.0098)<.0008)&(x>0)&~lg;W_[kr]=[70,22,24];hm=b&(y<.489);W_[hm]=[120,30,32];C[b]=W_[b]*(C[b]/np.array(BAJU,float))
    v=(L==0)&(y<.7585)&(y>.62)&(abs(z)<.06)&(x>-.05);C[v]=(232,222,205);v=b&(y>.706)&(abs(z)<.022*(y-.704)/.04)&(x>0);C[v]=(232,222,205)
    s=L==6;an=np.arctan2(abs(z)-.086,x-.012);C[s&(y<.014)&(np.sin(an*16)>.72)]*=.45
def lengkung(P):
    P=B3.warp(P,(.088,.853,0),(.020,.013,.020),(1.35,1.2,1.62),(.0045,-.002,0));P=B3.warp2(P,(.05,.835,.05),(.03,.022,.02),(1,1,1),(.001,0,.004))
    z=P[:,2];y=P[:,1];return P+np.c_[z*0,y*0,np.sign(z)*(BAHU*sm(.03,.095,abs(z))*sm(.30,.45,y)*sm(.785,.735,y))]
def bengkak(X):
    V,lt=X['V'],X['lt'];y=V[:,1];g=np.zeros(len(V));a=X['BW']('ForeArm|Arm$|Shoulder');h=X['BW']('Hand');k=lt[:,0]&(a+h>.6)&(y<.72);g[k]=.0075*sm(.505,.575,y[k])+.0022;s=lt[:,3]&(a>.5);g[s]=.0065;g[lt[:,2]]=.0012
    q=(y>.735)&(y<.79)&lt[:,0]&(abs(V[:,2])<.06);g[q]=.007*sm(.80,.755,y[q]);return g
def badan(X,V):
    lt=X['lt'];x,y,z=V.T;D=np.zeros_like(V);a=np.clip(X['BW']('Arm|Hand'),0,1);t=lt[:,3]*(1-sm(.1,.7,a));b=np.exp(-((y-.548)/.088)**2);b=np.where(y<.548,np.exp(-((y-.548)/.062)**2),b);az=abs(z)
    D[:,0]+=t*(b*(.082*sm(-.03,.055,x)*np.cos(np.clip(z/.12,-1,1)*1.15)**1.0-.020*sm(.02,-.05,x))+.012*np.exp(-((y-.67)/.05)**2)*sm(0,.05,x));D[:,2]+=t*np.sign(z)*b*.044*sm(.0,.09,az);D[:,1]-=t*(.046*sm(.62,.485,y)-.010*sm(.04,.13,az)*sm(.55,.485,y))
    p=lt[:,4]&~lt[:,3];Vk=X['V'];w=.0065+.013*sm(.09,.30,Vk[:,1]);w=w*sm(.50,.45,Vk[:,1]);D+=B3.radial_kaki(Vk,w)*p[:,None];D[p,2]+=(np.sign(z)*.010*sm(.47,.20,y))[p]
    f=(lt[:,5]|lt[:,6])&~p;c=np.array([.010,0,.086]);D[f]+=((Vk*[1,1,0]+np.c_[0*z,0*z,abs(Vk[:,2])]-c)*[.07,.06,.13]*np.c_[z*0+1,z*0+1,np.sign(z)])[f];D[f,2]+=(np.sign(z)*.010)[f];return D
def tempel(X,B):
    V,F,l,bola=X['V'],X['F'],X['l'],X['bola'];T=[];lt=X['lt'];kep=np.isin(l,(0,2,8));fr=B.Muka(V,F[kep],'depan',lambda c:c[:,1]>.77);kulit=lt[:,0]&(V[:,1]>.77)
    # rambut samping & belakang
    luar=lambda c:np.array([c[0]*.6-.01,.012,c[2]*1.2]);H=lambda K,w,t,**k:T.append(dict(zip('PFU',B.helai(K,w,t,luar,n=22,s=15,**k)),petak='abu'))
    for s in(1,-1):
        H([(.012,.898,.0615*s),(.000,.916,.0655*s),(-.026,.922,.0650*s),(-.052,.910,.056*s),(-.074,.888,.040*s)],.0175,.0130,pangkal=.35,ujung=.3,rata=.8)
        H([(.004,.884,.0665*s),(-.012,.897,.0715*s),(-.036,.895,.0695*s),(-.060,.877,.055*s),(-.076,.856,.036*s)],.0155,.0120,pangkal=.3,ujung=.3,rata=.8)
        H([(-.022,.876,.068*s),(-.040,.870,.0675*s),(-.058,.855,.054*s),(-.068,.838,.036*s)],.0135,.0105,pangkal=.35,ujung=.35,rata=.8)
        H([(-.070,.918,.026*s),(-.083,.896,.028*s),(-.083,.868,.026*s),(-.070,.842,.022*s)],.0165,.0105,pangkal=.3,ujung=.4,rata=.8)
    H([(-.078,.914,0),(-.088,.890,0),(-.086,.862,0),(-.071,.838,0)],.0165,.0105,pangkal=.3,ujung=.4,rata=.8)
    T+=B.bacamata(X,B,max(fr(np.array([[z,y] for z in(-.05,-.03,.03,.05) for y in(.858,.874,.888)])).max()+.0055,bola[0]+.0300),.8745,.0315,.0232,.0180,.0025,'bingkai',q=.5,ty=.010)
    # janggut
    c=V[F].mean(1);sf=np.where(np.isin(l,(0,))&(c[:,1]>.755)&(c[:,1]<.90)&(c[:,0]>-.03))[0]
    def fm(P):
        x,y,z=P.T;az=abs(z);at=np.interp(x,[.018,.028,.034,.040,.048,.058,.066,.08],[.915,.900,.880,.852,.836,.830,.834,.836])-y;bl=np.interp(y,[.76,.785,.80,.815,.828,.86,.90],[.030,.012,.002,.004,.017,.0185,.0145]);bk=x-bl;mu=(np.sqrt((z/.031)**2+((y-.8195)/np.where(y>.8195,.012,.0085))**2)-1)*.010;mu=np.where(x>.045,mu,1);tl=np.where(az>.0675,np.minimum(.822-y,.01),1);return np.minimum(np.minimum(np.minimum(at,bk),mu),tl)
    def ft(P):x,y,z=P.T;return .0045+.0145*sm(.862,.80,y)*sm(-.02,.045,x)
    P,f,ik,P0=B.kulitluar(V,F,sf,fm,ft,sub=2,dorong=lambda P:np.c_[.004*sm(.81,.78,P[:,1])*sm(.03,.06,P[:,0]),-.010*sm(.812,.785,P[:,1])*sm(.0,.05,P[:,0]),np.sign(P[:,2])*.012*sm(.84,.80,P[:,1])*sm(.0,.05,abs(P[:,2]))*sm(-.01,.03,P[:,0])])
    T.append(dict(P=P,F=f,U=np.c_[np.arctan2(P[:,2],P[:,0]-.0)/3.6+.5,(P[:,1]-.74)/.17],petak='janggut',ikut=ik))
    a=[(0,.8385),(.010,.8425),(.024,.8395),(.038,.830),(.0475,.8195),(.050,.8145),(.042,.8125),(.030,.8150),(.018,.8205),(.008,.8255),(0,.8265)];pl=a+[(-q[0],q[1]) for q in a[::-1][1:-1]];P,f,u=B.keping(pl,fr,.0125,jari=.0095,jarak=.0021,halus=9,uvk=lambda Q:np.c_[(Q[:,1]-.81)/.035,.5+Q[:,0]/.10]);T.append(dict(P=P,F=f,U=u,petak='abu',ikut=B.ikat(V,P,saring=kulit&(V[:,1]>.8225))))
    # gulungan lengan
    a=X['BW']('Arm|Hand')
    for s in(1,-1):
        hm=np.where(lt[:,3]&lt[:,0]&(V[:,2]*s>.10)&(V[:,1]<.70))[0];c=V[hm].mean(0);d=np.array([.008,-.095,.060*s]);d/=np.linalg.norm(d);kp=np.where(lt[:,3]&(V[:,2]*s>.10)&(abs((V-c)@d)<.02))[0];P,f,u=B.cincin(c-d*.006,d,.03,V,V[kp],.0055,.0165);T.append(dict(P=P,F=f,U=u,petak='merah',asal=B.ikat(V,P,1,lt[:,3])[0].ravel()))
    bd=B.Muka(V,F[l==3],'depan',lambda c:abs(c[:,2])<.05)
    for y in(.690,.625,.558,.490):P,f,u=B.kancing(bd,0,y,.0062,.0028);T.append(dict(P=P,F=f,U=u,petak='kancing',asal=B.ikat(V,P,1,lt[:,3])[0].ravel()))
    return T
