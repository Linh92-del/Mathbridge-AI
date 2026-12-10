// All translations are bundled. No external translation service or font CDN is used.
export const LANGUAGE_KEY='mathbridge-language';
export function normaliseLanguage(value){return value==='en'?'en':'vi';}
function initialLanguage(){
 try { const query=new URL(globalThis.location.href).searchParams.get('lang');if(query==='vi'||query==='en')return query;}catch{}
 try {return normaliseLanguage(globalThis.localStorage.getItem(LANGUAGE_KEY));}catch{return 'vi';}
}
export const language=initialLanguage();
export const txt=(vi,en)=>language==='en'?en:vi;
// Values are evaluated once, then inserted at the same position in both languages.
export function fmt(vi,en,...values){const parts=language==='en'?en:vi;return parts.reduce((out,part,i)=>out+part+(i<values.length?values[i]:''),'');}
export function resourceURL(id,format){return `./resources/${language==='en'?'en/':''}${id}.${format}`;}
