import numpy as np, wave, sys
SR=44100; D=20.0
def buf(): return np.zeros((int(SR*D),2))
def add(b,t,x,pan=0.0,g=1.0):
    i=int(t*SR); n=min(len(x),len(b)-i)
    if n<=0 or i<0: return
    b[i:i+n,0]+=x[:n]*g*(1-max(pan,0)); b[i:i+n,1]+=x[:n]*g*(1+min(pan,0))
def tone(f,d,a=.004,dec=None,kind='sin'):
    t=np.arange(int(SR*d))/SR; dec=dec or d/4
    w=np.sin(2*np.pi*f*t)+(.25*np.sin(4*np.pi*f*t) if kind=='soft' else 0)
    return w*np.minimum(t/a,1)*np.exp(-t/dec)
def bell(f,d=1.6):
    return sum(a*tone(f*r,d,.002,d/5) for r,a in [(1,1),(2.76,.5),(5.4,.25),(8.9,.12)])/1.9
def thump(f=95,d=.28):
    t=np.arange(int(SR*d))/SR; return np.sin(2*np.pi*(f+60*np.exp(-t*30))*t)*np.exp(-t/.07)
def tick(f=1800,d=.035):
    t=np.arange(int(SR*d))/SR; return (np.sin(2*np.pi*f*t)+.4*np.random.default_rng(1).standard_normal(len(t)))*np.exp(-t/.008)
def pad(b,t0,t1,fs,g):
    n=int((t1-t0)*SR); t=np.arange(n)/SR
    env=np.minimum(t/1.5,1)*np.minimum((t1-t0-t)/1.5,1)
    x=sum(np.sin(2*np.pi*f*t+i)*(1+.2*np.sin(2*np.pi*(.2+.03*i)*t)) for i,f in enumerate(fs))/len(fs)
    add(b,t0,x*env,0,g)
def chord(b,t,g=.5):
    for f,p in [(392,-.2),(494,0),(587,.2),(784,0)]: add(b,t,tone(f,2.4,.01,.9,'soft'),p,g*.3)
def finish(b,name):
    b/= max(1e-9,np.abs(b).max()); b*=10**(-3/20)
    pcm=(b*32767).astype(np.int16); w=wave.open(name,'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
def letters(b,g):
    for i in range(12): add(b,17.3+i*.045+.1,tick(2400+i*60,.03),0,g*.25)
    for i in range(4): add(b,17.3+.7+i*.06+.1,tick(1500,.03),0,g*.2)
# ---- Version A: simple, one click per box
b=buf(); pad(b,0,16.8,[110,165,220],.18)
for t in [.6,1.4,2.2,4.0,4.4,5.0,5.4,7.0,7.4,8.0,9.5,10.0,12.2,12.6,13.2]: add(b,t,tone(700,.12,.003,.04),0,.45)
letters(b,1); chord(b,18.2); finish(b,'a.wav')
# ---- Version B: every sound is a beat of the story, on the picture clock
b=buf(); pad(b,0,16.6,[110,164.8,220],.16)
add(b,.5,tick(900,.08),-.5,.5)
add(b,1.8,tone(880,.14,.002,.04),-.2,.6); add(b,1.9,tick(1400),0,.3)
add(b,3.0,thump(120,.2),0,.5); add(b,3.3,thump(95),0,.9); add(b,3.3,bell(659,1.2),0,.45)
add(b,4.7,tone(1320,.2,.003,.06),.4,.5); add(b,4.9,tone(1760,.35,.003,.12),.6,.5)
add(b,3.6,tick(900,.08),-.5,.5); add(b,5.0,tone(440,.2,.002,.07),-.2,.7); add(b,5.1,thump(70,.35),0,.5)
add(b,6.2,thump(80,.4),0,.9)
K=56
for k in range(1,K+1):
    p=(k/K)**(1/2.2); tt=6.8+4.2*p; add(b,tt,tick(1500+k*8,.04),.3*(1 if k%2 else -1),.15+.25*p)
add(b,11.2,bell(523,2.2),0,.9); add(b,11.5,bell(523,2.0),0,.35)
add(b,12.4,thump(95),0,1.0); add(b,12.4,bell(784,1.4),0,.5)
add(b,13.9,tone(1320,.2,.003,.06),.4,.5); add(b,14.2,tone(1760,.35,.003,.12),.6,.5); add(b,14.3,tone(2093,.5,.003,.18),.6,.35)
add(b,17.0,thump(70,.5),0,.5)
letters(b,1); chord(b,18.2); finish(b,'b.wav')
