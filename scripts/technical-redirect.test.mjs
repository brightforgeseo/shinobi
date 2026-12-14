import test from 'node:test';
import assert from 'node:assert/strict';
test('canonical edge redirects preserve path/query and bypass auth/non-GET',async()=>{
 const {default:canonical} = await import('../netlify/edge-functions/canonical.js');
 const next=()=>new Response('next');
 for(const host of ['https://shinobiseo.netlify.app','https://www.shinobiseo.com','http://shinobiseo.com','https://shinobiseo.com']){
 const r=await canonical(new Request(host+'/blog/portfolio-rendering-checks/?utm_source=a%2Fb&x=1'),{next});
 assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://shinobiseo.com/blog/portfolio-rendering-checks?utm_source=a%2Fb&x=1');
 }
 for(const path of ['/api/auth/get-session','/auth/popup','/__grok/manifest.webmanifest','/login']) assert.equal(await (await canonical(new Request('https://shinobiseo.netlify.app'+path),{next})).text(),'next');
 assert.equal(await (await canonical(new Request('https://shinobiseo.netlify.app/contact',{method:'POST'}),{next})).text(),'next');
 assert.equal(await (await canonical(new Request('http://localhost:8080/about/'),{next})).text(),'next');
 assert.equal(await (await canonical(new Request('https://shinobiseo.com/about?x=1'),{next})).text(),'next');
});
test('a removed URL reaches its replacement in one hop from any host',async()=>{
 const {default:canonical} = await import('../netlify/edge-functions/canonical.js');
 const {default:removed} = await import('../netlify/redirect-map.js');
 const next=()=>new Response('next');
 for(const [from,to] of Object.entries(removed)){
  for(const host of ['https://shinobiseo.com','https://www.shinobiseo.com','https://shinobiseo.netlify.app']){
   const r=await canonical(new Request(host+from+'/?a=1'),{next});
   assert.equal(r.status,301,host+from);assert.equal(r.headers.get('location'),'https://shinobiseo.com'+to+'?a=1');
  }
  const preview=await canonical(new Request('https://deploy-preview-1--shinobiseo.netlify.app'+from),{next});
  assert.equal(preview.status,301);assert.equal(preview.headers.get('location'),'https://deploy-preview-1--shinobiseo.netlify.app'+to);
 }
});
