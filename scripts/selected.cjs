#!/usr/bin/env node
'use strict';
const path=require('node:path'),fs=require('node:fs');
const {parseArgs}=require('node:util'),{execFileSync}=require('node:child_process');
const top=path.resolve(__dirname,'..'),assets=path.join(top,'assets');
const keys=['ids','series','out','input','wish','focus','bubble-png','cover-png','shift','anchors'];
const HELP=[
'node scripts/selected.cjs --ids Y01,Y03,A01 [--out /选款资料]',
'node scripts/selected.cjs --series Y [--out /选款资料]',
'node scripts/selected.cjs --ids Y01 --input /新主稿.png --out /红包输出 [--focus 64] [--wish 祝福语] [--bubble-png /气泡.png] [--cover-png /封面.png]',
'Y01 至 Y08 为「小羊年景」，直接制作，无需人像。A 至 T 组选款沿用个人 IP 参考图，支持原有的 --shift 与 --anchors。',
'不加 --out 时输出含 prompt、gifPrompt、videoPrompt 的 JSON。加 --out 可导出提示词、示例图和挂件。再加 --input 可导出静态上传图和预览。动图和视频需要按提示词另行生成。'
].join('\n');
const noIP=it=>it.series==='Y';
const intro=it=>noIP(it)?'本款为「小羊年景」，以原创卡通羊为主角，直接按场景绘制无字主画，无需个人照片或三视图。':'以你提供的个人 IP 三视图为角色参考。';
function prompts(it){
 const fence=String.fromCharCode(96).repeat(3);
 return [intro(it),'','## 静图提示词','',fence+'text',it.prompt,fence,'','## 静图转 GIF 提示词','',fence+'text',it.gifPrompt,fence,'','## 视频红包提示词 · '+it.videoLevel,'',fence+'text',it.videoPrompt,fence,'',
 '先完成无字主画，再用主画制作 2 秒 GIF 或 3 秒视频。让独立透明挂件呼应画面，预览时检查衔接。','',
 'GIF 供预览和分享。微信静态主图使用 JPG 或 PNG。动态主图使用 MP4 或 PNG 序列帧 ZIP，动态封面挂件使用透明 PNG 序列帧 ZIP，气泡挂件使用静态透明 PNG。',''].join('\n')
}
function main(){
 const {values:v}=parseArgs({options:{...Object.fromEntries(keys.map(k=>[k,{type:'string'}])),help:{type:'boolean',short:'h'}},strict:true});
 if(v.help){console.log(HELP);return}
 const book=JSON.parse(fs.readFileSync(path.join(assets,'catalog.json'),'utf8')),index=new Map(book.items.map(x=>[x.id,x]));
 if(v.ids&&v.series)throw Error('请在 --ids 与 --series 中选一个。');
 const group=String(v.series||'').trim().toUpperCase();
 let list=group?book.items.filter(x=>x.series===group).map(x=>x.id):(v.ids||'').toUpperCase().split(/[、，,\s]+/u).filter(Boolean);
 const ids=[...new Set(list.flatMap(k=>/^Y(?:01[-~至]Y?08)?$/.test(k)?book.items.filter(it=>it.series==='Y').map(x=>x.id):[k]))];
 if(!ids.length)throw Error(group?'没有这个系列 '+group:HELP);
 const selected=ids.map(id=>{
  if(!/^(?:[A-SY]0[1-8]|T(?:0[1-9]|1[0-9]|20))$/.test(id)||!index.has(id))throw Error('没有这个款式编号 '+id+'，请对照选款页。');
  const item=index.get(id);if(!item.prompt||!item.gifPrompt||!item.videoPrompt)throw Error('提示词不全 '+id);
  return item
 });
 if(v.out&&(!path.isAbsolute(v.out)||/^[\\/]{2}/.test(v.out)))throw Error('输出需要本地绝对路径');
 if(v.input){
  if(!v.out||ids.length!==1)throw Error('每张新主稿配一个编号和一个独立的输出目录。');
  const it=selected[0],id=it.id;
  if(noIP(it)&&(v.anchors!==undefined||v.shift!==undefined))throw Error('Y 组按原稿与两张透明挂件直接对位。请用 --focus 调整取景，或传入新挂件。');
  const saved=path.join(v.out,'可复用提示词.md');
  if(fs.lstatSync(saved,{throwIfNoEntry:false}))throw Error('提示词文件已存在，请选择新的成品目录。');
  const args=[path.join(__dirname,'export.cjs'),'--input',v.input,'--out',v.out,'--wish',v.wish||it.wish,'--focus',v.focus??String(it.focus),'--template',id];
  for(const opt of ['bubble-png','cover-png','shift','anchors'])if(v[opt]!=null)args.push('--'+opt,v[opt]);
  execFileSync(process.execPath,args,{stdio:'inherit'});
  fs.writeFileSync(saved,'# '+id+'　'+it.name+' · '+it.title+'\n\n'+prompts(it),{flag:'wx'});return
 }
 if(keys.slice(4).some(k=>v[k]!==undefined))throw Error('调整导出时请提供 --input 与 --out。');
 if(!v.out){console.log(JSON.stringify(selected,null,2));return}
 const dir=path.resolve(v.out),out=ids.map(id=>path.join(dir,id));
 if(out.some(d=>fs.lstatSync(d,{throwIfNoEntry:false})))throw Error('选款资料目录已存在，请指定新位置。');
 const html=fs.readFileSync(path.join(assets,'selector.html'),'utf8');
 const begin=html.indexOf('allPics=')+8,end=html.indexOf(';\n',begin);if(begin<8||end<begin)throw Error('未读到内置预览');
 const preview=new Map(JSON.parse(html.slice(begin,end)).map(x=>[x.id,x]));
 for(const id of ids){
   if(!preview.get(id)?.img?.startsWith('data:image/webp;base64,'))throw Error('缺少预览 '+id);
   for(const k of ['03','04']) fs.accessSync(path.join(assets,'marks',id+'-'+k+'.png'),fs.constants.R_OK);
 }
 fs.mkdirSync(dir,{recursive:true});
 for(const [j,it] of selected.entries()){
  const d=out[j],id=it.id,pic=preview.get(id);
  fs.mkdirSync(d);
  for(const k of ['03','04'])fs.copyFileSync(path.join(assets,'marks',id+'-'+k+'.png'),path.join(d,k==='03'?'03-气泡挂件.png':'04-封面挂件.png'),fs.constants.COPYFILE_EXCL);
  fs.writeFileSync(path.join(d,'示例效果.webp'),Buffer.from(pic.img.split(',')[1],'base64'),{flag:'wx'});
  fs.writeFileSync(path.join(d,'选款资料.md'),'# '+id+' '+it.name+' · '+it.title+'\n\n'+prompts(it),{flag:'wx'});
 }
 console.log(JSON.stringify({ids,folders:out},null,2))
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}

