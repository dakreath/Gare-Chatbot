import { useState } from 'react'
import { Bot, Menu, Moon, Plus, Sun } from 'lucide-react'

export default function ChatHeader({ onMenu, onBot, onNewChat }) {
  const root = document.documentElement
  const [dark, setDark] = useState(root.dataset.theme === 'dark')

  const switchTheme = () => {
    const theme = dark ? 'light' : 'dark'
    root.dataset.theme = theme
    localStorage.setItem('gare_theme', theme)
    setDark(!dark)
  }

  return (
    <header className="-mx-4 mb-4 flex items-center gap-3 border-b border-border px-4 py-3 sm:-mx-8 sm:px-8 lg:-mx-16 lg:px-16">
      <button onClick={onMenu} aria-label="Open menu" className="rounded-control p-1 md:hidden">
        <Menu size={22} />
      </button>
      <button
        onClick={switchTheme}
        aria-label={dark ? 'Light mode' : 'Dark mode'}
        title={dark ? 'Light mode' : 'Dark mode'}
        className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-control text-muted transition hover:bg-surface-secondary hover:text-foreground"
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <button
        onClick={onBot}
        aria-label="Gare AI"
        title="Gare AI"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control glass border-[0.5px] text-primary-strong shadow-control transition hover:bg-surface-secondary"
      >
        <Bot size={18} />
      </button>
      <button
        onClick={onNewChat}
        aria-label="Start new chat"
        className="flex h-9 shrink-0 items-center gap-1 rounded-control bg-primary px-2.5 text-on-primary shadow-control transition hover:bg-primary-hover sm:px-3.5"
      >
        <Plus size={16} />
        <span className="hidden px-0.5 text-sm font-medium sm:inline">New chat</span>
      </button>
    </header>
  )
}
