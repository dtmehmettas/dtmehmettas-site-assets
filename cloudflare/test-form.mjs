import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const s=readFileSync('form.mjs','utf8').replace('import { EmailMessage } from "cloudflare:email";','class EmailMessage {constructor(a,b,m){this.m=m}}');
const {default:app}=await import("data:text/javascript;base64,"+Buffer.from(s).toString('base64'));
const origin='https://dtmehmettas.com.tr',endpoint=origin+'/Index/Contact';
const cases=[['ok',{},true,true],['no notice',{kvkk:''},false,false],['no phone',{phone:''},false,false],['no name',{fullname:''},false,false],['mail error',{},true,false]];
for(const lang of ['','en/','de/','fr/','ru/','ar/','fa/','pl/','bg/']){
 for(const [id,extra,send,ok] of cases){
 let calls=0;
 const referer=origin+'/'+lang+'iletisim/';
 const req=new Request(endpoint,{method:'POST',headers:{origin,referer},body:new URLSearchParams({fullname:'TEST',phone:'0000000000',kvkk:'1',...extra})});
 const response=await app.fetch(req,{FORM_FROM:'form@example.invalid',FORM_TO:'inbox@example.invalid',MAIL_DTMEHMETTAS:{async send(mail){calls++;assert.ok(mail.m.length>100);if(id==='mail error')throw new Error('simulated')}}});
 assert.equal(response.status,303);assert.equal(response.headers.get('location'),referer+(ok?'?gonderildi=1':'?hata=1'));assert.equal(calls,Number(send))
 }}
console.log('45/45 form tests passed, no network');
