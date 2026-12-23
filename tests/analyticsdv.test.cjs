const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const root=__dirname+'/../js/';
function setup(enabled,extended=false,path='/',origin='https://signed365.com',frame=false,extra=false,status=204,labelOverride=null, badId=null, hugeKey=false, options={}){
 const requests=[], captured=[], hooks={}, wh={}, local=options.local || new Map(), session=options.session || new Map();
 const storage=m=>({getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)});
 const win={crypto,fetch:true,__signed365ClarityLoaded:true,clarity(){},addEventListener:(k,v)=>wh[k]=v};
 win.self=win;win.top=frame?{}:win;
 const ctx={window:win,crypto,URL,URLSearchParams,Date:options.clock ? {now:()=>options.clock.now} : Date,TextEncoder,location:{origin,pathname:path,search:options.search || ""},innerWidth:1366,
 document:{addEventListener:(k,v)=>hooks[k]=v,removeEventListener:k=>delete hooks[k]},
 localStorage:storage(local),sessionStorage:storage(session),fetch:async(u,r)=>{requests.push(r);captured.push(JSON.parse(r.body));return {ok:status>=200&&status<300,status};}};
 vm.createContext(ctx);
 for(const f of ['analyticsdv-config.js','analyticsdv.js','cookies-config.js']){
 let code=fs.readFileSync(root+f,'utf8');
 if(f==='analyticsdv-config.js' && enabled!==null) code=code.replace(/transportEnabled: (?:true|false)/,'transportEnabled: '+enabled).replace(/extendedEnabled: (?:true|false)/,'extendedEnabled: '+extended).replace(/extraViewsEnabled: (?:true|false)/,'extraViewsEnabled: '+extra);
 if(f==='analyticsdv-config.js' && hugeKey) code=code.replace(/const key = '[^']+'/,'const key = '+JSON.stringify('a'.repeat(2050)));
 if(f==='analyticsdv-config.js' && labelOverride!==null) code=code.replace('"/": "inicio"','"/": '+JSON.stringify(labelOverride));
 vm.runInContext(code,ctx);
 }
 const consent=analytics=>win.SIGNED365_COOKIES_CONFIG.onConsent({analytics});
 const elements=new Map();
 const click=(href,id=href,resource=null)=>{if(!elements.has(id))elements.set(id,{href,dataset:{dvId:badId || (id==='b'?'el_002':'el_001'),dvSection:'contenido'},matches:s=>s==='a[href]',closest:s=>s.startsWith('[data-dv-resource-id]')?resource:null,hasAttribute:()=>false});hooks.click?.({isTrusted:true,target:{closest:()=>elements.get(id)}});};
 const faq=(open=false)=>{const detail={open,dataset:{dvResourceId:'faq_0008',dvResourceType:'faq'}};const el={dataset:{dvId:'el_282',dvSection:'contenido'},matches:s=>s==='summary',closest:s=>s.startsWith('details')||s.startsWith('[data-dv-resource-id]')?detail:null};hooks.click?.({isTrusted:true,target:{closest:()=>el}});};
 const resourceEvent=(kind, rid, action, id='el_301')=>{
 const resource={dataset:{dvResourceId:rid,dvResourceType:kind}};
 const control={dataset:{dvId:id,dvSection:'contenido'},matches:s=>action==='compartir_recurso'?s==='.resource-share button, .resource-whatsapp':s==='.video-play-button',closest:s=>s.startsWith('[data-dv-resource-id]')?resource:null};
 if(action==='reproduccion_video') hooks.playing?.({target:{tagName:'VIDEO',closest:s=>s==='.video-player'?{querySelector:()=>control}:null}});
 else hooks.click?.({isTrusted:true,target:{closest:()=>control}});
 };
 return {captured,requests,hooks,wh,local,session,consent,click,faq,resourceEvent};
}
let x=setup(false);x.consent(true);assert.equal(x.captured.length,0);assert.equal(x.local.size,0);
x=setup(true);x.consent(false);assert.equal(x.captured.length,0);x.consent(true);x.consent(true);
assert.equal(x.captured.length,1);x.click('https://wa.me/123?text=secret');x.click('https://wa.me/123?text=secret');
assert.equal(x.captured.length,2);assert.equal(x.captured[1].label,'whatsapp');assert.equal(x.captured[0].session,x.captured[1].session);
assert.equal(Object.keys(x.captured[1]).length,8);assert(!JSON.stringify(x.captured).includes('secret'));
x.click('https://signed365.com/#planes');assert.equal(x.captured.at(-1).label,'ver_planes');
x.consent(false);assert.equal(x.local.size,0);assert.equal(x.session.size,0);assert(!x.hooks.click);
x.consent(true);x.wh.storage({key:'signed365_cookie_consent',newValue:null});assert(!x.hooks.click);
x=setup(true,false,'/manualsig365/fase-1.html');x.consent(true);assert.equal(x.captured.length,0);
x=setup(true,true,'/manualsig365/fase-1.html','https://signed365.com',false,true);x.consent(true);assert.equal(x.captured[0].label,'manual-fase-1');
x=setup(true,false,'/','https://www.signed365.com');x.consent(true);assert.equal(x.captured.length,0);
x=setup(true,false,'/','https://signed365.com',true);x.consent(true);assert.equal(x.captured.length,0);
console.log('OK: bloqueo, consentimiento, deduplicación, privacidad, sesión, revocación, manual y dominio/iframe. Sin tráfico externo.');

x=setup(true,true);x.consent(true);x.click('https://wa.me/123','a');x.click('https://wa.me/123','b');x.click('https://wa.me/123','b');assert.equal(x.captured.length,3);assert.equal(x.captured[2].label,'whatsapp');
assert.equal(x.requests[0].headers['Content-Type'],'text/plain;charset=UTF-8');
assert.equal(x.requests[0].credentials,'omit');assert.equal(x.requests[0].referrerPolicy,'no-referrer');assert.equal(x.requests[0].keepalive,true);
assert.notEqual(x.captured[1].event,x.captured[2].event);
for(const n of [64,65]){x=setup(true,false,'/','https://signed365.com',false,false,204,'a'.repeat(n));x.consent(true);assert.equal(x.captured.length,n===64?1:0);}
x=setup(true,true,'/pginter/como-firmar-un-contrato-entre-varias-personas.html');x.consent(true);x.click('https://wa.me/123');assert.equal(x.captured.at(-1).label,'whatsapp');
x=setup(true,true,'/manualsig365/');x.consent(true);x.click('https://wa.me/123');assert.equal(x.captured.length,0);
x=setup(true,false,'/manualsig365/','https://signed365.com',false,true);x.consent(true);assert.equal(x.captured[0].label,'manual-inicio');
(async()=>{for(const status of [204,400,403,413]){let x=setup(true,false,'/','https://signed365.com',false,false,status);x.consent(true);await new Promise(r=>setImmediate(r));assert.equal(x.requests.length,1);x.consent(false);x.click('https://wa.me/123');assert.equal(x.requests.length,1);}console.log('OK: límites 64/65, botones distintos, rutas largas, banderas independientes y HTTP 204/400/403/413 sin reintentos.');})().catch(e=>{console.error(e);process.exitCode=1;});

x=setup(true,true);x.consent(true);assert.equal(x.captured[0].page,'inicio');assert.equal(x.captured[0].action,'vista');
x.click('https://wa.me/123','a');x.click('https://wa.me/123','b');
assert.equal(x.captured[1].element_id,'el_001');assert.equal(x.captured[2].element_id,'el_002');
assert.equal(x.captured[1].category,'comercial');assert.equal(x.captured[1].section,'contenido');
x.click('https://signed365.com/pginter/recursos.html');assert.equal(x.captured.at(-1).action,'abrir_pagina');assert.equal(x.captured.at(-1).page,'inicio');
x=setup(true,true,'/pginter/como-firmar-un-contrato-entre-varias-personas.html');x.consent(true);assert.equal(x.captured[0].page,'como-firmar-un-contrato-entre-varias-personas');
x=setup(false,true);x.consent(true);assert.equal(x.requests.length,0);
console.log('OK: contrato ampliado, catálogo de acciones, origen, IDs y transporte apagado.');

x=setup(true,true,'/','https://signed365.com',false,false,204,null,'el_100000');x.consent(true);x.click('https://wa.me/123');assert.equal(x.requests.length,1);
x=setup(true,false,'/','https://signed365.com',false,false,204,null,null,true);x.consent(true);assert.equal(x.requests.length,0);
console.log('OK: catálogo inválido y límite de bytes.');

x=setup(true,true,'/pginter/faq.html');x.consent(true);
x.faq();assert.equal(x.captured.at(-1).label,'abrir_faq');assert.equal(x.captured.at(-1).action,'abrir_faq');assert.equal(x.captured.at(-1).category,'faq');assert.equal(x.captured.at(-1).element_id,'el_282');
const count=x.captured.length;x.faq(true);assert.equal(x.captured.length,count);
x.click('https://signed365.com/pginter/faq.html');assert.equal(x.captured.at(-1).label,'abrir_faq');assert.equal(x.captured.at(-1).action,'abrir_pagina');assert.equal(x.captured.at(-1).category,'navegacion');
console.log('OK: regresión FAQ, apertura individual, cierre excluido y navegación.');

assert.equal(x.captured.at(-2).resource_id,'faq_0008');
assert.equal(x.captured.at(-2).resource_type,'faq');
assert.equal(Object.keys(x.captured.at(-2)).length,15);
assert.equal(x.captured.at(-1).resource_id,undefined);
for(const id of ['el_001','el_301','el_99999','el_100000','el_000']){
 const y=setup(true,true,'/','https://signed365.com',false,false,204,null,id);
 y.consent(true);y.click('https://wa.me/123');
 assert.equal(y.captured.length,['el_100000','el_000'].includes(id)?1:2);
}
console.log('OK: V3.4, par de recurso FAQ, navegación sin recurso y límites de controles.');

let y=setup(true,true);y.consent(true);
for(const action of ['intento_video','reproduccion_video','compartir_recurso']) y.resourceEvent('tutorial','tutorial_0003',action);
assert.equal(y.captured.length,4);
assert(y.captured.slice(1).every(e=>e.resource_id==='tutorial_0003'&&e.resource_type==='tutorial'));
y.resourceEvent('invalid','tutorial_0003','compartir_recurso');assert.equal(y.captured.length,4);
y.resourceEvent('video',undefined,'intento_video');assert.equal(y.captured.length,4);
y.consent(false);y.resourceEvent('tutorial','tutorial_0003','compartir_recurso');assert.equal(y.captured.length,4);
console.log('OK: recurso común en intento, reproducción y compartir; par inválido y revocación.');

// Verificar configuración entregada sin sustituir banderas.
const actual=setup(null); actual.consent(false); assert.equal(actual.requests.length,0); actual.consent(true); const enabledActual=/transportEnabled: true/.test(fs.readFileSync(root+'analyticsdv-config.js','utf8')); assert.equal(actual.requests.length,enabledActual?1:0); if(enabledActual){assert.equal(actual.captured[0].page,'inicio'); actual.resourceEvent('tutorial','tutorial_0003','compartir_recurso'); assert.equal(actual.captured.at(-1).resource_id,'tutorial_0003'); const manual=setup(null,false,'/manualsig365/'); manual.consent(true); assert.equal(manual.captured[0].page,'manual-inicio');} actual.consent(false); assert.equal(actual.local.size,0); console.log('OK: configuración entregada sin sustitución de banderas.');

// V10-4.6: regresión de los contenedores reales de compartir.
for (const [page, ids] of [['como-firmar-un-pdf',['el_152','el_155']],['como-firmar-un-contrato-entre-varias-personas',['el_133','el_135']],['como-hacer-una-factura-electronica',['el_170','el_172']]]) {
 const z=setup(true,true,'/pginter/'+page+'.html'); z.consent(true);
 for(const id of ids){const el={href:'https://wa.me/?text=privado',dataset:{dvId:id,dvSection:'contenido'},matches:s=>s==='a[href]',closest:s=>s==='.resource-share, .article-share, .v8-2-blog-share'?{}:null};
 z.hooks.click({isTrusted:true,target:{closest:()=>el}}); const e=z.captured.at(-1); assert.equal(e.action,'compartir_recurso');assert.equal(e.category,'recurso');assert.equal(e.element_id,id);assert(!JSON.stringify(e).includes('privado'));}
 z.click('https://wa.me/123');assert.equal(z.captured.at(-1).action,'whatsapp');
}
for(const container of ['.resource-share','.article-share','.v8-2-blog-share']){
 const z=setup(true,true);z.consent(true);const el={dataset:{dvId:'el_301',dvSection:'contenido'},matches:s=>s==='button',closest:s=>s.split(', ').includes(container)?{}:null};z.hooks.click({isTrusted:true,target:{closest:()=>el}});assert.equal(z.captured.at(-1).action,'compartir_recurso');}
console.log('OK: seis controles WhatsApp de artículos, contacto comercial y botones de compartir/copiar.');

// V10-4.7: atribución con reloj y almacenamiento compartidos entre documentos.
const C='11111111-1111-1111-1111-111111111111', D='22222222-2222-2222-2222-222222222222';
const R='33333333-3333-3333-3333-333333333333', S='44444444-4444-4444-4444-444444444444';
const clock={now:1700000000000};
let local=new Map(), session=new Map();
function arrival(search='', path='/') {
 return setup(null,false,path,'https://signed365.com',false,false,204,null,null,false,{search,clock,local,session});
}
function reset(){local=new Map();session=new Map();}
function enter(search='',path='/'){const z=arrival(search,path);z.consent(true);return z;}
let z=enter();assert.equal(z.captured[0].campaign_id,undefined);assert.equal(z.captured[0].external_ref,undefined);
z=enter('?dv_campaign='+C);assert.equal(z.captured[0].campaign_id,C);
z=enter('?dv_ref='+R);assert.equal(z.captured[0].campaign_id,undefined);assert.equal(z.captured[0].external_ref,R);
const old=z.captured[0].session;
z=enter('?dv_campaign='+C+'&dv_ref='+R+'&utm_source=PRIVATE&email=PRIVATE');
assert.notEqual(z.captured[0].session,old);
z.resourceEvent('tutorial','tutorial_0003','compartir_recurso');
assert.equal(Object.keys(z.captured.at(-1)).length,17);
assert.equal(z.captured.at(-1).campaign_id,C);assert.equal(z.captured.at(-1).external_ref,R);
assert(!JSON.stringify(z.captured).includes('PRIVATE'));
const sid=z.captured[0].session;
clock.now+=600000;z=enter('','/pginter/recursos.html');assert.equal(z.captured[0].session,sid);
assert.equal(z.captured[0].campaign_id,C);assert.equal(z.captured[0].external_ref,R);
clock.now+=600000;z=enter('?dv_ref='+R+'&dv_campaign='+C);assert.equal(z.captured[0].session,sid);
clock.now+=600000;z=enter('?dv_ref='+R+'&dv_campaign='+C);
assert.equal(z.captured[0].external_ref,undefined);assert.equal(z.captured[0].campaign_id,C);
clock.now+=1800000;z.click('https://wa.me/123');assert.equal(z.captured.at(-1).campaign_id,undefined);assert.notEqual(z.captured.at(-1).session,sid);
reset();z=enter('?dv_campaign='+C+'&dv_ref='+R);let previous=z.captured[0].session;
z=enter('?dv_campaign='+D);assert.notEqual(z.captured[0].session,previous);assert.equal(z.captured[0].external_ref,undefined);
previous=z.captured[0].session;z=enter('?dv_ref='+S);assert.notEqual(z.captured[0].session,previous);assert.equal(z.captured[0].campaign_id,undefined);
reset();z=enter('?dv_campaign=INVALID&dv_ref='+R.toUpperCase().replace('3','A'));assert.equal(z.captured[0].campaign_id,undefined);assert.equal(z.captured[0].external_ref,undefined);
reset();z=arrival('?dv_campaign='+C+'&dv_ref='+R);z.consent(false);assert.equal(z.requests.length,0);assert.equal(session.size,0);z.consent(true);assert.equal(z.captured[0].external_ref,R);z.consent(false);assert.equal(session.size,0);
reset();z=enter('?dv_campaign='+C+'&dv_campaign='+D);assert.equal(z.captured[0].campaign_id,undefined);
console.log('OK: atribución, 17 campos, cambios de sesión, persistencia, caducidad independiente, privacidad y consentimiento.');

const err=setup(null,false,'/404.html');err.consent(false);assert.equal(err.captured.length,0);err.consent(true);assert.equal(err.captured[0].page,'error-404');err.click('https://signed365.com/');assert.equal(err.captured.at(-1).action,'abrir_pagina');err.consent(false);assert.equal(err.session.size,0);console.log('OK: 404, consentimiento, navegacion y revocacion.');
