const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const concepts=process.argv[2].split(','),themes=process.argv[3].split(',');const frames=process.argv[4]==='stills'?'stills':'all';
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080}});
await pg.goto('file://'+__dirname+'/liquid.htm');await pg.evaluate(()=>window.ready);

for(const c of concepts)for(const th of themes){const T=await pg.evaluate(c=>window.TT[c],c);const n=Math.round(T*30);const dir=`${__dirname}/frames/l-${c}-${th}`;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
 const alpha=th.startsWith('for');
 const list=frames==='stills'?[n]:[...Array(n+1).keys()];
 for(const i of list){await pg.evaluate(([c,t,th])=>window.draw(c,t,th),[c,i/30,th]);await pg.locator('#c').screenshot({path:`${dir}/${String(i).padStart(4,'0')}.png`,omitBackground:alpha});}
 console.log('done',c,th)}
await b.close();})();
