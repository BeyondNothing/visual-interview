# Visual Interview

前端面试知识体系可视化文档，用图解的方式帮你梳理核心知识点。

## 技术栈

- **Next.js 14** — App Router + SSG 静态生成
- **React 18** — UI 框架
- **TypeScript 5** — 类型安全
- **Tailwind CSS 3** — 原子化样式

## 项目结构

```
src/
├── config/
│   └── topics.ts             # 面试主题数据（集中管理）
├── components/
│   └── TopicCard.tsx          # 导航卡片组件
└── app/
    ├── layout.tsx             # 根布局
    ├── globals.css            # 全局样式
    ├── page.tsx               # 导航首页
    └── topics/
        └── [slug]/
            └── page.tsx       # 动态主题页
```

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器 (http://localhost:3000)
npm run dev
```

## 构建 & 部署

```bash
# 构建生产包
npm run build

# 本地预览生产版本
npm run start

# 代码检查
npm run lint
```

## 添加新主题

编辑 `src/config/topics.ts`，在对应分类中新增一项：

```typescript
{
  slug: "nextjs",        // URL 路径，如 /topics/nextjs
  title: "Next.js",      // 显示名称
  description: "SSR、SSG、App Router、数据获取",
  icon: "▲",             // 图标 emoji
}
```

保存后页面自动生成，无需额外配置。

## 可用命令

| 命令 | 说明 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 启动开发服务器（热更新） |
| `npm run build` | 构建生产包（静态生成所有页面） |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | ESLint 代码检查 |

## License

MIT
