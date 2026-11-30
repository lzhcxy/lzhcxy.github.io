# sys0ne 的个人博客

站点地址：[https://lzhcxy.github.io](https://lzhcxy.github.io)

这是一个基于 Jekyll 的个人博客，直接由 GitHub Pages 从 `main` 分支构建并发布。主要页面包括首页、文章归档、关于页、RSS 和站点地图。

## 发布一篇文章

在 `_posts/` 目录新建 Markdown 文件，文件名格式必须是：

```text
YYYY-MM-DD-english-slug.md
```

例如 `2026-12-01-web-security-notes.md`。文章开头填写 Front Matter：

```yaml
---
title: 文章标题
date: 2026-12-01 20:00:00 +0800
categories: [安全研究]
tags: [Web, 笔记]
description: 用一两句话概括这篇文章。
---
```

正文使用 Markdown。在需要显示到首页摘要的位置加入：

```html
<!--more-->
```

写完后提交并推送：

```bash
git add .
git commit -m "post: 添加新文章"
git push origin main
```

GitHub Pages 会自动重新构建，通常几分钟内上线。

## 本地预览

推荐使用 Docker，避免与本机 Ruby 版本冲突：

```bash
docker run --rm \
  --volume="$PWD:/srv/jekyll" \
  --publish 4000:4000 \
  jekyll/jekyll:4 \
  jekyll serve --watch
```

然后打开 <http://localhost:4000>。

如果本机已经安装 Ruby，也可以直接运行：

```bash
gem install --user-install jekyll jekyll-feed jekyll-sitemap
jekyll serve
```

## 目录说明

```text
_config.yml          站点配置、作者资料、固定链接
_layouts/            页面、首页和文章模板
_includes/           SEO、导航和页脚等公共片段
_posts/              博客文章
index.md             首页
articles.md          文章归档
about.md             关于页
assets/css/main.css  全站样式
assets/js/main.js    深色模式和代码复制
```

## 常用定制

- 修改站点名称、简介和作者：编辑 `_config.yml`
- 修改头像：替换 `assets/images/avatar.jpg`
- 修改导航：编辑 `_includes/header.html`
- 修改页脚：编辑 `_includes/footer.html`
- 修改主题样式：编辑 `assets/css/main.css`

GitHub Pages 使用仓库根目录作为发布源，具体配置可在仓库的 **Settings → Pages** 中查看。
