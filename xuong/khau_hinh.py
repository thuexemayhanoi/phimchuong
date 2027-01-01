"""Chép từ thuexemayhanoi/hoathinh phim/may/khau_hinh.py (commit 4b822fe, cùng chủ), bỏ phần chạy riêng của kho đó.
Khẩu hình tiếng Việt: chữ + tiếng thật → đường miệng và mốc từng tiếng, dùng cho nhép miệng và phụ đề chạy chữ."""
import sys,json,re,wave,unicodedata
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[2]
NG='ngh ng nh gh gi kh ph th tr ch qu b c d đ g h k l m n p r s t v x'.split();CO='ng nh ch c m n p t i y u o'.split()
VO={'a':(.88,.15,0),'ă':(.8,.12,0),'â':(.5,.05,0),'e':(.6,.45,0),'ê':(.42,.62,0),'i':(.24,.85,0),'y':(.24,.85,0),'o':(.66,0,.55),'ô':(.44,0,.86),'ơ':(.5,.05,.12),'u':(.22,0,1),'ư':(.24,.45,0)}
ON={**{k:(.05,0,0,1,0) for k in('b','m','p')},**{k:(.12,.1,0,0,1) for k in('ph','v')},**{k:(.13,.35,0,0,0) for k in('s','x','ch','tr','gi','d','r')},'qu':(.15,0,.75,0,0),'h':(.4,.1,0,0,0),'kh':(.32,.1,0,0,0)}
CD={'m':(.04,0,0,1,0),'p':(.04,0,0,1,0),'n':(.16,.15,0,0,0),'t':(.16,.15,0,0,0),'ng':(.3,.05,0,0,0),'c':(.28,.05,0,0,0),'nh':(.2,.5,0,0,0),'ch':(.18,.5,0,0,0),'u':(.2,0,.9,0,0),'o':(.35,0,.7,0,0),'i':(.22,.75,0,0,0),'y':(.22,.75,0,0,0)}
def bare(w):
    d=unicodedata.normalize('NFD',w.lower());return unicodedata.normalize('NFC',''.join(c for c in d if c not in '\u0300\u0301\u0303\u0309\u0323'))
def split(w):
    s=re.sub(r'[^a-zăâđêôơư]','',bare(w));on=next((o for o in NG if s.startswith(o) and len(s)>len(o)),'');r=s[len(on):]
    if on=='gi' and not r:on,r='g','i'
    co=next((c for c in CO if len(r)>len(c) and r.endswith(c)),'');nu=r[:len(r)-len(co)] if co else r
    return on,nu or 'ơ',co
def words(t):return re.findall(r"[0-9A-Za-zÀ-ỹĐđ]+[,.!?…:;]*",t)
def align(x,sr,ws):
    hop=sr//100;n=len(x)//hop;fr=x[:n*hop].reshape(n,hop);e=np.sqrt((fr**2).mean(1)+1e-9);e=np.convolve(e,np.hanning(7)/np.hanning(7).sum(),'same');en=np.clip(e/np.percentile(e,95),0,1.2)
    win=np.hanning(hop*3);S=np.array([np.log1p(60*np.abs(np.fft.rfft(np.resize(x[max(0,i*hop-hop):i*hop+2*hop],hop*3)*win))) for i in range(n)]);fl=np.r_[0,np.maximum(0,np.diff(S,axis=0)).mean(1)];fl=np.convolve(fl/(np.percentile(fl,97)+1e-6),np.ones(3)/3,'same')
    act=en>.07;a=np.where(act)[0];b0,b1=a[0],a[-1]+1;cs=np.r_[0,np.cumsum(act)];N=len(ws);W=np.array([.75+.1*len(re.sub(r'\W','',w))+(.35 if re.search(r'[,.!?…:;]$',w) else 0) for w in ws]);tot=cs[b1]-cs[b0];mu=W/W.sum()*tot
    T=b1-b0+1;bc=np.array([1.15*en[min(n-1,i)]-.55*fl[min(n-1,i)] for i in range(b0,b1+1)]);INF=1e9;D=np.full((N+1,T),INF);B=np.zeros((N+1,T),int);D[0,0]=0;A=cs[b0:b1+1]
    for k in range(1,N+1):
        m=mu[k-1];pun=bool(re.search(r'[,.!?…]$',ws[k-1])) and k<N
        for j in range(k*4,T):
            i0=max(0,j-int(m*2.8+60));i=np.arange(i0,j-3);du=A[j]-A[i];sil=(j-i)-du;c=D[k-1,i]+3.2*np.log(np.maximum(du,1.)/m)**2+(0 if k==N else bc[j])+np.where(sil>9,0 if pun else .9,.45 if pun else 0)
            q=c.argmin();D[k,j]=c[q];B[k,j]=i[q]
    j=T-1;cut=[j]
    for k in range(N,0,-1):j=B[k,j];cut.append(j)
    cut=np.array(cut[::-1])+b0;out=[]
    for k in range(N):
        s,t=cut[k],cut[k+1];q=np.where(act[s:t])[0];out.append(((s+q[0])/100,(s+q[-1]+1)/100) if len(q) else (s/100,t/100))
    return out,en
def track(x,sr,text):
    ws=words(text);seg,en=align(x,sr,ws);K=[[0,0,0,0,0,0]];lv=lambda t:float(np.clip(.55+.6*en[min(len(en)-1,int(t*100))],.5,1.15))
    def put(t,s):
        t=max(t,K[-1][0]+.012);K.append([round(t,3)]+[round(float(v),3) for v in s])
    for k,((a,b),w) in enumerate(zip(seg,ws)):
        on,nu,co=split(w);d=b-a
        if a-K[-1][0]>.16:put(K[-1][0]+.09,(0,0,0,0,0));put(a-.05,(.03,0,0,0,0))
        if on:put(a+.01,ON.get(on,(.17,.12,0,0,0)));
        if on in('b','m','p','ph','v'):put(a+min(.06,d*.22),ON[on])
        vs=[VO[c] for c in nu if c in VO] or [VO['ơ']];s0,s1=a+d*(.30 if on else .12),a+d*(.68 if co else .82)
        for i,v in enumerate(vs[:3]):
            t=s0+(s1-s0)*((i+.5)/len(vs) if len(vs)>1 else .25);g=lv(t);put(t,(v[0]*g,v[1],v[2],0,0))
        if len(vs)==1:put(s1,(vs[0][0]*lv(s1)*.92,vs[0][1],vs[0][2],0,0))
        if co:put(b-min(.05,d*.14),CD[co])
        nx=seg[k+1][0] if k+1<len(seg) else 9e9
        if nx-b>.1:put(b+.07,(0,0,0,0,0))
    put(max(K[-1][0]+.08,seg[-1][1]+.1),(0,0,0,0,0));return dict(dai=round(len(x)/sr,3),k=K,tu=[[round(a,3),round(b,3),w] for (a,b),w in zip(seg,ws)])
def read(p):
    with wave.open(str(p)) as f:sr=f.getframerate();x=np.frombuffer(f.readframes(f.getnframes()),'<i2').astype(np.float32)/32768;c=f.getnchannels()
    return (x.reshape(-1,c).mean(1) if c>1 else x),sr
