'use strict';
// Use original existing suites byte-for-byte in a temporary edition directory.
// Never modify existing tests to fit a new fixture. Gallery and standalone suites resolve their root from __dirname.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),cp=require('node:child_process');const root=path.resolve(__dirname,'..'),edition=path.resolve(process.argv[2]||'');assert.ok(process.argv[2]&&edition!==root&&fs.existsSync(path.join(edition,'index.html')));const target=path.join(edition,'tools');assert.ok(!fs.existsSync(target),'Stage must omit tooling directory');fs.mkdirSync(target);
try{for(const f of ['test-components.cjs','test-gallery.cjs','verify-all.cjs'])fs.copyFileSync(path.join(__dirname,f),path.join(target,f));const result=cp.spawnSync(process.execPath,[path.join(target,'verify-all.cjs')],{stdio:'inherit',env:process.env});assert.equal(result.status,0)}finally{fs.rmSync(target,{recursive:true,force:true})}
