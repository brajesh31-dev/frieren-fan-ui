'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),base=path.join(__dirname,'..'),read=f=>JSON.parse(fs.readFileSync(path.join(base,f),'utf8'));
test('Lunar Page: source, package and fixture contracts agree',()=>{
const c=read('component.json'),m=read('package.json'),a=read('contracts/controls.json'),o=read('contracts/outputs.json'),s=read('examples/scenario.json'),f=read('tests/fixtures/expected-state.json'),i=read('tests/fixtures/initial-state.json'),t=read('design/tokens.json');
assert.equal(c.slug,"lunar-page");assert.equal(c.package,m.name);assert.equal(m.private,true);assert.equal(a.component,c.slug);assert.equal(o.component,c.slug);assert.equal(s.component,c.slug);assert.equal(f.component,c.slug);assert.equal(i.component,c.slug);assert.equal(t.component,c.slug);assert.deepEqual(s.expected,{selector:f.selector,text:f.text});assert.ok(s.actions.length);
for(const key of ['entry','style','script','art','example','exampleScenario','browserTest','staticTest','contracts'])assert.ok(fs.existsSync(path.join(base,c[key])),key);
const source=fs.readFileSync(path.join(base,c.entry),'utf8'),css=fs.readFileSync(path.join(base,c.style),'utf8'),types=fs.readFileSync(path.join(base,'types/component.d.ts'),'utf8');
for(const x of [...a.controls,...o.outputs]){assert.ok(source.includes('id="'+x.id+'"'),x.id);assert.ok(types.includes(JSON.stringify(x.id)),x.id)}
for(const [k,v] of Object.entries(t.customProperties))assert.ok(css.includes(k)&&css.includes(v),k);
// Validate declared native attributes independently against the actual source.
for (const control of a.controls) {
  const match=[...source.matchAll(/<([a-z][a-z0-9-]*)(\s[^>]*?)?>/gi)].find(m=>m[1].toLowerCase()===control.tag&&new RegExp('\\bid="'+control.id+'"').test(m[2]||''));
  assert.ok(match,'missing actual native '+control.tag+'#'+control.id);
  const attrs=new Map([...match[2].matchAll(/([a-z][a-z0-9-]*)(?:="([^"]*)")?/gi)].map(x=>[x[1],x[2]??null]));
  for(const [key,value] of Object.entries(control.attributes)) assert.equal(attrs.get(key),value,control.id+'.'+key);
  assert.deepEqual(i.controlDefaults[control.id],control.attributes,'baseline fixture differs for '+control.id);
  if(control.options){
    const inside=source.slice(match.index+match[0].length).split('</select>')[0];
    const options=[...inside.matchAll(/<option(?:\s+([^>]*))?>([^<]*)<\/option>/gi)].map(m=>({value:/\bvalue="([^"]*)"/.exec(m[1]||'')?.[1]??m[2],label:m[2],selected:/\bselected\b/.test(m[1]||'')}));
    assert.deepEqual(options,control.options,control.id+' options changed');
  }
}
for(const action of s.actions){
  assert.ok(['value','click','named'].includes(action.kind));
  if(action.kind==='named'){assert.ok(action.selector.trim());continue;}
  const control=a.controls.find(x=>'#'+x.id===action.selector);
  assert.ok(control,'fixture target missing '+action.selector);
  if(action.kind==='value'){
    assert.equal(typeof action.value,'string');
    if(control.options)assert.ok(control.options.some(x=>x.value===action.value),'invalid fixture option');
    if(control.attributes.min!=null&&control.attributes.max!=null&&['range','number'].includes(control.attributes.type)){
      assert.ok(Number(action.value)>=Number(control.attributes.min)&&Number(action.value)<=Number(control.attributes.max),'fixture outside declared range');
    }
  }
}
assert.ok(o.outputs.some(x=>'#'+x.id===s.expected.selector.split(' ')[0]),'fixture result must target actual static output');
for(const f of ['component.json','API.md','contracts','types','design','docs','examples','tests'])assert.ok(m.files.includes(f),'missing package allowlist '+f);
for(const control of a.namedControls){
  assert.ok(source.includes('<button '+control.attribute+'="'+control.value+'">'+control.label+'</button>'),'named phase button missing: '+control.label);
}
assert.equal(require('./example.cjs').name,c.slug)
});
