import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {join,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {getOpeningStatus,getBerlinOpeningStatus} from "../assets/opening-hours.mjs";

const root=join(dirname(fileURLToPath(import.meta.url)),"..");
const read=(path)=>readFileSync(join(root,path),"utf8");
const html=read("index.html");
const pages=["index.html","bestellen.html","guthaben.html","gls.html","kontakt.html",
  "kontakt-erfolg.html","jobs.html","bewerbung-erfolg.html","oeffnungszeiten.html","anfahrt/index.html"];
const matchAll=(text,regex)=>[...text.matchAll(regex)].map(m=>m[1]);

test("Homepage includes essential information, sections and subpage links",()=>{
  for(const item of ["Dein Kiosk.","Dein Eck.","Caldenhofer Weg 207","59063 Hamm","0176 61020308","happyeck10@gmail.com"]){
    assert.ok(html.includes(item),item);
  }
  for(const id of ["main","ueber-uns","sortiment","services","bewertungen","anfahrt"]){
    assert.ok(html.includes(`id="${id}"`),`Missing #${id}`);
  }
  for(const page of ["gls","guthaben","bestellen","oeffnungszeiten","jobs","kontakt"]){
    assert.ok(html.includes(`href="${page}.html"`),`Missing link to ${page}`);
  }
  assert.match(html,/href="\/anfahrt\/" id="open-directions"/);
  assert.match(html,/href="tel:\+4917661020308" style="color:#000!important;background:#f4d9a3!important"/);
});

test("Internal pages, anchors and resources resolve",()=>{
  const site="https://happyeck.de";
  for(const page of pages){
    const source=read(page);
    const ids=matchAll(source,/\bid="([^"]+)"/g);
    assert.equal(ids.length,new Set(ids).size,`${page} has duplicate IDs`);
    for(const value of matchAll(source,/\b(?:src|href|poster)="([^"]+)"/g)){
      const url=new URL(value,`${site}/${page}`);
      if(url.origin!==site)continue;
      let path=decodeURIComponent(url.pathname.slice(1));
      if(!path||path.endsWith("/"))path+="index.html";
      assert.ok(existsSync(join(root,path)),`${page} links to missing resource ${value}`);
      if(url.hash&&path.endsWith(".html")){
        const id=decodeURIComponent(url.hash.slice(1));
        assert.ok(matchAll(read(path),/\bid="([^"]+)"/g).includes(id),`${page} has a broken link to ${value}`);
      }
    }
  }
});

test("The contact and job forms point to their respective success pages",()=>{
  for(const [page,success] of [["kontakt","kontakt"],["jobs","bewerbung"]]){
    const source=read(page+".html");
    const forms=matchAll(source,/<form\b([^>]*)>/g);
    assert.equal(forms.length,1);
    assert.match(forms[0],/method="POST"/);
    assert.match(forms[0],/action="https:\/\/formsubmit\.co\//);
    assert.ok(source.includes(`name="_next" value="https://happyeck.de/${success}-erfolg.html"`));
  }
  const jobs=read("jobs.html");
  assert.match(jobs,/id="app-cv"[^>]*accept="[^"]*\.pdf/);
  assert.match(jobs,/name="Geburtsdatum"/);
});

test("Links opening a new tab are protected",()=>{
  for(const page of pages){
    for(const match of read(page).matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)){
      assert.match(match[0],/rel="[^"]*noopener/,`${page}: missing noopener: ${match[0].slice(0,140)}`);
    }
  }
});

test("Homepage hero shows the real storefront and four customer actions",()=>{
  const hero=html.match(/<section class="hero kiosk-hero"[\s\S]*?<\/section>/)?.[0];
  assert.ok(hero);
  assert.match(hero,/src="assets\/happy-eck-real-kiosk\.jpg"/);
  assert.match(hero,/href="assets\/happy-eck-real-kiosk\.jpg"/);

  for(const path of ["bestellen.html","/anfahrt/","oeffnungszeiten.html","gls.html"]){
    assert.ok(hero.includes(`href="${path}"`),path);
  }
});

test("Hours: weekday opens 08:30 and closes at midnight",()=>{
  assert.deepEqual(getOpeningStatus(1,8,29),{kiosk:false,gls:false});
  assert.deepEqual(getOpeningStatus(1,8,30),{kiosk:true,gls:true});
  assert.deepEqual(getOpeningStatus(1,23,59),{kiosk:true,gls:true});
  assert.deepEqual(getOpeningStatus(2,0,0),{kiosk:false,gls:false});
});
test("Hours: both weekend overnight intervals close precisely at 01:00",()=>{
  for(const day of [6,0]){
    assert.deepEqual(getOpeningStatus(day,0,0),{kiosk:true,gls:false});
    assert.deepEqual(getOpeningStatus(day,0,59),{kiosk:true,gls:false});
    assert.deepEqual(getOpeningStatus(day,1,0),{kiosk:false,gls:false});
  }
  assert.deepEqual(getOpeningStatus(5,0,45),{kiosk:false,gls:false});
});
test("Europe/Berlin timezone works in both summer and winter",()=>{
  assert.deepEqual(getBerlinOpeningStatus(new Date("2026-07-03T22:45:00Z")),{kiosk:true,gls:false});
  assert.deepEqual(getBerlinOpeningStatus(new Date("2026-12-04T23:45:00Z")),{kiosk:true,gls:false});
});
test("Invalid hours are rejected",()=>{
  assert.throws(()=>getOpeningStatus(9,10,0),RangeError);
  assert.throws(()=>getOpeningStatus(1,24,0),RangeError);
});
test("External design files are populated",()=>{
  for(const path of ["assets/home-shop.css"]){
    assert.ok(read(path).length>1000,path);
  }
});

test("Archived catalog data is well-formed and excludes vape entries",()=>{
  const products=JSON.parse(readFileSync(join(root,"assets/products.json"),"utf8")).items;
  assert.equal(products.length,414);
  assert.equal(products.filter(item=>item.group==="Vapes").length,0);
  assert.ok(products.some(item=>item.name==="Red Bull Original 0,25 l"&&item.price===3));
  assert.ok(products.some(item=>item.name==="Pringles Original"&&item.price===4));
  assert.equal(new Set(products.map(item=>item.group+"|"+item.name+"|"+item.price)).size,products.length);
});

test("Homepage gallery contains eight viewable images clearly labeled as illustrations",()=>{
  const gallery=html.match(/<section class="section shop-gallery"[\s\S]*?<\/section>/)?.[0];
  assert.ok(gallery);
  assert.equal((gallery.match(/class="gallery-zoom"/g)||[]).length,8);
  assert.match(gallery,/Illustrationen und keine Originalfotos/);
});

test("Homepage hours match the published kiosk hours, not the GLS hours",()=>{
  const details=read("oeffnungszeiten.html").match(/<h2>Happy Eck Kiosk<\/h2>\s*(<dl>.*?<\/dl>)/)?.[1];
  const summary=html.match(/<aside class="kiosk-hours"[\s\S]*?(<dl>.*?<\/dl>)/)?.[1];
  assert.ok(details);
  assert.equal(summary,details);
});

test("Every customer page uses the shared shop palette",()=>{
  for(const page of pages){
    const source=read(page);
    assert.match(source,/href="\/assets\/shop-colors\.css"/,page);
    assert.doesNotMatch(source,/winter-nights-2026\.css/,page);
    if(page!=="index.html")assert.match(source,/href="\/assets\/shop-subpages\.css"/,page);
  }
});

test("Main subpages expose a consistent accessible menu",()=>{
  for(const page of ["bestellen.html","guthaben.html","gls.html","kontakt.html","jobs.html","oeffnungszeiten.html"]){
    const source=read(page);
    assert.match(source,/aria-controls="shop-main-nav"/,page);
    assert.ok(source.includes(`href="/${page}" aria-current="page"`),page);
    assert.match(source,/src="\/assets\/shop-navigation\.js"/,page);
  }
});


test("Public opening status hooks exist on home, hours and GLS pages",()=>{
  for(const [page,statusIds] of [
    ["index.html",["kiosk-live"]],["oeffnungszeiten.html",["kiosk-live","gls-live","dpd-live"]],["gls.html",["gls-live"]]
  ]){
    const source=read(page);
    for(const id of statusIds)assert.ok(source.includes(`id="${id}"`),`${page} missing ${id}`);
    assert.match(source,/type="module" src="assets\/opening-hours\.mjs"/);
  }
  assert.match(read("dpd.html"),/id="dpd-live"/);
  assert.match(read("dpd.html"),/type="module" src="\/assets\/opening-hours\.mjs"/);
});
test("GLS schedule is consistent with the published opening hours",()=>{
  const gls=read("gls.html");
  assert.doesNotMatch(gls,/08:00/);
  assert.match(gls,/Jeden Tag/);
  assert.equal((gls.match(/08:30/g)||[]).length,8);
});
test("Admin shortcuts are available after logging in",()=>{
  const source=read("admin/index.html");
  for(const page of ["index.html","bestellen.html","kontakt.html"])
    assert.ok(source.includes(`href="../${page}"`),`Shortcut ${page}`);
  assert.match(source,/class="admin-shortcuts"/);
});


test("Every public page loads the unified design and progressive UX",()=>{
  for(const page of pages){
    const source=read(page);
    assert.ok(source.includes('href="/assets/site-refresh.css?v=4"'),page+" CSS v4");
    assert.ok(source.includes('src="/assets/site-ux.js?v=1"'),page+" UX script");
    assert.match(source,/href="\/#impressum"/,page+" legal link");
    assert.match(source,/href="\/#datenschutz"/,page+" privacy link");
    assert.ok(source.includes('id="main"')||source.includes('id="bestellwege"'),page+" main target");
  }
  assert.ok(existsSync(join(root,"assets/site-ux.js")));
});

test("Homepage has native accessible FAQ and anchored legal information",()=>{
  assert.match(html,/id="faq"/);
  assert.match(html,/id="he-faq-title"/);
  assert.match(html,/id="impressum"/);
  assert.match(html,/id="datenschutz"/);
  const faq=html.match(/<section class="section he-faq"[\s\S]*?<\/section>/)?.[0];
  assert.ok(faq);
  assert.equal((faq.match(/<details>/g)||[]).length,4);
  for(const url of ["bestellen.html","oeffnungszeiten.html","gls.html","kontakt.html"]){
    assert.ok(faq.includes('href="'+url+'"'),url);
  }
});

test("Order page explains platform-specific checkout and offers legal navigation",()=>{
  const order=read("bestellen.html");
  assert.match(order,/class="he-order-help"/);
  assert.match(order,/id="he-order-help-title"/);
  assert.equal((order.match(/class="he-order-step-number"/g)||[]).length,3);
  assert.match(order,/WhatsApp-Anfragen bestätigen wir erst im Chat/);
});

test("The voucher directory contains no public demo products",()=>{
  const credit=read("guthaben.html");
  const match=credit.match(/const items=(\[[^\n]*\]);/);
  assert.ok(match);
  const items=JSON.parse(match[1]);
  assert.equal(items.length,68);
  assert.ok(!items.some(item=>item.n==="Test Karte"));
  assert.match(credit,/id="results" class="grid"/);
  assert.match(credit,/id="filters" role="group"/);
});

test("Confirmation pages are noindex and accessible",()=>{
  for(const page of ["kontakt-erfolg.html","bewerbung-erfolg.html"]){
    const source=read(page);
    assert.match(source,/name="robots" content="noindex,follow"/);
    assert.match(source,/class="he-confirm-nav"/);
    assert.match(source,/class="he-skip" href="#main"/);
  }
});

test("Opening hours and directions have canonical URLs",()=>{
  for(const page of ["oeffnungszeiten.html","anfahrt/index.html"]){
    const source=read(page);
    const canonical=page==="anfahrt/index.html"?"https://happyeck.de/anfahrt/":"https://happyeck.de/oeffnungszeiten.html";
    assert.ok(source.includes('rel="canonical" href="'+canonical+'"'));
  }
});

test("Mobile menus close on navigation and keep accessible labels",()=>{
  const home=read("assets/home-shop.js");
  const sub=read("assets/shop-navigation.js");
  assert.match(home,/aria-label/);
  assert.match(sub,/aria-label/);
  assert.match(sub,/nav\.addEventListener\('click'/);
  assert.match(home,/addEventListener\('resize'/);
  assert.match(sub,/addEventListener\('resize'/);
});

test("Admin retains secure login and has a skip link",()=>{
  const admin=read("admin/index.html");
  assert.match(admin,/href="#main">Zum Inhalt springen/);
  assert.match(admin,/admin-refresh\.css\?v=4/);
  assert.match(admin,/Content-Security-Policy/);
  assert.match(admin,/id="login-form"/);
  assert.match(admin,/id="dashboard-view"/);
  assert.match(admin,/dashboard\.js\?v=8/);
});

test("The new shared CSS files have balanced declarations",()=>{
  for(const filename of ["assets/site-refresh.css","admin/admin-refresh.css"]){
    const code=read(filename);
    assert.equal((code.match(/{/g)||[]).length,(code.match(/}/g)||[]).length,filename+" braces");
    assert.equal((code.match(/\(/g)||[]).length,(code.match(/\)/g)||[]).length,filename+" parentheses");
  }
});
