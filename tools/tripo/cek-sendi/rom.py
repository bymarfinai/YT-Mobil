"""Batas gerak manusia per sendi, tiap frame. Ruang diam rig: +x depan, +y atas, kiri = -z."""
import json,sys,numpy as np
np.seterr(all='ignore')
def qm(a,b):
    x1,y1,z1,w1=np.moveaxis(a,-1,0);x2,y2,z2,w2=np.moveaxis(b,-1,0)
    return np.stack([w1*x2+x1*w2+y1*z2-z1*y2,w1*y2-x1*z2+y1*w2+z1*x2,w1*z2+x1*y2-y1*x2+z1*w2,w1*w2-x1*x2-y1*y2-z1*z2],-1)
qc=lambda q:q*np.array([-1,-1,-1,1.])
def rot(q,v): v=np.broadcast_to(v,q.shape[:-1]+(3,));u=q[...,:3];t=2*np.cross(u,v);return v+q[...,3:]*t+np.cross(u,t)
n1=lambda v:v/np.linalg.norm(v,axis=-1,keepdims=True)
dot=lambda a,b:(a*b).sum(-1)
deg=np.degrees
def antara(a,b): # putaran terpendek a→b
    c=np.cross(a,b);w=1+dot(a,b);return n1(np.concatenate([c,w[...,None]],-1))
def puntir(q,ax): # sudut putar di sumbu ax
    d=dot(q[...,:3],ax);w=q[...,3];a=2*np.arctan2(d,w);return deg((a+np.pi)%(2*np.pi)-np.pi)
X=np.array([1.,0,0]);Y=np.array([0,1.,0]);Z=np.array([0,0,1.])
def hitung(nama,rest,F):
    """F: (T, J, 7) posisi+quat ruang root. Hasil: dict ukuran → (T,)"""
    ix={n:i for i,n in enumerate(nama)};P=lambda n:F[:,ix[n],:3];r=np.array(rest);P0=lambda n:r[ix[n],:3];Q0=lambda n:r[ix[n],3:]
    D=lambda n:qm(F[:,ix[n],3:],qc(Q0(n))) # beda dari pose diam
    H={};hip=D('Hips');s2=D('Spine2');U={}
    rel=qm(qc(hip),s2);f=rot(rel,Y);H['badan_tunduk']=deg(np.arctan2(f[:,0],f[:,1]));H['badan_miring']=deg(np.arcsin(f[:,2]));H['badan_puntir']=puntir(rel,Y)
    rel=qm(qc(s2),D('Head'));f=rot(rel,Y);H['leher_tunduk']=deg(np.arctan2(f[:,0],f[:,1]));H['leher_miring']=deg(np.arcsin(np.clip(f[:,2],-1,1)));H['leher_toleh']=puntir(rel,Y)
    for s,g in(('Left',-1.),('Right',1.)):
        k=s[0]
        # LENGAN. bd=badan atas; humerus a, lengan bawah b (arah nyata dari letak sendi)
        a=n1(P(s+'ForeArm')-P(s+'Arm'));b=n1(P(s+'Hand')-P(s+'ForeArm'));a0=n1(P0(s+'ForeArm')-P0(s+'Arm'));b0=n1(P0(s+'Hand')-P0(s+'ForeArm'))
        h0=n1(np.cross(a0,X)) # engsel: memutar lengan bawah ke depan
        fl=deg(np.arccos(np.clip(dot(a,b),-1,1)));H[k+'_siku_tekuk']=fl
        A=D(s+'Arm');hT=rot(A,h0);uT=np.cross(hT,a);H[k+'_siku_samping']=deg(np.arctan2(dot(b,hT),np.hypot(dot(b,uT),dot(b,a))))-deg(np.arcsin(dot(b0,h0)));H[k+'_siku_balik']=np.where(dot(b,uT)<0,deg(np.arctan2(-dot(b,uT),np.abs(dot(b,a)))),0)
        # engsel sejati dari bidang bahu-siku-pergelangan
        hN=n1(np.cross(a,b));lurus=fl<14;hN=np.where(lurus[:,None],hT,hN);hN=n1(hN-dot(hN,a)[:,None]*a)
        d=rot(qc(s2),a) # humerus di ruang badan
        el=deg(np.arccos(np.clip(-d[:,1],-1,1)));lat=d[:,2]*g;H[k+'_bahu_angkat']=el;hz=deg(np.arctan2(d[:,0],lat)) # 0 = samping, 90 = depan, >90 menyilang, <0 belakang
        H[k+'_bahu_silang']=np.where(el>35,np.where(hz>-90,hz,hz+360),0);H[k+'_bahu_belakang']=np.where(d[:,0]<0,deg(np.arcsin(np.clip(-d[:,0],0,1))),0)
        hb=rot(qc(s2),hN);sw=antara(np.broadcast_to(-Y,d.shape),d);ref=rot(sw,np.cross(-Y,X));H[k+'_bahu_putar']=-g*deg(np.arctan2(dot(np.cross(ref,hb),d),dot(ref,hb))) # + = ke dalam
        # lengan bawah: rangka engsel → tangan
        def rangka(x,h): y=np.cross(h,x);return np.stack([x,y,h],-1)
        hb_=n1(hN-dot(hN,b)[:,None]*b);M=rangka(b,hb_);h0b=n1(h0-dot(h0,b0)*b0);M0=rangka(b0,h0b);HD=D(s+'Hand');t0=b0 # sumbu tangan diam = searah lengan bawah
        hd=rot(HD,t0);loc=np.einsum('tji,tj->ti',M,hd) # arah tangan di rangka lengan bawah (x sepanjang, y = arah tekuk siku, z = engsel)
        GT=deg(np.arccos(np.clip(loc[:,0],-1,1)))
        fd=n1(P0(s+'HandMiddle1')-P0(s+'Hand'));pn=np.cross(fd,P0(s+'HandIndex1')-P0(s+'HandPinky1'))*(-g);pn=n1(pn) # normal telapak (keluar dari telapak) di pose diam
        fN=rot(HD,fd);pN=rot(HD,pn);tN=np.cross(pN,fN) # tekuk: ke arah telapak +, samping: ke jempol +
        sw=antara(fN,b);b_p=rot(antara(np.broadcast_to(fN,b.shape),b),pN)
        H[k+'_gelang_lipat']=deg(np.arctan2(-dot(b,pN),dot(b,fN)));jp=n1(rot(HD,P0(s+'HandIndex1')-P0(s+'HandPinky1')));H[k+'_gelang_samping']=deg(np.arcsin(np.clip(-dot(b,n1(jp-dot(jp,fN)[:,None]*fN)),-1,1)))
        H[k+'_hasta_nyata']=-g*deg(np.arctan2(dot(np.cross(-g*hb_,b_p),b),dot(-g*hb_,b_p)))
        hh=rot(HD,h0b);sw=antara(hd,b);hh=rot(sw,hh);HH=-g*deg(np.arctan2(dot(np.cross(hb_,hh),b),dot(hb_,hh))) # + = telapak ke bawah
        # KAKI
        a=n1(P(s+'Leg')-P(s+'UpLeg'));b=n1(P(s+'Foot')-P(s+'Leg'));a0=n1(P0(s+'Leg')-P0(s+'UpLeg'));b0=n1(P0(s+'Foot')-P0(s+'Leg'));h0=n1(np.cross(X,a0)) # lutut menekuk ke belakang
        fl=deg(np.arccos(np.clip(dot(a,b),-1,1)));H[k+'_lutut_tekuk']=fl;A=D(s+'UpLeg');hT=rot(A,h0);uT=np.cross(hT,a)
        H[k+'_lutut_samping']=deg(np.arctan2(dot(b,hT),np.hypot(dot(b,uT),dot(b,a))))-deg(np.arcsin(dot(b0,h0)));H[k+'_lutut_balik']=np.where(dot(b,uT)<0,deg(np.arctan2(-dot(b,uT),np.abs(dot(b,a)))),0)
        d=rot(qc(hip),a);H[k+'_paha_depan']=deg(np.arctan2(d[:,0],-d[:,1]));H[k+'_paha_buka']=deg(np.arcsin(np.clip(d[:,2]*g,-1,1)))
        hN=n1(np.cross(a,b));hN=np.where((fl<14)[:,None],hT,hN);hb=rot(qc(hip),hN);sw=antara(np.broadcast_to(-Y,d.shape),d);ref=rot(sw,np.cross(X,-Y));H[k+'_paha_putar']=-g*deg(np.arctan2(dot(np.cross(ref,hb),d),dot(ref,hb)))
        FT=D(s+'Foot');hb_=n1(hN-dot(hN,b)[:,None]*b);dp=rot(FT,X);u=np.cross(b,hb_)*-1;u=np.where((dot(u,rot(D(s+'Leg'),X))<0)[:,None],-u,u)
        H[k+'_kaki_tekuk']=deg(np.arcsin(np.clip(-dot(dp,b),-1,1)));dd=dp-dot(dp,b)[:,None]*b;H[k+'_kaki_puntir']=deg(np.arctan2(dot(np.cross(u,dd),b),dot(u,dd)))*g
    return H
# (min, max) derajat; longgar sedikit dari buku anatomi karena tubuhnya kartun
B={'badan_tunduk':(-35,85),'badan_miring':(-40,40),'badan_puntir':(-50,50),'leher_tunduk':(-65,65),'leher_miring':(-45,45),'leher_toleh':(-85,85),
'siku_tekuk':(0,150),'siku_samping':(-18,18),'siku_balik':(0,8),'bahu_belakang':(0,62),'bahu_silang':(-35,140),'bahu_putar':(-95,95),'hasta_nyata':(-92,92),'gelang_lipat':(-78,82),'gelang_samping':(-38,42),
'lutut_tekuk':(0,158),'lutut_samping':(-18,18),'lutut_balik':(0,8),'paha_depan':(-35,130),'paha_buka':(-32,60),'paha_putar':(-55,60),'kaki_tekuk':(-60,42),'kaki_puntir':(-45,45)}
def muat(f):
    d=json.load(open(f));fps=d['fps'];cam=np.array(d['cam']);cut=np.r_[True,(np.linalg.norm(np.diff(cam[:,:3],axis=0),axis=1)>.25)|(np.abs((cam[1:,3:]*cam[:-1,3:]).sum(1))<.985)];O={}
    for n,o in d['o'].items():
        T=len(o['f']);J=len(o['nama']);ada=np.array([bool(x) for x in o['f']]);A=np.zeros((T,8+8*J));
        for i,x in enumerate(o['f']):
            if x:A[i]=x
        O[n]=dict(nama=o['nama'],rest=o['rest'],ada=ada,akar=A[:,:8],F=A[:,8:].reshape(T,J,8)[:,:,:7],lihat=A[:,8:].reshape(T,J,8)[:,:,7]>0)
    return fps,d['t0'],cut,O
SENDI={'badan':'Spine1','leher':'Head','siku':'ForeArm','bahu':'Arm','hasta':'Hand','gelang':'Hand','lutut':'Leg','paha':'UpLeg','kaki':'Foot'}
def langgar(n,o,fps,t0):
    H=hitung(o['nama'],o['rest'],np.where(o['ada'][:,None,None],o['F'],o['F'][np.argmax(o['ada'])]));ix={k:i for i,k in enumerate(o['nama'])};R=[]
    for k,v in H.items():
        p=k.split('_',1);kk=p[1] if p[0] in'LR' else k;lo,hi=B.get(kk,(-999,999));e=np.maximum(lo-v,v-hi);e=np.where(o['ada'],e,0);jn=({'L':'Left','R':'Right'}[p[0]]+SENDI[kk.split('_')[0]]) if p[0] in 'LR' else SENDI[kk.split('_')[0]]
        R.append((k,v,np.maximum(e,0),o['lihat'][:,ix[jn]]))
    return R
if __name__=='__main__':
    fps,t0,cut,O=muat(sys.argv[1]);print('ganti bidikan',cut.sum())
    for n in(sys.argv[2].split(',') if len(sys.argv)>2 else O):
        o=O[n];print('==',n,'frame',o['ada'].sum())
        for k,v,e,l in langgar(n,o,fps,t0):
            m=e>0
            if m.sum()>2: print('  %-16s %4d frame (terlihat %4d)  lewat maks %3.0f° @%.2f | nilai p5 %.0f p50 %.0f p95 %.0f'%(k,m.sum(),(m&l).sum(),e.max(),t0+e.argmax()/fps,*np.percentile(v[o['ada']],[5,50,95])))
