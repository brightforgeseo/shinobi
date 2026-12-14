// Prints the list of public pages and checks every loader agrees with the navigation data.
import './ts-hooks.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const {publicRoutes}=await import('../src/lib/public-routes.ts');
const {servicePages}=await import('../src/lib/service-pages.ts');
const {industryPages}=await import('../src/content/industries/index.ts');
const {fieldNotes}=await import('../src/content/notes/index.ts');
const {default:removed}=await import('../netlify/redirect-map.js');
export const expected=['/','/about','/contact','/seo-services','/industries','/development','/cases','/blog',...[[servicePages,'seo-services'],[industryPages,'industries'],[fieldNotes,'blog']].flatMap(([items,hub])=>items.map(i=>`/${hub}/${i.slug}`))].sort();
assert.deepEqual([...publicRoutes].sort(),expected);
assert.equal(new Set(publicRoutes).size,publicRoutes.length);
export const inventory={count:expected.length,paths:expected,utilities:['/login'],redirects:removed,server_routes:['/api/auth/*','/robots.txt','/sitemap.xml']};
if(import.meta.url===`file://${process.argv[1]}`){
 if(process.argv[2]) fs.writeFileSync(process.argv[2],JSON.stringify(inventory,null,2));
 console.log(JSON.stringify(inventory,null,2));
}
