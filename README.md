# Markdown 笔记

一款基于浏览器的 Markdown 笔记应用。支持多笔记管理、实时预览、语法高亮与 LocalStorage 本地持久化，数据保存在本地，无需后端服务。

## 功能特性

- **多笔记管理** — 创建、切换、删除笔记，每篇笔记包含标题与 Markdown 内容
- **实时预览** — 左侧编辑，右侧同步渲染 Markdown 效果
- **语法高亮** — 代码块支持 JavaScript、Python、Java、TypeScript 等多种语言
- **全文搜索** — 按标题或内容关键词搜索笔记
- **自动保存** — 编辑内容自动写入 LocalStorage，头部显示保存状态
- **导出 / 导入** — 支持 JSON 格式备份与恢复
- **深色模式** — 浅色 / 深色主题切换，偏好自动记忆
- **响应式布局** — 大屏三栏（列表 + 编辑 + 预览），小屏自适应堆叠

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建工具 | Vite |
| 样式 | Tailwind CSS v4 |
| Markdown 解析 | react-markdown + remark-gfm |
| 代码高亮 | react-syntax-highlighter（Prism） |
| 数据存储 | LocalStorage |

## 快速开始

### 环境要求

- Node.js 18+
- npm

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

启动后在浏览器打开终端显示的本地地址（通常为 `http://localhost:5173`）。

### 构建生产版本

```bash
npm run build
```

构建产物输出至 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 使用说明

### 界面布局

```
┌────────────┬─────────────────┬─────────────────┐
│  笔记列表   │     编辑器       │      预览        │
│  搜索/新建  │  标题 + 内容     │  实时渲染        │
└────────────┴─────────────────┴─────────────────┘
```

### 笔记操作

| 操作 | 方式 |
|------|------|
| 新建笔记 | 点击左侧「+ 新建笔记」，自动聚焦到标题输入框 |
| 切换笔记 | 在左侧列表中点击目标笔记 |
| 编辑内容 | 在编辑器中修改标题或 Markdown 正文 |
| 删除笔记 | 悬停笔记项，点击右侧删除图标并确认 |
| 搜索笔记 | 在搜索框输入关键词，匹配标题与内容 |

### Markdown 支持

- 标题、段落、列表（含任务列表）
- **粗体**、*斜体*、~~删除线~~
- 引用、链接、图片
- 表格
- 围栏代码块（指定语言后可语法高亮）

代码块示例：

````markdown
```javascript
function hello() {
  console.log('Hello, Markdown!');
}
```
````

支持的语言包括：`javascript`、`typescript`、`python`、`java`、`go`、`rust`、`css`、`json`、`bash`、`sql` 等。

### 导出与导入

- **导出**：点击头部「导出」，下载 `markdown-notes-YYYY-MM-DD.json` 备份文件
- **导入**：点击头部「导入」，选择此前导出的 JSON 文件（会替换当前所有笔记，操作前会弹出确认）

### 主题切换

点击头部右侧的太阳 / 月亮图标，在浅色与深色模式间切换。主题偏好保存在浏览器 LocalStorage 中。

### 保存状态

头部显示当前保存状态：

- **保存中…** — 正在写入 LocalStorage
- **已保存 HH:MM:SS** — 保存成功及最后保存时间
- **保存失败** — 写入失败（如存储空间不足）

## 数据存储

笔记数据保存在浏览器 LocalStorage 中：

| 键名 | 说明 |
|------|------|
| `markdown-notes` | 笔记列表与当前选中笔记 ID |
| `markdown-notes-theme` | 主题偏好（`light` / `dark`） |

> **注意**：LocalStorage 有容量上限（约 5MB），且数据与当前浏览器绑定。清除浏览器数据会导致笔记丢失，建议定期使用「导出」功能备份。

## 项目结构

```
src/
├── components/
│   ├── AppHeader.tsx       # 头部：保存状态、导出/导入、主题切换
│   ├── CodeBlock.tsx       # 代码块语法高亮
│   ├── Editor.tsx          # 标题 + Markdown 编辑器
│   ├── EditorPreview.tsx   # 编辑器与预览联动
│   ├── MarkdownRenderer.tsx
│   ├── NoteList.tsx        # 笔记列表与搜索
│   └── Preview.tsx         # 预览区
├── constants/
│   └── defaultNote.ts      # 默认欢迎笔记
├── hooks/
│   ├── useNotes.ts         # 笔记 CRUD、搜索、持久化
│   └── useTheme.ts         # 深色模式
├── types/
│   └── note.ts
├── utils/
│   ├── importExport.ts     # 导出/导入与数据校验
│   └── storage.ts          # LocalStorage 读写
├── App.tsx
├── main.tsx
└── index.css
```

## 开发命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览生产构建
npm run lint     # ESLint 检查
```

## License

MIT
