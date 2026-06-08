import { useEffect, useRef } from 'react'

interface EditorProps {
  title: string
  content: string
  autoFocusTitle?: boolean
  onAutoFocusDone?: () => void
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
}

export function Editor({
  title,
  content,
  autoFocusTitle,
  onAutoFocusDone,
  onTitleChange,
  onContentChange,
}: EditorProps) {
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!autoFocusTitle || !titleRef.current) return

    titleRef.current.focus()
    titleRef.current.select()
    onAutoFocusDone?.()
  }, [autoFocusTitle, onAutoFocusDone])

  return (
    <section className="flex min-h-0 flex-1 flex-col border-b border-gray-200 bg-white lg:w-1/2 lg:border-b-0 lg:border-r dark:border-gray-700 dark:bg-gray-900">
      <header className="shrink-0 border-b border-gray-200 px-4 py-3 dark:border-gray-700">
        <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
          编辑
        </h2>
      </header>

      <input
        ref={titleRef}
        type="text"
        value={title}
        onChange={(e) => onTitleChange(e.target.value)}
        placeholder="笔记标题"
        className="shrink-0 border-b border-gray-100 px-4 py-3 text-lg font-semibold text-gray-900 outline-none placeholder:text-gray-400 focus:border-blue-200 focus:bg-blue-50/30 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-800 dark:focus:bg-blue-950/30"
        aria-label="笔记标题"
      />

      <textarea
        className="min-h-[200px] flex-1 resize-none bg-white p-4 font-mono text-sm leading-relaxed text-gray-800 outline-none placeholder:text-gray-400 lg:min-h-0 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-500"
        value={content}
        onChange={(e) => onContentChange(e.target.value)}
        placeholder="在此输入 Markdown 内容..."
        spellCheck={false}
        aria-label="Markdown 编辑器"
      />
    </section>
  )
}
