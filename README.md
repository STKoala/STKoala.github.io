# STKoala.github.io

基于 **Hugo + PaperMod** 的个人博客，发布在 [Koala's Blog](https://stkoala.github.io/)。

## 本地预览

安装 Hugo 0.172.0，首次克隆或更新后初始化主题子模块。

```bash
git submodule update --init --recursive
hugo server
```

打开 `http://localhost:1313/`。如需预览草稿，运行 `hugo server --buildDrafts`。

## 发布

`hugo build --minify` 将静态页面输出到 `dist/`。推送到 `main` 后，[Pages 工作流](.github/workflows/pages.yml) 会构建并部署站点。

## 内容目录

- `content/posts/` 存放文章。
- `content/about.md` 和 `content/friends.md` 分别是关于和友链页。
- `static/images/` 存放图片，文章中可通过 `/images/文件名` 引用。
- `hugo.yaml` 配置站点、语言、导航和永久链接。

## 泉此方装饰

角色来自《幸运☆星》。透明立绘与表情的参考来源如下。

- [25 红校服](https://www.deviantart.com/katkoyox/art/Konata-Izumi-Render-291399741)由 KatKoyoX 整理。
- [01 猫嘴笑](https://x.com/BlueCharas/status/1318906706492035072)和 [02 眨眼点赞](https://theanimeman.wordpress.com/2012/12/09/lucky-star-review/)取自转载的动画画面。
- [22 面包装](https://tenor.com/view/konata-izumi-lucky-star-chocolate-cornett-anime-cute-gif-16322942632961877200)来自 Tenor 转载。
- [27 读书](https://www.pngfind.com/mpng/iwimoxx_konata-izumi-cartoon-hd-png-download/)来自转载的透明素材。

01、02 和 22 使用 ImageGen 去背，网页动效通过 CSS 实现。

## 新建文章

```bash
hugo new content posts/my-article.md
```

新文章是草稿。发布时将 `draft` 改为 `false` 或移除该字段。

## 多语言文章

中文文章用无后缀文件名。英文和日文译文与原文放在同一目录，保留相同文件名主体。

```text
content/posts/my-article.md
content/posts/my-article.en.md
content/posts/my-article.ja.md
```

译文保留原文的发布日期、标签等元数据。Hugo 根据文件名关联译文，并生成 `/en/` 和 `/ja/` 地址。PaperMod 会在文章标题下显示译文入口。文件名主体不同时，可以为同组文章设置相同的 `translationKey`。

## 自动翻译

在仓库根目录运行 `npm ci` 安装翻译脚本的依赖。

- `npm run translate:en`：把最近 31 天的中文原文翻译成英文
- `npm run translate:ja`：把最近 31 天的中文原文翻译成日文
- `.github/workflows/translate-articles.yml`：每周六自动翻译并创建 PR，也可以在 GitHub Actions 页面手动触发

默认使用 OpenAI。使用 OpenAI 时，本地运行前需要设置：

```bash
export OPENAI_API_KEY="你的 OpenAI API Key"
npm run translate:en
npm run translate:ja
```

常用参数：

```bash
# 只演练，不调用 OpenAI
npm run translate:en -- --dry-run --all

# 翻译全部中文原文
npm run translate:ja -- --all

# 指定单篇文章
node scripts/translate-articles.js en content/posts/why-i-start-blogging.md

# 覆盖已有译文
npm run translate:en -- --force --all
```

如果想用 DeepSeek 翻译，本地这样设置：

```bash
export TRANSLATION_PROVIDER="deepseek"
export DEEPSEEK_API_KEY="你的 DeepSeek API Key"
export DEEPSEEK_TRANSLATION_MODEL="deepseek-v4-pro"
npm run translate:en
npm run translate:ja
```

GitHub Actions 配置：

- 使用 OpenAI：在仓库 Secrets 配置 `OPENAI_API_KEY`。可选地，在 Variables 里配置 `OPENAI_TRANSLATION_MODEL` 覆盖默认模型 `o4-mini`。
- 使用 DeepSeek：在仓库 Secrets 配置 `DEEPSEEK_API_KEY`，在 Variables 配置 `TRANSLATION_PROVIDER=deepseek`。可选地，配置 `DEEPSEEK_TRANSLATION_MODEL=deepseek-v4-pro` 和 `DEEPSEEK_BASE_URL=https://api.deepseek.com`。
