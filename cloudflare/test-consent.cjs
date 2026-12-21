const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert');
(async()=>{
const {consent}=await import('data:text/javascript;base64,'+Buffer.from(fs.readFileSync('pages-fixes.mjs','utf8')+'\nexport {consent}').toString('base64'));
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']});
try{
const page=await b.newPage();let n=0;
const base='https://dtmehmettas.com.tr/';
const html=consent(fs.readFileSync('public-snapshot/index.html','utf8'),'tr','/');
await page.route('**/*',r=>{if(r.request().url()===base)return r.fulfill({contentType:'text/html',body:html});if(r.request().url().includes('googletagmanager.com'))n++;return r.abort()});
await page.goto(base);assert.equal(n,0);
const click=async id=>page.locator('#dt-'+id).evaluate(x=>x.click());
await click('cookie-reject');await page.reload();assert.equal(n,0);
await click('privacy-options');assert(await page.locator('#dt-cookie-banner').isVisible());
await click('cookie-accept');await page.waitForTimeout(350);assert.equal(n,1);
await page.reload();assert.equal(n,2);await click('privacy-options');await click('cookie-reject');await page.waitForTimeout(550);assert.equal(n,2);
console.log('consent OK')
}finally{await b.close()}
})()
