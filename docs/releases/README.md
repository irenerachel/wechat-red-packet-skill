# 同步发布红包小帮手

读者通过 `main` 安装 Skill，正式网站 [hongbao.azhenai.cn](https://hongbao.azhenai.cn/) 由 GitHub Pages 从 `gh-pages` 根目录发布。只改本地文件或只推送 `main` 不会更新网站。

## 1　整理本次变化

把本次的模板、三类提示词、安装指令、已安装用户的更新指令和使用说明同步到相关文件。修改同目录的 `更新记录.json`，把新版本放在最前面，保留历史版本。填写实际发布日期、三段式版本号、标题和读者可以看到的变化。

## 2　发布前核对

先运行只读检查，核对 21 组、144 款、432 条提示词和 288 张挂件，试选 Y 组与混合编号。

```sh
node scripts/check-local.cjs
```


在仓库根目录执行以下命令。将 `../site/index.html` 换成本次待发布的网页路径，更新命令也支持同时传入多个 HTML 文件。

```sh
node docs/releases/update.cjs ../site/index.html
node docs/releases/check.cjs ../site/index.html
```

第一条命令把版本号和历史记录同步到网页和 `CHANGELOG.md`。第二条命令只读核对模板顺序、名称、祝福语、静态图、GIF 和视频提示词、安装及更新指令、更新记录。遇到差异时，按提示修正资料再检查。

在手机和电脑预览改动的功能。点标题旁的版本号，确认新记录排在最上面，旧记录也能查看。

## 3　发布后检查正式网址

把仓库中有变化的文件提交到 `main`，网站文件发布到 `gh-pages`。保留站点根目录的 `CNAME` 和 `.nojekyll`。确认两个远程分支都指向预期提交，等 GitHub Pages 构建成功后运行以下命令。

```sh
node docs/releases/check.cjs ../site/index.html --live
```

这一步会用 curl 请求正式 HTTPS 首页，比较线上内容与待发布首页是否逐字节相同。若仍显示旧版，先检查构建和缓存。图片、视频、教程等独立文件需另行验证。在正式网址复测本次改动后再宣布更新完成。

完整离线版有变化时，重新打包并发布到 GitHub Releases，保留旧版。已经安装的本地 Skill 需要另行更新。
