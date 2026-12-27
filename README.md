# 审美库 · 视觉风格图鉴

[打开图鉴](https://caijimiao345.github.io/visual-atlas/) · [灵感图库](https://caijimiao345.github.io/visual-atlas/#gallery) · [学习手册](https://caijimiao345.github.io/visual-atlas/#learn) · [资料索引](https://caijimiao345.github.io/visual-atlas/#sources)

这份中文图鉴整理了从 1820 年代至今的 **527 项视觉技法**，覆盖摄影、电影、印刷、平面设计和机器视觉。你可以从一张图开始，找到它对应的技法，阅读成像原理，或试着完成一项练习。

## 从哪里开始

- **查技法**　按 `/` 搜索中文或英文名称。试试“蓝晒”“胶片光晕”或“Canny”。筛选器支持 21 个年代、8 个机器视觉章节、视觉特征和封面颜色。
- **找灵感**　在图库中浏览 4,154 张图例，点开图片即可查看色板和来源。点击色块会复制十六进制色值。按左右方向键切换图例，按 Esc 退出。
- **做练习**　18 个学习单元配有参考解读和相关技法，另有 8 组历史工艺与当代预设对照。
- **留作参考**　收藏只保存在当前浏览器，可在“我的收藏”中导入或导出 JSON 文件。

## 来源与使用

内容目录来自 [LetzAI · VFX Atlas](https://atlas.letz.ai/)。本项目独立整理了中文导读、练习、视觉分类和配色索引。年代标示一种技法出现、取得突破或普及的时期。

图例的署名、来源和许可随图展示。依据来源所标明的开放许可或公有领域信息，项目提供 3,141 张等比例 WebP 预览。动图预览取自首帧。请在 [逐图署名清单](credits.json) 中查看作者、来源、许可链接及处理方式。每张预览沿用对应的许可条件。其他图例按需从来源站点加载。两幅已被删除的外部作品仅保留来源记录。

英文原文、术语和提示词在打开详情时通过 [Atlas 公开接口](https://atlas.letz.ai/agents) 读取。外部内容可能随原站更新或暂时不可用。页面图标使用 [Phosphor Icons](assets/Phosphor-LICENSE.txt)。

## 运行与部署

这是纯静态网站。使用静态 HTTP 服务器打开仓库根目录即可预览，无需数据库、API 密钥或构建步骤。线上版本由 GitHub Pages 从 `main` 分支根目录发布。

| 路径 | 内容 |
| --- | --- |
| `index.html` | 页面入口 |
| `assets/atlas.js`、`assets/style.css` | 交互和界面样式 |
| `assets/catalog.js` | 风格、图例、色板和学习索引 |
| `media/` | 按条目编号存放的 WebP 预览 |
| `credits.json` | 对应预览的独立署名与出处 |
