import {World,dist,threshold} from './engine.mjs';
export const LESSONS=[
 'Move your organism using the touch joystick or WASD / arrow keys.',
 'Use Dash (Space) to accelerate briefly.',
 'Use Regenerate (E) to restore vitality.',
 'Collect the glowing nutrients surrounding your cell to unlock a mutation.',
 'Choose any mutation to complete training.'
];
export function createTutorial(){const world=new World(901,{species:'amoeba',difficulty:'relaxed'});world.food=[];world.enemies=[];world.nextBossLevel=Infinity;world.player.hp=65;return {world,stage:0,origin:{x:world.player.x,y:world.player.y},dashUsed:false};}
export function advanceTutorial(t){const w=t.world,p=w.player;if(t.stage===0&&dist(p,t.origin)>=35)t.stage=1;else if(t.stage===1&&t.dashUsed)t.stage=2;else if(t.stage===2&&w.abilityUses>0){t.stage=3;w.food=Array.from({length:8},(_,i)=>{const a=i*Math.PI/4;return {x:p.x+Math.cos(a)*55,y:p.y+Math.sin(a)*55,value:4,phase:a};});}else if(t.stage===3&&w.pending)t.stage=4;return t.stage;}
export function tutorialComplete(t){return t.stage>=4&&t.world.player.level>=2;}
