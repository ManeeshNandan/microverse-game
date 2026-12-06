// Fixed scenario objectives and sanitized, versioned device-local progression.
export const MISSIONS=Object.freeze([
 {id:'awakening',name:'Awakening',description:'Collect 250 score points',goal:250,metric:'score',seed:50101},
 {id:'frontier',name:'Across the frontier',description:'Visit all three biomes',goal:3,metric:'biomes',seed:50102},
 {id:'hunter',name:'The hunter within',description:'Consume five rival organisms',goal:5,metric:'consumed',seed:50103},
 {id:'adaptation',name:'Adaptive evolution',description:'Reach generation five',goal:5,metric:'level',seed:50104},
 {id:'leviathan',name:'Apex expedition',description:'Defeat the first boss',goal:1,metric:'bosses',seed:50105},
 {id:'cartography',name:'Uncharted waters',description:'Visit all five biomes',goal:5,metric:'allBiomes',seed:50106},
 {id:'deflection',name:'Against the tide',description:'Block five boss projectiles',goal:5,metric:'blocked',seed:50107}
].map(Object.freeze));
const keys=['runs','score','seconds','consumed','bosses','bestGeneration','bestScore'];
const clean=n=>Number.isFinite(n)?Math.min(Number.MAX_SAFE_INTEGER,Math.max(0,Math.floor(n))):0;
export function normalizeProgress(raw){
 const requested=new Set(Array.isArray(raw?.completed)?raw.completed:[]);
 const completed=[];for(const m of MISSIONS){if(!requested.has(m.id))break;completed.push(m.id);}
 return {version:1,completed,stats:Object.fromEntries(keys.map(k=>[k,clean(raw?.stats?.[k])]))};
}
export function isMissionUnlocked(progress,id){const i=MISSIONS.findIndex(m=>m.id===id);return i>=0&&i<=normalizeProgress(progress).completed.length;}
export function unlockedSpecies(progress){const n=normalizeProgress(progress).completed.length;return ['amoeba','flagellate','tardigrade',...(n>=2?['ciliate']:[]),...(n>=5?['rotifer']:[]),...(n>=7?['euglena']:[])];}
export function missionValue(m,w){return clean(({score:w.player.score,biomes:['reef','nursery','abyss'].filter(id=>w.visited.has(id)).length,allBiomes:w.visited.size,blocked:w.projectilesBlocked,consumed:w.consumed,level:w.player.level,bosses:w.bossKills})[m.metric]);}
export function missionComplete(m,w){return missionValue(m,w)>=m.goal&&!w.dead;}
export function recordRun(raw,w,mission=null){
 const p=normalizeProgress(raw),s=p.stats;
 const add=(k,v)=>s[k]=clean(s[k]+clean(v));
 add('runs',1);add('score',w.player.score);add('seconds',w.time);add('consumed',w.consumed);add('bosses',w.bossKills);
 s.bestGeneration=Math.max(s.bestGeneration,clean(w.player.level));s.bestScore=Math.max(s.bestScore,clean(w.player.score));
 const canonical=MISSIONS.find(m=>m.id===mission?.id);
 if(canonical&&isMissionUnlocked(p,canonical.id)&&missionComplete(canonical,w)&&!p.completed.includes(canonical.id))p.completed.push(canonical.id);
 return p;
}
