const W=1920,H=1080,ctx=document.getElementById('c').getContext('2d');
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,eo=x=>1-Math.pow(1-x,3),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const P=(t,a,b)=>cl((t-a)/(b-a));
const C={bg:'#F6F5F1',ink:'#16161D',soft:'#4A4A55',plum:'#A01A7D',ok:'#1F7A4D',warn:'#B54708',tile:'#FFFFFF',line:'#C9C6BE'};
window.ready=document.fonts.load('600 40px JB').then(()=>document.fonts.ready);
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function txt(s,x,y,sz,col,al='center',w=600,a=1){ctx.save();ctx.globalAlpha*=a;ctx.font=w+' '+sz+'px JB';ctx.fillStyle=col;ctx.textAlign=al;ctx.fillText(s,x,y);ctx.restore()}
function caption(lines,a){ctx.save();ctx.globalAlpha=a;ctx.font='600 42px JB';ctx.textAlign='center';const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+80,h=lines.length*58+34;
 ctx.fillStyle='rgba(22,22,29,.88)';rr(W/2-w/2,980-h/2-lines.length*0+ -((lines.length-1)*0),w,h,18);ctx.fill();ctx.fillStyle='#fff';lines.forEach((l,i)=>ctx.fillText(l,W/2,980-h/2+52+i*58));ctx.restore()}
function lockup(u){// flow·narrate.com
 const F=120,a=F*.6,x0=(W-16*a)/2,y=560;ctx.save();ctx.font='600 '+F+'px JB';ctx.textAlign='center';const s='flow·narrate';
 for(let i=0;i<12;i++){const k=P(u,i*.045,i*.045+.25);if(k<=0)continue;ctx.globalAlpha=k;ctx.fillStyle=i===4?C.plum:C.ink;ctx.fillText(s[i],x0+a*(i+.5),y+(1-k)*14)}
 const c='.com';for(let i=0;i<4;i++){const k=P(u,.7+i*.06,.7+i*.06+.25);if(k<=0)continue;ctx.globalAlpha=k;ctx.fillStyle=C.soft;ctx.fillText(c[i],x0+a*(12+i+.5),y+(1-k)*14)}ctx.restore()}
