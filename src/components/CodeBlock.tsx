import { isValidElement } from 'react'
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter'
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash'
import cpp from 'react-syntax-highlighter/dist/esm/languages/prism/cpp'
import csharp from 'react-syntax-highlighter/dist/esm/languages/prism/csharp'
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css'
import go from 'react-syntax-highlighter/dist/esm/languages/prism/go'
import java from 'react-syntax-highlighter/dist/esm/languages/prism/java'
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript'
import json from 'react-syntax-highlighter/dist/esm/languages/prism/json'
import markdown from 'react-syntax-highlighter/dist/esm/languages/prism/markdown'
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python'
import rust from 'react-syntax-highlighter/dist/esm/languages/prism/rust'
import sql from 'react-syntax-highlighter/dist/esm/languages/prism/sql'
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript'
import yaml from 'react-syntax-highlighter/dist/esm/languages/prism/yaml'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

SyntaxHighlighter.registerLanguage('javascript', javascript)
SyntaxHighlighter.registerLanguage('typescript', typescript)
SyntaxHighlighter.registerLanguage('python', python)
SyntaxHighlighter.registerLanguage('java', java)
SyntaxHighlighter.registerLanguage('css', css)
SyntaxHighlighter.registerLanguage('json', json)
SyntaxHighlighter.registerLanguage('bash', bash)
SyntaxHighlighter.registerLanguage('markdown', markdown)
SyntaxHighlighter.registerLanguage('sql', sql)
SyntaxHighlighter.registerLanguage('go', go)
SyntaxHighlighter.registerLanguage('rust', rust)
SyntaxHighlighter.registerLanguage('cpp', cpp)
SyntaxHighlighter.registerLanguage('csharp', csharp)
SyntaxHighlighter.registerLanguage('yaml', yaml)

const SUPPORTED_LANGUAGES = new Set([
  'javascript',
  'typescript',
  'python',
  'java',
  'css',
  'json',
  'bash',
  'markdown',
  'sql',
  'go',
  'rust',
  'cpp',
  'csharp',
  'yaml',
])

const LANGUAGE_ALIASES: Record<string, string> = {
  js: 'javascript',
  jsx: 'javascript',
  ts: 'typescript',
  tsx: 'typescript',
  py: 'python',
  sh: 'bash',
  shell: 'bash',
  zsh: 'bash',
  yml: 'yaml',
  md: 'markdown',
  'c++': 'cpp',
  cs: 'csharp',
  'c#': 'csharp',
}

export function normalizeLanguage(raw: string): string {
  const lower = raw.toLowerCase()
  const mapped = LANGUAGE_ALIASES[lower] ?? lower
  return SUPPORTED_LANGUAGES.has(mapped) ? mapped : 'text'
}

interface CodeBlockProps {
  language: string
  code: string
}

export function CodeBlock({ language, code }: CodeBlockProps) {
  const normalizedLanguage = normalizeLanguage(language)
  const displayLanguage = normalizedLanguage === 'text' ? language : normalizedLanguage

  if (normalizedLanguage === 'text') {
    return (
      <div className="mb-4 overflow-hidden rounded-lg border border-gray-700/50">
        <div className="flex items-center justify-between bg-gray-800 px-4 py-1.5">
          <span className="font-mono text-xs text-gray-400">{displayLanguage}</span>
        </div>
        <pre className="overflow-x-auto bg-[#282c34] p-4 text-sm leading-relaxed">
          <code className="font-mono text-gray-100">{code}</code>
        </pre>
      </div>
    )
  }

  return (
    <div className="group relative mb-4 overflow-hidden rounded-lg border border-gray-700/50">
      <div className="flex items-center justify-between bg-gray-800 px-4 py-1.5">
        <span className="font-mono text-xs text-gray-400">{displayLanguage}</span>
      </div>
      <SyntaxHighlighter
        language={normalizedLanguage}
        style={oneDark}
        PreTag="div"
        customStyle={{
          margin: 0,
          padding: '1rem',
          background: '#282c34',
          fontSize: '0.875rem',
          lineHeight: '1.625',
        }}
        codeTagProps={{
          className: 'font-mono',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  )
}

export function extractCodeString(children: React.ReactNode): string {
  if (typeof children === 'string') {
    return children.replace(/\n$/, '')
  }

  if (Array.isArray(children)) {
    return children.map((child) => extractCodeString(child)).join('').replace(/\n$/, '')
  }

  if (isValidElement<{ children?: React.ReactNode }>(children)) {
    return extractCodeString(children.props.children).replace(/\n$/, '')
  }

  return String(children).replace(/\n$/, '')
}
