import { useEffect } from 'react'

// goes away by itself after 3s
export default function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [message, onDone])

  return (
    <div
      role="status"
      className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-control border-[0.5px] border-border bg-surface/75 backdrop-blur-md px-4 py-2.5 text-sm font-medium text-foreground shadow-card"
    >
      {message}
    </div>
  )
}
