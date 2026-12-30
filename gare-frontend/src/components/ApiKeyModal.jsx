import { useState } from 'react'
import { ArrowUpRight, Check, Eye, EyeOff } from 'lucide-react'
import Faq from './Faq'
import Modal from './Modal'

const STORAGE_KEY = 'gare_openai_api_key'

// only checks how the key looks, not if OpenAI accepts it
const isValidKey = (key) => key.startsWith('sk-') && !/\s/.test(key)

// one step, with a line down to the next
function Stop({ marker, color, title, last = false, children }) {
  return (
    <li className="relative flex gap-4 pb-6 last:pb-0">
      {!last && <span aria-hidden="true" className="absolute top-8 bottom-0 left-[15px] w-0.5 bg-border" />}
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition ${color}`}>
        {marker}
      </span>
      <div className="flex min-w-0 grow flex-col gap-2 pt-1.5">
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        {children}
      </div>
    </li>
  )
}

export default function ApiKeyModal({ onClose }) {
  const [value, setValue] = useState(() => localStorage.getItem(STORAGE_KEY) ?? '')
  const [error, setError] = useState('')
  const [visible, setVisible] = useState(false)
  const ready = isValidKey(value.trim())

  function handleSave(e) {
    e.preventDefault()
    const key = value.trim()
    if (!isValidKey(key)) {
      setError('That doesn’t look right. Keys start with "sk-" and have no spaces.')
      return
    }
    localStorage.setItem(STORAGE_KEY, key)
    onClose()
  }

  return (
    <Modal title="Let’s get Gare talking" subtitle="Three quick stops and you’re set." onClose={onClose}>
      <form onSubmit={handleSave} className="p-5">
        <ol className="flex flex-col">
          <Stop marker="1" color="bg-accent text-on-primary" title="Pick up a key">
            <p className="text-sm text-muted">Make one in your OpenAI account and copy it.</p>
            <a
              href="https://platform.openai.com/api-keys"
              target="_blank"
              rel="noreferrer"
              className="flex w-fit items-center gap-1 text-sm font-medium text-primary-strong hover:underline"
            >
              Open OpenAI
              <ArrowUpRight size={15} />
            </a>
          </Stop>

          <Stop
            marker={ready ? <Check size={16} /> : '2'}
            color={ready ? 'bg-primary text-on-primary' : 'bg-secondary text-on-primary'}
            title="Drop it here"
          >
            <div className="relative">
              <input
                type={visible ? 'text' : 'password'}
                value={value}
                onChange={(e) => {
                  setValue(e.target.value)
                  setError('')
                }}
                aria-label="OpenAI API key"
                aria-invalid={Boolean(error)}
                autoComplete="off"
                spellCheck={false}
                placeholder="sk-..."
                className={`w-full rounded-control border-[0.5px] bg-background shadow-control py-2.5 pr-11 pl-3.5 text-sm text-foreground outline-none placeholder:text-muted ${error ? 'border-danger' : 'border-border focus:border-primary-strong'}`}
              />
              <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                aria-label={visible ? 'Hide key' : 'Show key'}
                className="absolute inset-y-0 right-1 my-auto flex h-8 w-8 items-center justify-center rounded-control text-muted transition hover:bg-surface-secondary"
              >
                {visible ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error ? (
              <p role="alert" className="text-xs text-danger">{error}</p>
            ) : (
              <p className="text-xs text-muted">Saved in this browser only.</p>
            )}
          </Stop>

          <Stop
            marker="3"
            color={ready ? 'bg-foreground text-on-ink' : 'bg-surface-secondary text-muted'}
            title="Start studying"
            last
          >
            <button
              type="submit"
              className="rounded-control bg-primary px-4 py-2.5 text-on-primary shadow-control transition hover:bg-primary-hover"
            >
              <span className="text-sm font-medium">Save my key</span>
            </button>
          </Stop>
        </ol>
      </form>

      <Faq />
    </Modal>
  )
}
