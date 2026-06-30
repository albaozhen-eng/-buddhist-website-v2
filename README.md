# 佛教网站 V2 (Fumadocs)

基于 Fumadocs + Next.js 15 的静态佛教网站。

## 快速开始

```bash
npm install
node node_modules/fumadocs-mdx/dist/bin.js
npx next build
```

构建产物在 `out/` 目录。

## 部署

推送到 main 分支即可自动部署到 GitHub Pages。

需要先运行 `gh auth login` 然后执行：
```bash
gh repo create buddhist-website-v2 --private --source=. --push
```

