# 改造为可从 GitHub 仓库部署到 Cloudflare（照搬 minimind 的 wrangler + dist 方案）

## Context（背景）
当前项目 learn_CubeSandbox 是基于 VitePress 的全静态学习教程，构建产物输出到 `.vitepress/dist`，README 记录的是「Cloudflare Pages Git 集成（纯仪表板连接，不用 wrangler、不用 API token）」部署方式，且明确告警「不要用 wrangler deploy」。

用户希望参考 `/home/zhangxm/learn-minimind` 的结构——特别是根目录 `dist/` 输出 + `wrangler.jsonc`（Workers 静态资源）+ `npm run deploy` 脚本——把项目改造为：从 GitHub 仓库克隆后即可用 wrangler 直接部署到 Cloudflare。

已与用户确认：**完全照搬 minimind 的部署方式**（wrangler.jsonc + dist/ + 脚本，不加 GitHub 自动部署 Action）。

## 参考实现（minimind 的关键点）
- `wrangler.jsonc`：`assets.directory: "./dist"`、`not_found_handling: "404-page"`、`compatibility_date`
- `package.json` scripts：`build` / `preview`(wrangler dev) / `deploy`(wrangler deploy) / `pages:deploy`(wrangler pages deploy)，统一用 `npx wrangler`，**不**把 wrangler 写入依赖
- 构建产物在根目录 `dist/`
- `.gitignore`：`dist/`、`.wrangler/`

## 改动清单

### 1. `.vitepress/config.mjs` — 输出目录改为根目录 `dist`
在 `defineConfig({...})` 顶层增加一项：
```js
build: { outDir: "dist" },
```
其余（`cleanUrls: true`、mermaid、search、nav/sidebar、footer）不动。
- `cleanUrls` 与 Workers 静态资源默认 `html_handling: "auto-trailing-slash"` 兼容（`/guide/introduction` 会命中 `guide/introduction.html`）。
- VitePress 会生成 `dist/404.html`，配合 `not_found_handling: "404-page"` 生效。
- VitePress 会把 `public/`（`_headers`、`.nojekyll`、logo、assets）原样复制进 `dist/`。

### 2. 新建 `wrangler.jsonc`（照搬 minimind，改 name）
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "learn-cubesandbox",
  "compatibility_date": "2026-07-10",
  "assets": {
    "directory": "./dist",
    "not_found_handling": "404-page"
  }
}
```
这是一个 assets-only Worker（无 `main`），`wrangler deploy` 会把 `dist/` 作为静态资源发布到 `*.workers.dev`（或自定义域）。

### 3. `package.json` — 增加 wrangler 脚本（照搬 minimind）
`scripts` 改为：
```json
"dev": "vitepress dev --host 0.0.0.0",
"build": "vitepress build",
"preview": "npm run build && npx wrangler dev --local --port 8787",
"deploy": "npm run build && npx wrangler deploy",
"pages:deploy": "npm run build && npx wrangler pages deploy dist --project-name learn-cubesandbox"
```
- 不新增 wrangler 到 devDependencies（用 `npx`，与 minimind 一致）；`engines.node >=20`、`.nvmrc`(20) 保留。
- `dev` 保留（VitePress HMR 本地开发）；`preview` 改为 wrangler dev（预览生产构建）。

### 4. `.gitignore` — 产物目录与 wrangler 缓存
`.vitepress/dist/` 改为 `dist/`，新增 `.wrangler/`，保留 `.vitepress/cache/`（VitePress 构建缓存仍用）：
```
node_modules/
dist/
.vitepress/cache/
.wrangler/
.DS_Store
*.log
*.tmp
```

### 5. `README.md` — 改写部署文档（与新方案对齐）
当前 README 的「Cloudflare Pages 部署（Git 集成）」整节、所有 `.vitepress/dist` 引用、以及「不要用 wrangler deploy / Deploy command 必须留空」的告警都与新方案矛盾，改写为：
- **构建**：`npm run build`，产物在根目录 `dist/`
- **本地预览生产构建**：`npm run preview`（wrangler dev，:8787）
- **部署到 Cloudflare（主推，Workers 静态资源）**：`npm run deploy` = `npm run build && npx wrangler deploy`；首次需 `npx wrangler login`（或设置 `CLOUDFLARE_API_TOKEN` 环境变量）；`wrangler.jsonc` 配置说明（`assets.directory`、`not_found_handling`）
- **备选 Pages 直传**：`npm run pages:deploy`
- **仍可选 Pages Git 集成**（仪表板连仓库）：Build command `npm run build`、Build output directory `dist`、Deploy command 留空
- `public/_headers`（安全响应头与缓存）、`public/.nojekyll` 由 VitePress 原样复制到 `dist/`
- 首行「可直接部署到 Cloudflare Pages」改为「可直接部署到 Cloudflare（Workers 静态资源 / Pages）」

### 6. GitHub workflow — 保留为构建检查（不动）
`.github/workflows/cloudflare-pages-build.yml` 现为「push/PR 跑 `npm ci && npm run build`」的构建检查，不部署。与 minimind 无 workflow 不冲突；新 `dist` 输出仍能通过该检查。**保留不动**。文件名虽含 "pages" 但仅做 build 校验，不影响 Workers 部署。（如需完全对齐 minimind 删除该文件，请告知。）

## 不改动
- VitePress 内容、主题（`.vitepress/theme/*`）、mermaid、搜索、nav/sidebar
- `public/` 资源（`_headers`、`.nojekyll`、logo、assets）
- 所有 markdown 内容（`index.md`、`guide/*`、`blog/*`、`changelog/*`、`architecture/*`、`dev/*` 等）
- 不新增 `sitemap.xml` / `robots.txt`（VitePress 默认不生成，非部署必需，超出本次范围）

## 验证
1. `npm run build`，确认产物在根目录 `dist/`，内含 `index.html`、`404.html`、`_headers`、`.nojekyll`、`assets/`
2. `npm run preview`，本地 :8787 可访问站点；clean URL（如 `/guide/introduction`）正常打开；访问不存在的路径落到 404 页
3. `npx wrangler deploy --dry-run`（或真实 `npm run deploy` 到 workers.dev），校验 `wrangler.jsonc` 能识别 `./dist`、资源清单正确
4. 推送后 GitHub「Cloudflare Pages build check」workflow 仍构建通过
