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

## Cloudflare Pages Git 部署（推荐）

本项目按纯静态 VitePress 站点部署，推荐只使用 Cloudflare dashboard 的 Git 集成：Cloudflare 连接 GitHub 仓库后，每次推送到生产分支都会自动安装依赖、执行构建并发布 `.vitepress/dist`。

在 Cloudflare Pages 创建项目时使用以下配置。关键点是 **Root directory 必须指向本目录**，并且 **Deploy command 留空**。

| 配置项 | 值 |
| --- | --- |
| Framework preset | `VitePress` |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `.vitepress/dist` |
| Root directory | 独立仓库留空或 `/`；如果从 CubeSandbox monorepo 部署，则填 `learn_CubeSandbox` |
| Node.js version | `20`，本目录的 `.nvmrc` 已固定 |
| Install command | 留空使用 Cloudflare 默认安装；需要锁定依赖时可填 `npm ci` |
| Deploy command | 留空 |

> [!IMPORTANT]
> Cloudflare Pages 的 Git 集成会在构建成功后自动发布静态产物，所以 dashboard 里的 Build command 只写 `npm run build`，Deploy command 留空，不要写 `wrangler deploy` 或 `wrangler pages deploy`。

如果日志里出现类似错误：

```text
The directory specified by the "assets.directory" field in your configuration file does not exist:
/opt/buildhome/repo/docs/.vitepress/dist
```

说明当前 Cloudflare 项目仍在使用 Wrangler/Workers 部署，或者 Root directory / 输出目录还指向旧的 `docs` 站点。按上表把 Root directory 改到 `learn_CubeSandbox`，Build output directory 改为 `.vitepress/dist`，并清空 Deploy command 后重新部署即可。

如果日志里出现类似错误：

```text
It looks like you've run a Workers-specific command in a Pages project.
For Pages, please run `wrangler pages deploy` instead.
```

说明 Cloudflare dashboard 里的 Deploy command 仍然配置成了 `npx wrangler deploy`。这是 Workers 命令，不适用于 Pages 项目。推荐直接清空 Deploy command；如果你必须保留自定义发布命令，则改成：

```bash
npx wrangler pages deploy .vitepress/dist
```

## Cloudflare Pages Direct Upload（可选）

如果你不使用 Cloudflare Pages 的 Git 自动部署，而是想在本地或 CI 里通过 Wrangler 手动上传 Pages 产物，则从本目录运行：

```bash
npm run deploy:pages
```

对应的 `wrangler.toml` 已将 Pages 构建输出目录配置为：

```toml
pages_build_output_dir = ".vitepress/dist"
```

这种方式要求 Cloudflare 项目的工作目录也是本目录；如果从 monorepo 根目录运行 Wrangler，请先 `cd learn_CubeSandbox`，否则 Wrangler 会在错误目录下寻找构建产物。

## 部署配置文件说明

以下文件位于 `public/` 目录，VitePress 构建时会原样复制到 `.vitepress/dist`，供 Cloudflare Pages 读取：

| 文件 | 作用 |
| --- | --- |
| `public/_headers` | Cloudflare Pages 安全响应头与缓存策略 |
| `public/.nojekyll` | 禁用 Jekyll 处理（Cloudflare Pages 默认不启用，加上无害） |

## 内容来源

教程内容基于 [TencentCloud/CubeSandbox](https://github.com/tencentcloud/CubeSandbox) 当前开源仓库、官方文档、示例和公开资料整理。
