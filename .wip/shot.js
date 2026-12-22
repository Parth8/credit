// node shot.js out w h page [scrollY|full] [js]
const {chromium}=require('playwright');(async()=>{const [o,w,h,pg,sc,js]=process.argv.slice(2);const b=await chromium.launch();const p=await(await b.newContext({viewport:{width:+w,height:+h}})).newPage();
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8765/'+pg,{waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
if(js){console.log(await p.evaluate(js));await p.waitForTimeout(900)}
if(sc==='full'){await p.evaluate(async()=>{document.querySelectorAll('.reveal').forEach(e=>e.classList.add('visible','in','is-visible'));for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});await p.waitForTimeout(500);await p.screenshot({path:o,fullPage:true})}
else{if(+sc)await p.evaluate(y=>scrollTo(0,y),+sc);await p.waitForTimeout(700);await p.screenshot({path:o})}await b.close()})()
