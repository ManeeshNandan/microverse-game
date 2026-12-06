import {World,dist} from './engine.mjs';
export const LESSONS=[
 'Move your organism using the touch joystick or WASD / arrow keys.',
 'Use Dash (Space) to accelerate briefly.',
 'Use Regenerate (E) to restore vitality.',
 'Collect the glowing nutrients surrounding your cell to unlock a mutation.',
 'Choose any mutation to complete training.'
];
export function createTutorial(){const world=new World(901,{species:'amoeba',difficulty:'relaxed'});world.food=[];world.enemies=[];world.nextBossLevel=Infinity;world.player.hp=65;return {world,stage:0,origin:{x:world.player.x,y:world.player.y},dashUsed:false};}
export function advanceTutorial(t){const w=t.world,p=w.player;if(t.stage===0&&dist(p,t.origin)>=35)t.stage=1;else if(t.stage===1&&t.dashUsed)t.stage=2;else if(t.stage===2&&w.abilityUses>0){t.stage=3;const direction=p.x<900?1:-1;w.food=Array.from({length:8},(_,i)=>{const n=i%4,sign=i<4?1:-1;return {x:Math.max(20,Math.min(1780,p.x+direction*(35+n*27))),y:Math.max(20,Math.min(1780,p.y+(i<4?0:sign*32))),value:4,phase:i};});}else if(t.stage===3&&w.pending)t.stage=4;return t.stage;}
export function tutorialComplete(t){return t.stage>=4&&t.world.player.level>=2;}
