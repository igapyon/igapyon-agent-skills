#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const hosts = {codex:'.codex', claude:'.claude', copilot:'.copilot', gemini:'.gemini', opencode:'.config/opencode', cursor:'.cursor', agents:'.agents'};
const repo = 'igapyon/igapyon-agent-skills';
const assetPattern = /^igapyon-agent-skills-[0-9][a-zA-Z0-9.+-]*\.zip$/;
const exists = p => { try { return fs.lstatSync(p); } catch (e) { if (e.code === 'ENOENT') return null; throw e; } };
const installed = p => { const a=exists(p); if (!a?.isDirectory() || a.isSymbolicLink()) return false; const b=exists(path.join(p,'SKILL.md')); return !!(b?.isFile() && !b.isSymbolicLink()); };
const expand = p => path.resolve(p === '~' ? os.homedir() : p.startsWith('~/') || p.startsWith('~\\') ? path.join(os.homedir(),p.slice(2)) : p);
function discover() {
  return Object.entries(hosts).flatMap(([host, folder]) => {
    const dir=path.join(os.homedir(), folder, 'skills');
    const stat=exists(dir);
    return stat?.isDirectory() && !stat.isSymbolicLink() ? [{host,path:dir,eligible:fs.readdirSync(dir).some(n=>installed(path.join(dir,n)))}] : [];
  });
}
function run(program, args) {
  const r=spawnSync(program,args,{encoding:'utf8',maxBuffer:64*1024*1024,windowsHide:true});
  if(r.error) throw r.error;
  if(r.status!==0) throw new Error(r.stderr.trim() || program+' failed');
  return r.stdout;
}
function source(options, temp) {
  if(options.zip) return {file:expand(options.zip),tag:null};
  const endpoint='repos/'+repo+'/releases';
  const releases=options.tag ? [JSON.parse(run('gh',['api',endpoint+'/tags/'+encodeURIComponent(options.tag)]))] : JSON.parse(run('gh',['api','--paginate','--slurp',endpoint+'?per_page=100'])).flat();
  for(const release of releases) {
    if(release.draft || (release.prerelease && !options.tag)) continue;
    const names=release.assets.filter(a=>assetPattern.test(a.name)).map(a=>a.name);
    if(names.length>1) throw new Error('Multiple distribution ZIPs on '+release.tag_name);
    if(names.length) {
      run('gh',['release','download','--repo',repo,'--pattern',names[0],'--dir',temp,'--',release.tag_name]);
      return {file:path.join(temp,names[0]),tag:release.tag_name};
    }
  }
  throw new Error('No distribution ZIP found');
}
function crc32(data) {
  let crc=0xffffffff;
  for(const byte of data) {
    crc ^= byte;
    for(let i=0;i<8;i++) crc=(crc>>>1)^(-(crc&1)&0xedb88320);
  }
  return (crc^0xffffffff)>>>0;
}
function readArchive(file) {
  const b=fs.readFileSync(file); let end=-1;
  for(let i=b.length-22;i>=Math.max(0,b.length-65557);i--) {
    if(b.readUInt32LE(i)===0x06054b50 && i+22+b.readUInt16LE(i+20)===b.length) {end=i;break;}
  }
  if(end<0) throw new Error('Invalid ZIP: missing directory');
  const count=b.readUInt16LE(end+10), size=b.readUInt32LE(end+12), start=b.readUInt32LE(end+16);
  if(b.readUInt16LE(end+4)||b.readUInt16LE(end+6)||count!==b.readUInt16LE(end+8)||count===0xffff||size===0xffffffff||start===0xffffffff||start+size!==end) throw new Error('Unsupported ZIP directory');
  const entries=[], seen=new Set(); let offset=start;
  for(let i=0;i<count;i++) {
    if(offset+46>end || b.readUInt32LE(offset)!==0x02014b50) throw new Error('Invalid ZIP directory entry');
    const flags=b.readUInt16LE(offset+8), method=b.readUInt16LE(offset+10), crc=b.readUInt32LE(offset+16), compressed=b.readUInt32LE(offset+20), uncompressed=b.readUInt32LE(offset+24);
    const nl=b.readUInt16LE(offset+28), el=b.readUInt16LE(offset+30), cl=b.readUInt16LE(offset+32), local=b.readUInt32LE(offset+42), ext=b.readUInt32LE(offset+38), creator=b.readUInt16LE(offset+4)>>>8;
    if(offset+46+nl+el+cl>end || flags&1 || ![0,8].includes(method)) throw new Error('Unsupported ZIP entry');
    const name=b.subarray(offset+46,offset+46+nl).toString('utf8');
    if(name.includes('\ufffd')) throw new Error('Invalid ZIP filename encoding');
    const trimmed=name.replace(/\/$/,''); const parts=trimmed.split('/');
    if(!trimmed || parts.some(x=>!x || x==='.' || x==='..' || /[\x00-\x1f\\:*?"<>|]/.test(x) || /[. ]$/.test(x) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(x))) throw new Error('Unsafe ZIP path: '+name);
    const key=trimmed.normalize('NFC').toLowerCase();
    if(seen.has(key)) throw new Error('Duplicate ZIP path: '+name);
    seen.add(key);
    const mode=creator===3 ? ext>>>16 : 0, type=mode&0xf000;
    if(type && type!==0x8000 && type!==0x4000) throw new Error('Unsupported ZIP entry: '+name);
    const dir=name.endsWith('/');
    if(local+30>start || b.readUInt32LE(local)!==0x04034b50) throw new Error('Invalid local ZIP entry');
    const localName=b.subarray(local+30,local+30+b.readUInt16LE(local+26)).toString('utf8');
    if(localName!==name || b.readUInt16LE(local+8)!==method) throw new Error('ZIP entry mismatch');
    const dataOffset=local+30+b.readUInt16LE(local+26)+b.readUInt16LE(local+28);
    if(dataOffset+compressed>start) throw new Error('Invalid ZIP data bounds');
    entries.push({parts,dir,mode,method,crc,compressed,uncompressed,dataOffset});
    offset+=46+nl+el+cl;
  }
  if(offset!==end) throw new Error('Invalid ZIP directory size');
  const roots=new Set(entries.map(e=>e.parts[0])), prefix=roots.has('skills')?0:1;
  if(prefix && roots.size!==1) throw new Error('Expected distribution ZIP');
  if(!entries.some(e=>e.parts.slice(prefix).join('/')==='EXTERNAL_SKILLS.lock' && !e.dir)) throw new Error('Missing EXTERNAL_SKILLS.lock');
  const files=new Map(), dirs=new Set(), names=new Set();
  for(const e of entries) {
    const parts=e.parts.slice(prefix);
    if(parts[0]!=='skills'||parts.length<2) continue;
    const name=parts[1];
    if(!/^[a-z0-9][a-z0-9-]*$/.test(name) || (parts.length===2&&!e.dir)) throw new Error('Invalid skill directory: '+name);
    names.add(name);
    if(parts.length===2) continue;
    const rel=parts.slice(2).join('/'), key=name+'/'+rel;
    if(e.dir) { dirs.add(key); continue; }
    if(e.uncompressed>256*1024*1024) throw new Error('ZIP entry too large: '+key);
    const packed=b.subarray(e.dataOffset,e.dataOffset+e.compressed);
    const data=e.method===0 ? Buffer.from(packed) : zlib.inflateRawSync(packed,{maxOutputLength:256*1024*1024});
    if(data.length!==e.uncompressed || crc32(data)!==e.crc) throw new Error('ZIP integrity error: '+key);
    files.set(key,{data,mode:e.mode});
  }
  if(!names.size || [...names].some(n=>!files.has(n+'/SKILL.md'))) throw new Error('Missing skill definitions');
  return {names,files,dirs};
}
function tree(root) {
  const result=new Map();
  function visit(dir, prefix='') {
    for(const entry of fs.readdirSync(dir,{withFileTypes:true})) {
      const rel=prefix ? prefix+'/'+entry.name : entry.name;
      const full=path.join(dir,entry.name), st=fs.lstatSync(full);
      if(st.isSymbolicLink()) result.set(rel,{type:'symlink'});
      else if(st.isDirectory()) {result.set(rel,{type:'dir'});visit(full,rel);}
      else if(st.isFile()) result.set(rel,{type:'file',data:fs.readFileSync(full),mode:st.mode});
      else throw new Error('Unsupported destination entry: '+full);
    }
  }
  if(exists(root)) visit(root);
  return result;
}
function desired(archive,name) {
  const result=new Map();
  for(const [key,file] of archive.files) if(key.startsWith(name+'/')) {
    const rel=key.slice(name.length+1), parts=rel.split('/');
    for(let i=1;i<parts.length;i++) result.set(parts.slice(0,i).join('/'),{type:'dir'});
    result.set(rel,{type:'file',...file});
  }
  for(const key of archive.dirs) if(key.startsWith(name+'/')) result.set(key.slice(name.length+1),{type:'dir'});
  return result;
}
function differences(actual,wanted) {
  const changes=[];
  for(const [rel,a] of actual) if(!wanted.has(rel)) changes.push('delete '+rel);
  for(const [rel,w] of wanted) {
    const a=actual.get(rel);
    if(!a) changes.push('add '+rel);
    else if(a.type!==w.type || (w.type==='file' && (!a.data.equals(w.data) || (process.platform!=='win32' && !!(a.mode&0o111)!==!!(w.mode&0o111))))) changes.push('update '+rel);
  }
  return changes;
}
function applyTree(root,wanted) {
  const actual=tree(root);
  for(const rel of [...actual.keys()].sort((a,b)=>b.split('/').length-a.split('/').length)) {
    const current=actual.get(rel), next=wanted.get(rel);
    if(!next || current.type!==next.type) fs.rmSync(path.join(root,...rel.split('/')),{recursive:true,force:true});
  }
  fs.mkdirSync(root,{recursive:true});
  for(const [rel,e] of [...wanted].sort(([a],[b])=>a.split('/').length-b.split('/').length)) {
    const target=path.join(root,...rel.split('/'));
    if(e.type==='dir') fs.mkdirSync(target,{recursive:true});
    else { fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,e.data);if(process.platform!=='win32') fs.chmodSync(target,e.mode&0o111?0o755:0o644); }
  }
}
function main() {
  const {values:o,positionals}=parseArgs({options:{help:{type:'boolean'},'list-destinations':{type:'boolean'},zip:{type:'string'},tag:{type:'string'},host:{type:'string'},dest:{type:'string'},mode:{type:'string'},skill:{type:'string',multiple:true},workplace:{type:'string',default:'workplace'},apply:{type:'boolean'}}});
  if(o.help) { console.log('Usage: node install.mjs --list-destinations | (--host HOST|--dest PATH) --mode all|installed-only|selected [--skill NAME] [--zip PATH|--tag TAG] [--workplace PATH] [--apply]');return; }
  if(positionals.length) throw new Error('Unexpected arguments');
  if(o['list-destinations']) {
    if(o.zip||o.tag||o.host||o.dest||o.mode||o.skill||o.apply) throw new Error('--list-destinations cannot be combined with installation options');
    console.log(JSON.stringify(discover(),null,2));return;
  }
  if(!!o.host===!!o.dest || !['all','installed-only','selected'].includes(o.mode) || (!!o.zip&&!!o.tag) || (!!o.skill?.length!==(o.mode==='selected')) || (o.host && o.host!=='all' && !hosts[o.host])) throw new Error('Invalid options; use --help');
  let destinations=o.host==='all'?discover().map(x=>x.path):[o.dest?expand(o.dest):path.join(os.homedir(),hosts[o.host],'skills')];
  if(!destinations.length) throw new Error('No existing skills directories found');
  destinations=destinations.map(d=>{const s=exists(d);if(!s?.isDirectory()||s.isSymbolicLink()||!fs.readdirSync(d).some(n=>installed(path.join(d,n)))) throw new Error('Destination must already contain an installed skill: '+d);return fs.realpathSync(d);});
  if(new Set(destinations).size!==destinations.length) throw new Error('Duplicate destination directories');
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),'agent-skills-installer-'));
  try {
    const {file,tag}=source(o,temp), archive=readArchive(file), state=path.resolve(o.workplace,'agent-skills-installer'), historyPath=path.join(state,'history.json');
    const history=exists(historyPath)?JSON.parse(fs.readFileSync(historyPath,'utf8')):{};
    const plans=[];
    for(const dest of destinations) {
      let names=[...archive.names].sort();
      if(o.mode==='selected') {const missing=o.skill.filter(n=>!archive.names.has(n));if(missing.length) throw new Error('Unknown skills: '+missing.join(', '));names=[...new Set(o.skill)].sort();}
      if(o.mode==='installed-only') names=names.filter(n=>installed(path.join(dest,n)));
      console.log('Destination: '+dest+'\nZIP: '+path.basename(file)+'\nRelease: '+(tag||'unknown'));
      for(const name of names) {
        const target=path.join(dest,name), st=exists(target), relative=path.relative(target,state);
        if(relative==='' || (!relative.startsWith('..'+path.sep) && relative!=='..' && !path.isAbsolute(relative))) throw new Error('History directory overlaps skill: '+target);
        if(st && (!st.isDirectory()||st.isSymbolicLink())) throw new Error('Invalid skill destination: '+target);
        const wanted=desired(archive,name), changes=differences(tree(target),wanted);
        console.log(name+' (previous Release: '+(history[dest]?.[name]?.tag||'unknown')+')');
        console.log(changes.length?changes.join('\n'):'  identical');
        plans.push({dest,name,target,wanted});
      }
    }
    if(!o.apply) return;
    fs.mkdirSync(state,{recursive:true});
    for(const item of plans) {
      const st=exists(item.target);if(st && (!st.isDirectory()||st.isSymbolicLink())) throw new Error('Invalid skill destination: '+item.target);
      applyTree(item.target,item.wanted);
      if(differences(tree(item.target),item.wanted).length) throw new Error('Verification failed: '+item.name);
      history[item.dest]??={};history[item.dest][item.name]={tag,zip:path.basename(file)};
      const tmp=path.join(state,'.history-'+crypto.randomUUID()+'.tmp');
      try {fs.writeFileSync(tmp,JSON.stringify(history,null,2)+'\n',{flag:'wx'});fs.renameSync(tmp,historyPath);} finally {fs.rmSync(tmp,{force:true});}
      console.log('Applied and verified: '+item.name);
    }
  } finally {fs.rmSync(temp,{recursive:true,force:true});}
}
try { main(); } catch(e) { console.error('Install failed: '+e.message);process.exitCode=1; }
