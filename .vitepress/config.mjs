import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'CubeSandbox 学习教程',
  description: '系统化学习 CubeSandbox 的独立静态教程网站',
  lang: 'zh-CN',
  cleanUrls: true,
  outDir: 'dist',
  lastUpdated: true,
  srcExclude: ['**/_template.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }]
  ],
  themeConfig: {
    logo: '/logo.svg',
    outline: { level: [2, 3] },
    search: {
      provider: 'local',
      options: {
        miniSearch: {
          options: {
            tokenize: (text) => text
              ? text.split(/([\u4e00-\u9fa5])|[\s\W]+/).filter(Boolean)
              : []
          },
          searchOptions: {
            fuzzy: 0.2,
            prefix: true,
            boost: { title: 4, text: 2, titles: 1 }
          }
        },
        _render(src, env, md) {
          const html = md.render(src, env)
          if (env.frontmatter?.search === false) return ''
          const fm = env.frontmatter ?? {}
          if (!html.trim()) {
            if (!fm.title) return ''
            const slug = fm.title.toLowerCase()
              .replace(/\s+/g, '-')
              .replace(/[^\w-]/g, '')
              .replace(/-+/g, '-')
            return `<h1 id="${slug}" tabindex="-1">${fm.title} <a class="header-anchor" href="#${slug}">\u200B</a></h1>${fm.description ? `<p>${fm.description}</p>` : ''}`
          }
          if (fm.description) {
            return html.replace(/(<\/h[1-6]>)/, `$1<p>${fm.description}</p>`)
          }
          return html
        },
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索文档' },
              modal: {
                displayDetails: '显示详细列表',
                resetButtonTitle: '清空搜索',
                backButtonTitle: '关闭搜索',
                noResultsText: '没有找到相关结果',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },
    nav: [
      { text: '学习中心', link: '/' },
      { text: '指南', link: '/guide/introduction' },
      { text: '架构', link: '/architecture/overview' },
      { text: '开发者', link: '/dev/' },
      { text: '博客', link: '/blog/' },
      {
        text: '站点信息',
        items: [
          { text: '关于我们', link: '/about-us' },
          { text: '联系方式', link: '/contact' },
          { text: '隐私政策', link: '/privacy-policy' },
          { text: '免责声明', link: '/disclaimer' }
        ]
      },
      { text: '更新日志', link: '/changelog/' },
      { text: 'GitHub', link: 'https://github.com/tencentcloud/CubeSandbox' }
    ],
    sidebar: {
      '/guide/': [
        {
          text: '入门指南',
          items: [
            { text: '简介 (Intro)', link: '/guide/introduction' },
            { text: '快速开始', link: '/guide/quickstart' },
            { text: 'PVM部署', link: '/guide/pvm-deploy' },
            { text: '裸金属/物理机部署', link: '/guide/bare-metal-deploy' },
            { text: '多机集群部署', link: '/guide/multi-node-deploy' },
            { text: '腾讯云集群部署（Terraform）', link: '/guide/tencentcloud-terraform-deploy' },
            { text: '本地构建部署', link: '/guide/self-build-deploy' },
            { text: '开发环境（QEMU 虚机）', link: '/guide/dev-environment' }
          ]
        },
        {
          text: '核心概念',
          items: [
            { text: '沙箱生命周期', link: '/guide/lifecycle' },
            { text: '模板概览', link: '/guide/templates' },
            { text: '快照、回滚与克隆', link: '/guide/snapshot-rollback-clone' },
            { text: '数字助手', link: '/guide/digital-assistant' },
            { text: '性能测试', link: '/guide/performance-benchmark' }
          ]
        },
        {
          text: '场景教程',
          items: [
            { text: '从 OCI 镜像制作模板', link: '/guide/tutorials/template-from-image' },
            { text: '模板构建实践', link: '/guide/tutorials/template-build-practice' },
            { text: '示例项目', link: '/guide/tutorials/examples' },
            { text: '自定义镜像', link: '/guide/tutorials/bring-your-own-image' }
          ]
        },
        {
          text: '网络',
          items: [
            { text: '网络策略', link: '/guide/network-policy' },
            { text: '路由感知出网', link: '/guide/route-aware-egress' },
            { text: '安全代理', link: '/guide/security-proxy' },
            { text: '限制公开访问', link: '/guide/restrict-public-access' }
          ]
        },
        {
          text: '安全与运维',
          items: [
            { text: 'WebUI 控制台', link: '/guide/webui' },
            { text: '服务管理与日志', link: '/guide/service-management' },
            { text: '沙箱日志', link: '/guide/sandbox-logs' },
            { text: '模板检查与请求预览', link: '/guide/template-inspection-and-preview' },
            { text: 'HTTPS 证书与域名解析', link: '/guide/https-and-domain' },
            { text: '网络加固', link: '/guide/network-hardening' },
            { text: '鉴权', link: '/guide/authentication' }
          ]
        },
        {
          text: '集成',
          items: [
            { text: '连接到已有 Cube 集群', link: '/guide/connect-existing-cluster' }
          ]
        },
        {
          text: '社区共建',
          items: [
            {
              text: '故障排障',
              link: '/guide/troubleshooting/',
              items: [
                { text: '部署相关', link: '/guide/troubleshooting/deployment' },
                { text: '模板相关', link: '/guide/troubleshooting/templates' },
                { text: 'Host Mount 权限', link: '/guide/troubleshooting/host-mount-permissions' },
                { text: '本地网络 CIDR 冲突', link: '/guide/troubleshooting/local-network-cidr-conflict' }
              ]
            },
            {
              text: '应用案例',
              link: '/guide/usecases/',
              items: [
                { text: 'trpc-agent-go', link: '/guide/usecases/trpc-agent-go' }
              ]
            },
            { text: '生态集成', link: '/guide/integrations/' }
          ]
        },
        {
          text: '维护者文档',
          items: [
            { text: '博客维护', link: '/guide/maintainer/blog' }
          ]
        }
      ],
      '/architecture/': [
        {
          text: '系统设计',
          items: [
            { text: '架构概览 (Overview)', link: '/architecture/overview' },
            { text: 'CubeVS 网络模型', link: '/architecture/network' }
          ]
        }
      ],
      '/dev/': [
        {
          text: '开发者文档',
          items: [
            { text: '概览', link: '/dev/' },
            { text: 'Redis Key 命名规范', link: '/dev/redis-key-spec' }
          ]
        }
      ],
      '/changelog/': [
        {
          text: '更新日志',
          items: [
            { text: '版本索引', link: '/changelog/' },
            { text: 'v0.4.0', link: '/changelog/v0.4.0' },
            { text: 'v0.3.1', link: '/changelog/v0.3.1' },
            { text: 'v0.3.0', link: '/changelog/v0.3.0' },
            { text: 'v0.2.2', link: '/changelog/v0.2.2' },
            { text: 'v0.2.1', link: '/changelog/v0.2.1' },
            { text: 'v0.2.0', link: '/changelog/v0.2.0' },
            { text: 'v0.1.2', link: '/changelog/v0.1.2' },
            { text: 'v0.1.1', link: '/changelog/v0.1.1' },
            { text: 'v0.1.0', link: '/changelog/v0.1.0' }
          ]
        }
      ],
      '/blog/': [],
      '/': [
        {
          text: '学习路线',
          items: [
            { text: '学习中心', link: '/' },
            { text: '基础概念', link: '/basics' },
            { text: '系统架构', link: '/architecture' },
            { text: '环境与部署', link: '/setup' },
            { text: '第一个沙箱', link: '/first-sandbox' }
          ]
        },
        {
          text: '核心能力',
          items: [
            { text: '模板体系', link: '/templates' },
            { text: '生命周期与状态管理', link: '/lifecycle' },
            { text: '网络与安全', link: '/networking-security' },
            { text: '运维与排障', link: '/operations' }
          ]
        },
        {
          text: '完整文档',
          items: [
            { text: '指南入口', link: '/guide/introduction' },
            { text: '架构文档', link: '/architecture/overview' },
            { text: '开发者文档', link: '/dev/' },
            { text: '博客文章', link: '/blog/' },
            { text: '更新日志', link: '/changelog/' }
          ]
        },
        {
          text: '站点信息',
          items: [
            { text: '关于我们', link: '/about-us' },
            { text: '联系方式', link: '/contact' },
            { text: '隐私政策', link: '/privacy-policy' },
            { text: '免责声明', link: '/disclaimer' }
          ]
        },
        {
          text: '继续深入',
          items: [
            { text: '场景与集成', link: '/integrations' },
            { text: '源码导读', link: '/code-reading' }
          ]
        }
      ]
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/tencentcloud/CubeSandbox' }
    ],
    footer: {
      message: '微信公众号《有机系统》作者整理的个人学习笔记与教程。',
      copyright: 'Released as static learning material for CubeSandbox users.'
    }
  }
}))
