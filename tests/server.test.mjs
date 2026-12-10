import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {resources} from '../data.mjs';
for (const prefix of ['', '/mathbridge-ai']) {
 test(`serves complete static app at ${prefix||'/'} with correct MIME types`,async()=>{
  const port=prefix?4189:4188;
  const child=spawn(process.execPath,['server.mjs'],{cwd:new URL('../',import.meta.url),env:{...process.env,PORT:String(port),BASE_PATH:prefix},stdio:['ignore','pipe','pipe']});
  try{
   await once(child.stdout,'data');
   const base=`http://localhost:${port}${prefix}/`;
   for(const file of ['','index.html','styles.css','app.mjs','data.mjs','engine.mjs','i18n.mjs','assets/fonts/nunito-400.woff','assets/fonts/nunito-700.woff','sw.js','assets/icon.svg','assets/landscape.svg','manifest.webmanifest',...resources.flatMap(r=>[`resources/${r.id}.pdf`,`resources/${r.id}.docx`,`resources/en/${r.id}.pdf`,`resources/en/${r.id}.docx`])]){
    const r=await fetch(base+file);assert.equal(r.status,200,file);assert.ok(Number(r.headers.get('content-length'))>=0);
    if(file.endsWith('.mjs'))assert.match(r.headers.get('content-type'),/javascript/);
    if(file.endsWith('.woff'))assert.match(r.headers.get('content-type'),/font\/woff/);
    if(file.endsWith('.pdf'))assert.match(r.headers.get('content-type'),/pdf/);
    assert.ok((await r.arrayBuffer()).byteLength>0,file);
   }
   assert.equal((await fetch(base+'missing-file.pdf')).status,404);
   assert.equal((await fetch(base+'.gitignore')).status,404);
  }finally{child.kill();await once(child,'exit');}
 });
}
