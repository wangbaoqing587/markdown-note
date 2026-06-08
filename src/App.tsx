import { AppHeader } from './components/AppHeader'
import { EditorPreview } from './components/EditorPreview'
import { NoteList } from './components/NoteList'
import { useNotes } from './hooks/useNotes'
import { useTheme } from './hooks/useTheme'

function App() {
  const { toggleTheme, isDark } = useTheme()
  const {
    activeNote,
    activeNoteId,
    searchQuery,
    filteredNotes,
    saveStatus,
    saveError,
    lastSavedAt,
    focusNoteId,
    setSearchQuery,
    selectNote,
    createNote,
    deleteNote,
    updateActiveNote,
    exportNotes,
    importNotesFromFile,
    clearFocusNote,
  } = useNotes()

  return (
    <div className="flex h-full flex-col bg-gray-100 dark:bg-gray-950">
      <AppHeader
        saveStatus={saveStatus}
        saveError={saveError}
        lastSavedAt={lastSavedAt}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onExport={exportNotes}
        onImport={importNotesFromFile}
      />

      <main className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        <NoteList
          notes={filteredNotes}
          activeNoteId={activeNoteId}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectNote={selectNote}
          onCreateNote={createNote}
          onDeleteNote={deleteNote}
        />

        {activeNote ? (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
            <EditorPreview
              title={activeNote.title}
              content={activeNote.content}
              autoFocusTitle={activeNote.id === focusNoteId}
              onAutoFocusDone={clearFocusNote}
              onTitleChange={(title) => updateActiveNote({ title })}
              onContentChange={(content) => updateActiveNote({ content })}
            />
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center text-gray-400 dark:text-gray-500">
            请选择或创建一篇笔记
          </div>
        )}
      </main>
    </div>
  )
}

export default App
