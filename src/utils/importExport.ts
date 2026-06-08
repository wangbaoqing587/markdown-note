import type { Note, NotesStorage } from '../types/note'

export interface ExportData extends NotesStorage {
  version: number
  exportedAt: number
}

const EXPORT_VERSION = 1

function isValidNote(value: unknown): value is Note {
  if (!value || typeof value !== 'object') return false
  const note = value as Record<string, unknown>
  return (
    typeof note.id === 'string' &&
    typeof note.title === 'string' &&
    typeof note.content === 'string' &&
    typeof note.updatedAt === 'number'
  )
}

export function validateNotesStorage(data: unknown): NotesStorage | null {
  if (!data || typeof data !== 'object') return null

  const record = data as Record<string, unknown>
  if (!Array.isArray(record.notes)) return null

  const notes = record.notes.filter(isValidNote)
  if (notes.length === 0) return null

  const activeNoteId =
    typeof record.activeNoteId === 'string' &&
    notes.some((note) => note.id === record.activeNoteId)
      ? record.activeNoteId
      : notes[0].id

  return { notes, activeNoteId }
}

export function exportNotesToFile(data: NotesStorage): void {
  const payload: ExportData = {
    version: EXPORT_VERSION,
    exportedAt: Date.now(),
    notes: data.notes,
    activeNoteId: data.activeNoteId,
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  })
  const url = URL.createObjectURL(blob)
  const date = new Date().toISOString().slice(0, 10)

  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `markdown-notes-${date}.json`
  anchor.click()
  URL.revokeObjectURL(url)
}

export function parseImportData(raw: string): NotesStorage | null {
  try {
    const parsed = JSON.parse(raw) as unknown
    return validateNotesStorage(parsed)
  } catch {
    return null
  }
}
