import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {getOpeningStatus,getBerlinOpeningStatus} from "../assets/opening-hours.mjs";
const root=join(dirname(fileURLToPath(import.meta.url)),".."), read=p=>readFileSync(join(root,p),"utf8");
const pages=["index.html","bestellen.html","guthaben.html","gls.html","kontakt.html","kontakt-erfolg.html","jobs.html","bewerbung-erfolg.html","oeffnungszeiten.html","anfahrt/index.html","liefergebiet.html","gls/abholen/index.html","gls/versenden/index.html","gls/retouren/index.html","gls/sendungsverfolgung/index.html"];
const html=read("index.html"), matches=(s,re)=>[...s.matchAll(re)].map(m=>m[1]);
test("Homepage consolidates useful services with actual business data",()=>{
 for(const item of ["Dein Kiosk.","Dein Eck.","Caldenhofer Weg 207","59063 Hamm","0176 61020308","happyeck10@gmail.com","2027","2,99 €","5,00 €","6,50 €"])assert.ok(html.includes(item),item);
 for(const id of ["main","bestellen","sortiment","services","gls","guthaben","liefergebiet","oeffnungszeiten","anfahrt","galerie","kontakt","jobs","faq","impressum","datenschutz","feeForm"])assert.ok(html.includes('id="'+id+'"'),id);
 for(const page of ["/gls.html","/guthaben.html","/bestellen.html","/oeffnungszeiten.html","/jobs.html","/kontakt.html","/liefergebiet.html"])assert.ok(html.includes('href="'+page+'"'),page);
 assert.match(html,/id="open-directions"/);assert.match(html,/src="\/assets\/eck-abend\.webp"/);
});
test("DPD pages, links, sitemap entries and contact topic are removed",()=>{
 for(const p of ["dpd.html","dpd/abholen/index.html","dpd/versenden/index.html","dpd/retouren/index.html","dpd/sendungsverfolgung/index.html"])assert.equal(existsSync(join(root,p)),false,p);
 for(const page of pages){assert.doesNotMatch(read(page),/href="\/dpd(?:[/.#"])/i,page);assert.doesNotMatch(read(page),/>DPD\b|id="dpd-live"/,page)}
 assert.doesNotMatch(read("sitemap.xml"),/\/dpd/i);
});
test("Internal links, assets, anchors and unique IDs resolve",()=>{
 for(const page of pages){
  const source=read(page),ids=matches(source,/\bid="([^"]+)"/g);
  assert.equal(ids.length,new Set(ids).size,page+" duplicate IDs");
  for(const value of matches(source,/\b(?:src|href|poster)="([^"]+)"/g)){
   const url=new URL(value,"https://happyeck.de/"+page);if(url.origin!=="https://happyeck.de")continue;
   let p=decodeURIComponent(url.pathname.slice(1));if(!p||p.endsWith("/"))p+="index.html";
   assert.ok(existsSync(join(root,p)),page+" missing "+value);
   if(url.hash&&p.endsWith(".html"))assert.ok(matches(read(p),/\bid="([^"]+)"/g).includes(decodeURIComponent(url.hash.slice(1))),page+" broken "+value);
  }
  for(const a of source.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g))assert.match(a[0],/rel="[^"]*noopener/,page);
 }
});
test("Shared refresh, legal links and customer privacy are retained",()=>{
 for(const page of pages){const source=read(page);assert.match(source,/href="\/assets\/edition27\.css\?v=1"/,page);assert.match(source,/src="\/assets\/visit36\.js(?:\?v=37)?"/,page)}
 assert.match(html,/id="impressum"/);assert.match(html,/id="datenschutz"/);
 assert.match(read("assets/visit36.js"),/sessionStorage/);assert.match(read("assets/visit36.js"),/if\(choice\)apply\(\)/);
});
test("Order links, fee calculator and GLS services are available",()=>{
 for(const p of ["wa.me","wolt.com","lieferando.de","/gls/abholen/","/gls/versenden/","/gls/retouren/","/gls/sendungsverfolgung/"])assert.ok(html.includes(p),p);
 assert.match(html,/name="zip"/);assert.match(html,/name="street"/);assert.match(html,/name="number"/);assert.match(html,/src="\/assets\/eck15\.js"/);
 assert.match(read("assets/eck15.js"),/m<=3000\?'2,99':m<=6000\?'5,00':'6,50'/);
});
test("Contact and jobs forms keep their external POST, success pages and validation",()=>{
 for(const [page,success] of [["kontakt","kontakt"],["jobs","bewerbung"]]){
  const source=read(page+".html"),forms=matches(source,/<form\b([^>]*)>/g);assert.equal(forms.length,1);assert.match(forms[0],/method="POST"/);assert.match(forms[0],/action="https:\/\/formsubmit\.co\//);
  assert.ok(source.includes('name="_next" value="https://happyeck.de/'+success+'-erfolg.html"'));
 }
 const jobs=read("jobs.html");assert.match(jobs,/id="app-cv"[^>]*accept="[^"]*\.pdf/);assert.match(jobs,/name="Geburtsdatum"/);assert.match(jobs,/10\*1024\*1024/);
});
test("Opening hours respect Berlin and weekend rollover",()=>{
 assert.deepEqual(getOpeningStatus(1,8,29),{kiosk:false,gls:false});assert.deepEqual(getOpeningStatus(1,8,30),{kiosk:true,gls:true});assert.deepEqual(getOpeningStatus(1,23,59),{kiosk:true,gls:true});assert.deepEqual(getOpeningStatus(2,0,0),{kiosk:false,gls:false});
 for(const d of [6,0]){assert.deepEqual(getOpeningStatus(d,0,59),{kiosk:true,gls:false});assert.deepEqual(getOpeningStatus(d,1,0),{kiosk:false,gls:false})}
 assert.deepEqual(getBerlinOpeningStatus(new Date("2026-07-03T22:45:00Z")),{kiosk:true,gls:false});assert.deepEqual(getBerlinOpeningStatus(new Date("2026-12-04T23:45:00Z")),{kiosk:true,gls:false});assert.throws(()=>getOpeningStatus(9,10,0),RangeError);
 for(const [p,ids] of [["index.html",["kiosk-live"]],["oeffnungszeiten.html",["kiosk-live","gls-live"]],["gls.html",["gls-live"]]])for(const id of ids)assert.ok(read(p).includes('id="'+id+'"'));
});
test("Seasonal banner and offer expire at Berlin midnight; animation respects motion preference",()=>{
 const js=read("assets/edition27.js");assert.ok(js.includes("2027-01-01T00:00:00+01:00"));assert.ok(js.includes("2027-01-02T00:00:00+01:00"));assert.match(html,/class="comet27" hidden/);assert.match(html,/prefers-reduced-motion/);assert.match(html,/he2027intro/);
});
test("Gallery contains actual existing kiosk photos and a native dialog",()=>{
 const gallery=html.match(/<section id="galerie"[\s\S]*?<\/section>/)?.[0];assert.ok(gallery);assert.match(gallery,/id="viewer29"/);assert.match(gallery,/happy-eck-real-kiosk\.jpg/);assert.doesNotMatch(gallery,/galerie-[^"]+\.svg/);assert.ok((gallery.match(/<a href=/g)||[]).length>=4);
});
test("Archived catalogue data and voucher directory remain intact",()=>{
 const products=JSON.parse(read("assets/products.json")).items;assert.equal(products.filter(x=>x.group==="Vapes").length,0);assert.ok(products.some(x=>x.name==="Red Bull Original 0,25 l"&&x.price===3));
 const credit=read("guthaben.html");assert.match(credit,/id="results"/);assert.match(credit,/id="filters"/);assert.doesNotMatch(credit,/"n":"Test Karte"/);
});
test("Confirmation pages remain noindex and admin login security is unchanged",()=>{
 for(const page of ["kontakt-erfolg.html","bewerbung-erfolg.html"])assert.match(read(page),/name="robots" content="noindex,follow"/);
 const admin=read("admin/index.html");for(const item of ['Content-Security-Policy','id="login-form"','id="dashboard-view"','src="./visits.js?v=5"','name="robots" content="noindex,nofollow,noarchive"'])assert.ok(admin.includes(item),item);
 assert.match(read("live-orders.html"),/src="\/assets\/eck-shop\.js\?v=24"/);
});