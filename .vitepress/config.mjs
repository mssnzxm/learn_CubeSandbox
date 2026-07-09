import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(defineConfig({
  title: 'CubeSandbox 学习教程',
  description: '系统化学习 CubeSandbox 的静态教程网站',
  cleanUrls: true,
  lastUpdated: true,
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
      { text: '基础概念', link: '/basics' },
      { text: '架构', link: '/architecture' },
      { text: '部署', link: '/setup' },
      { text: 'GitHub', link: 'https://github.com/mssnzxm/learn_CubeSandbox' },
      { text: 'CubeSandbox', link: 'https://github.com/tencentcloud/CubeSandbox' }
    ],
    sidebar: [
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
        text: '继续深入',
        items: [
          { text: '场景与集成', link: '/integrations' },
          { text: '源码导读', link: '/code-reading' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/mssnzxm/learn_CubeSandbox' }
    ],
    footer: {
      message: '基于 CubeSandbox 开源项目整理的学习教程。',
      copyright: 'Released as static learning material for CubeSandbox users.'
    }
  }
}))
