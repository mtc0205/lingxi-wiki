import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "灵析知识库",
  description: "未来学习中心灵析团队 - 内部沉淀平台",
  lang: 'zh-CN',

  themeConfig: {
    // 导航栏：模拟真实科技团队的知识库结构
    nav: [
      { text: '📚 新人手册', link: '/sop/onboarding' },
      { text: '🛠️ AI工具箱', link: '/resources/ai-tools' },
      { text: '🏥 课题归档', link: '/projects/readme' },
      { text: '📝 论文研读', link: '/research/literature' }
    ],

    sidebar: {
      '/sop/': [
        {
          text: '⚡ 快速上手',
          items: [
            { text: '新人入职指引 (Onboarding)', link: '/sop/onboarding' },
            { text: '团队协作规范 (Git流)', link: '/sop/git-flow' },
            { text: '服务器使用守则', link: '/sop/server' }
          ]
        }
      ],
      '/resources/': [
        {
          text: '🚀 效率工具',
          items: [
            { text: '常用 AI 模型与 Prompt', link: '/resources/ai-tools' },
            { text: 'Zotero 文献管理流', link: '/resources/zotero' },
            { text: '数据清洗脚本库', link: '/resources/data-clean' }
          ]
        }
      ],
      '/projects/': [
        {
          text: '📂 项目复盘',
          items: [
            { text: '项目管理总览', link: '/projects/readme' },
            { text: '[已结题] 植物表型分析预实验', link: '/projects/plant-v1' },
            { text: '[进行中] 医学影像问题树构建', link: '/projects/medical-tree' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/zju-lingxi' }
    ],

    footer: {
      message: '灵析团队内部资料，严禁外传',
      copyright: 'Copyright © 2025 ZJU Lingxi Team'
    }
  }
})