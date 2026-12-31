import test,{before,after} from "node:test";
import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFile} from "node:fs/promises";
import {resolve,extname,sep} from "node:path";
import {fileURLToPath} from "node:url";
import {chromium,firefox,webkit} from "playwright";
const root=resolve(fileURLToPath(new URL("..",import.meta.url)));let server,origin;
before(async()=>{server=createServer(async(req,res)=>{try{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname),p=resolve(root,"."+pathname.replace(/\/$/,"/index.html"));
 if(p!==root&&!p.startsWith(root+sep)){res.writeHead(403).end();return}
 const mime={".html":"text/html; charset=utf-8",".css":"text/css",".js":"text/javascript",".mjs":"text/javascript",".svg":"image/svg+xml",".webp":"image/webp",".png":"image/png",".jpg":"image/jpeg",".json":"application/json"}[extname(p)]||"application/octet-stream";
 const content=await readFile(p);res.writeHead(200,{"Content-Type":mime,"Cache-Control":"no-store"}).end(content);
 }catch{res.writeHead(404).end()}});await new Promise(r=>server.listen(0,"127.0.0.1",r));origin="http://127.0.0.1:"+server.address().port});
after(async()=>{if(server)await new Promise(r=>server.close(r))});
for(const [name,engine] of Object.entries({chromium,firefox,webkit})){
 test(name+": layout, cookie choice, navigation, route and photo gallery",async()=>{
 const browser=await engine.launch({headless:true});
 try{for(const width of [1440,768,390,320]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"}),errors=[];
 page.on("pageerror",error=>errors.push(error.message));page.on("response",response=>{if(new URL(response.url()).origin===origin&&response.status()>=400)errors.push(response.status()+" "+response.url())});
 await page.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
 await page.clock.install({time:new Date("2026-12-31T12:00:00+01:00")});
 await page.goto(origin,{waitUntil:"load"});await page.getByRole("button",{name:"Ablehnen",exact:true}).click();
 assert.match(await page.locator("h1").innerText(),/Dein Kiosk\./);assert.equal(await page.locator("#neujahr").isVisible(),true);assert.equal(await page.locator("#he-countdown").isVisible(),true);
 const dims=await page.evaluate(()=>({w:innerWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(dims.scroll<=dims.w+3,name+" "+width+"px overflow "+JSON.stringify(dims));
 if(await page.locator("#he-menu-button").isVisible()){await page.locator("#he-menu-button").click();assert.equal(await page.locator("#he-menu").isVisible(),true);await page.keyboard.press("Escape");assert.equal(await page.locator("#he-menu").isVisible(),false)}
 await page.locator("#open-directions").click();assert.equal(await page.locator("#directions-dialog").isVisible(),true);assert.equal(await page.locator("#directions-dialog a").count(),2);await page.keyboard.press("Escape");
 await page.locator(".photos29 a").first().click();assert.equal(await page.locator("#viewer29").isVisible(),true);await page.keyboard.press("ArrowRight");assert.match(await page.locator("#viewer29 span").innerText(),/2 \/ /);await page.keyboard.press("Escape");
 assert.ok(await page.locator(".he-heroimage img").evaluate(img=>img.complete&&img.naturalWidth>0));assert.deepEqual(errors,[]);await page.close();
 }}finally{await browser.close()}
 });
 test(name+": job file-size validation without submitting data",async()=>{
 const browser=await engine.launch({headless:true});try{
 const page=await browser.newPage();await page.route("**/*",route=>new URL(route.request().url()).origin===origin?route.continue():route.abort());
 await page.goto(origin+"/jobs.html",{waitUntil:"load"});await page.getByRole("button",{name:"Ablehnen",exact:true}).click();
 await page.locator("#app-cv").setInputFiles({name:"lebenslauf.pdf",mimeType:"application/pdf",buffer:Buffer.alloc(10*1024*1024+1)});
 assert.match(await page.locator("#app-cv").evaluate(el=>el.validationMessage),/10 MB/);assert.equal(await page.locator("form").count(),1);
 }finally{await browser.close()}
 });
}