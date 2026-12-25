'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),destination=path.resolve(process.argv[2]||'_site'),catalog=require('../catalog.json');
assert.notEqual(destination,root);
if(fs.existsSync(destination)){assert.ok(fs.statSync(destination).isDirectory());assert.equal(fs.readdirSync(destination).length,0,'Build destination must be empty');}
else fs.mkdirSync(destination,{recursive:true});
function copy(relative){const f=path.join(root,relative),target=path.join(destination,relative);fs.mkdirSync(path.dirname(target),{recursive:true});fs.cpSync(f,target,{recursive:true});}
for(const f of ['index.html','gallery.css','gallery.js','art','catalog.json'])copy(f);
for(const c of catalog.components)for(const item of [c.entry,c.style,c.script,c.art,'examples/index.html','examples/demo.css','examples/demo.js',c.exampleScenario])copy(path.join(c.slug,item));
const base='https://brajesh31-dev.github.io/frieren-fan-ui/';
const urls=[base,...catalog.components.map(c=>new URL(c.slug+'/',base).href)];
assert.equal(new Set(urls).size,1+catalog.components.length);assert.ok(urls.every(u=>u.startsWith(base)));
fs.writeFileSync(path.join(destination,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>'  <url><loc>'+u.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</loc></url>').join('\n')+'\n</urlset>\n');
function walk(p){return fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(p,e.name)):[path.join(p,e.name)]);}
const files=walk(destination);assert.equal(files.filter(f=>f.endsWith('.html')).length,1+catalog.components.length*2);assert.equal(catalog.components.filter(c=>c.art.endsWith('.webp')).length,25,'Preserve 25 original WebP chapters');assert.equal(files.filter(f=>f.endsWith('.webp')).length,26);assert.equal(files.filter(f=>f.endsWith('.svg')).length,catalog.components.filter(c=>c.art.endsWith('.svg')).length);for(const c of catalog.components)assert.ok(fs.existsSync(path.join(destination,c.slug,c.entry))&&fs.existsSync(path.join(destination,c.slug,c.art)));
console.log('Pages artifact',files.length,'runtime and example files.');
