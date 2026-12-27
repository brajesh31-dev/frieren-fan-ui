'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '59b95839ade035f9b05ab1751e4d3e773096fc34';
const TESTS_SHA256 = 'b62607c913f1990c2132fb03575ce988b54097d1e8e6455df7c5750c5012f02f';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/frieren-fan-ui';
const HELD = ["moonlit-panel-compare", "trail-weave"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.FRIEREN_SOURCE
  ? path.resolve(process.env.FRIEREN_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.FRIEREN_AUDIT
  ? path.resolve(process.env.FRIEREN_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '8b95afd7b2d4a7f7a00e9070b586602c92a24e692a40a304206f583fd2fb7bbb');
  // Static reviewed copy of only the 25 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"pathfinder-map",run:async(page,downloadFile)=>{assert.match(await page.locator('#route').textContent(),/6 model units/);await page.locator('#closed').check();assert.match(await page.locator('#route').textContent(),/10 model units/);await page.locator('#end').selectOption('Bridge');assert.equal(await page.locator('#route').textContent(),'No route');}},
{name:"signpost-bearing",run:async(page,downloadFile)=>{assert.equal(await page.locator('#direction').textContent(),'45° · NE');await page.locator('#reverse').click();assert.equal(await page.locator('#direction').textContent(),'225° · SW');await page.locator('#north').click();assert.equal(await page.locator('#needle').getAttribute('transform'),'rotate(0 130 130)');}},
{name:"trail-progress",run:async(page,downloadFile)=>{await page.locator('#end').click();assert.equal(await page.locator('#summary').textContent(),'100% COMPLETE');assert.equal(Number(await page.locator('#marker').getAttribute('cx')),300);await page.locator('#start').click();assert.equal(Number(await page.locator('#marker').getAttribute('cy')),180);}},
{name:"journey-calendar",run:async(page,downloadFile)=>{assert.equal(await page.locator('#arrival').textContent(),'2027-01-04');await page.locator('#day').fill('2028-03-01');await page.locator('#days').fill('-1');assert.equal(await page.locator('#arrival').textContent(),'2028-02-29');}},
{name:"itinerary-order",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Later Village'}).click();assert.equal(await page.locator('#stops h3').first().textContent(),'Forest inn');let data=JSON.parse(await downloadFile('Export route order','itinerary.json'));assert.equal(data[1].stop,'Village');await page.locator('#undo').click();assert.equal(await page.locator('#stops h3').first().textContent(),'Village');}},
{name:"pack-balance",run:async(page,downloadFile)=>{assert.equal(await page.locator('#result').textContent(),'Left +1 tokens');await page.locator('#swap').click();assert.equal(await page.locator('#result').textContent(),'Right +1 tokens');await page.locator('#equal').click();assert.equal(await page.locator('#beam').getAttribute('transform'),'rotate(0 170 88)');}},
{name:"supply-shares",run:async(page,downloadFile)=>{assert.equal(await page.locator('#remainder').textContent(),'2 remaining tokens');await page.locator('#tokens').fill('24');await page.locator('#people').fill('4');assert.equal(await page.locator('#shares .card').count(),4);assert.equal(await page.locator('.tokens span').count(),24);}},
{name:"coin-purse",run:async(page,downloadFile)=>{assert.equal(await page.locator('#total').textContent(),'27 points');await page.locator('#break').click();assert.equal(await page.locator('#total').textContent(),'27 points');assert.equal(await page.locator('.coin').count(),6);await page.locator('#clear').click();assert.equal(await page.locator('#total').textContent(),'0 points');}},
{name:"trader-inventory",run:async(page,downloadFile)=>{await page.locator('#category').selectOption('Paper');await page.locator('#order').selectOption('stock');assert.equal(await page.locator('#items h3').first().textContent(),'Map scroll');await page.getByRole('button',{name:'Reserve Map scroll'}).click();await page.locator('#available').check();assert.equal(await page.locator('#items .card').count(),1);await page.locator('#available').uncheck();await page.getByRole('button',{name:'Release Map scroll'}).click();}},
{name:"travel-journal",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#entries small').first().textContent(),'2026-12-23');await page.getByRole('button',{name:'Remove 2'}).click();await page.locator('#undo').click();assert.equal(JSON.parse(await downloadFile('Export journal','travel-journal.json'))[0].id,2);}},
{name:"sigil-geometry",run:async(page,downloadFile)=>{await page.locator('#n').fill('10');await page.locator('#step').fill('4');assert.equal(await page.locator('#lines line').count(),10);assert.equal(await page.locator('#summary').textContent(),'10 POINTS · STEP 4');assert.match(await downloadFile('Download decorative SVG','decorative-sigil.svg'),/line/);}},
{name:"ink-blender",run:async(page,downloadFile)=>{await page.locator('#a').fill('#000000');await page.locator('#b').fill('#ffffff');await page.locator('#ratio').fill('50');assert.equal(await page.locator('#hex').textContent(),'#808080');await page.locator('#swap').click();assert.equal(JSON.parse(await downloadFile('Export blend','ink-blend.json')).mix,'#808080');}},
{name:"mosaic-rotation",run:async(page,downloadFile)=>{await page.locator('#rotate').click();assert.equal(await page.getByRole('button',{name:'Tile 1 gold'}).count(),1);await page.locator('#undo').click();assert.equal(await page.getByRole('button',{name:'Tile 1 sage'}).count(),1);await page.getByRole('button',{name:'Tile 2 cream'}).click();assert.equal(await page.getByRole('button',{name:'Tile 2 sage'}).count(),1);}},
{name:"star-links",run:async(page,downloadFile)=>{await page.locator('#connect').click();await page.locator('#connect').click();assert.match(await page.locator('#status').textContent(),/new pair/);assert.equal(await page.locator('#links line').count(),1);await page.locator('#undo').click();assert.equal(await page.locator('#links line').count(),0);}},
{name:"lunar-page",run:async(page,downloadFile)=>{assert.equal(await page.locator('#lit').textContent(),'50.0% illuminated');await page.getByRole('button',{name:'Full',exact:true}).click();assert.equal(await page.locator('#lit').textContent(),'100.0% illuminated');await page.getByRole('button',{name:'New',exact:true}).click();assert.equal(await page.locator('#light').getAttribute('d'),'');}},
{name:"memory-years",run:async(page,downloadFile)=>{assert.equal(await page.locator('#span').textContent(),'41 years between memories');await page.locator('#era').selectOption('Earlier');assert.equal(await page.locator('#timeline .card').count(),2);await page.locator('#second').selectOption('Village');assert.equal(await page.locator('#span').textContent(),'20 years between memories');}},
{name:"guild-notices",run:async(page,downloadFile)=>{await page.locator('#query').fill('map');assert.equal(await page.locator('#notices .card').count(),1);await page.getByRole('button',{name:'Favorite Village map'}).click();await page.locator('#clear').click();await page.locator('#favorites').check();assert.equal(await page.locator('#notices .card').count(),1);}},
{name:"inn-night-math",run:async(page,downloadFile)=>{assert.equal(await page.locator('#total').textContent(),'72 points');await page.locator('#nights').fill('4');await page.locator('#rate').selectOption('18');assert.equal(JSON.parse(await downloadFile('Export estimate','inn-estimate.json')).total,144);}},
{name:"grimoire-bookmark",run:async(page,downloadFile)=>{await page.locator('#mark').click();await page.locator('#page').fill('80');await page.locator('#restore').click();assert.equal(await page.locator('#page').inputValue(),'45');assert.equal(await page.locator('#summary').textContent(),'37.5% READ');}},
{name:"letter-sort",run:async(page,downloadFile)=>{await page.locator('#file').click();assert.equal(await page.locator('#summary').textContent(),'1/4 FILED');await page.locator('#folder').selectOption('Archive');await page.locator('#file').click();assert.match(await page.locator('#letters .card').nth(2).textContent(),/Meadow note/);await page.locator('#undo').click();assert.match(await page.locator('#letters .card').first().textContent(),/Meadow note/);}},
{name:"flower-sigil",run:async(page,downloadFile)=>{await page.locator('#count').fill('9');await page.locator('#width').fill('32');assert.equal(await page.locator('#petals ellipse').count(),9);assert.equal(await page.locator('#petals ellipse').first().getAttribute('rx'),'32');assert.match(await downloadFile('Export flower','flower.svg'),/ellipse/);}},
{name:"camp-clock",run:async(page,downloadFile)=>{assert.equal(await page.locator('#readout').textContent(),'00:30 · next day');await page.locator('#time').fill('00:15');await page.locator('#shift').fill('-60');assert.equal(await page.locator('#readout').textContent(),'23:15 · previous day');}},
{name:"spellbook-lettering",run:async(page,downloadFile)=>{await page.locator('#size').fill('26');await page.locator('#line').fill('20');assert.equal(await page.locator('#body').evaluate(e=>getComputedStyle(e).lineHeight),'52px');assert.equal(JSON.parse(await downloadFile('Export typography','lettering.json')).size,26);}},
{name:"memory-pairs",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 4',exact:true}).click();assert.match(await page.locator('#result').textContent(),/1\/4 pairs/);await page.getByRole('button',{name:'Card 2',exact:true}).click();await page.getByRole('button',{name:'Card 3',exact:true}).click();await page.locator('#hide').click();assert.equal(await page.getByRole('button',{name:'Card 2',exact:true}).count(),1);}},
{name:"river-crossing",run:async(page,downloadFile)=>{assert.match(await page.locator('#result').textContent(),/Depart 16:00 · wait 45 min · arrive 16:30/);await page.locator('#time').fill('22:00');assert.match(await page.locator('#result').textContent(),/08:00 \+1 day/);await page.locator('#duration').fill('45');assert.match(await page.locator('#result').textContent(),/08:45 \+1 day/);}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length - HELD.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  assert.equal(tests.length,25);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    assert.equal(t.run.toString(),reviewed.get(t.name),'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), catalog = readJSON(path.join(root, 'catalog.json'));
  const libraryManifest=readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/frieren-fan-ui');
  assert.deepEqual(sorted(catalog.components.map(c=>c.slug)),sorted(libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json')))));
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.3.0');
  assert.equal(audit.umbrellaBaseName, 'frieren-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 27);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,25);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style, c.slug + '/types/component.d.ts'];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'frieren-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-frieren-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.ok(src.endsWith('/types/component.d.ts'), 'Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.FRIEREN_MODE, archiveRoot = process.env.FRIEREN_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set FRIEREN_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set FRIEREN_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'frieren-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:true});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async(button,filename)=>{
            const [dl]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:button}).click()]);
            assert.equal(dl.suggestedFilename(),filename);
            assert.equal(await dl.failure(),null,'Actual local download failed');
            const saved=await dl.path();
            assert.ok(saved,'Download bytes missing');
            return fsp.readFile(saved,'utf8');
          };
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*3,'exact installed JS/CSS/type matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

