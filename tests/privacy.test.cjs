const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const privacy=fs.readFileSync(path.join(__dirname,'../privacy/index.html'),'utf8');
test('privacy explains hosted query transfer, pre-confirmation limit and Limited Use commitment',()=>{
 for(const term of ['GitHub Pages','including before confirmation','Limited Use requirements','search-page URL','Chrome’s history database'])assert(privacy.includes(term),term);
 assert(!privacy.includes('support team receives your selected reason, comment, extension version, and form language by email'));
 assert(privacy.includes('Email notifications depend'));
});
