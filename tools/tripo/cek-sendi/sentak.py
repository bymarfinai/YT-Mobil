"""Sentakan dan kaki bergeser, tiap frame. sentak.py <rk.json> [tokoh]. Sentakan = sendi berputar cepat lalu berbalik dalam 2 frame, atau percepatan putar yang melonjak jauh di atas sekitarnya.
Kaki bergeser = pergelangan kaki yang sedang menapak (rendah, tidak berayun) bergerak mendatar > ambang."""
import sys,numpy as np;sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)));import rom
fps,t0,cut,O=rom.muat(sys.argv[1]);pil=sys.argv[2].split(',') if len(sys.argv)>2 else O
SB=['Hips','Spine','Spine1','Spine2','Neck','Head']+[s+x for s in('Left','Right') for x in('Arm','ForeArm','Hand','UpLeg','Leg','Foot')]
def kel(ix,gap=6):
    R=[]
    for i in ix:
        if R and i-R[-1][1]<=gap:R[-1][1]=i
        else:R.append([i,i])
    return R
for n in pil:
    o=O[n];ada=o['ada'];T=len(ada);ix={k:i for i,k in enumerate(o['nama'])};ak=o['akar'];Q=o['F'][:,:,3:];P=o['F'][:,:,:3]
    sah=np.zeros(T,bool);sah[1:]=ada[1:]&ada[:-1]&~cut[1:]
    sah[1:]&=np.linalg.norm(np.diff(ak[:,:3],axis=0),axis=1)<.5   # pindah tempat = ganti adegan
    print('==',n)
    for b in SB:
        q=Q[:,ix[b]];d=rom.qm(q[1:],rom.qc(q[:-1]));d=d*np.sign(d[:,3:]+1e-12);w=np.zeros((T,3));w[1:]=2*d[:,:3]*fps*180/np.pi;w[~sah]=0
        s3=sah.copy();s3[1:]&=sah[:-1];a=np.zeros(T);a[1:]=np.linalg.norm(w[1:]-w[:-1],axis=1);a[~s3]=0
        # lonjakan percepatan (derajat/dtk per frame) dibanding median tetangga ±5
        pad=np.pad(a,5,mode='edge');med=np.median(np.stack([pad[i:i+T] for i in range(11)]),0)
        v=o['lihat'][:,ix[b]];m=(a>150)&(a>4*med+60)&v
        for i,j in kel(np.nonzero(m)[0]):
            k=i+int(np.argmax(a[i:j+1]));print('  sentak %-13s %.2f–%.2f  %.0f°/dtk dalam 1 frame (sekitar %.0f)'%(b,t0+i/fps,t0+j/fps,a[k],med[k]))
    # kaki: posisi dunia
    sk=ak[:,7:8];rt=lambda p:rom.rot(ak[:,3:7],p*sk)+ak[:,:3]
    for s in('Left','Right'):
        W=rt(P[:,ix[s+'Foot']]);B=rt(P[:,ix[s+'ToeBase']]);v=np.zeros(T);v[1:]=np.linalg.norm(np.diff(B[:,[0,2]],axis=0),axis=1)*fps;vy=np.zeros(T);vy[1:]=np.abs(np.diff(B[:,1]))*fps;v[~sah]=0
        y=B[:,1]-ak[:,1];tap=(vy<.12)&(y<np.percentile(y[ada],30)+.03)&sah
        m=tap&(v>.06)&(v<6)
        for i,j in kel(np.nonzero(m)[0],3):
            if j-i<3:continue
            jr=np.linalg.norm((B[j]-B[i])[[0,2]]);vis=o['lihat'][i:j+1,ix[s+'Foot']].mean()
            if jr>.03 or v[i:j+1].max()>.3: print('  geser %-5s %.2f–%.2f  %.1f cm, maks %.2f m/dtk, terlihat %.0f%%'%(s,t0+i/fps,t0+j/fps,jr*100,v[i:j+1].max(),vis*100))
