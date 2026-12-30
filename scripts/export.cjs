#!/usr/bin/env node
'use strict';

// 只使用本地 HTML、已安装的 Playwright 和无界面 Chrome。
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { parseArgs } = require('node:util');
const { fileURLToPath, pathToFileURL } = require('node:url');

const DEFAULT_PAGE = path.resolve(__dirname, '../assets/workshop.html');
const HELP = [
  '微信红包封面离线导出',
  '',
  '  node export.cjs --input /绝对路径/原图.png --out /绝对路径/导出目录',
  '',
  '  --bubble-png /绝对路径/气泡挂件.png',
  '  --cover-png  /绝对路径/封面挂件.png',
  '  --template   已选款式编号，可配合联动排版页使用',
  '  --shift      主图下移 0 到 230 像素，缺省沿用模板取景',
  '  --story      01 喜鹊 | 02 吊篮 | 04 平安结 | 06 风筝 | 07 纸鹤 | 08 金橘',
  '  --anchors    接点对象的 JSON 字符串，坐标基于 957×1278 的主画布',
  '  --wish       微信界面中的预览祝福语，不写到主图上',
  '  --style      plum | citrus | parachute | knot | kite | boat | flower | none',
  '  --mode       fill | fit | zone',
  '  --focus      0 到 100 的数值，包括两端',
  '  --page       本地 HTML 的绝对路径，默认使用 ../assets/workshop.html',
  '  -h, --help   显示帮助',
  '',
  '主图支持 PNG、JPEG、WebP。省略可选参数时，使用页面的默认设置。',
  '上传素材、气泡取景参考和预览图分目录保存。同名文件或同名链接已存在时停止，不覆盖。',
  '可用 CHROME_PATH 指定本机 Chrome 可执行文件，用 PLAYWRIGHT_MODULE 指定本机模块路径。',
  '导出成功后向标准输出写入 JSON 清单。',
].join('\n');

function parse(argv) {
  const options = { help: {type: 'boolean', short: 'h'} };
  for (const key of ['input', 'out', 'bubble-png', 'cover-png', 'style', 'mode', 'focus', 'page', 'story', 'anchors', 'wish', 'template', 'shift']) {
    options[key] = {type:'string'};
  }
  const { values: v } = parseArgs({args:argv, options, strict:true, allowPositionals:false});
  if (v.help) return v;
  if (!v.input || !v.out) throw Error('需要 --input 和 --out，请用 --help 查看用法。');
  if(v.template!==undefined){
    if(!/^(?:[A-SY]0[1-8]|T(?:0[1-9]|1[0-9]|20))$/.test(v.template)||v.story||v.style)throw Error('请选择一个有效模板，不要同时指定 story 或 style。');
    if(v.template[0]==='Y'&&(v.shift!==undefined||v.anchors!==undefined))throw Error('小羊年景通过主画和两张挂件直接对位。请用 --focus 调整气泡取景。');
    v.page??=path.resolve(__dirname,'../assets/linked.html');
  }
  if(v.shift!==undefined){
    if(!v.template||!/^\d+$/.test(v.shift)||Number(v.shift)>230)throw Error('请给已选模板输入 0 到 230 之间的位移。');
    v.shift=Number(v.shift);
  }
  v.page ??= DEFAULT_PAGE;
  for (const key of ['input', 'out', 'bubble-png', 'cover-png', 'page']) {
    if (v[key] === undefined) continue;
    if (!path.isAbsolute(v[key]) || /^[\\/]{2}/.test(v[key])) {
      throw Error('--' + key + ' 需要本地绝对路径。');
    }
    v[key] = path.resolve(v[key]);
    if (key !== 'out' && !fs.statSync(v[key]).isFile()) throw Error('--' + key + ' 必须指向文件。');
  }
  for (const [key, choices] of Object.entries({
    story:['01','02','04','06','07','08'], style:['plum', 'citrus', 'parachute', 'knot', 'kite', 'boat', 'flower', 'none'], mode:['fill', 'fit', 'zone']
  })) {
    if (v[key] !== undefined && !choices.includes(v[key])) throw Error('--' + key + ' 可用值为 ' + choices.join('、'));
  }
  if (v.focus !== undefined) {
    if (!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(v.focus) || Number(v.focus) > 100) {
      throw Error('--focus 必须为 0 到 100 的数值。');
    }
    v.focus = Number(v.focus);
  }
  if(v.anchors!==undefined){
    if(!v.story&&!v.template)throw Error('使用 --anchors 时需要指定 --story 或 --template。');
    let pts;
    try{pts=JSON.parse(v.anchors)}catch{throw Error('--anchors 应为 JSON 对象。')}
    if(!pts||typeof pts!=='object'||Array.isArray(pts))throw Error('--anchors 应为 JSON 对象。');
    v.anchor=pts
  }
  if(v.story&&v.style)throw Error('--story 和 --style 请选择其一。');
  v.page = fs.realpathSync(v.page);
  return v;
}

function localChromium() {
  const env = process.env;
  const deps = path.join(os.homedir(), '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules');
  const modules = env.PLAYWRIGHT_MODULE ? [env.PLAYWRIGHT_MODULE] :
    ['playwright-core', 'playwright', path.join(deps,'playwright-core'), path.join(deps,'playwright')];
  let chromium;
  for (const mod of modules) {
    try { chromium = require(mod).chromium; } catch { continue; }
    if (chromium) break;
  }
  if (!chromium) throw Error('本机缺少 Playwright，请用 PLAYWRIGHT_MODULE 指定已安装模块。');
  const custom = env.CHROME_PATH || env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  const candidates = custom ? [custom] : [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    path.join(os.homedir(), 'Applications/Google Chrome.app/Contents/MacOS/Google Chrome'),
    chromium.executablePath(), '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    path.join(env.PROGRAMFILES || 'C:\\Program Files', 'Google/Chrome/Application/chrome.exe')
  ];
  const executablePath = candidates.find(p=>path.isAbsolute(p) && fs.existsSync(p) && fs.statSync(p).isFile());
  if (!executablePath) throw Error('找不到本机 Chrome，请用 CHROME_PATH 指定可执行文件。');
  return { chromium, executablePath };
}

function imageType(buf) {
  if (buf.subarray(0,8).equals(Buffer.from('89504e470d0a1a0a','hex'))) return 'png';
  if (buf[0] === 255 && buf[1] === 216 && buf[2] === 255) return 'jpeg';
  if (buf.toString('ascii',0,4) === 'RIFF' && buf.toString('ascii',8,12) === 'WEBP') return 'webp';
  return null;
}

function inputData(file, pngOnly=false) {
  const bytes = fs.readFileSync(file);
  const type = imageType(bytes);
  if (!type || (pngOnly && type !== 'png')) {
    throw Error((pngOnly ? '挂件必须是 PNG 文件' : '主图需要 PNG、JPEG 或 WebP') + '，请检查 ' + file);
  }
  return 'data:image/' + type + ';base64,' + bytes.toString('base64');
}

async function render(v) {
  const arg = { image:inputData(v.input), name:path.parse(v.input).name };
  if (v['bubble-png']) arg.bubble = inputData(v['bubble-png'],true);
  if (v['cover-png']) arg.pendant = inputData(v['cover-png'],true);
  for (const key of ['style','mode','focus','story','anchor','wish','template','shift']) if (v[key] !== undefined) arg[key] = v[key];
  const { chromium, executablePath } = localChromium();
  const browser = await chromium.launch({
    executablePath, headless:true,
    args:['--disable-background-networking','--disable-sync','--disable-component-update',
          '--disable-default-apps','--no-first-run','--no-pings','--host-resolver-rules=MAP * ~NOTFOUND']
  });
  try {
    const context = await browser.newContext({
      offline:true, acceptDownloads:false, serviceWorkers:'block', viewport:{width:1440,height:1024}
    });
    const base = path.dirname(v.page);
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.protocol === 'data:' || url.protocol === 'blob:') return route.continue();
      if (url.protocol === 'file:' && !url.host) {
        try {
          const local = fs.realpathSync(fileURLToPath(url));
          if (local === v.page || path.dirname(local) === base || local.startsWith(base + path.sep)) {
            return route.continue();
          }
        } catch { /* 遇到不存在的本地资源时按离线模式中止 */ }
      }
      return route.abort('blockedbyclient');
    });
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', e => pageErrors.push(e.message));
    await page.goto(pathToFileURL(v.page).href, {waitUntil:'load',timeout:95000});
    try {
      await page.waitForFunction(() => typeof window.RedPacket?.process === 'function', null, {timeout:10000});
    } catch {
      throw Error('页面未提供 window.RedPacket.process。' + (pageErrors[0] || '请核对 --page 路径。'));
    }
    let timer;
    try {
      return await Promise.race([
        page.evaluate(async options => {
          await window.RedPacket.ready;
          return await window.RedPacket.process(options);
        }, arg),
        new Promise((_, reject) => {timer = setTimeout(() => reject(Error('离线页面渲染超时。')), 180000);})
      ]);
    } finally {clearTimeout(timer);}
  } finally {await browser.close();}
}

function plan(items, dir) {
  if (!Array.isArray(items) || !items.length) throw Error('页面没有返回可导出的图像。');
  const seen = new Set();
  return items.map(item => {
    const { name, data, w, h, bytes, kind } = item || {};
    if (typeof name !== 'string' || !name || name !== name.trim() || name.startsWith('.') ||
        /[\\/:*?"<>|\x00-\x1f\x7f]/.test(name) || name.endsWith('.') ||
        path.basename(name) !== name || path.win32.basename(name) !== name ||
        path.dirname(path.resolve(dir,name)) !== dir) {
      throw Error('页面返回的文件名不安全，已停止导出。');
    }
    const unique = name.normalize('NFC').toLowerCase();
    if (seen.has(unique)) throw Error('页面返回了重名文件 ' + name);
    seen.add(unique);
    const sub=(typeof kind==='string'&&kind.startsWith('preview-'))?'预览':kind==='bubble'?'取景参考':'上传素材';
    const group=path.join(dir,sub);
    const st=fs.lstatSync(group,{throwIfNoEntry:false});
    if(st&&(!st.isDirectory()||st.isSymbolicLink()))throw Error('目标目录不可用 '+group);
    const target = path.join(group,name);
    if (fs.lstatSync(target, {throwIfNoEntry:false})) throw Error('目标已存在，未覆盖 ' + target);
    const header = typeof data === 'string' && /^data:image\/(png|jpe?g|webp);base64,/i.exec(data);
    if (!header) throw Error('页面返回的内容不是图像 data URL，文件为 ' + name);
    const raw = Buffer.from(data.slice(header[0].length), 'base64');
    const type = imageType(raw);
    const suffix = path.extname(name).slice(1).toLowerCase().replace(/^jpg$/,'jpeg');
    if (!type || type !== suffix || type !== header[1].toLowerCase().replace(/^jpg$/,'jpeg') ||
        (bytes !== undefined && bytes !== raw.length) ||
        !Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1) {
      throw Error('返回的图像类型、尺寸或字节数不匹配，文件为 ' + name);
    }
    return {name, target, raw, w, h, bytes:raw.length, kind};
  });
}

async function main() {
  const v = parse(process.argv.slice(2));
  if (v.help) {console.log(HELP);return;}
  const items = await render(v);
  fs.mkdirSync(v.out, {recursive:true});
  const dir = fs.realpathSync(v.out);
  const tasks = plan(items,dir);
  const files = [];
  for(const group of new Set(tasks.map(t=>path.dirname(t.target)))){
    fs.mkdirSync(group,{recursive:true});
    if(fs.realpathSync(group)!==group)throw Error('请提供真实输出目录。');
  }
  for (const {raw,target,...meta} of tasks) {
    // 预检后仍然使用独占创建，即使在检查和写入间出现同名文件，也不会覆盖。
    try {fs.writeFileSync(target,raw,{flag:'wx'});}
    catch (error) {
      throw Error('写入失败，已写入 ' + files.length + ' 张。' + error.message);
    }
    files.push({...meta,path:target});
  }
  console.log(JSON.stringify({out:dir,count:files.length,files},null,2));
}

main().catch(error => {console.error('导出失败，' + error.message);process.exitCode=1;});


