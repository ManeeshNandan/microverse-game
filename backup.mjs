import {ACHIEVEMENTS} from './engine.mjs';
import {MISSIONS,normalizeProgress} from './campaign.mjs';
import {normalizeProfile} from './profile.mjs';
import {normalizeSettings} from './save.mjs';
export const BACKUP_LIMIT=100000;
export const BACKUP_KIND='microverse-progress';
const fixed=['microverse-best','microverse-best-relaxed','microverse-best-hard','microverse-time-attack',...MISSIONS.map(m=>'microverse-mission-'+m.id)];
export function isRecordKey(key){return fixed.includes(key)||/^microverse-daily-\d{4}-\d{2}-\d{2}$/.test(key);}
const score=v=>Number.isSafeInteger(v)&&v>=0?v:0;
const ids=a=>ACHIEVEMENTS.map(x=>x.id).filter(id=>Array.isArray(a)&&a.includes(id));
function cleanRecords(raw){
 const obj=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const out={};for(const k of fixed)if(Object.hasOwn(obj,k))out[k]=score(obj[k]);
 const daily=Object.keys(obj).filter(k=>k.startsWith('microverse-daily-')&&isRecordKey(k)).sort().slice(-365);
 for(const k of daily)out[k]=score(obj[k]);return out;
}
export function makeBackup(raw={}){
 const achievements=ids(raw.achievements);
 return {kind:BACKUP_KIND,version:1,progress:normalizeProgress(raw.progress),achievements,profile:{skin:normalizeProfile(raw.profile,achievements.length).skin},settings:normalizeSettings(raw.settings),records:cleanRecords(raw.records)};
}
export function parseBackup(text){
 if(typeof text!=='string'||text.length>BACKUP_LIMIT)return null;
 try{const raw=JSON.parse(text);if(raw?.kind!==BACKUP_KIND||raw.version!==1||!raw.progress||!Array.isArray(raw.progress.completed)||!raw.progress.stats||!Array.isArray(raw.achievements)||!raw.records||typeof raw.records!=='object'||Array.isArray(raw.records)||!raw.settings||!raw.profile)return null;return makeBackup(raw);}catch{return null;}
}
export function mergeBackup(local,incoming){
 const a=makeBackup(local),b=makeBackup(incoming),achievements=ids([...a.achievements,...b.achievements]);
 const completed=a.progress.completed.length>=b.progress.completed.length?a.progress.completed:b.progress.completed;
 const stats=Object.fromEntries(Object.keys(a.progress.stats).map(k=>[k,Math.max(a.progress.stats[k],b.progress.stats[k])]));
 const records={...a.records};for(const [k,v] of Object.entries(b.records))records[k]=Math.max(records[k]||0,v);
 return makeBackup({progress:{completed,stats},achievements,profile:b.profile,settings:b.settings,records});
}
// Update only allowlisted keys; attempt rollback if browser storage rejects a write.
export function writeBackup(storage,b){
 const clean=makeBackup(b),values={'microverse-progress':JSON.stringify(clean.progress),'microverse-achievements':JSON.stringify(clean.achievements),'microverse-profile':JSON.stringify(clean.profile),'microverse-settings':JSON.stringify(clean.settings),...Object.fromEntries(Object.entries(clean.records).map(([k,v])=>[k,String(v)]))};
 const before=Object.fromEntries(Object.keys(values).map(k=>[k,storage.getItem(k)])),written=[];
 try{for(const [k,v] of Object.entries(values)){storage.setItem(k,v);written.push(k);}}
 catch(err){for(const k of written.reverse()){try{if(before[k]===null)storage.removeItem(k);else storage.setItem(k,before[k]);}catch{}}throw err;}
 return clean;
}
