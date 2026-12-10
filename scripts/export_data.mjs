import {writeFile} from 'node:fs/promises';
const lang=process.argv.includes('--lang=en')?'en':'vi';
globalThis.localStorage={getItem:key=>key==='mathbridge-language'?lang:null};
const {lessons,resources}=await import('../data.mjs');
await writeFile(new URL(lang==='en'?'./content-en.json':'./content.json',import.meta.url),JSON.stringify({lessons,resources},null,2));
console.log('Exported '+lang+' content.');
