#!/usr/bin/env node
'use strict';
// 只读核验，无需浏览器、模型、网络或额外安装。
const path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),file=f=>path.join(root,f),read=f=>fs.readFileSync(file(f),'utf8');
const json=f=>JSON.parse(read(f));
function take(h,k,end=';\n'){
 const i=h.indexOf(k);assert(i!==-1,'缺少 '+k);
 const j=h.indexOf(end,i+k.length);assert(j>0,'解析失败 '+k);
 return JSON.parse(h.slice(i+k.length,j));
}
function png(fileName,w,h){
 const fd=fs.openSync(file(fileName),'r');const head=Buffer.alloc(26);
 try{assert.equal(fs.readSync(fd,head,0,head.length,0),head.length);const size=fs.fstatSync(fd).size;assert(size>26&&size<=300000,fileName+' 字节数不合要求')}finally{fs.closeSync(fd)}
 assert(head.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex')),fileName+' 不是完整的 PNG');
 assert.equal(head.readUInt32BE(16),w,fileName+' 宽度异常');assert.equal(head.readUInt32BE(20),h,fileName+' 高度异常');
}
function check(){
 const book=json('assets/catalog.json'),notes=json('docs/releases/更新记录.json'),version=notes[0].版本;
 assert.equal(version,'1.2.2');assert.equal(book.version,version);
 assert.equal(book.count,144);assert.equal(book.items.length,book.count);
 const ids=book.items.map(x=>x.id);
 assert.equal(new Set(ids).size,book.count);assert.equal(new Set(book.items.map(x=>x.series)).size,21);
 const gallery=read('assets/selector.html'),work=read('assets/linked.html');
 const pics=take(gallery,'allPics='),linked=take(work,'const BUNDLE='),gfx=take(work,'window.WXPackage='),video=take(work,'const skillVideos27='),still=take(work,',copybook=',',things=');
 assert(!gallery.includes('全部 136')&&!gallery.includes('把照片和指令发给'),'选款页仍有旧的说明');
 assert.deepEqual(pics.map(x=>x.id),ids,'离线选款页与款式资料不一致');
 assert.deepEqual(linked.map(x=>x.id),ids,'联动页与款式资料不一致');
 for(const [i,x] of book.items.entries()){
  assert(/^(?:[A-SY]0[1-8]|T(?:0[1-9]|1[0-9]|20))$/.test(x.id),'款号异常 '+x.id);
  for(const key of ['name','title','wish','prompt','videoPrompt','gifPrompt']){
   assert(typeof x[key]==='string'&&x[key].trim(),x.id+' 缺少 '+key);
   assert.equal(x[key],pics[i][key],x.id+' 选款信息不一致 '+key)
  }
  assert(x.videoAction&&x.videoLevel,x.id+' 缺少动作');
  assert(pics[i].img.startsWith('data:image/webp;base64,')&&pics[i].chat.startsWith('data:image/webp;base64,'),x.id+' 缺预览');
  if(x.series==='Y'){
    assert.equal(x.requiresIP,false);assert.equal(x.title,'小羊年景');assert.equal(pics[i].requiresIP,false);
    assert.equal(still[x.id],x.prompt);assert.equal(gfx.data[x.id]?.prompt,x.gifPrompt);assert.equal(video[x.id],x.videoPrompt);
    assert.equal(linked[i].wish,x.wish);assert.equal(linked[i].focus,x.focus);
    assert.equal(linked[i].bubbleZoom,x.bubbleZoom);assert.equal(linked[i].bubbleX,x.bubbleX);assert.deepEqual(gfx.cuts[x.id],x.cut);
    for(const [field,suffix] of [['bubble','03'],['pendant','04']]){
      const actual=fs.readFileSync(file('assets/marks/'+x.id+'-'+suffix+'.png')).toString('base64');
      assert(linked[i][field]==='data:image/png;base64,'+actual,x.id+' 挂件不同步');
    }
    assert(linked[i].bubble?.startsWith('data:image/png;base64,')&&linked[i].pendant?.startsWith('data:image/png;base64,'),x.id+' 联动数据不完整');
  }
  png('assets/marks/'+x.id+'-03.png',480,384);png('assets/marks/'+x.id+'-04.png',1053,1746)
 }
 const expected=Array.from({length:8},(_,k)=>'Y0'+(k+1));assert.deepEqual(ids.slice(0,8),expected);assert.deepEqual(gfx.sets.Y.ids,expected);
 const list=JSON.parse(cp.execFileSync(process.execPath,[file('scripts/selected.cjs'),'--series','Y'],{encoding:'utf8',maxBuffer:8*1024*1024}));
 assert.deepEqual(list.map(x=>x.id),expected,'小羊年景试选失败');
 const multi=JSON.parse(cp.execFileSync(process.execPath,[file('scripts/selected.cjs'),'--ids','Y01,A01,T20,Y08,Y01'],{encoding:'utf8'}));
 assert.deepEqual(multi.map(x=>x.id),['Y01','A01','T20','Y08']);
 assert.equal((read('assets/144款红包创作提示词.md').match(/^```text$/gm)||[]).length,432);
 const booklet=read('assets/小羊年景-可复用提示词.md'),listY=booklet.split('\n').filter(line=>line===String.fromCharCode(96).repeat(3)+'text');assert.equal(listY.length,24);
 for(const x of list)for(const key of ['prompt','gifPrompt','videoPrompt'])assert(booklet.includes(x[key]),x.id+' 便携提示词未同步');
 return {version,series:21,templates:ids.length,prompts:ids.length*3,marks:ids.length*2,noPortrait:expected}
}
if(require.main===module){try{console.log(JSON.stringify(check(),null,2))}catch(e){console.error('核验失败，请保留旧版本。'+e.message.slice(0,300));process.exitCode=1}}
module.exports=check;
