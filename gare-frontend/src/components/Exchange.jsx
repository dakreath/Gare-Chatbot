import { useEffect, useRef, useState } from 'react'

const bubble = 'max-w-[80%] rounded-card border-[0.5px] border-secondary/35 bg-secondary-soft p-3 text-sm shadow-card'

// one question with its answer. the question sticks on top until the next one comes
export default function Exchange({ question, children }) {
  const top = useRef(null)
  const end = useRef(null)
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    // 48px is about the height of the stuck bubble, so the swap looks smooth
    const watcher = new IntersectionObserver(
      ([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < e.rootBounds.top),
      { root: end.current.closest('section'), rootMargin: '-48px 0px 0px 0px' },
    )
    watcher.observe(end.current)
    return () => watcher.disconnect()
  }, [])

  return (
    <div ref={top}>
      <div className={`sticky top-0 z-10 -ml-1 flex h-14 items-start justify-end bg-background ${stuck ? '' : 'invisible'}`}>
        <button onClick={() => top.current.scrollIntoView({ behavior: 'smooth' })} title="Back to this question" className={bubble}>
          <span className="block truncate text-sm">{question}</span>
        </button>
      </div>

      <div className="-mt-14 flex flex-col gap-6">
        <div className="flex flex-col items-end">
          <div className={`${bubble} break-words whitespace-pre-wrap`}>{question}</div>
          <span ref={end} className="h-px w-px" />
        </div>
        {children}
      </div>
    </div>
  )
}
