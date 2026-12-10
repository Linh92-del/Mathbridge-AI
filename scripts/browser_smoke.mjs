import {mkdir} from 'node:fs/promises';
await mkdir('test-results',{recursive:true});
import {chromium} from 'playwright';
import {lessons,questions} from '../data.mjs';
import assert from 'node:assert/strict';
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:1440,height:1050}});const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
const goto=async route=>{await page.goto('http://localhost:4173/#'+route);await page.waitForSelector('main h1');};
await goto('home');await page.screenshot({path:'test-results/home-desktop.png',fullPage:true});
assert.equal(await page.locator('.lesson-card').count(),3);
await goto('learn');assert.equal(await page.locator('.lesson-card').count(),10);await page.selectOption('#grade-filter','6');assert.equal(await page.locator('.lesson-card').count(),2);await page.fill('#lesson-search','không tồn tại');assert.equal(await page.locator('.lesson-card').count(),0);
await goto('quiz/diagnostic');const diagnostic=questions.filter(q=>['phan-so','rut-gon','quy-dong','cong-phan-so','thap-phan'].includes(q.lesson));assert.equal(diagnostic.length,15);for(const q of diagnostic)await page.check(`input[name="${q.id}"][value="${q.answer}"]`);await page.click('#quiz-form button[type=submit]');assert.match(await page.locator('#quiz-result').textContent(),/15/);assert.equal(await page.locator('.feedback').count(),15);await page.reload();assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('mathbridge-v1')).attempts.length),15);
await goto('insights');assert.match(await page.locator('.metrics').textContent(),/100%/);
const setRange=async(id,value)=>page.locator(id).evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));},value);
await goto('lab');await setRange('#d',8);await setRange('#n',4);assert.match(await page.locator('#lab-visual').textContent(),/1\/2/);await page.click('[data-lab="area"]');await setRange('#w',8);assert.match(await page.locator('#lab-visual').textContent(),/32 m²/);await page.click('[data-lab="graph"]');assert.ok(await page.locator('#lab-visual svg').count());await page.click('[data-lab="chance"]');await page.click('#flip-many');assert.match(await page.locator('#lab-visual').textContent(),/100 lần/);
await goto('tutor');await page.fill('#tutor-input','1/2 + 1/3');await page.click('#tutor-form button');for(let i=0;i<3;i++)await page.click('#tutor-next');assert.match(await page.locator('#tutor-messages').textContent(),/5\/6/);await page.click('#tutor-report');assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('mathbridge-v1')).reports.length),1);
await goto('generate');await page.fill('#gen-count','5');await page.click('#generate-form button');assert.equal(await page.locator('[data-edit="text"]').count(),5);assert.equal(await page.locator('#export-rtf').isDisabled(),true);await page.check('#approve-draft');assert.equal(await page.locator('#export-rtf').isEnabled(),true);const dl=page.waitForEvent('download');await page.click('#export-rtf');assert.equal((await dl).suggestedFilename(),'mathbridge-phieu-hoc-tap.rtf');await page.fill('#draft-q-0','Câu hỏi đã sửa');assert.equal(await page.locator('#export-rtf').isDisabled(),true);
await goto('classroom');await page.fill('#class-name','<img src=x onerror=alert(1)>');await page.click('#class-form button');assert.equal(await page.locator('#classes-list img').count(),0);await page.fill('#assign-date-0','2027-01-15');await page.click('.assign-form button');assert.match(await page.locator('#classes-list tbody').textContent(),/2027-01-15/);
await goto('library');assert.equal(await page.locator('.resource-card').count(),20);await page.click('[data-preview="phan-so-worksheet"]');assert.equal(await page.locator('dialog').isVisible(),true);await page.click('#close-modal');const pdf=page.waitForEvent('download');await page.locator('a[download][href$="phan-so-worksheet.pdf"]').click();assert.equal((await pdf).suggestedFilename(),'phan-so-worksheet.pdf');
await page.waitForFunction(()=>navigator.serviceWorker.controller);await page.click('#cache-resources');await page.waitForFunction(()=>document.querySelector('#toast').textContent.includes('Đã lưu 20 PDF'));
for(const route of ['play','map','path','community','privacy'])await goto(route);
// Play matching game using displayed text (no app-private state).
await goto('play');for(const pair of [['1/2','2/4'],['1/3','2/6'],['2/3','4/6'],['3/4','6/8'],['1/4','2/8'],['1/5','2/10']])for(const label of pair)await page.getByRole('button',{name:label,exact:true}).click();assert.match(await page.locator('#game-message').textContent(),/6\/6/);
await page.click('[data-game="pattern"]');for(const answer of [10,48,25,8,8]){await page.fill('#game-answer',String(answer));await page.click('#game-form button');await page.click('#next-game');}assert.match(await page.locator('#game-content').textContent(),/5\/5/);
// All screens on small phones: no horizontal overflow.
await page.setViewportSize({width:390,height:844});
for(const route of ['home','learn','lesson/cong-phan-so','quiz/phan-so','check','map','path','lab','play','tutor','library','generate','classroom','insights','community','privacy']){await goto(route);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'Overflow: '+route);if(route==='home')await page.screenshot({path:'test-results/home-mobile.png',fullPage:true});}
// Language switch preserves quiz selection and does not duplicate submitted attempts.
await goto('quiz/phan-so');
const sample=questions.filter(q=>q.lesson==='phan-so');
for(const q of sample)await page.check(`input[name="${q.id}"][value="${q.answer}"]`);
await page.click('[data-language="en"]');await page.waitForFunction(()=>document.documentElement.lang==='en');
for(const q of sample)assert.equal(await page.locator(`input[name="${q.id}"][value="${q.answer}"]`).isChecked(),true);
await page.click('#quiz-form button[type=submit]');
const attemptsBefore=await page.evaluate(()=>JSON.parse(localStorage.getItem('mathbridge-v1')).attempts.length);
await page.click('[data-language="vi"]');await page.waitForFunction(()=>document.documentElement.lang==='vi');
assert.equal(await page.locator('.feedback').count(),3);
assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('mathbridge-v1')).attempts.length),attemptsBefore);
await page.click('[data-language="en"]');await page.waitForFunction(()=>document.documentElement.lang==='en');
await goto('library');assert.match(await page.locator('a[download][href$="phan-so-worksheet.pdf"]').getAttribute('href'),/resources\/en\//);
await page.evaluate(()=>document.fonts.ready);assert.equal(await page.evaluate(()=>document.fonts.check('16px "Nunito Local"')),true);
await goto('home');await page.screenshot({path:'test-results/home-en-mobile.png',fullPage:true});
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'English mobile overflow');
await page.click('[data-language="vi"]');await page.waitForFunction(()=>document.documentElement.lang==='vi');
await ctx.setOffline(true);await goto('home');await goto('learn');assert.equal(await page.locator('.lesson-card').count(),10);const response=await page.evaluate(async()=>{const r=await fetch('./resources/phan-so-worksheet.pdf');return r.status;});assert.equal(response,200);await ctx.setOffline(false);
assert.deepEqual(errors,[]);console.log('PASS: navigation, filters, diagnostic, persistence, 4 labs, tutor, teacher approval, downloads, classroom, 2 games, all mobile routes, offline PDF. No browser errors.');
await browser.close();
