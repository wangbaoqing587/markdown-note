import type { NotesStorage } from '../types/note'
import { validateNotesStorage } from './importExport'

const STORAGE_KEY = 'markdown-notes'

export type SaveResult = { ok: true } | { ok: false; error: string }

export function loadNotes(): NotesStorage | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw) as unknown
    return validateNotesStorage(parsed)
  } catch {
    return null
  }
}

export function saveNotes(data: NotesStorage): SaveResult {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    return { ok: true }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      return { ok: false, error: '存储空间不足，请导出备份后清理笔记' }
    }
    return { ok: false, error: '保存失败，请稍后重试' }
  }
}
