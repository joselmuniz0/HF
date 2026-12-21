import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const htmlPath=process.argv[2]||'app-source/src/index.html';
const html=fs.readFileSync(htmlPath,'utf8');
assert.ok(html.includes('HF_HOME_DASHBOARD_NATIVE_V1'),'dashboard marker missing');
const match=html.match(/<script id="HF_HOME_DASHBOARD_JS_V1">([\s\S]*?)<\/script>/);
assert.ok(match,'dashboard script not injected');

let mutationObserver;
let callbackCalls=0;
const main={};
const listeners={};
const data={
  athletes:[{id:'a1',name:'Fausto'}],
  sessions:[{date:'2026-12-01',ath:'a1',type:'Snatch',load:55}],
  evaluations:[{id:'e1'}]
};
const makeElement=(initial='')=>{
  let text=initial,markup=initial;
  const el={listeners:{},dataset:{},disabled:false};
  Object.defineProperty(el,'textContent',{get(){return text},set(v){v=String(v);if(v===text)return;text=v;mutationObserver?.callback([{target:el}]);}});
  Object.defineProperty(el,'innerHTML',{get(){return markup},set(v){v=String(v);if(v===markup)return;markup=v;mutationObserver?.callback([{target:el}]);}});
  el.addEventListener=(name,fn)=>{el.listeners[name]=fn};
  el.click=()=>el.listeners.click?.();
  return el;
};
const ids={
 hfHomeAthletes:makeElement('0'),
 hfHomeSessions:makeElement('0'),
 hfHomeAnalyses:makeElement('0'),
 hfHomeRecent:makeElement('<div>placeholder</div>')
};
const buttons=['analisis','sesiones','atletas','biblioteca','equipo','intercambio'].map(id=>{
 const el=makeElement();el.dataset.hfHomeTab=id;return el;
});
const document={
 hidden:false,
 querySelector(sel){return sel==='main'?main:null},
 querySelectorAll(sel){return sel==='[data-hf-home-tab]'?buttons:[]},
 getElementById(id){return ids[id]||null},
 addEventListener(name,fn){listeners[name]=fn}
};
class MockMutationObserver{
 constructor(callback){this.callback=(mutations)=>{callbackCalls++;callback(mutations)};mutationObserver=this}
 observe(target,options){this.target=target;this.options=options}
}
const localStorage={getItem(key){return JSON.stringify(data[key.replace(/^hf_/,'')]||[])}};
const window={showTab(id){window.lastTab=id},addEventListener(name,fn){listeners['window:'+name]=fn}};
const sandbox={window,document,localStorage,MutationObserver:MockMutationObserver,queueMicrotask,console};
vm.runInNewContext(match[1],sandbox,{timeout:1000});

assert.equal(ids.hfHomeAthletes.textContent,'1');
assert.equal(ids.hfHomeSessions.textContent,'1');
assert.equal(ids.hfHomeAnalyses.textContent,'1');
assert.match(ids.hfHomeRecent.innerHTML,/Snatch/);
assert.ok(mutationObserver,'observer was not created');

// Simulate an unrelated app DOM change and a data refresh; observer writes must settle.
data.sessions.push({date:'2026-12-01',ath:'a1',type:'Clean & Jerk',load:90});
mutationObserver.callback([{target:main}]);
await new Promise(resolve=>setTimeout(resolve,0));
assert.equal(ids.hfHomeSessions.textContent,'2');
assert.match(ids.hfHomeRecent.innerHTML,/Clean &amp; Jerk/);
assert.ok(callbackCalls<50,'observer refresh loop detected');

// Home shortcuts must invoke the app tab function.
buttons[0].click();
assert.equal(window.lastTab,'analisis');
console.log('PASS: dashboard counters/recent activity update without observer loop; home shortcut navigates.');
