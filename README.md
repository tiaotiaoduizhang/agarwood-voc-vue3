# 从零打造企业级智能问卷系统

项目定位：企业级问卷系统，采用微前端架构，按业务域拆分交付与独立部署。

## 架构

微前端架构

## 子应用

- 编辑器：问卷搭建、题型配置、逻辑编排
- 客户端：问卷填写、提交、结果页
- Portal：项目管理、发布/回收、数据看板、权限与组织
- AI 助手：智能生成问卷、题目优化、文案润色、数据洞察

# Monorepo

一个仓库来管理多个应用
核心特点：

- 单一仓库：所有相关项目共享一个git仓库
- 统一管理：依赖,构建，测试等流程可以统一配置和执行
- 代码共享：组件，工具函数，配置等可以在多个项目间轻松共享
- 版本一致性: 所有项目使用相同版本依赖，避免版本冲突

主流实现方案：

- Lerna：
  1. 超级流行的 Monorepo 工具
  2. 支持版本管理和发布流程
  3. 依赖npm/yarn管理依赖，性能凑合
  4. 配置复杂，维护成本高

- yarn workspace + lerna
  1. yarn 1.x 时代的主流方案
  2. 解决了依赖安装速度问题
  3. 但仍需额外配置 Lerna 管理版本

- npm workspace
  1. npm 7+ 内置的 workspace 支持
  2. 配置简单，但功能相对基础
  3. 依赖管理性能不如 pnpm

- pnpm workspace
  1. 目前性能较优的依赖管理方案
  2. 内置 workspace 支持，无需额外工具
  3. 依赖存储和版本管理都很出色
  4. 简单，方便

本项目采用 pnpm workspace 管理子应用
链接：https://pnpm.io/zh/workspaces

1. 依赖存储优化：pnpm 使用硬链接和符号链接存储依赖，相同版本的
2. 依赖版本隔离；pnpm 创建非扁平化的 node_modules，避免依赖版本冲突，确保每个项目使用正确的依赖版本
3. 工作区协议: 通过 workspace:\* 协议，子项目可以直接引用本地其他项目，无需发布到 npm
4. 模块边界清晰：每个应用职责单一，易于理解和维护
5. 代码高度复用：组件库和工具函数可以在多个应用中共享

# 工程模块设计

agarwood-voc-vue3/              # 父目录
├── packages/                  # 可复用包目录
│   ├── voc-components/        # 问卷组件库
│   └── voc-ai/                # AI 助手组件库
├── voc-editor/                # 问卷编辑器
├── voc-client/                # C 端问卷填写应用
├── voc-portal/                # 管理后台主应用
├── voc-mock/                  # 模拟数据服务
├── package.json               # 根目录配置
└── pnpm-workspace.yaml        # 工作区配置

模块说明

- voc-components：问卷组件库

1. 包含所有问卷相关的ui组件
2. 独立打包，可被其他应用引用
3. 提供完整的ts类型声明

- voc-editor：问卷编辑器 （依赖voc-components组件库）

1. 提供拖拽式问卷编辑器；
2. 支持问卷配置、预览、发布；
3. 问卷收集与统计；

- voc-client：C 端问卷填写应用 （依赖voc-components组件库）

1. 基于 Nuxt 4 的 SSR 应用；
2. 用户填写问卷的入口

- voc-portal：门户应用

1. 基于 Nuxt 4 的 SSR 应用；
2. 微前端基座，集成编辑器和 AI 助手；
3. 提供问卷管理、问卷广场功能；
4. 用户注册、登录认证。

- voc-ai：AI 助手组件库

1. 提供聊天窗口等 AI 相关组件；
2. 支持流式消息渲染；
3. 独立打包，可被其他应用引用。

- voc-mock：模拟数据服务

1. 提供模拟的 API 数据；
2. 用于本地开发和测试。

# 初始化package.json

pnpm init

- main：包的入口
- keywords：包的关键词，用于搜索和分类
- packageManager：指定使用的包管理器，这里使用 pnpm

# 配置 pnpm-workspace.yaml

packages:

# 指定根目录直接子目录中的包

- 'my-app'

# packages/ 直接子目录中的所有包

- 'packages/\*'

# components/ 子目录中的所有包

- 'components/\*\*'

# 排除测试目录中的包

- '!**/test/**'

# 初始化基本配置

EditorConfig + Prettier（团队代码风格统一的黄金组合）
EditorConfig 统一编辑器/ide格式 缩进、换行符、文件编码、行尾空格（编辑器层面）
Prettier 统一代码格式化 代码换行、引号、分号、逗号、对象间距（代码层面）
创建.editorconfig 文件和.gitignore 文件 .prettierrc.json文件

# prettier

注意：现在设置了工作区，安装时需要指定 -w 标志,
-w 缩写自 --workspace-root，表示将依赖安装到工作区根目录
指令：pnpm add -D prettier -w
新增：根目录添加.prettierrc.json文件

# Nuxt 4

中文官网：https://nuxtjs.org.cn/
英文官网：https://nuxt.com/  （中文网搜不到pinia的用法）
- 服务端渲染（SSR）
  服务端渲染，减少浏览器执行js压力，首屏加载速度更快，服务器渲染直接返回HTML，提示SEO优化。
- 文件系统路由
- 自动导入
- 强大的模块生态Pinia、TailwindCSS、UnoCSS、i18n

1. 初始化 Nuxt 4 项目
   pnpm create nuxt@latest voc-portal

- minimal – Minimal setup for Nuxt 4 (recommended)（做极简 / 高度自定义的 Web 应用）
- pnpm no
- Yes （是否安装模块）
- @nuxt/eslint @nuxt/icon （ ESLint 和 Icon）

2. 修改配置

- pnpm-workspace.yaml 的 packages 添加 voc-portal会被识别为整个项目的模块之一
- 修改 voc-portal 的 package.json, 把 name 改为 @agarwood-voc-vue3/voc-portal
  注意： monorepo工程，子模块的命名通常很讲究，一般会加上项目前缀（@），以避免不同工程中子模块命名冲突
- 指定启动端口号 （修改voc-portal的nuxt.config.ts，指定启动端口号为8080）
- 添加启动脚本
  在根目录的 package.json 中添加 voc-portal 的启动命令：
  "portal:dev": "pnpm --filter=@agarwood-voc-vue3/voc-portal dev",
  portal:dev 根目录运行方式
  pnpm --filter=...：pnpm的筛选工作区包 （--filt：避免把所有包的dev都跑起来）
  @agarwood-voc-vue3/voc-portal 对应子包的name
- 启动指令：pnpm portal:dev

3. 创建了空白的布局和页面文件
   ├── app/
     ├── layouts/        # 布局文件
     │   ├── default.vue # 默认布局文件
     ├── pages/          # 页面文件
     ├── index.vue   # 首页
   ├── demo.vue   # 演示页
   app/app.vue：入口 Vue 文件

4. 集成unocss和pina初始化样式构架
 # UnoCSS：
- 安装依赖：在根目录使用：
  pnpm --filter=@agarwood-voc-vue3/voc-portal add @unocss/nuxt unocss -D
- 配置unocss
  网站：https://unocss.dev/presets/wind4
  创建uno.config.ts文件夹，适配 Tailwind4 CSS 的轻量预设，transformerDirectives，transformerVariantGroup

- nuxt.config.ts添加 UnoCSS 模块 @unocss/nuxt

疑问点：Unocss和taiwais哪个好
unocss作为几款原子框架的超集，且配置比较灵活，作者也是vite的开发者之一

# pinia
链接：https://pinia.vuejs.org/zh/ssr/nuxt.html
- 安装 Pinia 及其 Nuxt 模块、持久化插件
  持久化链接：https://prazdevs.github.io/pinia-plugin-persistedstate/frameworks/nuxt.html
  pnpm --filter=@agarwood-voc-vue3/voc-portal add pinia pinia-plugin-persistedstate
  pnpm --filter=@agarwood-voc-vue3/voc-portal add -D @pinia/nuxt

# scss样式预处理器
 - 复制通用模板assets/scss 整个目录
 - Nuxt 引入scss，nuxt.config.ts 添加 SCSS 入口文件
