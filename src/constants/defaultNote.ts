import type { Note } from '../types/note'

export const WELCOME_NOTE_CONTENT = `# 欢迎使用 Markdown 笔记

在左侧输入 **Markdown** 内容，右侧会实时预览渲染效果。

## 功能示例

- 支持标题、列表、引用
- 支持 \`行内代码\` 和代码块
- 支持 [链接](https://example.com)
- 支持 ~~删除线~~ 和 **粗体** / *斜体*
- 支持任务列表

- [x] 左右分栏布局
- [x] Markdown 实时预览
- [x] 编辑实时同步
- [x] 代码语法高亮
- [x] 笔记管理与 LocalStorage 持久化

### 代码高亮示例

\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}
console.log(greet('World'));
\`\`\`

\`\`\`python
def fibonacci(n: int) -> list[int]:
    a, b = 0, 1
    result = []
    for _ in range(n):
        result.append(a)
        a, b = b, a + b
    return result
\`\`\`

\`\`\`java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Markdown!");
    }
}
\`\`\`
`

export function createWelcomeNote(): Note {
  return {
    id: crypto.randomUUID(),
    title: '欢迎使用',
    content: WELCOME_NOTE_CONTENT,
    updatedAt: Date.now(),
  }
}

export function createEmptyNote(): Note {
  return {
    id: crypto.randomUUID(),
    title: '无标题笔记',
    content: '',
    updatedAt: Date.now(),
  }
}
