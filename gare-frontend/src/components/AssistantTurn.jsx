import { useEffect, useRef, useState } from 'react'
import { Bot, Copy, RotateCcw, ThumbsUp, ThumbsDown, ChevronLeft, ChevronRight, Square, Volume2 } from 'lucide-react'
import { Reply } from './CodeBlock'

function TypingDots() {
  const colors = ['bg-secondary', 'bg-accent', 'bg-primary']

  return (
    <div className="flex items-center gap-1 py-2">
      {colors.map((c, i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 animate-bounce rounded-full ${c}`}
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  )
}

// Chrome can go quiet partway through long speech, so read it in short pieces
function speechParts(text) {
  return text
    .replace(/```[\s\S]*?(```|$)/g, '\nCode example.\n') // code sounds awful out loud
    .replace(/[*`#]/g, '')
    .split(/(?<=[.!?:])\s+|\n+/)
    .flatMap((s) => s.match(/\S.{0,179}(?=\s|$)|\S{180}/g) ?? []) // 180 characters max
}

// typing effect
function Typed({ text, animate }) {
  const [shown, setShown] = useState(animate ? 0 : text.length)

  useEffect(() => {
    if (shown >= text.length) return
    const t = setTimeout(() => setShown((n) => n + 3), 20)
    return () => clearTimeout(t)
  }, [shown, text])

  return <Reply text={text.slice(0, shown)} />
}

function IconBtn({ icon: Icon, label, onClick, active, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex items-center justify-center rounded-control p-1 transition hover:bg-surface-secondary disabled:text-disabled disabled:hover:bg-transparent"
    >
      <Icon size={16} className={active ? 'text-primary-strong' : 'text-muted'} />
    </button>
  )
}

export default function AssistantTurn({ turn, disabled, onRegenerate, onSwitch, onFeedback, onToast }) {
  const version = turn.versions[turn.active]
  const count = turn.versions.length
  const ok = turn.status === 'ok'
  const [speaking, setSpeaking] = useState(false)
  const lastPart = useRef(null)

  const copy = () => {
    navigator.clipboard?.writeText(version.content)
    onToast('Copied to clipboard')
  }

  // press once to read aloud, again to stop
  const speak = () => {
    const synth = window.speechSynthesis
    if (!synth) return onToast('Read aloud is not supported in this browser')
    synth.cancel()
    if (speaking) return setSpeaking(false)

    const parts = speechParts(version.content).map((part) => new SpeechSynthesisUtterance(part))
    lastPart.current = parts.at(-1)
    lastPart.current.onend = lastPart.current.onerror = () => setSpeaking(false)
    parts.forEach((part) => synth.speak(part))
    setSpeaking(true)
  }

  // go quiet when I leave the chat or switch answers
  useEffect(() => () => window.speechSynthesis?.cancel(), [turn.active])

  return (
    <div className="flex flex-col self-stretch">
      <div className="flex w-full flex-col gap-3 glass rounded-card border-[0.5px] p-3 shadow-card sm:max-w-[528px]">
        <div className="flex gap-3 self-stretch">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-primary text-on-primary">
            <Bot size={16} />
          </div>

          {turn.status === 'pending' && <TypingDots />}

          {turn.status === 'error' && (
            <div className="flex items-center self-start rounded-control bg-danger-soft px-2 py-1">
              <span className="text-sm font-medium text-danger">{turn.error}</span>
            </div>
          )}

          {ok && (
            <div className="min-w-0 grow break-words text-sm text-foreground">
              <Typed key={turn.active} text={version.content} animate={version.animate} />
            </div>
          )}
        </div>

        {ok && count > 1 && turn.feedback === null && (
          <div className="flex items-center justify-between gap-3 rounded-control bg-accent-soft px-3 py-2">
            <span className="text-xs text-muted">Did this one explain it better?</span>
            <div className="flex gap-2">
              <button onClick={() => onFeedback(turn.id, 'up')} className="rounded-control px-2 py-1 text-xs font-medium text-primary-strong transition hover:bg-primary-soft">
                Yes
              </button>
              <button onClick={() => onFeedback(turn.id, 'down')} className="rounded-control px-2 py-1 text-xs font-medium text-muted transition hover:bg-surface">
                No
              </button>
            </div>
          </div>
        )}

        {turn.status !== 'pending' && (
          <div className="flex items-center justify-between gap-4 py-2">
            <div className="flex items-center gap-1">
              {count > 1 && (
                <>
                  <IconBtn icon={ChevronLeft} label="Previous response" disabled={disabled || turn.active === 0} onClick={() => onSwitch(turn.id, -1)} />
                  <span className="text-xs text-muted">
                    {turn.active + 1}/{count}
                  </span>
                  <IconBtn icon={ChevronRight} label="Next response" disabled={disabled || turn.active === count - 1} onClick={() => onSwitch(turn.id, 1)} />
                </>
              )}
            </div>

            <div className="flex items-center gap-1">
              {ok && (
                <>
                  <IconBtn icon={speaking ? Square : Volume2} label={speaking ? 'Stop reading' : 'Read response aloud'} active={speaking} onClick={speak} />
                  <IconBtn icon={Copy} label="Copy response" onClick={copy} />
                  <IconBtn icon={ThumbsUp} label="Good response" active={turn.feedback === 'up'} onClick={() => onFeedback(turn.id, turn.feedback === 'up' ? null : 'up')} />
                  <IconBtn icon={ThumbsDown} label="Bad response" active={turn.feedback === 'down'} onClick={() => onFeedback(turn.id, turn.feedback === 'down' ? null : 'down')} />
                </>
              )}
              <button
                onClick={() => onRegenerate(turn.id)}
                disabled={disabled}
                className="flex items-center gap-1 rounded-control px-2 py-1 text-sm font-medium text-primary-strong transition hover:bg-primary-soft disabled:text-disabled disabled:hover:bg-transparent"
              >
                <RotateCcw size={14} />
                Try again
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
