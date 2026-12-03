const test=require('node:test');const assert=require('node:assert/strict');const vm=require('node:vm');const fs=require('node:fs');const path=require('node:path');
const dir=path.join(__dirname,'../search');const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');const config=fs.readFileSync(path.join(dir,'search-config.js'),'utf8');const script=fs.readFileSync(path.join(dir,'search.js'),'utf8');
function setup(query,lang='en'){
 const ids=['heading','status','help','query-label','engine-label','submit','privacy-note','privacy','query','engine','fallback','search-form'];
 const nodes=Object.fromEntries(ids.map(id=>[id,{textContent:'',value:id==='engine'?'google':'',hidden:id==='fallback',children:[],append(n){this.children.push(n)},addEventListener(k,fn){this[k]=fn}}]));
 const destinations=[],timers=[];const document={documentElement:{},getElementById:id=>nodes[id],createElement:()=>({})};
 const ctx=vm.createContext({document,navigator:{language:lang},URL,location:{href:'https://defaultsearch.online/search/?q='+encodeURIComponent(query),replace:url=>destinations.push(url)},setTimeout:fn=>timers.push(fn)});
 vm.runInContext(config,ctx);vm.runInContext(script,ctx);return{nodes,destinations,timers};
}
test('standalone page waits for extension, then offers explicit manual fallback',()=>{
 const t=setup('test');assert.equal(t.destinations.length,0);assert(t.nodes.fallback.hidden);t.timers[0]();assert(!t.nodes.fallback.hidden);assert.equal(t.nodes.engine.children.length,9);
 t.nodes.engine.value='ecosia';let prevented=false;t.nodes['search-form'].submit({preventDefault(){prevented=true}});assert(prevented);assert.equal(new URL(t.destinations[0]).hostname,'www.ecosia.org');
});
test('query text remains inert and is encoded correctly in manual search',()=>{
 const query='кошка & + # <script>alert(1)</script>';const t=setup(query,'ru-RU');assert.equal(t.nodes.query.value,query);assert.equal(t.nodes['query-label'].textContent,'Поисковый запрос');t.nodes['search-form'].submit({preventDefault(){}});assert.equal(new URL(t.destinations[0]).searchParams.get('q'),query);
});
test('missing query shows form immediately, and search page has no external scripts/fonts or referrer leakage',()=>{
 const t=setup('');assert(!t.nodes.fallback.hidden);t.nodes['search-form'].submit({preventDefault(){}});assert.equal(t.destinations.length,0);
 assert(html.includes('name="referrer" content="no-referrer"'));assert(html.includes("script-src 'self'"));
 for(const match of html.matchAll(/<script[^>]+src="([^"]+)"/g))assert(!match[1].startsWith('http'));
 assert(!html.includes('fonts.googleapis'));
});
