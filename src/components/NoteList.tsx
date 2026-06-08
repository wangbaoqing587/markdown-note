import type { Note } from '../types/note'

interface NoteListProps {
  notes: Note[]
  activeNoteId: string | null
  searchQuery: string
  onSearchChange: (query: string) => void
  onSelectNote: (id: string) => void
  onCreateNote: () => void
  onDeleteNote: (id: string) => void
}

function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function NoteList({
  notes,
  activeNoteId,
  searchQuery,
  onSearchChange,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
}: NoteListProps) {
  const handleDelete = (e: React.MouseEvent, id: string, title: string) => {
    e.stopPropagation()
    if (window.confirm(`确定删除笔记「${title}」吗？`)) {
      onDeleteNote(id)
    }
  }

  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-gray-200 bg-white lg:w-64 lg:border-r lg:border-b-0 xl:w-72 dark:border-gray-700 dark:bg-gray-900">
      <div className="shrink-0 space-y-3 border-b border-gray-200 p-4 dark:border-gray-700">
        <button
          type="button"
          onClick={onCreateNote}
          className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 active:bg-blue-800 dark:bg-blue-500 dark:hover:bg-blue-600"
        >
          + 新建笔记
        </button>

        <div className="relative">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="搜索标题或内容..."
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pr-3 pl-9 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-500 dark:focus:bg-gray-800 dark:focus:ring-blue-900"
            aria-label="搜索笔记"
          />
          <svg
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto p-2" aria-label="笔记列表">
        {notes.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-gray-400 dark:text-gray-500">
            {searchQuery ? '未找到匹配的笔记' : '暂无笔记'}
          </p>
        ) : (
          <ul className="space-y-1">
            {notes.map((note) => {
              const isActive = note.id === activeNoteId

              return (
                <li key={note.id}>
                  <div
                    className={`group flex w-full items-start gap-1 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-blue-50 ring-1 ring-blue-200 dark:bg-blue-950/50 dark:ring-blue-800'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectNote(note.id)}
                      className={`min-w-0 flex-1 px-3 py-2.5 text-left ${
                        isActive
                          ? 'text-blue-900 dark:text-blue-200'
                          : 'text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <p className="truncate text-sm font-medium">{note.title || '无标题笔记'}</p>
                      <p className="mt-0.5 text-xs text-gray-400 dark:text-gray-500">
                        {formatDate(note.updatedAt)}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handleDelete(e, note.id, note.title || '无标题笔记')}
                      className="mr-1 shrink-0 self-center rounded p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                      aria-label={`删除笔记 ${note.title}`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </nav>
    </aside>
  )
}
