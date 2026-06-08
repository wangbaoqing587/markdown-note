import { MarkdownRenderer } from './MarkdownRenderer'

interface PreviewProps {
  title: string
  content: string
}

export function Preview({ title, content }: PreviewProps) {
  const hasContent = title.trim() || content.trim()

  return (
    <section className="flex min-h-0 flex-1 flex-col bg-gray-50 lg:w-1/2 dark:bg-gray-950">
      <header className="shrink-0 border-b border-gray-200 bg-white px-4 py-3 dark:border-gray-700 dark:bg-gray-900">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wide text-gray-500 uppercase dark:text-gray-400">
            预览
          </h2>
          <span className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
            实时同步
          </span>
        </div>
      </header>
      <article className="markdown-preview min-h-[200px] flex-1 overflow-y-auto p-4 lg:min-h-0">
        {hasContent ? (
          <>
            {title.trim() && (
              <h1 className="mb-6 border-b border-gray-200 pb-4 text-3xl font-bold text-gray-900 dark:border-gray-700 dark:text-gray-100">
                {title}
              </h1>
            )}
            {content.trim() ? (
              <MarkdownRenderer content={content} />
            ) : (
              <p className="text-gray-400 italic dark:text-gray-500">暂无内容</p>
            )}
          </>
        ) : (
          <p className="text-gray-400 italic dark:text-gray-500">预览内容将显示在这里...</p>
        )}
      </article>
    </section>
  )
}
