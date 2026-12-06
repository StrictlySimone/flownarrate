const {chromium}=require('playwright');const fs=require('fs');
const [,,page,out,scale,dur]=process.argv;const S=+scale||1,N=Math.round((+dur||20)*30);
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:S});
await pg.goto('file://'+__dirname+'/'+page);await pg.evaluate(()=>window.ready);fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const only=process.argv[6]?process.argv[6].split(',').map(Number):null;
for(let i=0;i<N;i++){if(only&&!only.includes(i))continue;await pg.evaluate(t=>window.draw(t),i/30);await pg.locator('#c').screenshot({path:`${out}/${String(i).padStart(4,'0')}.png`});}
await b.close()})();
