'use strict';
// 更新时只编辑「更新记录.json」，新版本放在首行。node adapt.cjs 同步 Markdown，node adapt.cjs --check 只读校验。
const fs=require('node:fs'),p=require('node:path'),assert=require('node:assert/strict');
const pathFor=n=>p.join(__dirname,n);
function load(){
 const rows=JSON.parse(fs.readFileSync(pathFor('更新记录.json'),'utf8'));
 assert(Array.isArray(rows)&&rows.length,'请填写至少一次发布记录');
 const text=s=>typeof s==='string'&&!!s.trim()&&!/[\n\r]/.test(s);
 let previous;
 for(const r of rows){
  const v=r.版本,d=r.日期;
  assert(typeof v==='string'&&/^(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}$/.test(v),'版本需使用 1.0.0 格式');
  const date=new Date(d+'T00:00:00Z');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(d)&&!isNaN(date)&&date.toISOString().slice(0,10)===d,'无效日期 '+d);
  const order=v.split('.').reduce((num,x)=>num*100000+Number(x),0);
  if(previous){assert(order<previous.order,'版本请从新至旧，版本号不可重复');assert(d<=previous.d,'请按日期倒序填写发布记录')}
  previous={order,d};
  assert(text(r.标题)&&Array.isArray(r.条目)&&r.条目.length&&r.条目.every(t=>text(t.标题)&&text(t.内容)),'请为 '+v+' 填写完整标题和条目');
 }
 return rows;
}
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const md=s=>s.replace(/([\\*_[\]<>])/g,'\\$1');
const markdown=rows=>'# 红包小帮手更新记录\n\n'+rows.map(r=>'## v'+r.版本+' · '+r.日期+' · '+md(r.标题)+'\n\n'+r.条目.map(t=>'- **'+md(t.标题)+'**　'+md(t.内容)).join('\n')).join('\n\n')+'\n';
function sync(rows,check=false){
 const file=pathFor('CHANGELOG.md'),body=markdown(rows);
 if(fs.existsSync(file)&&fs.readFileSync(file,'utf8')===body)return;
 assert(!check,'请执行 node adapt.cjs 同步 CHANGELOG.md');
 fs.writeFileSync(file,body);
}
function installRelease27(){
 const modal=document.getElementById('rl27'),area=document.getElementById('rl27-list'),close=modal.querySelector('button');
 let trigger;
 function open(ev){
  trigger=ev.currentTarget;
  if(!modal.open)modal.showModal();
  area.scrollTop=0;
  close.focus({preventScroll:true});
 }
 document.querySelectorAll('[data-rl27]').forEach(button=>button.addEventListener('click',open));
 close.addEventListener('click',()=>modal.close());
 modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const b=modal.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()
 });
 modal.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();modal.close()}
  if(e.key==='Tab'){e.preventDefault();(document.activeElement===close?area:close).focus({preventScroll:true})}
 });
 modal.addEventListener('close',()=>{
  const back=trigger;trigger=null;
  if(back&&back.isConnected)back.focus({preventScroll:true});
 });
}
function fragments(rows){
 const glyph='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5v5h5M4.5 9a8.5 8.5 0 1 1 .2 6M12 7.2V12l3.1 2.2"/></svg>';
 const btn=key=>'<button type="button" data-rl27="'+key+'" aria-haspopup="dialog" aria-controls="rl27">'+glyph+'更新记录'+(key==='footer'?'<span>v'+rows[0].版本+'</span>':'')+'</button>';
 const history=rows.map(r=>'<article><div class="rl27-when"><time datetime="'+r.日期+'">'+r.日期.split('-').map((s,i)=>Number(s)+[' 年 ',' 月 ',' 日'][i]).join('')+'</time><span>v'+r.版本+'</span></div><h3>'+escape(r.标题)+'</h3><dl>'+r.条目.map(t=>'<dt>'+escape(t.标题)+'</dt><dd>'+escape(t.内容)+'</dd>').join('')+'</dl></article>').join('');
 const modal='<dialog id="rl27" aria-labelledby="rl27-title"><div class="rl27-head"><div><strong>红包小帮手</strong><h2 id="rl27-title">更新记录</h2></div><button type="button" aria-label="关闭更新记录" autofocus><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div><div id="rl27-list" tabindex="0" role="region" aria-label="按日期倒序排列的发布记录">'+history+'</div></dialog>';
 const badge='<button type="button" data-rl27="badge" title="更新记录" aria-label="更新记录" aria-controls="rl27" aria-haspopup="dialog">v'+rows[0].版本+'</button>';
 return {badge,css:'<style>'+fs.readFileSync(pathFor('时间线.css'),'utf8')+'</style>',lesson:btn('lesson'),footer:'<footer class="rl27-footer">'+btn('footer')+'</footer>',work:btn('work'),dialog:modal+'<script>;('+installRelease27.toString()+')();</script>'};
}
function adapt(buf){
 assert(Buffer.isBuffer(buf),'请传入 HTML Buffer');
 const rows=load(),parts=fragments(rows);
 const edits=[];
 const marker=(name,close=false)=>'<!--'+(close?'/':'')+'wxRelease27-'+name+'-->';

 function index(s,start=0){
   const at=buf.indexOf(s,start);assert(at>=0,'网页结构不匹配，找不到 '+s);return at;
 }
 const targets={
  badge:index('</h1>',index('<div class="edbrand">'))+5,
  css:index('</head>'),
  lesson:index('</button>',index('id="seeFiles27"'))+9,
  footer:index('<div class="edbottom">'),
  work:index('</footer>',index('<footer class="foot">')),
  dialog:buf.lastIndexOf('</body>')
 };
 for(const [key,contents] of Object.entries(parts)){
  const a=marker(key),b=marker(key,true);
  const seen=buf.indexOf(a),start=seen>=0?seen:targets[key],end=seen>=0?index(b,start)+b.length:start;
  assert(start>=0,'网页缺失 '+key+' 插入点');
  edits.push([start,end,Buffer.from(a+contents+b)]);
 }
 let last=0;const chunks=[];
 for(const [from,to,body] of edits.sort((a,b)=>a[0]-b[0])){
  assert(from>=last);chunks.push(buf.subarray(last,from),body);last=to;
 }
 chunks.push(buf.subarray(last));
 sync(rows);
 return Buffer.concat(chunks);
}
adapt.check=()=>sync(load(),true);
module.exports=adapt;
if(require.main===module){const rows=load();sync(rows,process.argv.includes('--check'));console.log('v'+rows[0].版本,rows[0].日期,rows.length+' 个版本，CHANGELOG.md 已同步')}
