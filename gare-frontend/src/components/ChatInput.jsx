import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Mic } from 'lucide-react'

const MAX_LENGTH = 2000

// little bars that dance while it listens
function VoiceBars() {
  return (
    <span className="relative flex h-5 items-center gap-[3px]">
      {[0, 150, 300, 450].map((delay) => (
        <span key={delay} className="voice-bar h-full w-[3px] rounded-full bg-on-primary" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </span>
  )
}

export default function ChatInput({ onSend, disabled = false, onToast }) {
  const [text, setText] = useState('')
  const [listening, setListening] = useState(false)
  const ref = useRef(null)
  const recRef = useRef(null)
  const tooLong = text.length > MAX_LENGTH

  // box grows as I type
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${el.scrollHeight}px`
  }, [text])

  const submit = () => {
    const trimmed = text.trim()
    if (disabled || !trimmed || tooLong) return
    onSend(trimmed)
    setText('')
  }

  const toggleVoice = () => {
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!Rec) return onToast('Voice input is not supported in this browser')
    if (listening) return recRef.current?.stop()

    const rec = new Rec()
    rec.lang = 'en-US'
    rec.onresult = (e) => setText((t) => (t ? t + ' ' : '') + e.results[0][0].transcript)
    rec.onend = () => setListening(false)
    recRef.current = rec
    rec.start()
    setListening(true)
  }

  const border = tooLong ? 'border-danger' : 'focus:border-primary-strong'

  return (
    <div className="flex w-full max-w-[710px] items-end gap-2">
      <div className="flex min-w-0 grow flex-col gap-1.5">
        <textarea
          id="chat-box"
          ref={ref}
          rows={1}
          value={text}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              submit()
            }
          }}
          placeholder="What are you stuck on?"
          className={`max-h-48 min-h-11 w-full resize-none overflow-y-auto rounded-control glass border-[0.5px] shadow-control px-3.5 py-3 text-sm text-foreground outline-none placeholder:text-muted disabled:bg-surface-secondary disabled:text-disabled ${border}`}
        />
        {tooLong && (
          <p className="text-xs text-danger">That’s a bit long. Keep it under {MAX_LENGTH} characters.</p>
        )}
      </div>

      <button
        onClick={toggleVoice}
        aria-label={listening ? 'Stop listening' : 'Voice input'}
        className={`group relative mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-on-primary shadow-control transition active:scale-95 ${listening ? 'bg-secondary' : 'bg-primary hover:bg-primary-hover'}`}
      >
        {listening ? (
          <>
            <span className="absolute inset-0 rounded-full bg-secondary opacity-60 motion-safe:animate-ping" />
            <VoiceBars />
          </>
        ) : (
          <Mic size={20} className="transition motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-12" />
        )}
      </button>

      <button
        onClick={submit}
        disabled={disabled || !text.trim() || tooLong}
        aria-label="Send"
        className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground text-on-ink shadow-control transition enabled:hover:-translate-y-0.5 enabled:active:scale-95 disabled:bg-surface-secondary disabled:text-disabled disabled:shadow-none"
      >
        <ArrowUp size={20} strokeWidth={2.5} />
      </button>
    </div>
  )
}
