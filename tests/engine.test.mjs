import test from 'node:test';import assert from 'node:assert/strict';import {World,SIZE,radius,threshold} from '../engine.mjs';
test('seeded worlds are reproducible',()=>{assert.deepEqual(new World(42).food,new World(42).food)});
test('movement and world bounds',()=>{const w=new World(1);w.food=[];w.enemies=[];const x=w.player.x;w.step(.05,{x:1,y:0});assert.ok(w.player.x>x);w.player.x=SIZE;w.step(.05,{x:1,y:0});assert.ok(w.player.x<=SIZE-radius(w.player.mass))});
test('mutation unlock and growth',()=>{const w=new World(1);w.gain(threshold(1));assert.ok(w.pending);assert.equal(w.evolve('armor'),true);assert.equal(w.player.maxHP,125);assert.equal(w.player.level,2);assert.equal(w.pending,false);assert.equal(w.evolve('speed'),false)});
test('dash respects cooldown',()=>{const w=new World(1);assert.equal(w.dash(),true);assert.equal(w.dash(),false);w.food=[];w.enemies=[];for(let i=0;i<62;i++)w.step(.05);assert.equal(w.dash(),true)});
test('predator contact damages player',()=>{const w=new World(1);w.food=[];w.enemies=[{...w.player,mass:100,phase:0}];w.step(.05);assert.ok(w.player.hp<100);w.player.hp=.01;w.step(.05);assert.ok(w.dead)});
test('smaller cells can be consumed',()=>{const w=new World(1);w.food=[];w.enemies=[{...w.player,mass:5,phase:0}];w.step(.05);assert.ok(w.player.mass>24);assert.ok(w.player.score>0)});
test('food is replenished and increases score',()=>{const w=new World(1);w.enemies=[];w.food=[{...w.player,value:4}];w.step(.05);assert.equal(w.food.length,1);assert.equal(w.player.score,40)});
