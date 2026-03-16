export interface Topic {
  slug: string;
  title: string;
  description: string;
  icon: string;
}

export interface Category {
  name: string;
  color: string;
  gradient: string;
  topics: Topic[];
}

export const categories: Category[] = [
  {
    name: "前端基础",
    color: "#f59e0b",
    gradient: "from-amber-500/20 to-orange-500/20",
    topics: [
      {
        slug: "html",
        title: "HTML",
        description: "语义化、表单、Web API、无障碍访问",
        icon: "🌐",
      },
      {
        slug: "css",
        title: "CSS",
        description: "布局、动画、响应式、BFC、选择器优先级",
        icon: "🎨",
      },
      {
        slug: "javascript",
        title: "JavaScript",
        description: "原型链、闭包、事件循环、异步编程、ES6+",
        icon: "⚡",
      },
    ],
  },
  {
    name: "框架 & 语言",
    color: "#10b981",
    gradient: "from-emerald-500/20 to-teal-500/20",
    topics: [
      {
        slug: "react",
        title: "React",
        description: "Hooks、Fiber、虚拟DOM、状态管理、性能优化",
        icon: "⚛️",
      },
      {
        slug: "vue",
        title: "Vue",
        description: "响应式原理、Composition API、虚拟DOM Diff",
        icon: "💚",
      },
      {
        slug: "typescript",
        title: "TypeScript",
        description: "类型体操、泛型、装饰器、类型推断",
        icon: "🔷",
      },
    ],
  },
  {
    name: "工程化 & 性能",
    color: "#f43f5e",
    gradient: "from-rose-500/20 to-pink-500/20",
    topics: [
      {
        slug: "webpack",
        title: "构建工具",
        description: "Webpack / Vite 原理、Loader、Plugin、Tree Shaking",
        icon: "📦",
      },
      {
        slug: "performance",
        title: "性能优化",
        description: "加载优化、渲染优化、缓存策略、Core Web Vitals",
        icon: "🚀",
      },
      {
        slug: "security",
        title: "前端安全",
        description: "XSS、CSRF、CSP、HTTPS、同源策略",
        icon: "🔒",
      },
    ],
  },
  {
    name: "计算机基础",
    color: "#8b5cf6",
    gradient: "from-violet-500/20 to-purple-500/20",
    topics: [
      {
        slug: "network",
        title: "计算机网络",
        description: "HTTP/HTTPS、TCP/UDP、DNS、CDN、WebSocket",
        icon: "🌍",
      },
      {
        slug: "browser",
        title: "浏览器原理",
        description: "渲染流程、V8引擎、事件机制、存储方案",
        icon: "🖥️",
      },
      {
        slug: "algorithm",
        title: "算法与数据结构",
        description: "排序、搜索、树、图、动态规划、常见手写题",
        icon: "🧮",
      },
    ],
  },
  {
    name: "综合能力",
    color: "#06b6d4",
    gradient: "from-cyan-500/20 to-sky-500/20",
    topics: [
      {
        slug: "design-patterns",
        title: "设计模式",
        description: "单例、观察者、策略、工厂、发布订阅",
        icon: "🏗️",
      },
      {
        slug: "handwriting",
        title: "手写代码",
        description: "Promise、防抖节流、深拷贝、EventBus",
        icon: "✍️",
      },
      {
        slug: "project",
        title: "项目 & 场景",
        description: "系统设计、业务场景、架构选型、难点总结",
        icon: "💼",
      },
    ],
  },
];

export function findTopicBySlug(slug: string): {
  topic: Topic;
  category: Category;
} | null {
  for (const category of categories) {
    const topic = category.topics.find((t) => t.slug === slug);
    if (topic) return { topic, category };
  }
  return null;
}

export function getAllSlugs(): string[] {
  return categories.flatMap((c) => c.topics.map((t) => t.slug));
}
