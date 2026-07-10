# CubeSandbox 学习教程

这是一个独立的 CubeSandbox 学习教程静态网站，基于 VitePress 构建，可直接部署到 Cloudflare（Workers 静态资源 / Pages）。站点包含学习路线、指南、架构、开发者文档、博客、关于我们和更新日志等主要栏目。

## 本地开发

```bash
npm install
npm run dev
```

默认开发地址：

```text
http://localhost:5173
```

## 构建

```bash
npm install
npm run build
```

构建产物目录：

```text
dist
```

## 部署到 Cloudflare

本项目按纯静态 VitePress 站点部署，构建产物在根目录 `dist/`。参考 learn-minimind 的结构，通过 `wrangler.jsonc` + `npx wrangler` 部署，wrangler 不写入依赖（首次运行时由 npx 拉取）。

### 方式一：Workers 静态资源（推荐，`npm run deploy`）

通过 `wrangler.jsonc` 把 `dist/` 作为静态资源发布到 Cloudflare Workers（`*.workers.dev` 或自定义域）。

```bash
npm install
npm run deploy      # = npm run build && npx wrangler deploy
```

首次使用需要登录 Cloudflare 账号：

```bash
npx wrangler login
```

或在 CI / 无交互环境用 API Token：

```bash
export CLOUDFLARE_API_TOKEN=你的token
npm run deploy
```

`wrangler.jsonc` 关键配置：

| 字段 | 值 | 说明 |
| --- | --- | --- |
| `name` | `learn-cubesandbox` | Worker 名称 |
| `assets.directory` | `./dist` | 静态资源目录（VitePress 构建产物） |
| `assets.not_found_handling` | `404-page` | 未命中资源时返回 `dist/404.html` |
| `compatibility_date` | `2026-07-10` | Workers 运行时兼容日期 |

> 这是一个 assets-only Worker（无 `main` 入口）。VitePress 的 `cleanUrls` 与 Workers 静态资源默认的 `html_handling: auto-trailing-slash` 兼容，`/guide/introduction` 会命中 `guide/introduction.html`。

### 方式二：Cloudflare Pages 直传（`npm run pages:deploy`）

若使用 Cloudflare Pages 而非 Workers，可直传 `dist/`：

```bash
npm run pages:deploy   # = npm run build && npx wrangler pages deploy dist --project-name learn-cubesandbox
```

首次会提示创建 Pages 项目。

### 方式三：Cloudflare Pages Git 集成（可选）

也可在 Cloudflare Pages 仪表板连接 GitHub 仓库，每次推送自动构建发布。配置如下：

| 配置项 | 值 |
| --- | --- |
| Framework preset | `VitePress` |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | 独立仓库留空或 `/`；从 monorepo 部署则填 `learn_CubeSandbox` |
| Node.js version | `20`（本目录 `.nvmrc` 已固定） |
| Install command | 留空用默认；锁定依赖可填 `npm ci` |
| Deploy command | 留空 |

> Git 集成会在构建成功后自动发布静态产物，**Deploy command 必须留空**，不要写 `wrangler deploy`（那是 Workers 命令，用在 Pages 项目会报错）。

## 本地预览生产构建

```bash
npm run preview      # = npm run build && npx wrangler dev --local --port 8787
```

启动后访问 `http://localhost:8787`，可验证 clean URL、404 页面、`_headers` 等行为。

## 部署配置文件说明

以下文件位于 `public/` 目录，VitePress 构建时会原样复制到 `dist/`，供 Cloudflare 读取：

| 文件 | 作用 |
| --- | --- |
| `public/_headers` | Cloudflare 安全响应头与缓存策略 |
| `public/.nojekyll` | 禁用 Jekyll 处理（Cloudflare 默认不启用，加上无害） |

## 内容来源

教程内容基于 [TencentCloud/CubeSandbox](https://github.com/tencentcloud/CubeSandbox) 当前开源仓库、官方文档、示例和公开资料整理。
