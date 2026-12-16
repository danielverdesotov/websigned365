const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const root=__dirname+'/../js/';
function setup(enabled,extended=false,path='/',origin='https://signed365.com',frame=false,extra=false,status=204,labelOverride=null, badId=null, hugeKey=false){
 const requests=[], captured=[], hooks={}, wh={}, local=new Map(), session=new Map();
 const storage=m=>({getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)});
 const win={crypto,fetch:true,__signed365ClarityLoaded:true,clarity(){},addEventListener:(k,v)=>wh[k]=v};
 win.self=win;win.top=frame?{}:win;
 const ctx={window:win,crypto,URL,TextEncoder,location:{origin,pathname:path},innerWidth:1366,
 document:{addEventListener:(k,v)=>hooks[k]=v,removeEventListener:k=>delete hooks[k]},
 localStorage:storage(local),sessionStorage:storage(session),fetch:async(u,r)=>{requests.push(r);captured.push(JSON.parse(r.body));return {ok:status>=200&&status<300,status};}};
 vm.createContext(ctx);
 for(const f of ['analyticsdv-config.js','analyticsdv.js','cookies-config.js']){
 let code=fs.readFileSync(root+f,'utf8');
 if(f==='analyticsdv-config.js') code=code.replace('transportEnabled: false','transportEnabled: '+enabled).replace('extendedEnabled: false','extendedEnabled: '+extended).replace('extraViewsEnabled: false','extraViewsEnabled: '+extra);
 if(f==='analyticsdv-config.js' && hugeKey) code=code.replace(/const key = '[^']+'/,'const key = '+JSON.stringify('a'.repeat(2050)));
 if(f==='analyticsdv-config.js' && labelOverride!==null) code=code.replace('"/": "inicio"','"/": '+JSON.stringify(labelOverride));
 vm.runInContext(code,ctx);
 }
 const consent=analytics=>win.SIGNED365_COOKIES_CONFIG.onConsent({analytics});
 const elements=new Map();
 const click=(href,id=href)=>{if(!elements.has(id))elements.set(id,{href,dataset:{dvId:badId || (id==='b'?'el_002':'el_001'),dvSection:'contenido'},matches:s=>s==='a[href]',closest:()=>null,hasAttribute:()=>false});hooks.click?.({isTrusted:true,target:{closest:()=>elements.get(id)}});};
 const faq=(open=false)=>{const detail={open};const el={dataset:{dvId:'el_282',dvSection:'contenido'},matches:s=>s==='summary',closest:s=>s.startsWith('details')?detail:null};hooks.click?.({isTrusted:true,target:{closest:()=>el}});};
 return {captured,requests,hooks,wh,local,session,consent,click,faq};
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

x=setup(true,true,'/','https://signed365.com',false,false,204,null,'el_301');x.consent(true);x.click('https://wa.me/123');assert.equal(x.requests.length,1);
x=setup(true,false,'/','https://signed365.com',false,false,204,null,null,true);x.consent(true);assert.equal(x.requests.length,0);
console.log('OK: catálogo inválido y límite de bytes.');

x=setup(true,true,'/pginter/faq.html');x.consent(true);
x.faq();assert.equal(x.captured.at(-1).label,'abrir_faq');assert.equal(x.captured.at(-1).action,'abrir_faq');assert.equal(x.captured.at(-1).category,'faq');assert.equal(x.captured.at(-1).element_id,'el_282');
const count=x.captured.length;x.faq(true);assert.equal(x.captured.length,count);
x.click('https://signed365.com/pginter/faq.html');assert.equal(x.captured.at(-1).label,'abrir_faq');assert.equal(x.captured.at(-1).action,'abrir_pagina');assert.equal(x.captured.at(-1).category,'navegacion');
console.log('OK: regresión FAQ, apertura individual, cierre excluido y navegación.');
