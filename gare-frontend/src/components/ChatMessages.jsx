import { useEffect, useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import Welcome from './Welcome'
import AssistantTurn from './AssistantTurn'
import Exchange from './Exchange'

export default function ChatMessages({ messages, loading, onPick, onRegenerate, onSwitch, onFeedback, onToast }) {
  const sectionRef = useRef(null)
  const endRef = useRef(null)
  const atBottom = useRef(true)
  const [showJump, setShowJump] = useState(false)
  const isEmpty = messages.length === 0

  // follow new messages, but not if you scrolled up to read
  useEffect(() => {
    const last = messages[messages.length - 1]
    if (atBottom.current || last?.role === 'user') {
      endRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const onScroll = () => {
    const el = sectionRef.current
    const gap = el.scrollHeight - el.scrollTop - el.clientHeight
    atBottom.current = gap < 120
    setShowJump(gap >= 120)
  }

  const jump = () => {
    atBottom.current = true
    setShowJump(false)
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative flex min-h-0 w-full grow flex-col">
      <section ref={sectionRef} onScroll={onScroll} className="min-h-0 w-full grow overflow-y-auto">
        <div className={`flex min-h-full w-full flex-col items-center ${isEmpty ? 'justify-center' : 'justify-end'}`}>
          {isEmpty ? (
            <Welcome onPick={onPick} />
          ) : (
            <div className="flex w-full max-w-[710px] flex-col gap-6 pb-8">
              {messages.map((m, i) => {
                if (m.role !== 'user') return null
                const turn = messages[i + 1] // every question has its answer right after
                return (
                  <Exchange key={m.id} question={m.content}>
                    <AssistantTurn
                      turn={turn}
                      disabled={loading}
                      onRegenerate={onRegenerate}
                      onSwitch={onSwitch}
                      onFeedback={onFeedback}
                      onToast={onToast}
                    />
                  </Exchange>
                )
              })}
              <div ref={endRef} />
            </div>
          )}
        </div>
      </section>

      {showJump && (
        <button
          onClick={jump}
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border-[0.5px] border-border bg-surface/75 backdrop-blur-md px-3 py-1.5 text-sm font-medium text-primary-strong shadow-control transition hover:bg-primary-soft"
        >
          <ArrowDown size={14} />
          Back to latest
        </button>
      )}
    </div>
  )
}
