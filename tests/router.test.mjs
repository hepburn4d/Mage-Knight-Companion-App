import assert from "node:assert/strict";
import {createAppRouter} from "../js/router.js";

function eventTarget(){
  const listeners=new Map();
  return {
    addEventListener(type,handler){const group=listeners.get(type)||new Set();group.add(handler);listeners.set(type,group);},
    removeEventListener(type,handler){listeners.get(type)?.delete(handler);},
    dispatch(type,event={}){for(const handler of listeners.get(type)||[])handler({type,...event,currentTarget:this});},
    listenerCount(type){return listeners.get(type)?.size||0;}
  };
}

function navButton(view){
  return Object.assign(eventTarget(),{
    dataset:{view},
    active:false,
    classList:{toggle(name,enabled){if(name==="active")thisButton.active=enabled;}}
  });
  function unused(){}
}

const root=eventTarget();
const nav=["play","reference","flow","rules"].map(view=>{
  const button=eventTarget();
  button.dataset={view};
  button.active=false;
  button.classList={toggle(name,enabled){if(name==="active")button.active=enabled;}};
  return button;
});
const calls=[];
const views={
  play:context=>calls.push(["play",context]),
  reference:()=>calls.push(["reference"]),
  flow:()=>calls.push(["flow"]),
  rules:()=>calls.push(["rules"]),
  campaign:()=>calls.push(["campaign"])
};
const router=createAppRouter({root,nav,views});

assert.equal(router.getCurrentView(),"play");
assert.deepEqual(calls[0],["play",null]);
assert.equal(nav[0].active,true);

nav[1].dispatch("click");
assert.equal(router.getCurrentView(),"reference");
assert.deepEqual(calls.at(-1),["reference"]);
assert.equal(nav[1].active,true);
assert.equal(nav[0].active,false);

root.dispatch("click",{target:{closest:selector=>selector==="[data-view]"?{dataset:{view:"flow"}}:null}});
assert.equal(router.getCurrentView(),"flow");
assert.deepEqual(calls.at(-1),["flow"]);

root.dispatch("campaign-launch",{detail:{campaignId:"short-apocalypse"}});
assert.equal(router.getCurrentView(),"play");
assert.deepEqual(calls.at(-1),["play",{campaignId:"short-apocalypse"}]);

root.dispatch("play-home");
assert.deepEqual(calls.at(-1),["play",null]);

router.navigate("campaign");
assert.equal(router.getCurrentView(),"campaign");
assert.deepEqual(calls.at(-1),["campaign"]);

router.destroy();
assert.equal(root.listenerCount("click"),0);
assert.equal(root.listenerCount("play-home"),0);
assert.equal(root.listenerCount("campaign-launch"),0);
assert.equal(nav[0].listenerCount("click"),0);

console.log("App router tests passed.");
