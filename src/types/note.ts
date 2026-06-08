export interface Note {
  id: string
  title: string
  content: string
  updatedAt: number
}

export interface NotesStorage {
  notes: Note[]
  activeNoteId: string | null
}
