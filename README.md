# Coffee Table Book Designer — YYC3-Coffee-Table-Book-Design-Template

![YYC³ Family Banner](public/yyc3-family.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Coffee-Table-Book-Design-Template/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Coffee-Table-Book-Design-Template/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

Coffee Table Book Designer 是一个浏览器端「咖啡桌画册」排版设计器模板：拖拽式画布、页面/模板侧栏、属性面板与照片库，基于 React 19 + Vite 8 + Tailwind CSS 4 + Radix UI 组件套件。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **拖拽画布编辑**：基于 `react-dnd`（HTML5 backend）的画布编辑器，从照片库/侧栏拖入元素到书页画布。
- **四栏工作区**（`src/app/App.tsx`）：顶部工具栏（ToolBar）+ 左侧页面/模板侧栏（Sidebar）+ 中央画布（EnhancedBookCanvas）+ 右侧属性面板（PropertiesPanel），底部状态栏显示画布尺寸、元素数与缩放比例。
- **集中设计器状态**：`BookDesignerContext` 提供 `CanvasElement` / `UploadedImage` 类型与全部状态、操作（选中、缩放、增删元素等）。
- **照片库与导出**：PhotoLibrary 图片库面板、ExportDialog 导出对话框。
- **完整 shadcn/Radix UI 组件库**：`src/app/components/ui/` 内置 accordion、dialog、tabs、slider、form 等 40+ 组件，配套 lucide-react 图标。
- **Figma 导出构建链**：`vite.figma.config.ts` 驱动 dev/build/preview 三命令。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["src/app/App.tsx 工作区布局"]
    B --> C["BookDesignerContext 全局状态"]
    B --> D["ToolBar / Sidebar / EnhancedBookCanvas"]
    B --> E["PropertiesPanel / PhotoLibrary / ExportDialog"]
    D --> F["react-dnd 拖拽"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`，自适应高 100%） |
| `src/main.tsx` | React 应用入口 |
| `src/app/App.tsx` | 四栏工作区布局与状态栏 |
| `src/app/components/BookDesignerContext.tsx` | 画布元素/图片/缩放等核心状态与操作 |
| `src/app/components/EnhancedBookCanvas.tsx` | 中央拖拽画布 |
| `src/app/components/PropertiesPanel.tsx` / `Sidebar.tsx` / `ToolBar.tsx` / `PhotoLibrary.tsx` / `ExportDialog.tsx` | 属性、页面模板、工具栏、照片库与导出 |
| `src/app/components/ui/*` | shadcn/Radix UI 组件库 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯前端本地工具：无账号、无后端、无网络上传、无追踪；上传图片仅存在于浏览器内存中。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-coffee-table-book-design-template/README.md) · [架构说明](./docs/yyc3-coffee-table-book-design-template/yyc3-coffee-table-book-design-template-架构说明.md) · [快速开始与构建测试](./docs/yyc3-coffee-table-book-design-template/yyc3-coffee-table-book-design-template-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-coffee-table-book-design-template/yyc3-coffee-table-book-design-template-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

Coffee Table Book Designer is an in-browser "coffee table book" layout design template: a drag-and-drop canvas, page/template sidebar, properties panel and photo library, built with React 19, Vite 8, Tailwind CSS 4 and the Radix UI kit. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Drag-and-drop canvas editing**: a canvas editor on `react-dnd` (HTML5 backend) — drop photos and elements onto book pages.
- **Four-pane workspace** (`src/app/App.tsx`): ToolBar + Sidebar (pages/templates) + EnhancedBookCanvas + PropertiesPanel, with a status bar showing canvas size, element count and zoom.
- **Central designer state**: `BookDesignerContext` defines `CanvasElement` / `UploadedImage` types with all state and actions (selection, zoom, element CRUD).
- **Photo library & export**: PhotoLibrary panel and an ExportDialog.
- **Full shadcn/Radix UI kit**: 40+ components in `src/app/components/ui/` with lucide-react icons.
- **Figma export build chain**: `vite.figma.config.ts` drives dev/build/preview.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["src/app/App.tsx workspace layout"]
    B --> C["BookDesignerContext global state"]
    B --> D["ToolBar / Sidebar / EnhancedBookCanvas"]
    B --> E["PropertiesPanel / PhotoLibrary / ExportDialog"]
    D --> F["react-dnd drag and drop"]
```

### Security / Privacy

- Local-only frontend tool: no accounts, no backend, no network uploads, no tracking; uploaded images exist only in browser memory.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
