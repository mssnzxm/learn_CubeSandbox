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
npm run build
```

构建产物目录：

```text
.vitepress/dist
```

## Cloudflare Pages 部署

在 Cloudflare Pages 连接本仓库后，使用以下配置：

| 配置项 | 值 |
| --- | --- |
| Framework preset | VitePress |
| Build command | `npm run build` |
| Build output directory | `.vitepress/dist` |
| Root directory | `/` |
| Node.js version | `20` |
| Deploy command | 留空 |

> [!WARNING]
> 不要把 Deploy command 配成 `npx wrangler deploy`。这是 Cloudflare Workers 的部署命令，不适用于 Pages 静态站；Cloudflare Pages 在执行完 `npm run build` 后会自动发布 `.vitepress/dist`。

如果使用 Wrangler 手动部署：

```bash
npm install
npm run build
npm run deploy:pages
```

## 内容来源

教程内容基于 [TencentCloud/CubeSandbox](https://github.com/tencentcloud/CubeSandbox) 当前开源仓库、官方文档、示例和公开资料整理。

