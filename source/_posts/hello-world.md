---
title: 欢迎来到我的博客
date: 2026-12-28 19:12:42
mathjax: true
categories:
  - 博客
tags:
  - Hexo
  - 入门
top: 1
---

欢迎来到我的新博客！这个站点使用 Hexo 与 NexT 构建，支持文章分类、标签、站内搜索和在线后台。

## 开始使用

在本地启动博客：

```bash
npm run server
```

在浏览器中打开 `http://localhost:4000` 查看效果。

## 发布文章

```bash
npx hexo new "文章标题"
```

新文章会生成在 `source/_posts/` 中。部署时运行：

```bash
npm run clean
npm run build
```

## LaTeX 公式示例

行内公式：$\epsilon\_0 > 0$。

块级公式：

$$E = mc^2$$
