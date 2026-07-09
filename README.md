# CubeSandbox 学习教程

这是一个独立的 CubeSandbox 学习教程静态网站，基于 VitePress 构建，可直接部署到 Cloudflare Pages。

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
.vitepress/dist
```

## Cloudflare Pages 部署

支持两种部署方式，任选其一。**推荐使用方式一（Git 集成）**，配置一次后推送代码即可自动部署。

### 方式一：Cloudflare Pages Git 集成（推荐）

在 Cloudflare Pages 连接本仓库后，使用以下配置：

| 配置项 | 值 |
| --- | --- |
| Framework preset | `VitePress` |
| Build command | `npm run build` |
| Build output directory | `.vitepress/dist` |
| Root directory | `/` |
| Node.js version | `20` |
| Deploy command | 留空 |

> [!WARNING]
> **不要**把 Deploy command 配成 `npx wrangler deploy`。这是 Cloudflare Workers 的部署命令，不适用于 Pages 静态站；Cloudflare Pages 在执行完 `npm run build` 后会自动发布 `.vitepress/dist`。

### 方式二：Wrangler CLI 手动部署

适合本地构建后直接推送，或在 CI 中部署：

```bash
npm install
npm run build
npm run deploy:pages
```

`deploy:pages` 脚本等价于 `wrangler pages deploy .vitepress/dist --project-name learn-cubesandbox`。首次使用需要先执行 `npx wrangler login` 完成 Cloudflare 账号授权。

> [!WARNING]
> **切勿使用 `wrangler deploy`**。`wrangler deploy` 是 Cloudflare Workers 的部署命令，会把项目当作 Worker 处理并导致部署失败。本仓库是纯静态站点，应使用 `wrangler pages deploy`。

## 部署配置文件说明

以下文件位于 `public/` 目录，VitePress 构建时会原样复制到 `.vitepress/dist`，供 Cloudflare Pages 读取：

| 文件 | 作用 |
| --- | --- |
| `public/_headers` | Cloudflare Pages 安全响应头与缓存策略 |
| `public/.nojekyll` | 禁用 Jekyll 处理（Cloudflare Pages 默认不启用，加上无害） |

`wrangler.toml` 仅用于 `wrangler pages deploy` 命令读取部署产物目录（`pages_build_output_dir`），Git 集成部署不依赖此文件。

## 内容来源

教程内容基于 [TencentCloud/CubeSandbox](https://github.com/tencentcloud/CubeSandbox) 当前开源仓库、官方文档、示例和公开资料整理。