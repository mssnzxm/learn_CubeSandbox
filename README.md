# CubeSandbox 学习教程

这是一个独立的 CubeSandbox 学习教程静态网站，基于 VitePress 构建，可直接部署到 Cloudflare Pages。站点包含学习路线、指南、架构、开发者文档、博客、关于我们和更新日志等主要栏目。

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

## Cloudflare Pages Git 部署

本项目按纯静态 VitePress 站点部署，推荐只使用 Cloudflare dashboard 的 Git 集成：Cloudflare 连接 GitHub 仓库后，每次推送到生产分支都会自动安装依赖、执行构建并发布 `.vitepress/dist`。

在 Cloudflare Pages 创建项目时使用以下配置：

| 配置项 | 值 |
| --- | --- |
| Framework preset | `VitePress` |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `.vitepress/dist` |
| Root directory | 独立仓库留空或 `/`；如果从 CubeSandbox monorepo 部署，则填 `learn_CubeSandbox` |
| Node.js version | `20`，本目录的 `.nvmrc` 已固定 |
| Install command | 留空使用 Cloudflare 默认安装；需要锁定依赖时可填 `npm ci` |

> [!IMPORTANT]
> 本项目**不需要也不包含 `wrangler.toml`**，`package.json` 中也不保留任何 Wrangler 部署脚本。Cloudflare Pages 的 Git 集成会在构建成功后自动发布静态产物，所以 dashboard 里的 Build command 只写 `npm run build`，不要写 `wrangler deploy` 或 `wrangler pages deploy`。

## 部署配置文件说明

以下文件位于 `public/` 目录，VitePress 构建时会原样复制到 `.vitepress/dist`，供 Cloudflare Pages 读取：

| 文件 | 作用 |
| --- | --- |
| `public/_headers` | Cloudflare Pages 安全响应头与缓存策略 |
| `public/.nojekyll` | 禁用 Jekyll 处理（Cloudflare Pages 默认不启用，加上无害） |

## 内容来源

教程内容基于 [TencentCloud/CubeSandbox](https://github.com/tencentcloud/CubeSandbox) 当前开源仓库、官方文档、示例和公开资料整理。
