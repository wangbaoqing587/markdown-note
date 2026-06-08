import { useRef } from 'react'
import type { SaveStatus } from '../hooks/useNotes'

interface AppHeaderProps {
  saveStatus: SaveStatus
  saveError: string | null
  lastSavedAt: number
  isDark: boolean
  onToggleTheme: () => void
  onExport: () => void
  onImport: (file: File) => Promise<{ ok: true } | { ok: false; error: string }>
}

function formatSavedTime(timestamp: number): string {
  return new Date(timestamp).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

function SaveStatusIndicator({
  status,
  error,
  lastSavedAt,
}: {
  status: SaveStatus
  error: string | null
  lastSavedAt: number
}) {
  if (status === 'saving') {
    return (
      <span className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400">
        <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
        保存中…
      </span>
    )
  }

  if (status === 'error') {
    return (
      <span className="text-xs text-red-600 dark:text-red-400" title={error ?? undefined}>
        保存失败
      </span>
    )
  }

  return (
    <span className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
      已保存 {formatSavedTime(lastSavedAt)}
    </span>
  )
}

export function AppHeader({
  saveStatus,
  saveError,
  lastSavedAt,
  isDark,
  onToggleTheme,
  onExport,
  onImport,
}: AppHeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''

    if (!file) return

    if (!window.confirm('导入将替换当前所有笔记，是否继续？')) return

    const result = await onImport(file)
    if (!result.ok) {
      window.alert(result.error)
    }
  }

  return (
    <header className="shrink-0 border-b border-gray-200 bg-white px-4 py-3 shadow-sm sm:px-6 dark:border-gray-700 dark:bg-gray-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-bold text-gray-900 sm:text-xl dark:text-gray-100">
            Markdown 笔记
          </h1>
          <SaveStatusIndicator
            status={saveStatus}
            error={saveError}
            lastSavedAt={lastSavedAt}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onExport}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            导出
          </button>

          <button
            type="button"
            onClick={handleImportClick}
            className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            导入
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={handleFileChange}
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            className="rounded-lg border border-gray-200 p-1.5 text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
            aria-label={isDark ? '切换为浅色模式' : '切换为深色模式'}
            title={isDark ? '浅色模式' : '深色模式'}
          >
            {isDark ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
