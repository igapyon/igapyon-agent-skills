import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cli=fileURLToPath(new URL('../skills/igapyon-agent-skills-installer/lib/install.mjs', import.meta.url));
const fixture=Buffer.from('UEsDBBQAAAAAAAJgnF0AAAAAAAAAAAAAAAAbAAAAYnVuZGxlL0VYVEVSTkFMX1NLSUxMUy5sb2NrUEsDBBQAAAAAAAJgnF3xhmx6AwAAAAMAAAAaAAAAYnVuZGxlL3NraWxscy9vbmUvU0tJTEwubWRvbmVQSwMEFAAAAAAAAmCcXWaKyhEDAAAAAwAAABoAAABidW5kbGUvc2tpbGxzL3R3by9TS0lMTC5tZHR3b1BLAQIUAxQAAAAAAAJgnF0AAAAAAAAAAAAAAAAbAAAAAAAAAAAAAACAAQAAAABidW5kbGUvRVhURVJOQUxfU0tJTExTLmxvY2tQSwECFAMUAAAAAAACYJxd8YZsegMAAAADAAAAGgAAAAAAAAAAAAAAgAE5AAAAYnVuZGxlL3NraWxscy9vbmUvU0tJTEwubWRQSwECFAMUAAAAAAACYJxdZorKEQMAAAADAAAAGgAAAAAAAAAAAAAAgAF0AAAAYnVuZGxlL3NraWxscy90d28vU0tJTEwubWRQSwUGAAAAAAMAAwDZAAAArwAAAAAA','base64');
function invoke(home,args) {return spawnSync(process.execPath,[cli,...args],{encoding:'utf8',env:{...process.env,HOME:home,USERPROFILE:home}});}
test('all destinations preserve non-targets and delete selected extras',()=>{
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'installer-node-test-'));
 try {
  const zip=path.join(home,'bundle.zip');fs.writeFileSync(zip,fixture);
  for(const host of ['.codex','.claude']) {const root=path.join(home,host,'skills');fs.mkdirSync(path.join(root,'seed'),{recursive:true});fs.writeFileSync(path.join(root,'seed','SKILL.md'),'seed');fs.mkdirSync(path.join(root,'one'));fs.writeFileSync(path.join(root,'one','SKILL.md'),'old');fs.writeFileSync(path.join(root,'one','remove'),'x');}
  const args=['--host','all','--mode','selected','--skill','one','--zip',zip,'--workplace',path.join(home,'work')];
  let r=invoke(home,args);assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/delete remove/);assert.ok(fs.existsSync(path.join(home,'.codex/skills/one/remove')));
  r=invoke(home,[...args,'--apply']);assert.equal(r.status,0,r.stderr);
  for(const h of ['.codex','.claude']) {assert.equal(fs.readFileSync(path.join(home,h,'skills/one/SKILL.md'),'utf8'),'one');assert.ok(!fs.existsSync(path.join(home,h,'skills/one/remove')));assert.ok(fs.existsSync(path.join(home,h,'skills/seed/SKILL.md')));}
  const history=JSON.parse(fs.readFileSync(path.join(home,'work/agent-skills-installer/history.json')));
  assert.equal(Object.keys(history).length,2);
 } finally {fs.rmSync(home,{recursive:true,force:true});}
});
test('empty destination refuses all modes',()=>{
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'installer-node-test-'));
 try {const zip=path.join(home,'bundle.zip');fs.writeFileSync(zip,fixture);fs.mkdirSync(path.join(home,'empty'));for(const mode of ['all','installed-only','selected']) {const r=invoke(home,['--dest',path.join(home,'empty'),'--mode',mode,...(mode==='selected'?['--skill','one']:[]),'--zip',zip,'--apply']);assert.notEqual(r.status,0);assert.match(r.stderr,/already contain/);}assert.deepEqual(fs.readdirSync(path.join(home,'empty')),[]);}
 finally {fs.rmSync(home,{recursive:true,force:true});}
});
