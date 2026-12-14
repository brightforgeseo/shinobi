// Lets node import the app's TypeScript modules directly: "@/..." aliases,
// extensionless relative imports and asset imports.
import { registerHooks } from 'node:module';
import fs from 'node:fs';
registerHooks({resolve(specifier,context,next){
 if(specifier.startsWith('@/assets/')) return next('data:text/javascript,export default '+JSON.stringify(specifier),context);
 if(specifier.startsWith('@/')) specifier=new URL('../src/'+specifier.slice(2),import.meta.url).href;
 if((specifier.startsWith('.')||specifier.startsWith('file:')) && context.parentURL && !/\.[a-z]+$/.test(specifier)){const u=new URL(specifier+'.ts',context.parentURL);if(fs.existsSync(u)) return next(u.href,context);}
 return next(specifier,context);
}});
