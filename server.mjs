import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(fileURLToPath(new URL('./',import.meta.url)));
const types={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.woff':'font/woff','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.pdf':'application/pdf','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'};
const port=Number(process.env.PORT||4173);
const server=createServer(async(req,res)=>{try{
 const url=new URL(req.url,'http://localhost');let pathname=decodeURIComponent(url.pathname);
 // Optional BASE_PATH lets tests emulate GitHub Pages /repository/ hosting.
 const base=process.env.BASE_PATH||'';if(base){if(!pathname.startsWith(base+'/')&&pathname!==base){res.writeHead(404).end('Not found');return;}pathname=pathname.slice(base.length)||'/';}
 let file=path.resolve(root,'.'+pathname);if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end('Forbidden');return;}
 if((await stat(file)).isDirectory())file=path.join(file,'index.html');
 if(path.relative(root,file).split(path.sep).some(segment=>segment.startsWith('.'))){res.writeHead(404).end('Not found');return;}
 const data=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);
 }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Không tìm thấy tệp.');}});
server.listen(port,'127.0.0.1',()=>console.log(`MathBridge AI: http://localhost:${port}${process.env.BASE_PATH||''}/\nPress Ctrl+C to stop.`));
