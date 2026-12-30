'use strict';
const fs=require('node:fs'),path=require('node:path'),adapt=require('./adapt.cjs');
const files=process.argv.slice(2);
if (!files.length) throw Error('请指定待同步的网页文件。例：node update.cjs ../site/index.html');
for(const file of files){
 const target=path.resolve(file);
 if(!/\.html?$/i.test(target) || !fs.lstatSync(target).isFile())throw Error('请选择 HTML 文件');
 const old=fs.readFileSync(target);
 const out=adapt(old);
 if(!old.equals(out)){
  const tmp=target+'.'+process.pid+'.tmp';
  fs.writeFileSync(tmp,out,{flag:'wx'});
  fs.renameSync(tmp,target);
 }
 console.log(path.basename(target),old.equals(out)?'内容已是最新':'更新记录已同步')
}
adapt.check();
