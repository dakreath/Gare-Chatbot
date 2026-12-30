import { useState } from 'react'

const items = [
  {
    q: 'Not working?',
    a: 'Copy the key again and check for missing characters. If it still fails, it may be expired, revoked or out of credit in your OpenAI account.',
  },
  {
    q: 'Does it cost?',
    a: 'Usually, yes. OpenAI charges for what you use, and you can set a spending limit in your OpenAI account.',
  },
  {
    q: 'Need ChatGPT Plus?',
    a: 'No. API keys are separate from ChatGPT plans, so any OpenAI account can make one.',
  },
]

// tap a question to see the answer, tap again to hide
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section aria-label="Quick questions" className="flex flex-col gap-3 border-t border-solid border-border bg-background p-5">
      <div className="flex flex-wrap gap-2">
        {items.map(({ q }, i) => {
          const isOpen = openIndex === i
          return (
            <button
              key={q}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : i)}
              aria-expanded={isOpen}
              className={`rounded-full border-[0.5px] px-3 py-1 shadow-control transition ${isOpen ? 'border-primary bg-primary-soft text-foreground' : 'border-border bg-surface text-muted hover:border-primary'}`}
            >
              <span className="text-xs font-medium">{q}</span>
            </button>
          )
        })}
      </div>
      {openIndex !== null && <p aria-live="polite" className="text-sm text-muted">{items[openIndex].a}</p>}
    </section>
  )
}
