'use strict';
// 仅读取发布页和本地仓库。传入 --live 时才请求正式首页。
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const adapt = require('./adapt.cjs');
const root = path.resolve(__dirname, '../..');
const site = 'https://hongbao.azhenai.cn/';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const sha = b => createHash('sha256').update(b).digest('hex');
function ensure(ok, msg) { if (!ok) throw new Error(msg); }

// 页面数据由发布器序列化为单行 JSON。校验时不执行网页脚本。
function data(html, key) {
  const i = html.indexOf(key);
  ensure(i >= 0 && i === html.lastIndexOf(key), '缺少或重复的数据入口 ' + key);
  const start = i + key.length;
  const end = html.indexOf(';\n', start);
  ensure(end > start, '无法读取 ' + key);
  return JSON.parse(html.slice(start, end));
}
// 1.2.2 起，网页可将长文本按句去重，单独存为同源 JSON。原封装仍可直接核对。
function readPrompts(html, paths, cards, prompts, plans) {
  if(!html.includes('window.wxPromptDataURL122='))return;
  const url=data(html,'window.wxPromptDataURL122=');
  ensure(/^speed\/prompts-[0-9a-f]{16}\.json$/.test(url),'提示词文件路径不正确');
  const bytes=fs.readFileSync(path.join(paths.dir,url)),sum=sha(bytes);
  ensure(url==='speed/prompts-'+sum.slice(0,16)+'.json' && html.includes('window.wxPromptDataURL122,"'+sum+'",'+bytes.length+')'),'提示词文件版本不匹配');
  const d=JSON.parse(bytes.toString('utf8'));
  ensure(d.version===1 && Array.isArray(d.parts)&&d.parts.every(x=>typeof x==='string')&&d.prompts&&Object.keys(d.prompts).length===cards.length,'提示词索引有误');
  const text=(id,k)=>{
    const list=d.prompts[id]?.[k];
    ensure(Array.isArray(list)&&list.length&&list.every(n=>Number.isSafeInteger(n)&&n>=0&&n<d.parts.length),id+' 缺少 '+k);
    const out=list.map(n=>d.parts[n]).join('');
    ensure(out.trim().length,id+' 文本为空 '+k);return out
  };
  for(const {id} of cards) {
    ensure(prompts[id]&&plans[id],id+' 缺少元数据');
    for(const k of ['still','gif','video'])prompts[id][k]=text(id,k);
    plans[id].prompt=prompts[id].video;
    for(const k of ['base','motion'])text(id,k)
  }
  paths.check.push({url,bytes});
}
function check(buf,paths={dir:process.cwd(),check:[]}) {
  const html = buf.toString('utf8').replace(/\r\n/g, '\n');
  const catalog = JSON.parse(read('assets/catalog.json'));
  const cards = data(html, 'const BUNDLE=');
  const {commands, prompts} = data(html, 'window.WX27=');
  const plans = data(html, 'window.WXFilmPlans=');
  readPrompts(html,paths,cards,prompts,plans);
  const rows = catalog.items;
  ensure(rows.length && rows.length === catalog.count && new Set(rows.map(x => x.id)).size === rows.length, '目录计数或款号重复');
  for (const list of [cards, Object.keys(prompts), Object.keys(plans)]) {
    ensure(list.length === rows.length, '网页版与 Skill 的款数不一致');
  }
  rows.forEach((x, i) => {
    const id = x.id, card = cards[i], prompt = prompts[id], plan = plans[id];
    ensure(card.id === id && prompt && plan, id + ' 款式缺失或排列顺序不同');
    for (const key of ['name', 'series', 'wish', 'focus']) {
      ensure(x[key] === card[key], id + ' 卡片字段不同 ' + key);
    }
    for (const [k, key] of Object.entries({name:'name', title:'group', prompt:'still', gifPrompt:'gif', videoPrompt:'video', videoLevel:'level'})) {
      ensure(typeof x[k] === 'string' && x[k].trim() && x[k] === prompt[key], id + ' 不一致 ' + k);
    }
    ensure(x.videoPrompt === plan.prompt && x.videoAction === plan.action && x.videoLevel === plan.level, id + ' 视频动作或提示词不一致');
  });
  const update=commands.update;
  ensure(typeof update==='string'&&update.includes('备份')&&update.includes('恢复'),'更新指令需包含备份与回退说明');
  for(const file of ['README.md','安装与使用.md'])ensure(read(file).includes(update),file+' 的更新指令与网页不同');
  const install = commands.install;
  ensure(install && install.includes('https://github.com/irenerachel/wechat-red-packet-skill'), '安装指令的仓库地址不一致');
  for (const file of ['README.md', '安装与使用.md']) {
    const doc = read(file);
    ensure(doc.includes(site) && doc.includes(install), file + ' 的网页地址或安装指令不同');
  }
  adapt.check();
  // check 已校验 Markdown，因此 adapt 在这里只做内存对比。
  const normalized = Buffer.from(html);
  ensure(adapt(normalized).equals(normalized), '版本号或更新记录尚未同步，请用 update.cjs 更新待发布网页');
  const version = JSON.parse(read('docs/releases/更新记录.json'))[0].版本;
  console.log('v' + version + ' · ' + rows.length + ' 款 · ' + rows.length * 3 + ' 条提示词 · 安装、更新指令及更新记录一致');
}
function run(args) {
  const files = args.filter(x => x !== '--live');
  ensure(files.length === 1 && !files[0].startsWith('-'), '用法  node docs/releases/check.cjs ../site/index.html [--live]');
  const file = path.resolve(files[0]);
  const buf = fs.readFileSync(file);
  const paths={dir:path.dirname(file),check:[]};
  check(buf,paths);
  if (!args.includes('--live')) return;
  const host = fs.readFileSync(path.join(path.dirname(file), 'CNAME'), 'utf8').trim();
  ensure(host === new URL(site).hostname, '待发布目录中的 CNAME 与正式域名不一致');
  const live = execFileSync('curl', ['-q', '--proto', '=https', '-fsS', '--compressed', '--connect-timeout', '20', '--max-time', '180', '--retry', '1', site], {maxBuffer: 48 * 1024 * 1024});
  ensure(buf.equals(live), '正式首页和待发布版本不同，请核对 gh-pages 构建进度和缓存。本地 ' + sha(buf) + '，线上 ' + sha(live));
  for(const {url,bytes} of paths.check){
    const online=execFileSync('curl',['-q','--proto','=https','-fsS','--compressed','--connect-timeout','20','--max-time','180','--retry','2',site+url],{maxBuffer:8*1024*1024});
    ensure(bytes.equals(online),'线上提示词与本地不符 '+url);
    console.log(url+' 线上提示词一致 · SHA-256 '+sha(online))
  }
  console.log(site + ' 正式首页一致 · SHA-256 ' + sha(live));
}
if (require.main === module) {
  try { run(process.argv.slice(2)); }
  catch (err) { console.error('同步校验未通过 · ' + err.message); process.exitCode = 1; }
}
module.exports = check;

