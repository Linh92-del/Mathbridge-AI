import {txt,fmt,language} from './i18n.mjs';
import {skills, lessons, questions} from './data.mjs';
export const STORAGE_KEY='mathbridge-v1';
export const emptyState=()=>({version:1,attempts:[],completed:[],classes:[],reports:[],contacts:[]});
export function validState(s){
 return s && s.version===1 && Array.isArray(s.attempts) && s.attempts.length<=10000 && s.attempts.every(a=>questions.some(q=>q.id===a.question && q.skill===a.skill && Number.isInteger(a.selected) && a.selected>=0 && a.selected<q.options.length && a.correct===(a.selected===q.answer)) && Number.isFinite(Date.parse(a.at))) && Array.isArray(s.completed) && s.completed.every(id=>lessons.some(l=>l.id===id)) && ['classes','reports','contacts'].every(k=>Array.isArray(s[k])) && s.classes.every(c=>c && typeof c.id==='string' && typeof c.name==='string' && c.name.length<=100 && Array.isArray(c.assignments) && c.assignments.every(a=>a && lessons.some(l=>l.id===a.lesson) && typeof a.due==='string' && /^\d{4}-\d{2}-\d{2}$/.test(a.due)));
}
export function loadState(storage){try{const x=JSON.parse(storage.getItem(STORAGE_KEY));return validState(x)?x:emptyState();}catch{return emptyState();}}
export function stats(attempts,skill){
 const all=attempts.filter(a=>a.skill===skill);const latest=new Map();for(const a of all)latest.set(a.question,a);
 const unique=[...latest.values()];const correct=unique.filter(a=>a.correct).length;const n=unique.length;
 return {n,correct,total:all.length,rate:n?Math.round(correct/n*100):null,status:n<3?'unknown':correct/n>=.8?'strong':correct/n>=.5?'practice':'needs'};
}
export function recommendations(attempts){
 const out=[];const visited=new Set();
 function visit(id){if(visited.has(id))return;visited.add(id);const s=skills.find(s=>s.id===id);if(!s)return;for(const p of s.prereqs)visit(p);const l=lessons.find(l=>l.skill===id);if(!l)return;const st=stats(attempts,id);if(st.status==='strong')return;
 out.push({lesson:l,reason:st.status==='unknown'?fmt(["Chưa đủ dữ liệu về “","”. Học bài và làm kiểm tra để có cơ sở gợi ý."],["Not enough evidence for “","”. Study the lesson and answer its questions to help guide your next steps."],s.name):fmt(["","/"," câu khác nhau đúng ở lần làm gần nhất. Ôn lại kỹ năng này trước khi học phần phụ thuộc."],["","/"," distinct questions correct on the latest attempt. Review this skill before studying topics that depend on it."],st.correct,st.n),priority:st.status==='needs'?0:st.status==='practice'?1:2});}
 for(const l of lessons)visit(l.skill);
 // Prerequisites stay before dependent lessons, including when they have no data.
 return out.slice(0,5);
}
export function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
export function reduce(n,d){if(d===0)throw new Error(txt("Mẫu số không được bằng 0.","The denominator cannot be zero."));const g=gcd(n,d)||1;return [n/g*Math.sign(d),Math.abs(d)/g];}
export function fraction(n,d){const [a,b]=reduce(n,d);return b===1?String(a):`${a}/${b}`;}
export function fractionTutor(input){
 const m=input.trim().replace(/−/g,'-').match(/^(-?\d{1,3})\s*\/\s*(\d{1,3})\s*([+\-×*÷:])\s*(-?\d{1,3})\s*\/\s*(\d{1,3})\s*=?\s*\??$/);
 if(!m)return null;const [,as,bs,op,cs,ds]=m;const [a,b,c,d]=[as,bs,cs,ds].map(Number);
 if(!b||!d)return [txt("Mẫu số không được bằng 0. Em kiểm tra lại đề nhé.","The denominator cannot be zero. Please check the problem.")];
 if(['÷',':'].includes(op)&&!c)return [txt("Không thể chia cho 0. Phân số thứ hai phải khác 0.","You cannot divide by zero. The second fraction must not be zero.")];
 if(['+','-'].includes(op)){const common=b/gcd(b,d)*d;const x=a*(common/b),y=c*(common/d);const n=op==='+'?x+y:x-y;
 return [fmt(["Hai phân số có cùng mẫu chưa? Hãy tìm một số chia hết cho cả "," và ","."],["Do both fractions have the same denominator? Find a number divisible by both "," and ","."],b,d),fmt(["Mẫu chung nhỏ nhất là ",". Nhân cả tử và mẫu: ","/"," = ","/","; ","/"," = ","/","."],["The lowest common denominator is ",". Multiply both numerator and denominator: ","/"," = ","/","; ","/"," = ","/","."],common,a,b,x,common,c,d,y,common),fmt(["Giữ nguyên mẫu, "," tử số: ("," "," (","))/"," = ","/","."],["Keep the denominator and "," the numerators: ("," "," (","))/"," = ","/","."],op==='+'?txt("cộng","add"):txt("trừ","subtract"),x,op,y,common,n,common),fmt(["Rút gọn được ",". Em thử giải thích vì sao mẫu số được giữ nguyên nhé."],["This simplifies to ",". Can you explain why the denominator stays the same?"],fraction(n,common))];}
 if(['×','*'].includes(op))return [txt("Nhân tử với tử, mẫu với mẫu. Em hãy thử tính từng phần.","Multiply numerator by numerator and denominator by denominator. Try each part yourself."),fmt(["Tử số: "," × "," = ",". Mẫu số: "," × "," = ","."],["Numerator: "," × "," = ",". Denominator: "," × "," = ","."],a,c,a*c,b,d,b*d),fmt(["Kết quả ","/"," = ",". Kiểm tra xem còn rút gọn được không."],["Result: ","/"," = ",". Check whether the result can be simplified further."],a*c,b*d,fraction(a*c,b*d))];
 return [fmt(["Muốn chia cho ","/",", hãy nhân với phân số đảo ngược ","/","."],["To divide by ","/",", multiply by its reciprocal ","/","."],c,d,d,c),fmt(["Ta có ","/"," × ","/"," = ","/","."],["We get ","/"," × ","/"," = ","/","."],a,b,d,c,a*d,b*c),fmt(["Rút gọn được ",". Vì sao phân số chia không được bằng 0?"],["This simplifies to ",". Why must the fraction you divide by be non-zero?"],fraction(a*d,b*c))];
}
export function generateWorksheet({topic='add',count=10,level=1,seed=1}={}){
 count=Math.min(20,Math.max(1,Math.trunc(Number(count)||10)));level=Math.min(3,Math.max(1,Number(level)||1));let n=seed>>>0;
 const rand=max=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n%max+1;};
 return Array.from({length:count},(_,i)=>{const a=rand(4+level*4),b=rand(4+level*3)+1,c=rand(4+level*4),d=level===1?b:rand(4+level*3)+1;
 if(topic==='area')return {text:fmt(["Hình chữ nhật dài "," cm, rộng "," cm. Tính diện tích."],["A rectangle has length "," cm and width "," cm. Find its area."],a+4,b),answer:`${(a+4)*b} cm²`,explain:fmt(["S = dài × rộng = "," × ","."],["A = length × width = "," × ","."],a+4,b)};
 if(topic==='percent'){const p=[10,20,25,50][rand(4)-1],value=rand(20)*20;return {text:fmt(["Tính ","% của ","."],["Calculate ","% of ","."],p,value),answer:String(value*p/100),explain:`${value} × ${p} ÷ 100.`};}
 if(topic==='integer'){const x=a*(i%2?-1:1);return {text:fmt(["Tính "," + (",")."],["Calculate "," + (",")."],x,c*-1),answer:String(x-c),explain:fmt(["Từ "," trên trục số, đi sang trái "," đơn vị."],["From "," on the number line, move left "," units."],x,c)};}
 if(topic==='multiply')return {text:fmt(["Tính ","/"," × ","/","."],["Calculate ","/"," × ","/","."],a,b,c,d),answer:fraction(a*c,b*d),explain:txt("Nhân tử với tử, mẫu với mẫu rồi rút gọn.","Multiply the numerators and the denominators, then simplify.")};
 const common=b/gcd(b,d)*d;return {text:fmt(["Tính ","/"," + ","/","."],["Calculate ","/"," + ","/","."],a,b,c,d),answer:fraction(a*d+c*b,b*d),explain:fmt(["Quy đồng mẫu ",": ","/"," + ","/","."],["Use common denominator ",": ","/"," + ","/","."],common,a*common/b,common,c*common/d,common)};});
}
export function csvCell(value){let v=String(value??'');if(/^[=+@\-\t\r]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"';}
