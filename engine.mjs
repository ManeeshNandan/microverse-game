export const SIZE=1800;
export const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const radius=m=>Math.sqrt(m)*3.6;
export const threshold=l=>8+l*5;
export const SPECIES=[
 {id:'amoeba',name:'Amoeba',color:'#5cf5c7',speed:150,hp:100,digest:1,ability:'Regenerate',detail:'Balanced · restore 30 vitality',cd:12},
 {id:'flagellate',name:'Flagellate',color:'#75caff',speed:185,hp:75,digest:1,ability:'Venom pulse',detail:'Fast · slow nearby rivals',cd:9},
 {id:'tardigrade',name:'Tardigrade',color:'#e6b4ff',speed:115,hp:150,digest:1.1,ability:'Shield',detail:'Armored · reduce damage for 4s',cd:14},
 {id:'ciliate',name:'Ciliate',color:'#ffcf75',speed:145,hp:90,digest:1.25,ability:'Nutrient magnet',detail:'Collect nearby nutrients within 120 units',cd:11},
 {id:'rotifer',name:'Rotifer',color:'#ff88ad',speed:135,hp:120,digest:1,ability:'Overdrive',detail:'Swim 60% faster for 5s',cd:15},
 {id:'euglena',name:'Euglena',color:'#d5f77b',speed:160,hp:105,digest:1.15,ability:'Solar surge',detail:'Restore 20 vitality and accelerate for 5s',cd:16}
];
export const DIFFICULTIES={relaxed:{name:'Relaxed',damage:.65,enemySpeed:.85},normal:{name:'Normal',damage:1,enemySpeed:1},hard:{name:'Hard',damage:1.45,enemySpeed:1.2}};
export function dailyChallenge(date=new Date()){const day=date.toISOString().slice(0,10),seed=Number(day.replaceAll('-',''));return {day,seed,goal:2000,species:'amoeba',difficulty:'normal'};}
export const mutations=[{id:'speed',name:'Flagellum',detail:'Swim 18% faster'},{id:'armor',name:'Cell membrane',detail:'Increase maximum vitality by 25'},{id:'digest',name:'Metabolism',detail:'Gain 25% more biomass from food'},{id:'dash',name:'Mitochondria',detail:'Reduce dash cooldown by 0.6 seconds'}];
export const branches=[
 {id:'jet',name:'Jet propulsion',detail:'Dash cooldown −0.8s; boost duration +0.12s',requires:'speed',rank:2},
 {id:'shell',name:'Chitin shell',detail:'Incoming damage −20%',requires:'armor',rank:2},
 {id:'enzyme',name:'Enzyme cascade',detail:'Biomass yield +50 percentage points',requires:'digest',rank:2},
 {id:'reactor',name:'Bio-reactor',detail:'Special ability cooldown −25%',requires:'dash',rank:2}
];
export const ENEMY_TYPES=[
 {id:'grazer',name:'Grazer',speed:.85,range:310,damage:.85},
 {id:'hunter',name:'Hunter',speed:1.22,range:430,damage:1.12},
 {id:'sentinel',name:'Sentinel',speed:.68,range:250,damage:1.4}
];
export const BOSSES=[
 {id:'leviathan',name:'Abyss Leviathan',color:'#f4a348',speed:75,damage:34,hp:100,attack:'Spore volley',interval:5,shots:3,shotSpeed:145,shotDamage:13},
 {id:'warden',name:'Crystal Warden',color:'#ba94ff',speed:53,damage:44,hp:130,attack:'Crystal ring',interval:6,shots:10,shotSpeed:100,shotDamage:16},
 {id:'reaper',name:'Vortex Reaper',color:'#ff739b',speed:105,damage:28,hp:90,attack:'Vortex lance',interval:3.8,shots:1,shotSpeed:245,shotDamage:20}
];
export const EVENTS=[
 {id:'bloom',name:'Nutrient bloom',description:'Double nutrient value',duration:18},
 {id:'current',name:'Swift current',description:'All organisms swim faster',duration:15},
 {id:'spores',name:'Spore storm',description:'Toxic blooms deal double damage',duration:14}
];
export function eventAt(time){if(time<45)return null;const index=Math.floor((time-45)/45),event=EVENTS[index%EVENTS.length],age=(time-45)%45;return age<event.duration?{...event,remaining:event.duration-age}:null;}
export const BIOMES=[
 {id:'reef',name:'Luminous Reef',color:'#092a2d',accent:'#55dcb4'},
 {id:'nursery',name:'Plankton Nursery',color:'#071522',accent:'#79b9f2'},
 {id:'abyss',name:'Toxic Abyss',color:'#29182e',accent:'#e9a0e7'},
 {id:'garden',name:'Sunlit Garden',color:'#24391e',accent:'#c2ef84'},
 {id:'trench',name:'Cryogenic Trench',color:'#172c47',accent:'#98d9ff'}
];
export const REGIONS=Object.freeze([
 {id:'garden',x:0,y:0,w:600,h:450},
 {id:'trench',x:1200,y:1350,w:600,h:450}
].map(Object.freeze));
export function biomeAt(x,y=900){const r=REGIONS.find(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h);return r?BIOMES.find(b=>b.id===r.id):BIOMES[clamp(Math.floor(x/(SIZE/3)),0,2)];}
export function enemyPressure(level){return 1+Math.min(.35,Math.max(0,level-4)*.025);}
export const ICE_POOLS=Object.freeze([{x:1470,y:1560,r:95},{x:1730,y:1660,r:65}].map(Object.freeze));
export function inIce(p){return ICE_POOLS.some(h=>dist(h,p)<h.r+radius(p.mass)*.25);}
export const HAZARDS=Object.freeze([{x:1450,y:450,r:105},{x:1580,y:1200,r:125},{x:1280,y:870,r:75}].map(Object.freeze));
export const ACHIEVEMENTS=[
 {id:'first',name:'First Contact',description:'Consume an organism',check:w=>w.consumed>=1},
 {id:'explorer',name:'Explorer',description:'Visit all three biomes',check:w=>['reef','nursery','abyss'].every(id=>w.visited.has(id))},
 {id:'adapted',name:'Adapted',description:'Reach generation 5',check:w=>w.player.level>=5},
 {id:'survivor',name:'Survivor',description:'Survive 120 seconds',check:w=>w.time>=120},
 {id:'apex',name:'Apex Hunter',description:'Defeat an Abyss Leviathan',check:w=>w.bossKills>=1},
 {id:'specialist',name:'Specialist',description:'Unlock an advanced mutation',check:w=>branches.some(b=>w.ranks[b.id])},
 {id:'talented',name:'Natural Talent',description:'Use five special abilities in one run',check:w=>w.abilityUses>=5},
 {id:'daily',name:'Daily Pioneer',description:'Reach the daily challenge target',check:w=>!!w.challenge&&w.player.score>=w.challenge.goal},
 {id:'deflector',name:'Deflector',description:'Block five boss projectiles with shield or dash',check:w=>w.projectilesBlocked>=5},
 {id:'triple',name:'Triple Crown',description:'Defeat all three boss types in one run',check:w=>w.bossKills>=3},
 {id:'cartographer',name:'Cartographer',description:'Visit all five biomes in one run',check:w=>BIOMES.every(b=>w.visited.has(b.id))},
 {id:'veteran',name:'Veteran',description:'Reach generation ten',check:w=>w.player.level>=10}
];
export function rng(seed){let s=seed>>>0;const next=()=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s/4294967296;};next.state=()=>s;return next;}
export class World{
 constructor(seed=Date.now(),options={}){this.challenge=options.challenge||null;const species=this.challenge?.species||options.species;const difficulty=this.challenge?.difficulty||options.difficulty;this.species=SPECIES.find(s=>s.id===species)||SPECIES[0];this.difficulty=Object.hasOwn(DIFFICULTIES,difficulty)?difficulty:'normal';this.rules=DIFFICULTIES[this.difficulty];this.random=rng(this.challenge?.seed??seed);this.ranks={};this.abilityUses=0;this.player={x:SIZE/2,y:SIZE/2,mass:24,hp:this.species.hp,maxHP:this.species.hp,speed:this.species.speed,digest:this.species.digest,dashCD:3,cooldown:0,boost:0,boostDuration:.42,abilityCD:this.species.cd,abilityCooldown:0,shield:0,damageFactor:1,pulse:0,sprint:0,dna:0,xp:0,level:1,score:0,heading:0};this.food=[];this.enemies=[];this.time=0;this.environment=null;this.eventsSeen=new Set();this.consumed=0;this.bossKills=0;this.boss=null;this.projectiles=[];this.projectilesBlocked=0;this.nextBossLevel=4;this.visited=new Set(['nursery']);this.earned=new Set();this.event='';this.pending=false;this.dead=false;for(let i=0;i<210;i++)this.food.push(this.spawnFood());for(let i=0;i<24;i++)this.enemies.push(this.spawnEnemy());}
 point(){return {x:35+this.random()*(SIZE-70),y:35+this.random()*(SIZE-70)};}
 spawnFood(){const q=this.point(),zone=biomeAt(q.x,q.y).id;return {...q,value:this.random()<(zone==='garden'?.55:zone==='reef'?.32:.13)?4:1,phase:this.random()*6.28};}
 spawnEnemy(){let q=this.point();for(let i=0;i<12&&dist(q,this.player)<270;i++)q=this.point();if(dist(q,this.player)<270)q={x:this.player.x<SIZE/2?SIZE-50:50,y:50};const type=ENEMY_TYPES[Math.floor(this.random()*ENEMY_TYPES.length)];let mass=(type.id==='grazer'?8+this.random()*30:type.id==='hunter'?24+this.random()*60:45+this.random()*60)+this.player.level*3;return {...q,mass,type:type.id,heading:this.random()*6.28,phase:this.random()*6.28};}
 dash(){const p=this.player;if(this.dead||this.pending||p.cooldown>0)return false;p.cooldown=p.dashCD;p.boost=p.boostDuration;if(this.boss)this.boss.hit=false;return true;}
 gain(v){const p=this.player;p.mass=Math.min(1600,p.mass+v*p.digest);p.dna+=v;p.xp+=v;p.score+=v*10;if(p.xp>=threshold(p.level))this.pending=true;}
 availableMutations(){return [...mutations,...branches.filter(b=>(this.ranks[b.requires]||0)>=b.rank&&!this.ranks[b.id])];}
 damage(amount){const p=this.player;p.hp-=amount*this.rules.damage*p.damageFactor*(p.shield>0?.2:1);}
 activateAbility(){const p=this.player;if(this.dead||this.pending||p.abilityCooldown>0)return false;p.abilityCooldown=p.abilityCD;this.abilityUses++;if(this.species.id==='amoeba'){p.hp=Math.min(p.maxHP,p.hp+30);}else if(this.species.id==='tardigrade'){p.shield=4;}else if(this.species.id==='ciliate'){p.pulse=.55;for(let i=0;i<this.food.length;i++){const f=this.food[i];if(dist(f,p)<120+radius(p.mass)){this.gain(f.value*(this.environment?.id==='bloom'?2:1));p.hp=Math.min(p.maxHP,p.hp+f.value*.8);this.food[i]=this.spawnFood();}}}else if(this.species.id==='rotifer'){p.sprint=5;}else if(this.species.id==='euglena'){p.hp=Math.min(p.maxHP,p.hp+20);p.sprint=5;}else{p.pulse=.55;for(const e of this.enemies)if(dist(e,p)<170+radius(p.mass))e.slow=5;if(this.boss&&dist(this.boss,p)<170+radius(p.mass))this.boss.slow=5;}this.event=this.species.ability+' activated!';this.checkAchievements();return true;}
 evolve(id){if(!this.pending||!this.availableMutations().some(m=>m.id===id))return false;this.ranks[id]=(this.ranks[id]||0)+1;const p=this.player;p.xp-=threshold(p.level);p.level++;if(id==='speed')p.speed=Math.min(380,p.speed*1.18);if(id==='armor'){p.maxHP+=25;p.hp=Math.min(p.maxHP,p.hp+25);}if(id==='digest')p.digest+=.25;if(id==='dash')p.dashCD=Math.max(.85,p.dashCD-.6);if(id==='jet'){p.dashCD=Math.max(.65,p.dashCD-.8);p.boostDuration+=.12;}if(id==='shell')p.damageFactor*=.8;if(id==='enzyme')p.digest+=.5;if(id==='reactor')p.abilityCD*=.75;p.hp=Math.min(p.maxHP,p.hp+15);this.pending=p.xp>=threshold(p.level);this.checkAchievements();return true;}
 checkAchievements(){for(const a of ACHIEVEMENTS)if(a.check(this))this.earned.add(a.id);}
 spawnBoss(){const p=this.player,x=p.x<1100?1500:1240,y=p.y<SIZE/2?1450:350,kind=BOSSES[this.bossKills%BOSSES.length],hp=kind.hp+this.bossKills*25;this.boss={x,y,mass:220+this.bossKills*60,heading:0,hp,maxHP:hp,hit:false,phase:0,kind:kind.id,attackCooldown:3,windup:0,aim:0};this.event=kind.name+' has awakened!';}
 launchBossAttack(b,kind){
 const offsets=kind.id==='warden'?Array.from({length:kind.shots},(_,i)=>i*2*Math.PI/kind.shots):kind.id==='leviathan'?[-.27,0,.27]:[0];
 for(const a of offsets){if(this.projectiles.length>=60)break;const angle=b.aim+a;this.projectiles.push({x:b.x,y:b.y,vx:Math.cos(angle)*kind.shotSpeed,vy:Math.sin(angle)*kind.shotSpeed,life:4,damage:kind.shotDamage,kind:kind.id});}
 this.event=kind.attack+'!';
 }
 stepProjectiles(dt){
 const p=this.player,pr=radius(p.mass);
 for(let i=this.projectiles.length-1;i>=0;i--){const q=this.projectiles[i];q.life-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
 if(q.life<=0||q.x<0||q.y<0||q.x>SIZE||q.y>SIZE){this.projectiles.splice(i,1);continue;}
 if(dist(p,q)<pr+7){if(p.shield>0||p.boost>0){this.projectilesBlocked++;this.event='Projectile blocked!';}else{this.damage(q.damage);this.event='Projectile impact!';}this.projectiles.splice(i,1);}
 }
 }
 stepBoss(dt){const p=this.player,b=this.boss;if(!b)return;const kind=BOSSES.find(x=>x.id===b.kind)||BOSSES[0],br=radius(b.mass),pr=radius(p.mass),d=dist(b,p);if(d<570){b.heading=Math.atan2(p.y-b.y,p.x-b.x);}else{b.heading+=dt*.65;}b.slow=Math.max(0,(b.slow||0)-dt);const speed=(kind.speed+Math.min(50,this.bossKills*8))*this.rules.enemySpeed*(this.environment?.id==='current'?1.2:1)*(b.slow>0?.45:1);b.x=clamp(b.x+Math.cos(b.heading)*speed*dt,br,SIZE-br);b.y=clamp(b.y+Math.sin(b.heading)*speed*dt,br,SIZE-br);if(b.windup>0){b.windup=Math.max(0,b.windup-dt);if(b.windup===0){this.launchBossAttack(b,kind);b.attackCooldown=kind.interval;}}else{b.attackCooldown=Math.max(0,(b.attackCooldown??3)-dt);if(b.attackCooldown===0&&d<420){b.windup=.85;b.aim=Math.atan2(p.y-b.y,p.x-b.x);this.event=kind.attack+' incoming!';}}if(p.boost<=0)b.hit=false;if(dist(b,p)<br+pr){if(p.boost>0&&!b.hit){b.hit=true;b.hp-=32+Math.min(18,p.level*2);this.event=kind.name+' struck!';if(b.hp<=0){this.boss=null;this.projectiles.length=0;this.bossKills++;this.nextBossLevel=p.level+3;this.gain(30);this.event=kind.name+' defeated!';}}else if(p.boost<=0){this.damage(kind.damage*dt);this.event=kind.name+' contact!';}}}
 step(dt,input={x:0,y:0}){if(this.dead||this.pending)return;dt=clamp(dt,0,.05);this.time+=dt;const p=this.player;this.event='';const next=eventAt(this.time);if(next&&next.id!==this.environment?.id){this.eventsSeen.add(next.id);this.event=next.name+'!';}this.environment=next;p.cooldown=Math.max(0,p.cooldown-dt);p.boost=Math.max(0,p.boost-dt);p.abilityCooldown=Math.max(0,p.abilityCooldown-dt);p.shield=Math.max(0,p.shield-dt);p.pulse=Math.max(0,p.pulse-dt);p.sprint=Math.max(0,p.sprint-dt);let mag=Math.hypot(input.x,input.y);if(mag>.04){let scale=Math.min(1,mag)/mag,sp=p.speed/(1+Math.max(0,radius(p.mass)-18)*.007)*(p.boost>0?2.5:1)*(p.sprint>0?1.6:1)*(inIce(p)?.55:1)*(this.environment?.id==='current'?1.2:1);p.x+=input.x*scale*sp*dt;p.y+=input.y*scale*sp*dt;p.heading=Math.atan2(input.y,input.x);}const pr=radius(p.mass);p.x=clamp(p.x,pr,SIZE-pr);p.y=clamp(p.y,pr,SIZE-pr);this.visited.add(biomeAt(p.x,p.y).id);if(inIce(p))this.event='Cryogenic pool · movement slowed';if(HAZARDS.some(h=>dist(h,p)<h.r+pr*.25)){this.damage(12*dt*(this.environment?.id==='spores'?2:1));this.event='Toxic bloom!';}for(let i=0;i<this.food.length;i++){let f=this.food[i];if(dist(p,f)<pr+5){this.gain(f.value*(this.environment?.id==='bloom'?2:1));p.hp=Math.min(p.maxHP,p.hp+f.value*.8);this.food[i]=this.spawnFood();this.event='Nutrients absorbed';}}
 for(let i=0;i<this.enemies.length;i++){let e=this.enemies[i],d=dist(p,e),er=radius(e.mass);const type=ENEMY_TYPES.find(k=>k.id===e.type)||{id:'legacy',speed:1,range:340,damage:1};let target=Math.atan2(p.y-e.y,p.x-e.x);if(d<type.range){if(e.mass>p.mass*1.13&&type.id!=='grazer')e.heading=target;else if(p.mass>e.mass*1.13||type.id==='grazer')e.heading=target+Math.PI;else e.heading+=dt*.9;}else e.heading+=Math.sin(this.time*.6+e.phase)*dt*.85;e.slow=Math.max(0,(e.slow||0)-dt);let speed=(76+e.mass*.12)/(1+er*.009)*this.rules.enemySpeed*type.speed*enemyPressure(p.level)*(this.environment?.id==='current'?1.2:1)*(e.slow>0?.45:1);e.x=clamp(e.x+Math.cos(e.heading)*speed*dt,er,SIZE-er);e.y=clamp(e.y+Math.sin(e.heading)*speed*dt,er,SIZE-er);d=dist(p,e);if(d<pr+er*.65){if(p.mass>e.mass*1.13){this.gain(Math.ceil(e.mass*.2));this.consumed++;this.enemies[i]=this.spawnEnemy();this.event='Organism consumed';}else if(e.mass>p.mass*1.13){this.damage(dt*(22+Math.min(45,e.mass*.23))*(p.boost>0?.3:1)*type.damage);this.event='Predator contact!';}else{const a=d>.001?Math.atan2(p.y-e.y,p.x-e.x):p.heading;p.x=clamp(p.x+Math.cos(a)*45*dt,pr,SIZE-pr);p.y=clamp(p.y+Math.sin(a)*45*dt,pr,SIZE-pr);}}}
 if(!this.boss&&p.level>=this.nextBossLevel)this.spawnBoss();this.stepBoss(dt);this.stepProjectiles(dt);this.checkAchievements();p.hp=clamp(p.hp,0,p.maxHP);if(p.hp<=0){this.dead=true;this.pending=false;}}
}
