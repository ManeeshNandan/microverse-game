// Host-side simulation benchmark, not a real-device rendering benchmark.
import {performance} from 'node:perf_hooks';import {World,rng} from '../engine.mjs';
const random=rng(104),samples=[];let world=new World(104);
for(let batch=0;batch<60;batch++){const start=performance.now();for(let i=0;i<1000;i++){if(world.dead)world=new World(batch*1000+i);if(world.pending)world.evolve(world.availableMutations()[0].id);if(i%70===0)world.dash();world.step(.05,{x:random()*2-1,y:random()*2-1});}samples.push((performance.now()-start)/1000);}
samples.sort((a,b)=>a-b);console.log(JSON.stringify({steps:60000,meanMsPerStep:samples.reduce((a,b)=>a+b,0)/samples.length,p95BatchMeanMs:samples[Math.ceil(samples.length*.95)-1],environment:process.version},null,2));
