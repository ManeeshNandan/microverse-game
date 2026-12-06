import {World,SIZE,SPECIES,DIFFICULTIES,mutations,branches,BIOMES,EVENTS,ACHIEVEMENTS,ENEMY_TYPES,BOSSES,eventAt,rng,threshold} from './engine.mjs';
export const SAVE_KEY='microverse-survival-save-v1';
export const TIME_LIMIT=120;
export const timeRemaining=w=>Math.max(0,Math.ceil(TIME_LIMIT-w.time));
export const timeFinished=w=>w.time>=TIME_LIMIT;
export function normalizeSettings(raw){return {sound:raw?.sound===true,vibration:raw?.vibration!==false,particles:raw?.particles!==false};}
const num=(v,min=0,max=1e12)=>{if(!Number.isFinite(v)||v<min||v>max)throw new Error('Invalid save number');return v;};
const integer=(v,min=0,max=1e12)=>{num(v,min,max);if(!Number.isInteger(v))throw new Error('Invalid save integer');return v;};
const one=(v,allowed)=>{if(!allowed.includes(v))throw new Error('Invalid save identifier');return v;};
const flag=v=>{if(typeof v!=='boolean')throw new Error('Invalid save flag');return v;};
const pos=o=>({x:num(o.x,0,SIZE),y:num(o.y,0,SIZE)});
function idSet(a,allowed){if(!Array.isArray(a)||a.length>allowed.length)throw new Error('Invalid save list');return new Set(a.map(v=>one(v,allowed)));}
function list(a,length,fn){if(!Array.isArray(a)||a.length!==length)throw new Error('Invalid population');return a.map(fn);}
const playerFields=['mass','hp','maxHP','speed','digest','dashCD','cooldown','boost','boostDuration','abilityCD','abilityCooldown','shield','damageFactor','pulse','sprint','dna','xp','level','score'];
export function snapshot(w){
 if(w.dead||w.challenge)throw new Error('Only living survival runs can be saved');
 return {version:2,species:w.species.id,difficulty:w.difficulty,randomState:w.random.state(),player:{...w.player},food:w.food.map(f=>({...f})),enemies:w.enemies.map(e=>({...e})),boss:w.boss?{...w.boss}:null,projectiles:w.projectiles.map(q=>({...q})),projectilesBlocked:w.projectilesBlocked,ranks:{...w.ranks},time:w.time,abilityUses:w.abilityUses,consumed:w.consumed,bossKills:w.bossKills,nextBossLevel:w.nextBossLevel,visited:[...w.visited],earned:[...w.earned],eventsSeen:[...w.eventsSeen],pending:w.pending};
}
export function restore(raw){
 if(![1,2].includes(raw?.version))throw new Error('Unsupported save version');
 const species=one(raw.species,SPECIES.map(s=>s.id)),difficulty=one(raw.difficulty,Object.keys(DIFFICULTIES));
 const w=new World(0,{species,difficulty}),p=raw.player;
 w.player={...pos(p),heading:num(p.heading,-1e12,1e12)};
 for(const k of playerFields)w.player[k]=num(p[k],0);
 if(p.hp<=0||p.hp>p.maxHP||p.mass<1||p.mass>1600||p.level<1||!Number.isInteger(p.level)||p.speed<1||p.dashCD<.65||p.abilityCD<=0||p.digest<1||p.damageFactor<=0||p.damageFactor>1)throw new Error('Invalid player state');
 w.food=list(raw.food,210,f=>({...pos(f),value:one(f.value,[1,4]),phase:num(f.phase,0,7)}));
 w.enemies=list(raw.enemies,24,e=>({...pos(e),mass:num(e.mass,1),type:one(e.type,ENEMY_TYPES.map(t=>t.id)),heading:num(e.heading,-1e12,1e12),phase:num(e.phase,0,7),slow:num(e.slow??0,0,5)}));
 if(raw.boss!==null){const b=raw.boss;w.boss={...pos(b),mass:num(b.mass,1),kind:one(b.kind,BOSSES.map(k=>k.id)),heading:num(b.heading,-1e12,1e12),phase:num(b.phase,0,7),hp:num(b.hp,Number.EPSILON),maxHP:num(b.maxHP,1),hit:flag(b.hit),slow:num(b.slow??0,0,5),attackCooldown:num(raw.version===1?3:b.attackCooldown,0,6),windup:num(raw.version===1?0:b.windup,0,.85),aim:num(raw.version===1?0:b.aim,-Math.PI,Math.PI)};if(w.boss.hp>w.boss.maxHP)throw new Error('Invalid boss health');}
 if(raw.version===2){if(!Array.isArray(raw.projectiles)||raw.projectiles.length>60)throw new Error('Invalid projectile list');w.projectiles=raw.projectiles.map(q=>({...pos(q),vx:num(q.vx,-250,250),vy:num(q.vy,-250,250),life:num(q.life,Number.EPSILON,4),damage:one(q.damage,[13,16,20]),kind:one(q.kind,BOSSES.map(b=>b.id))}));w.projectilesBlocked=integer(raw.projectilesBlocked);} 
 if(!raw.ranks||typeof raw.ranks!=='object'||Array.isArray(raw.ranks))throw new Error('Invalid mutations');
 w.ranks={};for(const [k,v] of Object.entries(raw.ranks)){one(k,[...mutations,...branches].map(m=>m.id));w.ranks[k]=integer(v,1,1e6);}
 for(const b of branches)if(w.ranks[b.id]&&(w.ranks[b.id]!==1||(w.ranks[b.requires]||0)<b.rank))throw new Error('Invalid mutation branch');
 w.time=num(raw.time);for(const k of ['abilityUses','consumed','bossKills','nextBossLevel'])w[k]=integer(raw[k]);
 w.visited=idSet(raw.visited,BIOMES.map(b=>b.id));w.earned=idSet(raw.earned,ACHIEVEMENTS.map(a=>a.id));w.eventsSeen=idSet(raw.eventsSeen,EVENTS.map(e=>e.id));
 w.pending=flag(raw.pending);if(w.pending!==(p.xp>=threshold(p.level)))throw new Error('Invalid evolution state');
 w.environment=eventAt(w.time);w.random=rng(integer(raw.randomState,0,4294967295));return w;
}
export function parseSave(text){if(typeof text!=='string'||text.length>150000)return null;try{return restore(JSON.parse(text));}catch{return null;}}
