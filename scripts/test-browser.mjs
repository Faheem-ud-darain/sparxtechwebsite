import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const server = spawn('npm', ['run','preview','--','--host','127.0.0.1','--port','4173','--strictPort'], {stdio:'inherit'});
let browser;
try {
  const origin = 'http://127.0.0.1:4173';
  for(let i=0;i<100;i++){try{if((await fetch(origin)).ok)break}catch{} await new Promise(r=>setTimeout(r,200));}
  browser = await chromium.launch({headless:true,args:['--enable-unsafe-swiftshader']});
  const sitemap=readFileSync('dist/sitemap.xml','utf8');
  const paths=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname);
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.addInitScript(()=>localStorage.setItem("cookie-consent","declined"));
  let errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  for(const path of paths){
    errors=[];
    const response=await page.goto(origin+path,{waitUntil:'domcontentloaded'});
    assert.equal(response?.status(),200,path);
    await page.locator('h1').first().waitFor({state:'attached',timeout:20000});
    // Wait for the app's route metadata effect rather than checking the static shell alone.
    await page.waitForFunction(()=>document.querySelector('meta[data-sparx-seo][name="description"]')?.getAttribute('data-sparx-seo')==='',{},{timeout:20000});
    assert.equal(await page.locator('h1').count(),1,path);
    assert.equal(await page.locator('link[rel="canonical"]').count(),1,path);
    assert.equal(errors.length,0,path+': '+errors.join('; '));
  }
  const serviceRoute = paths.find(p=>p.startsWith('/services/'));
  await page.goto(origin+serviceRoute);
  const faq=page.getByRole('button',{name:'How is the project priced?'});
  await faq.waitFor();
  await faq.click();
  assert.equal(await faq.getAttribute('aria-expanded'),'true');
  await faq.click();
  assert.equal(await faq.getAttribute('aria-expanded'),'false');
  await page.goto(origin+'/blog');
  const search=page.getByPlaceholder('Search articles...').first();
  await search.waitFor();
  await search.fill('Pakistan Bank Cyberattack');
  await page.getByRole('link',{name:/Pakistan Bank Cyberattack Fears/i}).first().waitFor();
  await page.goto(origin+'/');
  await page.locator('#contact-name').waitFor({state:'attached'});
  assert.equal(await page.locator('#contact-name').getAttribute('required'),'');
  assert.equal(await page.locator('#contact-email').getAttribute('type'),'email');
  assert.equal(await page.locator('label[for="contact-message"]').count(),1);
  console.log('FAQ, blog search, and contact form semantics passed');
  await page.setViewportSize({width:390,height:844});
  for(const path of ['/', '/services','/portfolio','/blog','/about','/team']){
    await page.goto(origin+path);
    await page.locator('h1').first().waitFor({state:'attached'});
    assert(await page.locator('h1').first().isVisible(),path+' mobile H1');
  }
  console.log('Browser route checks passed:', paths.length, 'plus 6 mobile routes');
} finally {await browser?.close();server.kill();}
