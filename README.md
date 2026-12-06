# week7-site · 吴丹玉个人主页

第七周作业：用 React + Vite 做一个静态页面，构建后发布到公网。

- 公网地址：https://murmure-echo.github.io/week7-site/
- 技术栈：React 19 + Vite 8，样式为手写 CSS
- 部署：GitHub Actions（`.github/workflows/deploy.yml`）在 push 到 `main` 时构建 `dist/` 并发布到 GitHub Pages

## 本地开发

```bash
npm install     # 安装依赖
npm run dev     # 本地开发服务器 http://127.0.0.1:5173
```

## 构建与发布

```bash
npm run build   # 产出静态文件到 dist/
npm run preview # 本地预览构建产物
git push        # 推送后由 Actions 自动构建并部署
```

## 结构

- `index.html` — 页面入口
- `src/App.jsx` — 页面内容（关于我 / 这周做了什么 / 联系方式）
- `src/styles.css` — 纸墨配色与响应式布局
- `vite.config.js` — `base: './'`，保证在 `/<仓库名>/` 子路径下资源可用
