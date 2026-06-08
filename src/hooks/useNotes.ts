import { useCallback, useEffect, useMemo, useState } from 'react'
import { createEmptyNote, createWelcomeNote } from '../constants/defaultNote'
import type { Note } from '../types/note'
import { exportNotesToFile, parseImportData } from '../utils/importExport'
import { loadNotes, saveNotes } from '../utils/storage'

export type SaveStatus = 'saved' | 'saving' | 'error'

const SAVE_DEBOUNCE_MS = 400

function getInitialState(): { notes: Note[]; activeNoteId: string | null } {
  const stored = loadNotes()
  if (stored && stored.notes.length > 0) {
    const activeNoteId =
      stored.activeNoteId && stored.notes.some((n) => n.id === stored.activeNoteId)
        ? stored.activeNoteId
        : stored.notes[0].id
    return { notes: stored.notes, activeNoteId }
  }

  const welcome = createWelcomeNote()
  return { notes: [welcome], activeNoteId: welcome.id }
}

function matchesSearch(note: Note, query: string): boolean {
  const lower = query.toLowerCase()
  return (
    note.title.toLowerCase().includes(lower) || note.content.toLowerCase().includes(lower)
  )
}

export function useNotes() {
  const [state, setState] = useState(getInitialState)
  const { notes, activeNoteId } = state
  const [searchQuery, setSearchQuery] = useState('')
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
  const [saveError, setSaveError] = useState<string | null>(null)
  const [lastSavedAt, setLastSavedAt] = useState(() => Date.now())
  const [focusNoteId, setFocusNoteId] = useState<string | null>(null)

  useEffect(() => {
    setSaveStatus('saving')
    setSaveError(null)

    const timer = window.setTimeout(() => {
      const result = saveNotes({ notes, activeNoteId })
      if (result.ok) {
        setSaveStatus('saved')
        setLastSavedAt(Date.now())
      } else {
        setSaveStatus('error')
        setSaveError(result.error)
      }
    }, SAVE_DEBOUNCE_MS)

    return () => window.clearTimeout(timer)
  }, [notes, activeNoteId])

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId) ?? null,
    [notes, activeNoteId],
  )

  const filteredNotes = useMemo(() => {
    const query = searchQuery.trim()
    const sorted = [...notes].sort((a, b) => b.updatedAt - a.updatedAt)

    if (!query) return sorted

    return sorted.filter((note) => matchesSearch(note, query))
  }, [notes, searchQuery])

  const selectNote = useCallback((id: string) => {
    setState((prev) => ({ ...prev, activeNoteId: id }))
  }, [])

  const createNote = useCallback(() => {
    const note = createEmptyNote()
    setState((prev) => ({
      notes: [note, ...prev.notes],
      activeNoteId: note.id,
    }))
    setSearchQuery('')
    setFocusNoteId(note.id)
  }, [])

  const clearFocusNote = useCallback(() => {
    setFocusNoteId(null)
  }, [])

  const deleteNote = useCallback((id: string) => {
    setState((prev) => {
      const nextNotes = prev.notes.filter((note) => note.id !== id)

      if (nextNotes.length === 0) {
        const welcome = createWelcomeNote()
        return { notes: [welcome], activeNoteId: welcome.id }
      }

      const nextActiveId =
        prev.activeNoteId === id ? nextNotes[0].id : prev.activeNoteId

      return { notes: nextNotes, activeNoteId: nextActiveId }
    })
  }, [])

  const updateActiveNote = useCallback(
    (updates: Partial<Pick<Note, 'title' | 'content'>>) => {
      if (!activeNoteId) return

      setState((prev) => ({
        ...prev,
        notes: prev.notes.map((note) =>
          note.id === activeNoteId
            ? { ...note, ...updates, updatedAt: Date.now() }
            : note,
        ),
      }))
    },
    [activeNoteId],
  )

  const exportNotes = useCallback(() => {
    exportNotesToFile({ notes, activeNoteId })
  }, [notes, activeNoteId])

  const importNotesFromFile = useCallback((file: File) => {
    return new Promise<{ ok: true } | { ok: false; error: string }>((resolve) => {
      const reader = new FileReader()

      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : ''
        const data = parseImportData(text)

        if (!data) {
          resolve({ ok: false, error: '文件格式无效，请选择正确的备份文件' })
          return
        }

        setState({ notes: data.notes, activeNoteId: data.activeNoteId })
        setSearchQuery('')
        resolve({ ok: true })
      }

      reader.onerror = () => {
        resolve({ ok: false, error: '读取文件失败，请重试' })
      }

      reader.readAsText(file)
    })
  }, [])

  return {
    notes,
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
  }
}
