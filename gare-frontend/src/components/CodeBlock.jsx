import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard?.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="my-2 overflow-hidden rounded-lg border border-solid border-border bg-surface-secondary">
      <div className="flex justify-end px-3 py-1.5">
        <button
          onClick={copy}
          className="flex items-center gap-1 rounded px-1.5 py-1 text-xs text-muted transition hover:bg-surface"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied' : 'Copy code'}
        </button>
      </div>
      <pre className="overflow-x-auto px-3 pb-3 text-xs leading-relaxed text-foreground">
        <code>{code.trimEnd()}</code>
      </pre>
    </div>
  )
}

export function Reply({ text }) {
  // odd parts are the code, even ones are plain text
  const parts = text.split(/```\w*\n?([\s\S]*?)```/)

  return parts.map((part, i) =>
    i % 2 ? (
      <CodeBlock key={i} code={part} />
    ) : (
      part && <span key={i} className="whitespace-pre-wrap">{part}</span>
    ),
  )
}
