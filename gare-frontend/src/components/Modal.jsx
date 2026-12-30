import { createPortal } from 'react-dom'
import { Bot, X } from 'lucide-react'

// Same frame for all my popups. The portal keeps it out of the sidebar.
export default function Modal({ title, subtitle, onClose, children }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex overflow-y-auto bg-overlay p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="m-auto flex w-full max-w-[440px] flex-col overflow-hidden rounded-card border-[0.5px] border-border bg-surface shadow-card"
      >
        <div className="flex items-start gap-3 border-b border-border bg-background p-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-card bg-foreground text-on-ink">
            <Bot size={22} />
          </div>
          <div className="flex min-w-0 grow flex-col gap-0.5">
            <h2 id="modal-title" className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-muted">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-control p-1 text-muted transition hover:bg-surface-secondary"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
