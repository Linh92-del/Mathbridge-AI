// Render-template verification without pretending to emulate a browser.
// Loads the actual UI functions with only a minimal output sink for DOM writes.
import {readFile} from 'node:fs/promises';
const lang=process.argv[2]||'vi';
globalThis.localStorage={getItem:key=>key==='mathbridge-language'?lang:null};
globalThis.location={href:'http://localhost:4173/',hash:'#home'};
globalThis.window={addEventListener(){},scrollTo(){}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:true},configurable:true});
const nodes=new Map();const get=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}},setAttribute(){},addEventListener(){},querySelectorAll(){return[];}});return nodes.get(id);};
globalThis.document={querySelector:get,querySelectorAll:()=>[],documentElement:{}};
let source=await readFile(new URL('../app.mjs',import.meta.url),'utf8');
source=source.replace('render();networkStatus();initialiseLanguageControls();restoreLanguageSession();','');
source=source.replace(/from '\.\/([^']+)'/g,(_,file)=>`from '${new URL('../'+file,import.meta.url).href}'`);
source+='\nexport {home,learn,lesson,check,quiz,map,path,lab,play,tutor,library,generate,classroom,insights,community,privacy};\n';
source+='export function probeLab(mode){labMode=mode;renderLab();return [...globalThis.__probeNodes.values()].map(n=>n.innerHTML).join(" ");}\n';
source+='export function probeGame(mode){gameMode=mode;renderGame();return [...globalThis.__probeNodes.values()].map(n=>n.innerHTML).join(" ");}\n';
source+='export function probeDraft(){draft=generateWorksheet({count:3});draftMeta={grade:5,topic:"Fractions",objective:"Practice",level:1};renderDraft();return worksheetHTML(true)+[...globalThis.__probeNodes.values()].map(n=>n.innerHTML).join(" ");}\n';
source+='export function probeLibrary(){$("#resource-grade").value="all";$("#resource-type").value="all";bindLibrary();return $("#resource-grid").innerHTML;}\n';
globalThis.__probeNodes=nodes;
const app=await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const data=await import(new URL('../data.mjs',import.meta.url));
const pages={};
for(const route of ['home','learn','check','map','path','lab','play','tutor','library','generate','classroom','insights','community','privacy'])pages[route]=app[route]();
pages.library+=app.probeLibrary();
for(const l of data.lessons){pages['lesson/'+l.id]=app.lesson(l.id);pages['quiz/'+l.id]=app.quiz(l.id);}
pages['quiz/diagnostic']=app.quiz('diagnostic');
for(const mode of ['fraction','area','graph','chance']){nodes.clear();pages['lab/'+mode]=app.probeLab(mode);}
for(const mode of ['match','mental','pattern']){nodes.clear();pages['play/'+mode]=app.probeGame(mode);}
nodes.clear();pages['draft']=app.probeDraft();
console.log(JSON.stringify({lang,pages,data}));
