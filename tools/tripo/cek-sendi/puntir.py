"""puntir.py <rk.json> [tokoh,..]: seberapa jauh KULIT lengan terpuntir di tiap frame yang terlihat (bukan cuma sendinya sanggup atau tidak).
hasta: 0 = telapak ke depan dengan lengan turun, 90 = jempol ke depan, 180 = habis. Batas 122; di atas itu kulit lengan bawah kelihatan diperas.
Yang dicetak = pelanggaran. Membetulkan: resep di racik/wajar.js (batas BT.hasta) atau opsi klip {puntir: 1} waktu memanggang (tools/tripo/puntir.js)."""
ATAS=122
import json,sys,numpy as np
d=json.load(open(sys.argv[1]));fps=d['fps']
def mul(a,b):
    ax,ay,az,aw=np.moveaxis(a,-1,0);bx,by,bz,bw=np.moveaxis(b,-1,0)
    return np.stack([aw*bx+ax*bw+ay*bz-az*by,aw*by-ax*bz+ay*bw+az*bx,aw*bz+ax*by-ay*bx+az*bw,aw*bw-ax*bx-ay*by-az*bz],-1)
inv=lambda q:q*np.array([-1,-1,-1,1.])
for n in (sys.argv[2].split(',') if len(sys.argv)>2 else d['o']):
    o=d['o'][n];ix={b:i for i,b in enumerate(o['nama'])};T=len(o['f'])
    F=np.full((T,len(ix),8),np.nan)
    for t,f in enumerate(o['f']):
        if f:F[t]=np.array(f[8:]).reshape(-1,8)
    R=np.array(o['rest'])
    def rel(p,c): return mul(inv(F[:,ix[p],3:7]),F[:,ix[c],3:7])
    def rr(p,c): return mul(inv(R[ix[p],3:7]),R[ix[c],3:7])
    Dw=lambda b:mul(F[:,ix[b],3:7],np.broadcast_to(inv(R[ix[b],3:7]),(T,4)))
    def rot(q,v): v=np.broadcast_to(v,(T,3));t=2*np.cross(q[:,:3],v);return v+q[:,3:]*t+np.cross(q[:,:3],t)
    n1=lambda v:v/np.linalg.norm(v,axis=-1,keepdims=True);dot=lambda a,b:(a*b).sum(-1)
    dp=R[ix['LeftToeBase'],:3]-R[ix['LeftFoot'],:3];dp[1]=0;dp=dp/np.linalg.norm(dp)
    H_={}
    for s in('Left','Right'):
        sb=n1(R[ix[s+'ForeArm'],:3]-R[ix[s+'Arm'],:3]);sf=n1(R[ix[s+'Hand'],:3]-R[ix[s+'ForeArm'],:3]);h0=n1(np.cross(sb,dp));P=lambda b:F[:,ix[b],:3]
        a=n1(P(s+'ForeArm')-P(s+'Arm'));b=n1(P(s+'Hand')-P(s+'ForeArm'));A=Dw(s+'Arm');B=Dw(s+'ForeArm');C=Dw(s+'Hand')
        hT=rot(A,h0);hN=np.cross(a,b);sn=np.linalg.norm(hN,axis=1);u=np.clip((np.degrees(np.arctan2(sn,dot(a,b)))-8)/17,0,1);w=u*u*(3-2*u);hN=n1(hN)
        ang=lambda x,y,ax:np.arctan2(dot(np.cross(x,y),ax),dot(x,y))
        def tw1(p,q,ax):
            r=mul(inv(p),q);return (2*np.arctan2(r[:,:3]@ax,r[:,3])+np.pi)%(2*np.pi)-np.pi
        g=ang(hT,hN,a)*w;S=tw1(Dw('Spine2'),A,sb);atas=(S+g+np.pi)%(2*np.pi)-np.pi
        c,si=np.cos(g)[:,None],np.sin(g)[:,None];hT2=hT*c+np.cross(a,hT)*si+a*dot(a,hT)[:,None]*(1-c)
        hb=n1(hT2-b*dot(hT2,b)[:,None]);hF=rot(B,n1(h0-sf*(h0@sf)));Tt=ang(hb,hF,b)+tw1(B,C,sf);Tt=(Tt+np.pi)%(2*np.pi)-np.pi
        H_[s]=(np.degrees(atas),np.degrees(Tt),F[:,ix[s+'Hand'],7])
    for s in H_:
        a,h,v=H_[s];g=1 if s[0]=='L' else -1;h=h*g;h=np.where(h<-90,h+360,h);B=(np.nan_to_num(v)>0)&((h>ATAS)|(h<-15)|(np.abs(a)>100));i=0
        while i<T:
            if not B[i]: i+=1;continue
            j=i
            while j+1<T and B[j+1]: j+=1
            if j-i>=2: print(f"{n} {i/fps:6.2f}-{j/fps:6.2f} {s} hasta {h[i:j+1].min():.0f}..{h[i:j+1].max():.0f} lengan atas {a[i:j+1].min():.0f}..{a[i:j+1].max():.0f}")
            i=j+1
