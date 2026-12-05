# BesPedia

> 一个有趣、易懂、可互动的开源知识库，把真实学习与工程经验做成人人能看懂的网页。

`Bes` 来自作者 Benson 的名字，也来自对 **Best** 的美好期待；`Pedia` 表示一个持续生长的知识集合。

🌐 **在线阅读：** [bensonlaur.github.io/BesPedia](https://bensonlaur.github.io/BesPedia/)

BesPedia 不追求堆满术语，而是希望每篇内容都能回答三个问题：

1. 这件事到底是什么？
2. 为什么会这样？
3. 我下次可以怎样做？

## 开始阅读

### #002 大语言模型是什么？

换一段前文，猜一次续写，再用互动关系图看懂 GPT、Transformer 和人工神经网络的关系。

[打开《大语言模型是什么？》](articles/llm/index.html)

### #001 别让前台跑去后厨

用餐厅、卡顿模拟器和真实工程案例，在 5 分钟内理解业务逻辑、UI 线程和工作线程的正确边界。

[打开《5 分钟看懂 UI 线程》](articles/ui-thread/)

## 项目特点

- **对小白友好**：先说人话，再补充准确术语。
- **可以动手理解**：用交互、动画和小游戏解释抽象概念。
- **来自真实学习**：从工程实践中提炼可公开复用的知识。
- **不牺牲准确性**：明确边界、例外、数据来源和适用范围。
- **离线也能阅读**：每篇文章都是不依赖网络的自包含 HTML。
- **欢迎再创作**：代码和内容分别使用适合复用的开放许可。

## 本地阅读

最简单的方式是直接双击 `index.html`。如果浏览器限制本地页面跳转，也可以使用项目自带的零依赖预览服务：

```powershell
npm run preview
```

然后访问 `http://127.0.0.1:4173/`。

运行本地检查：

```powershell
npm run check
```

项目没有运行时依赖，不需要执行 `npm install`。

## 目录结构

```text
BesPedia/
├── index.html                 # 知识库首页
├── articles/
│   ├── llm/index.html          # 大语言模型互动讲解
│   └── ui-thread/index.html    # UI 线程互动讲解
├── docs/
│   └── article-guide.md       # 简洁的文章与术语提示规范
├── tools/
│   ├── check-site.mjs         # HTML 与本地链接检查
│   └── serve.mjs              # 零依赖本地预览服务
├── CONTRIBUTING.md
├── LICENSE                    # 网页代码：MIT
└── LICENSE-CONTENT.md         # 知识内容：CC BY 4.0
```

## 内容路线

- 将实际学习记录整理成 5–10 分钟互动讲解；
- 建立统一但不过度模板化的文章体验；
- 为缓存、异步、测试、数据结构和 AI 协作等主题制作系列内容；
- 在内容增长后增加分类、全文检索和知识关联，不提前引入重型框架。

## 参与贡献

欢迎提交错别字修正、概念纠错、无障碍改进、互动体验优化和新主题建议。公开贡献前请先阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)。

请不要提交公司私有代码、客户数据、密钥、内部地址或没有公开授权的图片与材料。

## 开放许可

- HTML、CSS、JavaScript 和工具脚本：[MIT License](LICENSE)
- 原创文章、教学图表和插图：[CC BY 4.0](LICENSE-CONTENT.md)

一句话：你可以自由使用、修改和分享；使用知识内容时，请保留对 BensonLaur 与 BesPedia 的合理署名。
