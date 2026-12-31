import { useState } from 'react'
import { Bookmark, Bot, ChevronUp, LogOut, PanelLeft, Settings, Trash2, UserRound } from 'lucide-react'
import ApiKeyModal from './ApiKeyModal'

// just samples for now
const samples = ['Photosynthesis basics', 'Essay outline: city design', 'Finals week study plan']

function Session({ label, open, onClick, onClear }) {
  return (
    <div className={`group flex items-center rounded-[10px] pr-1.5 transition hover:bg-surface-secondary ${open ? 'bg-surface-secondary' : ''}`}>
      <button
        onClick={onClick}
        title={label}
        aria-current={open || undefined}
        className="min-w-0 grow rounded-[10px] py-2 pl-2.5 text-left"
      >
        <span className="block truncate text-sm">{label}</span>
      </button>
      {/* bin shows on hover, always there on touch screens */}
      <button
        onClick={onClear}
        title="Clear chat"
        aria-label={`Clear ${label}`}
        className="h-6 w-0 shrink-0 overflow-hidden rounded-control text-muted group-focus-within:w-6 group-hover:w-6 hover:text-danger pointer-coarse:w-6"
      >
        <Trash2 size={15} className="m-auto" />
      </button>
    </div>
  )
}

function AccountCard() {
  return (
    <div className="flex flex-col gap-3 glass rounded-card border-[0.5px] p-3.5 shadow-card">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-primary-soft text-primary-strong">
          <Bookmark size={16} />
        </span>
        <span className="text-sm font-semibold">Keep your notes</span>
      </div>
      <p className="text-xs leading-relaxed text-muted">Save your chats and share them with classmates.</p>
      {/* TODO: these do nothing yet */}
      <button className="rounded-[10px] bg-primary px-3 py-2 shadow-control transition hover:bg-primary-hover">
        <span className="block text-sm font-medium text-on-primary">Create account</span>
      </button>
      <p className="text-center text-xs text-muted">
        Have one?{' '}
        <button className="hover:underline">
          <span className="text-xs font-medium text-primary-strong">Sign in</span>
        </button>
      </p>
    </div>
  )
}

function MenuItem({ icon: Icon, label, onClick }) {
  return (
    <button onClick={onClick} className="flex items-center gap-3 rounded-control p-2 text-left text-muted transition hover:bg-surface-secondary">
      <Icon size={20} />
      <span className="text-sm">{label}</span>
    </button>
  )
}

export default function Sidebar({ open = false, onClose, onClear, title = '' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showApiKey, setShowApiKey] = useState(false)
  const [chats, setChats] = useState(samples)
  const [activeChat, setActiveChat] = useState(samples[0])
  const [mini, setMini] = useState(false)
  const hide = mini ? 'md:hidden' : '' // phones always get the full menu

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col overflow-y-auto border-r border-border bg-background px-4 py-6 transition-transform duration-200 md:static md:z-auto md:shrink-0 md:translate-x-0 md:self-stretch ${open ? 'translate-x-0' : '-translate-x-full'} ${mini ? 'md:w-[82px]' : ''}`}
    >
      <div className={`flex items-center gap-2.5 px-1 py-4 ${mini ? 'md:flex-col md:px-0' : ''}`}>
        <div className="flex h-10 w-10 items-center justify-center rounded-card bg-foreground text-on-ink">
          <Bot size={22} />
        </div>
        <div className={`flex grow flex-col ${hide}`}>
          <span className="text-base font-bold">Co-hesive</span>
          <span className="text-xs text-muted">Your study buddy</span>
        </div>
        <button
          onClick={() => {
            setMini(!mini)
            setMenuOpen(false)
          }}
          aria-label={mini ? 'Expand sidebar' : 'Minimise sidebar'}
          title={mini ? 'Expand sidebar' : 'Minimise sidebar'}
          className="hidden rounded-control p-1.5 text-muted transition hover:bg-surface-secondary md:block"
        >
          <PanelLeft size={20} />
        </button>
      </div>

      <div className="flex grow flex-col gap-4">
        <div className={`-mx-2 flex flex-col gap-0.5 ${hide}`}>
          <span className="px-2.5 py-2 text-xs font-medium text-muted">Chats</span>
          {title && <Session label={title} open onClick={onClose} onClear={onClear} />}
          {chats.map((chat) => (
            <Session
              key={chat}
              label={chat}
              open={!title && chat === activeChat}
              onClick={() => {
                setActiveChat(chat)
                onClose?.()
              }}
              onClear={() => setChats(chats.filter((c) => c !== chat))}
            />
          ))}
          {!title && chats.length === 0 && <span className="px-2.5 py-2 text-sm text-muted">Nothing here yet</span>}
        </div>

        <div className={hide}>
          <AccountCard />
        </div>
      </div>

      <div className="relative mt-4 border-t border-border pt-3">
        {menuOpen && (
          <div className="absolute bottom-full left-0 mb-2 flex w-full flex-col gap-2 rounded-card border-[0.5px] border-border bg-surface p-2 shadow-card">
            <MenuItem
              icon={Settings}
              label="Settings"
              onClick={() => {
                setMenuOpen(false)
                setShowApiKey(true)
              }}
            />
            <MenuItem icon={LogOut} label="Sign out" />
          </div>
        )}
        <button
          onClick={() => {
            setMini(false) // the menu needs the full width
            setMenuOpen(!menuOpen)
          }}
          aria-label="Account"
          className="flex w-full items-center gap-3 rounded-control p-1.5 transition hover:bg-surface-secondary"
        >
          <div className="flex h-9 w-9 items-center justify-center shrink-0 rounded-full bg-secondary text-on-primary">
            <UserRound size={18} />
          </div>
          <span className={`grow text-left text-sm font-medium ${hide}`}>Account</span>
          <ChevronUp size={16} className={hide} />
        </button>
      </div>

      {showApiKey && <ApiKeyModal onClose={() => setShowApiKey(false)} />}
    </aside>
  )
}
