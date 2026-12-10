import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {normaliseLanguage,txt,fmt,resourceURL} from '../i18n.mjs';
const cwd=new URL('../',import.meta.url);
const probe=lang=>JSON.parse(execFileSync(process.execPath,['scripts/render_probe.mjs',lang],{cwd,maxBuffer:8e6,encoding:'utf8'}));
const vi=probe('vi'),en=probe('en');
test('language defaults, formatting and resource paths are deterministic',()=>{
 assert.equal(normaliseLanguage('en'),'en');assert.equal(normaliseLanguage(null),'vi');assert.equal(normaliseLanguage('fr'),'vi');
 assert.equal(txt('Xin chào','Hello'),'Xin chào');assert.equal(fmt(['Có ',' câu'],['There are ',' questions'],3),'Có 3 câu');
 assert.equal(resourceURL('phan-so-worksheet','pdf'),'./resources/phan-so-worksheet.pdf');
});
test('both languages preserve every question ID, answer index and prerequisite',()=>{
 assert.equal(vi.data.questions.length,30);assert.equal(en.data.lessons.length,10);assert.equal(en.data.skills.length,24);
 const keys=d=>d.questions.map(q=>({id:q.id,skill:q.skill,lesson:q.lesson,answer:q.answer,count:q.options.length}));
 assert.deepEqual(keys(vi.data),keys(en.data));
 assert.deepEqual(vi.data.skills.map(s=>[s.id,s.prereqs]),en.data.skills.map(s=>[s.id,s.prereqs]));
 assert.deepEqual(vi.data.lessons.map(l=>l.id),en.data.lessons.map(l=>l.id));
 assert.notEqual(vi.data.lessons[0].title,en.data.lessons[0].title);
});
test('43 actual UI templates render in each language without untranslated Vietnamese in English',()=>{
 assert.equal(Object.keys(en.pages).length,43);assert.deepEqual(Object.keys(vi.pages),Object.keys(en.pages));
 const vietnamese=/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
 for(const [route,html] of Object.entries(en.pages)){
  const text=html.replace(/<[^>]*>/g,' ').replaceAll('Lê Nguyễn Mỹ Linh','');
  assert.equal(vietnamese.test(text),false,route);
  assert.ok(html.length>100,route);
 }
 assert.match(vi.pages.home,/Mỗi bài học/);assert.match(en.pages.home,/Every lesson/);
});
test('library and worksheet exports follow the selected language',()=>{
 assert.match(en.pages.library,/\.\/resources\/en\/phan-so-worksheet.pdf/);
 assert.match(vi.pages.library,/\.\/resources\/phan-so-worksheet.pdf/);
 assert.match(en.pages.draft,/lang="en"/);assert.match(vi.pages.draft,/lang="vi"/);
 assert.match(en.pages.community,/<option value="teacher">Teacher<\/option>/);
});
test('English decimals and numeric answers retain their values',()=>{
 const normalise=s=>s.replaceAll(',','.');
 for(const eq of en.data.questions){const vq=vi.data.questions.find(q=>q.id===eq.id);if(eq.lesson==='thap-phan')assert.deepEqual(eq.options,vq.options.map(normalise));}
});
test('both local fonts and license are included; no font CDN is required',()=>{
 for(const weight of [400,700]){const bytes=readFileSync(new URL(`assets/fonts/nunito-${weight}.woff`,cwd));assert.equal(bytes.subarray(0,4).toString(),'wOFF');assert.ok(bytes.length>10000);}
 assert.match(readFileSync(new URL('assets/fonts/OFL.txt',cwd),'utf8'),/SIL OPEN FONT LICENSE/);
 const css=readFileSync(new URL('styles.css',cwd),'utf8');assert.match(css,/Nunito Local/);assert.doesNotMatch(css,/fonts\.googleapis|fonts\.gstatic/);
});
