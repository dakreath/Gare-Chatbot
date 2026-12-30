import { BookOpen, Plus } from 'lucide-react'
import Modal from './Modal'

function Stop({ icon: Icon, color, title, note }) {
  return (
    <div className="relative flex items-center gap-4">
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${color}`}>
        <Icon size={16} />
      </span>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-sm font-semibold">{title}</span>
        <span className="text-xs text-muted">{note}</span>
      </div>
    </div>
  )
}

export default function SaveHistoryDialog({ title, count, onClose, onLeave, onToast }) {
  // no accounts yet, just say so
  const handleAccount = () => {
    onClose()
    onToast('Accounts are coming soon')
  }

  const link = 'font-medium text-primary-strong hover:underline'

  return (
    <Modal title="Leaving this chat?" subtitle="It isn’t saved, so it’ll be gone." onClose={onClose}>
      <div className="flex flex-col gap-6 p-5">
        <div className="relative flex flex-col gap-5">
          <span aria-hidden="true" className="absolute top-4 bottom-4 left-[15px] border-l-2 border-dashed border-border" />
          <Stop icon={BookOpen} color="bg-secondary text-on-primary" title={title} note={`${count} ${count === 1 ? 'question' : 'questions'} so far`} />
          <Stop icon={Plus} color="bg-accent text-on-primary" title="New chat" note="A blank page" />
        </div>

        <div className="flex gap-3">
          <button onClick={onLeave} className="flex-1 rounded-control border-[0.5px] border-border px-3 py-2.5 shadow-control transition hover:bg-surface-secondary">
            <span className="text-sm font-medium">Start fresh</span>
          </button>
          <button onClick={onClose} className="flex-1 rounded-control bg-primary px-3 py-2.5 shadow-control transition hover:bg-primary-hover">
            <span className="text-sm font-medium text-on-primary">Keep chatting</span>
          </button>
        </div>
      </div>

      <p className="border-t border-border bg-background px-5 py-4 text-xs text-muted">
        Want to save chats? <button onClick={handleAccount} className={link}>Sign in</button> or{' '}
        <button onClick={handleAccount} className={link}>create an account</button>
      </p>
    </Modal>
  )
}
