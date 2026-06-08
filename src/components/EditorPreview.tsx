import { Editor } from './Editor'
import { Preview } from './Preview'

interface EditorPreviewProps {
  title: string
  content: string
  autoFocusTitle?: boolean
  onAutoFocusDone?: () => void
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
}

export function EditorPreview({
  title,
  content,
  autoFocusTitle,
  onAutoFocusDone,
  onTitleChange,
  onContentChange,
}: EditorPreviewProps) {
  return (
    <>
      <Editor
        title={title}
        content={content}
        autoFocusTitle={autoFocusTitle}
        onAutoFocusDone={onAutoFocusDone}
        onTitleChange={onTitleChange}
        onContentChange={onContentChange}
      />
      <Preview title={title} content={content} />
    </>
  )
}
