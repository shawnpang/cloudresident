# Cloud Resident 云居民基础设施知识库

Cloud Resident 是面向华人云居民的一站式基础设施知识库，按身份与居留、金融基建、网络与节点、AI接入四条链路组织内容，也支持按场景和标签浏览。

当前仓库中的文章和更新日志均为示例占位内容，不包含真实的业务结论或操作建议。

## 技术栈

- Astro 静态站点与内容集合（`glob` 加载器）
- MDX 和 Zod 内容字段校验
- TypeScript 严格模式
- Tailwind CSS 与官方 Vite 插件
- Pagefind 静态全文搜索

## 环境与命令

需要 Node.js 22.23.4 或更高版本，以及 npm。

```bash
npm install       # 安装依赖
npm run dev       # 本地开发
npm run build     # 构建静态站点并生成 Pagefind 索引
npm run preview   # 预览构建结果
npm run check     # 检查 Astro 和 TypeScript 类型
```

搜索索引在构建时生成，开发模式下搜索不可用；请先运行 `npm run build`，再运行 `npm run preview` 验证搜索。

## 目录结构

```text
.
├── astro.config.mjs            # 站点、MDX 与 Tailwind 配置
├── CONTENT_GUIDE.md            # 内容模板与维护说明
├── public/                     # 原样复制到站点根目录的静态资源
├── src/
│   ├── components/             # 可复用的文章列表组件
│   ├── content/articles/       # MDX 文章
│   ├── content.config.ts       # 内容集合及字段校验
│   ├── layouts/                # 页面布局
│   ├── lib/                    # 分类、场景和链接工具
│   ├── pages/                  # 页面和静态路由
│   └── styles/                 # 全局样式与 Tailwind 入口
└── tsconfig.json               # TypeScript 严格模式
```

文章编写、场景和教程归档规则见 [内容维护指南](CONTENT_GUIDE.md)。

## 部署

部署目标为 Vercel，域名为 `cloudresident.guide`。使用 Astro 框架预设，构建命令为 `npm run build`，输出目录为 `dist`；Pagefind 搜索文件随构建结果一起部署。站点配置中的正式地址为 `https://cloudresident.guide`。

## 内容边界

仅整理合法、官方的公开路径与个人合规经验；不提供代办，不保证成功，不提供规避法律法规、监管要求或服务商条款的操作指引。
