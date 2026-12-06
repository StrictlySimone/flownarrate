import numpy as np, wave, sys
SR=44100; rng=np.random.default_rng(3); DUR=5.2
def fade(y,a=0.01,r=0.3):
    n=len(y); i=max(1,int(a*SR)); o=max(1,int(n*r)); y=y.copy(); y[:i]*=np.linspace(0,1,i); y[-o:]*=np.linspace(1,0,o); return y
def lp(y,k): return np.convolve(y,np.ones(k)/k,mode='same')
def drop(f0=900,f1=380,d=0.18,v=1):   # watery plip
    n=int(d*SR); f=np.geomspace(f0,f1,n); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-np.linspace(0,6,n)); return fade(y,0.003,0.5)*v
def bloop(f0=300,f1=700,d=0.16,v=1):   # rising bubble
    n=int(d*SR); f=np.geomspace(f0,f1,n); y=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-np.linspace(0,4,n)); return fade(y,0.004,0.5)*v
def pour(d=1.5,v=1):  # soft water noise, bubbly wobble
    n=int(d*SR); y=lp(rng.standard_normal(n),6)*(1+0.4*np.sin(2*np.pi*np.cumsum(7+3*np.sin(np.linspace(0,9,n)))/SR))
    return fade(y,0.25,0.4)*v
def swell(d=1.2,v=1):
    n=int(d*SR); y=lp(rng.standard_normal(n),14)*np.sin(np.linspace(0,np.pi,n))**2; return y*v
def chime(f=784,v=1):  # soft settle
    n=int(1.4*SR); t=np.arange(n)/SR
    y=(np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2*t))*np.exp(-t*3.2)
    y2=np.sin(2*np.pi*f*1.5*t)*np.exp(-t*3.5)*0.5; y2=np.concatenate([np.zeros(int(0.09*SR)),y2[:-int(0.09*SR)]])
    return fade(y+y2,0.006,0.2)*v
def put(track,y,t):
    i=int(t*SR); y=y[:max(0,len(track)-i)]; track[i:i+len(y)]+=y
# idea: list of (time, sound)
ideas={
 13:[(0.8,lambda:pour(2.3,0.5)),(2.9,lambda:drop(1000,400,0.2,0.6)),(3.1,lambda:chime(659,0.5))],
 14:[(1.0,lambda:swell(1.8,0.5)),(1.5,lambda:bloop(250,600,0.2,0.5)),(2.5,lambda:bloop(300,800,0.16,0.4)),(2.9,lambda:chime(784,0.5))],
 15:[(0.5,lambda:drop(1100,350,0.2,0.7)),(0.75,lambda:swell(1.2,0.4)),(1.9,lambda:bloop(300,700,0.15,0.4)),(2.2,lambda:chime(698,0.45))],
 16:[(0.5,lambda:pour(2.7,0.55)),(3.2,lambda:chime(740,0.5))],
 17:[(1.0,lambda:swell(2.2,0.6)),(2.4,lambda:bloop(280,650,0.18,0.4)),(3.3,lambda:chime(880,0.45))],
 18:[(0.7,lambda:bloop(200,500,0.2,0.5)),(1.5,lambda:swell(1.0,0.4)),(2.7,lambda:drop(900,300,0.2,0.7)),(3.0,lambda:chime(659,0.5))],
}
for k,ev in ideas.items():
    tr=np.zeros(int(DUR*SR))
    for t,f in ev: put(tr,f(),t)
    tr=lp(tr,2)
    pk=np.abs(tr).max(); tr=tr/pk*(10**(-20/20))  # peak -20 dB: quiet
    w=wave.open(f'sfx-{k}.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((tr*32767).astype(np.int16).tobytes()); w.close()
print('ok')
