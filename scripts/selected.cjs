#!/usr/bin/env node
'use strict';
const path=require('node:path'),fs=require('node:fs');
const {parseArgs}=require('node:util'),{execFileSync}=require('node:child_process');
const top=path.resolve(__dirname,'..'),assets=path.join(top,'assets');
const keys=['ids','out','input','wish','focus','bubble-png','cover-png','shift','anchors'];
const HELP='node scripts/selected.cjs --ids C01,R02 [--out /选款资料]  或  --ids R02 --input /新主稿.png --out /红包输出 [--focus 64] [--shift 0] [--anchors 接点JSON] [--wish 祝福语] [--bubble-png /气泡.png] [--cover-png /封面.png]\n不加 --out 时返回含 prompt、gifPrompt、videoPrompt 的选款 JSON。仅加 --out 时导出静图、GIF 与视频三种提示词、示例图和挂件。加 --input 时另按选定模板导出静态上传图和预览。实际 GIF、视频与平台动态文件需另行制作。';
function prompts(it){
 if(!it.prompt||!it.gifPrompt||!it.videoPrompt)throw Error('缺少静图、GIF 或视频提示词 '+it.id);
 const fence=String.fromCharCode(96).repeat(3);
 return ['## 静图提示词','',fence+'text',it.prompt,fence,'','## 静图转 GIF 提示词','',fence+'text',it.gifPrompt,fence,'','## 视频红包提示词 · '+it.videoLevel,'',fence+'text',it.videoPrompt,fence,'',
 '用自己的 IP 三视图生成静图，再按需要用无字主画制作 2 秒 GIF 或 3 秒视频。需要外框联动时加上独立的透明封面挂件。','',
 'GIF 用于预览和分享。微信静态主图使用 JPG 或 PNG。动态主图使用 MP4 或 PNG 序列帧 ZIP，动态封面挂件使用透明 PNG 序列帧 ZIP，气泡挂件使用静态透明 PNG。',''].join('\n')
}
function main(){
 let {values:v}=parseArgs({options:{...Object.fromEntries(keys.map(k=>[k,{type:'string'}])),help:{type:'boolean',short:'h'}},strict:true});
 if(v.help){console.log(HELP);return}
 const book=JSON.parse(fs.readFileSync(path.join(assets,'catalog.json'),'utf8')),index=new Map(book.items.map(x=>[x.id,x]));
 const ids=[...new Set((v.ids||'').toUpperCase().split(/[、，, \s]+/u).filter(Boolean))];
 if(!ids.length)throw Error(HELP);
 const selected=ids.map(id=>{if(!/^(?:[A-S]0[1-8]|T(?:0[1-9]|1[0-9]|20))$/.test(id)||!index.has(id))throw Error('没有这个款式编号 '+id+'，请对照选款页。');return index.get(id)});
 if(v.out&&(!path.isAbsolute(v.out)||/^[\\/]{2}/.test(v.out)))throw Error('输出需要本地绝对路径');
 if(v.input){
  if(!v.out||ids.length!==1)throw Error('每张新主稿配一个编号和一个独立的输出目录。');
  const it=selected[0],id=it.id;
  const saved=path.join(v.out,'可复用提示词.md');
  if(fs.lstatSync(saved,{throwIfNoEntry:false}))throw Error('提示词文件已存在，请选择新的成品目录。');
  const args=[path.join(__dirname,'export.cjs'),'--input',v.input,'--out',v.out,'--wish',v.wish||it.wish,'--focus',v.focus??String(it.focus),'--template',id];
  for(const opt of ['bubble-png','cover-png','shift','anchors'])if(v[opt]!=null)args.push('--'+opt,v[opt]);
  execFileSync(process.execPath,args,{stdio:'inherit'});
  const intro='# '+id+'　'+it.name+' · '+it.title+'\n\n使用自己的 IP 三视图。下列通用版沿用这款的示例祝福语。\n\n';
  fs.writeFileSync(saved,intro+prompts(it),{flag:'wx'});return
 }
 if(keys.slice(3).some(k=>v[k]!==undefined))throw Error('调整导出时请提供 --input 与 --out。');
 if(!v.out){console.log(JSON.stringify(selected,null,2));return}
 const dir=path.resolve(v.out),out=ids.map(id=>path.join(dir,id));
 if(out.some(d=>fs.lstatSync(d,{throwIfNoEntry:false})))throw Error('选款资料目录已存在，请指定新位置。');
 fs.mkdirSync(dir,{recursive:true});
 const html=fs.readFileSync(path.join(assets,'selector.html'),'utf8');
 const begin=html.indexOf('allPics=')+8,end=html.indexOf(';\n',begin);if(begin<8||end<begin)throw Error('未读到内置预览');
 const preview=new Map(JSON.parse(html.slice(begin,end)).map(x=>[x.id,x]));
 for(const [j,it] of selected.entries()){
  const d=out[j],id=it.id,pic=preview.get(id);if(!pic)throw Error('缺少预览 '+id);
  fs.mkdirSync(d);
  for(const k of ['03','04'])fs.copyFileSync(path.join(assets,'marks',id+'-'+k+'.png'),path.join(d,k==='03'?'03-气泡挂件.png':'04-封面挂件.png'),fs.constants.COPYFILE_EXCL);
  fs.writeFileSync(path.join(d,'示例效果.webp'),Buffer.from(pic.img.split(',')[1],'base64'),{flag:'wx'});
  fs.writeFileSync(path.join(d,'选款资料.md'),'# '+id+' '+it.name+' · '+it.title+'\n\n'+prompts(it),{flag:'wx'});
 }
 console.log(JSON.stringify({ids,folders:out},null,2))
}
try{main()}catch(e){console.error(e.message);process.exitCode=1}
