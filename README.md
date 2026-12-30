# 红包小帮手

## [打开红包小帮手网页版 ↗](https://irenerachel.github.io/wechat-red-packet-skill/)

直接打开就能看 136 款红包，手机和电脑都能用，无需登录 GitHub。想先逛逛，点一款红包试试开合。想换成自己的 IP，跟着下面五步做。

用一张照片或已有的卡通形象，做一套自己的 2027 羊年微信红包。先生成角色三视图，再挑喜欢的画面，就可以让能生图的 Agent 按你的形象制作红包。

**跟着动图做一遍**

[安装 Skill](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-install) · [生成三视图](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-views) · [静态红包](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-still) · [GIF 红包](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-gif) · [视频红包](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-video) · [修改与导出](https://irenerachel.github.io/wechat-red-packet-skill/?v=agent111#tutorial-agent-edit)

点网页右上角的「GIF 使用教程」也能找到这六章。点「去练习」可以试着附图、粘贴和发送。练习只显示示例回复，正式制作请回到自己的 Agent。

**[下载全部提示词](https://github.com/irenerachel/wechat-red-packet-skill/releases/download/v1.0.0/hongbao-prompts.md)**　·　[更新记录](docs/releases/CHANGELOG.md)

<p align="center">
  <img src="docs/examples/A01.gif" width="23%" alt="A01 开门见喜">
  <img src="docs/examples/H01.gif" width="23%" alt="H01 锦鲤巡游">
  <img src="docs/examples/M01.gif" width="23%" alt="M01 飞彩贺岁系列">
  <img src="docs/examples/T19.gif" width="23%" alt="T19 翻开童话">
</p>

<p align="center">锦绣光影　·　奇境篇　·　飞彩贺岁　·　搪胶奇遇</p>

20 个系列，136 款模板。每款含静图、GIF 和视频三套提示词，共 408 条。网页里的人物是阿真 Irene 的示例 IP。想换成自己，请带着你的三视图使用提示词。

## 01　让 Agent 从 GitHub 安装 Skill

强烈推荐使用支持图片生成的 **Codex**。也可以使用已经支持图片生成和 Skill 的 Antigravity。制作视频还需要可用的视频模型，调用前请留意自己的额度。

在首页点「复制安装指令」，回到能生成图片的 Agent，点对话框粘贴。Mac 按 `Command + V`，Windows 按 `Ctrl + V`，手机长按输入框选「粘贴」。看见完整的仓库地址和安装要求后，点发送箭头。这一步只发文字，Agent 会从 GitHub 安装 Skill。

也可以直接复制下面这段。根据 Agent 的提示刷新或新开对话。已经装好就从第 02 步开始。

```text
请从 GitHub 仓库 https://github.com/irenerachel/wechat-red-packet-skill 下载并安装「红包小帮手」。使用 main 分支，先检查根目录的 SKILL.md 和脚本，再将完整项目安装到当前 Agent 的个人 Skill 目录，文件夹命名为 wechat-red-packet。已有同名版本请先备份。安装后核对 136 款模板、三类提示词和 272 张挂件，并告诉我如何启动。
```

## 02　发照片，生成角色三视图

先选手绘或 3D 搪胶，点「复制三视图指令」。在 Agent 输入框旁点「＋」附一张清晰正面照或已有的 IP 图，粘贴对应指令，确认照片缩略图和文字都在，再一起发送。看清正面、正侧面和背面的人物比例、发型轮廓和颜色是否一致，确认后保存这张三视图。已有三视图可以跳过这一步。

**手绘卡通**

```text
请启动 $wechat-red-packet，用我上传的参考图制作一张手绘卡通 IP 三视图。保留角色辨识度，在干净浅色背景上，从左到右画出完整正面、严格 90 度正侧面、背面。三个人物尺寸一致、双脚对齐、无遮挡，造型、配色、五官和身体比例统一。完成后请打开红包选款页。
```

**3D 搪胶玩偶**

```text
请启动 $wechat-red-packet，把我上传的参考图转为有辨识度的 3D 搪胶玩偶，做一张横向三视图。正面、90 度正侧面、背面并排，全身完整，同一比例、同一造型。用柔和棚灯表现细腻的半哑光搪胶、弧面的高光和自然接触阴影。完成后请打开红包选款页。
```

<a id="choose"></a>

## 03　选款，带上三视图一起发送

- 打开[网页版](https://irenerachel.github.io/wechat-red-packet-skill/)或 Agent 给你的选款页。离线选款时，双击安装目录中的 `assets/selector.html`。第一次可以先看带星标的 A、H、M、T 四组。
- 先选「静态图」「GIF 红包」或「视频红包」，点红包看大图，再点「复制提示词」。要先看文字，点卡片上的「选择」，再切换静态图、GIF 或视频。
- 批量制作时点「继续选款」，通过「使用所选」选择所需类型，复制整套指令或下载已选提示词。
- **把复制的提示词和上一步生成的三视图一起发回同一个 Agent。** 回到对话框，点「＋」附上三视图，粘贴指令。想改祝福语、颜色或动作，写在同一条消息里再发送。

想先试一款，可以附上三视图，发送这句。

```text
请使用 $wechat-red-packet，按照我附上的三视图制作 T19「翻开童话」。先完成无字主画、封面挂件和气泡挂件，再给我看红包打开和收起的效果。检查人物与小羊的四肢、道具接点、昵称和祝福语预留区，确保黄色「开」字按钮保持固定。最后把预览和微信上传素材分开交付。
```

## 04　导入自己的图，调整裁剪

1. 在网页点「做自己的红包」。手机先展开「上传素材」。已安装 Skill 也可双击 `assets/workshop.html` 进入工作区。
2. 点「导入主封面」，拖动、缩放调整取景，再点「确认裁剪并使用」。视频可选择起点、时长和声音。
3. 用气泡挂件和封面挂件旁的「＋ 上传」分别导入文件。检查聊天气泡、红包封面和领取详情，确认角色、挂件与边缘衔接自然，点开、收起时画面保持完整。
4. 在「微信效果预览」检查开合，点「整套导出」，核对文件清单，再点「确认导出」。若已拿到无字主画，也可用 `assets/linked.html` 按款号联动排版。

## 05　分清预览文件和上传文件

| 你想做的事 | 使用的文件 |
| --- | --- |
| 发给朋友看效果 | GIF 或带框演示 MP4 |
| 制作静态红包 | 导出的主封面和透明挂件 |
| 制作动态红包 | MP4 或符合要求的 PNG 序列 ZIP、对应封面挂件和气泡挂件 |

先解压最外层的素材包。标注为 PNG 序列的内层 ZIP 保持压缩。带「开」字的预览图留作查看效果。实际可上传的素材类型与审核结果以[微信红包封面开放平台](https://cover.weixin.qq.com/)为准。

## 常见问题

**怎么查看新版内容？** 点网页标题旁的版本号即可查看更新记录。在长列表中，点右下角的向上箭头就能回到顶部，已选的款式会保留。

**怎么直接看示例？** 打开[网页版](https://irenerachel.github.io/wechat-red-packet-skill/)即可。网页的示例下载保留演示形象，用自己的三视图重新生成即可换成自己的 IP。

**照片要传到 GitHub 吗？** 不用。把照片发给你选择的 Agent。工作区的裁剪和素材导出在浏览器本地完成，关闭页面前请先保存成品。

**没有生图或视频模型怎么办？** 仍可选款、复制提示词或用已有素材排版。生成全新的图片和视频需要相应工具。网页版和 Skill不包含模型额度。

**只想查看提示词？** 可以在网页多选后下载，也可以直接阅读[从照片到红包](assets/从照片到微信红包-通用提示词.md)、[136 款 GIF 提示词](assets/136款静图转GIF提示词.md)和[136 款视频提示词](assets/136款红包图生视频提示词.md)。

[安装与使用说明](安装与使用.md) · [Skill 定义](SKILL.md) · [反馈问题](https://github.com/irenerachel/wechat-red-packet-skill/issues)

