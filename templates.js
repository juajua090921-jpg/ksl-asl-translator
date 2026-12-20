export const CLASSES={ksl_hello:'한국수어 안녕',ksl_thanks:'한국수어 고마워',asl_hello:'ASL HELLO',asl_thanks:'ASL THANK-YOU'};
const KEY='ksl-asl-user-templates';export function loadUser(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}}export function saveUser(x){localStorage.setItem(KEY,JSON.stringify(x))}export function clearUser(){localStorage.removeItem(KEY)}
export async function loadDefaults(){try{const r=await fetch('./default_templates.json');if(!r.ok)throw Error();return await r.json()}catch{return {}}}
export function allTemplates(defaults,user){const out={};for(const k of Object.keys(CLASSES))out[k]=[...(defaults[k]||[]),...(user[k]||[])];return out}
export function exportJson(data){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));a.download='default_templates.json';a.click()}
