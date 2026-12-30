import { useCallback, useState } from 'react'
import Sidebar from './components/Sidebar'
import ChatHeader from './components/ChatHeader'
import ChatMessages from './components/ChatMessages'
import ChatInput from './components/ChatInput'
import SaveHistoryDialog from './components/SaveHistoryDialog'
import Toast from './components/Toast'

const PLACEHOLDER_REPLY = [
  'I’m not hooked up to the backend yet, so this is a stand-in reply. Real answers will show up here once I am.',
  '',
  'Code will look like this:',
  '',
  '```python',
  'print("Hello from Gare")',
  '```',
].join('\n')

// fake reply for now, swap this with my backend later
async function getReply() {
  await new Promise((r) => setTimeout(r, 800))
  return PLACEHOLDER_REPLY
}

const newId = () => crypto.randomUUID()
const newVersion = (tail = []) => ({ content: '', tail, animate: false })

// chat name from the first prompt, never cuts a word in half
function makeTitle(text, max = 30) {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const space = clean.lastIndexOf(' ', max)
  const name = clean.slice(0, space > 0 ? space : max)
  return `${name.replace(/[\s.,;:!?-]+$/, '')}…`
}

// park the messages after a reply inside its current version
const saveTail = (turn, tail) => turn.versions.map((v, k) => (k === turn.active ? { ...v, tail } : v))

export default function App() {
  const [messages, setMessages] = useState([])
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showSave, setShowSave] = useState(false)
  const [toast, setToast] = useState('')
  const clearToast = useCallback(() => setToast(''), [])

  const updateTurn = (id, fn) => setMessages((prev) => prev.map((m) => (m.id === id ? fn(m) : m)))

  const fetchReply = async (id, index) => {
    setLoading(true)
    try {
      const reply = await getReply()
      updateTurn(id, (m) => ({
        ...m,
        status: 'ok',
        versions: m.versions.map((v, i) => (i === index ? { ...v, content: reply, animate: true } : v)),
      }))
    } catch {
      updateTurn(id, (m) => ({ ...m, status: 'error' }))
    } finally {
      setLoading(false)
    }
  }

  const handleSend = (text) => {
    if (loading) return
    const turn = { id: newId(), role: 'assistant', status: 'pending', versions: [newVersion()], active: 0, feedback: null }
    setMessages((prev) => [...prev, { id: newId(), role: 'user', content: text }, turn])
    if (!title) setTitle(makeTitle(text))
    fetchReply(turn.id, 0)
  }

  // new answer, but the old one stays so I can flip back
  const handleRegenerate = (id) => {
    if (loading) return
    const i = messages.findIndex((m) => m.id === id)
    const turn = messages[i]
    const versions = [...saveTail(turn, messages.slice(i + 1)), newVersion()]
    const active = versions.length - 1

    setMessages([...messages.slice(0, i), { ...turn, status: 'pending', feedback: null, active, versions }])
    fetchReply(id, active)
  }

  const handleSwitch = (id, dir) => {
    if (loading) return
    const i = messages.findIndex((m) => m.id === id)
    const turn = messages[i]
    const target = turn.active + dir
    if (target < 0 || target >= turn.versions.length) return

    const versions = saveTail(turn, messages.slice(i + 1))
    setMessages([...messages.slice(0, i), { ...turn, versions, active: target }, ...versions[target].tail])
  }

  const handleFeedback = (id, value) => updateTurn(id, (m) => ({ ...m, feedback: value }))

  const handleNewChat = () => {
    setMenuOpen(false)
    if (messages.length > 0) return setShowSave(true)
    // already on a blank chat, so just jump to the box
    document.getElementById('chat-box').focus()
    setToast('You’re already in a new chat')
  }

  const leaveChat = () => {
    setMessages([])
    setTitle('')
    setShowSave(false)
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} title={title} onClear={handleNewChat} />

      {/* phone menu backdrop */}
      {menuOpen && (
        <div onClick={() => setMenuOpen(false)} className="fixed inset-0 z-30 bg-overlay backdrop-blur-sm md:hidden" />
      )}

      <main className="flex h-screen min-w-0 grow flex-col px-4 sm:px-8 lg:px-16">
        <ChatHeader
          onMenu={() => setMenuOpen(true)}
          onBot={() => setToast('Gare AI is coming soon')}
          onNewChat={handleNewChat}
        />

        <div className="flex min-h-0 w-full grow flex-col items-center gap-6 pb-4 sm:gap-10 sm:pb-6">
          <ChatMessages
            messages={messages}
            loading={loading}
            onPick={handleSend}
            onRegenerate={handleRegenerate}
            onSwitch={handleSwitch}
            onFeedback={handleFeedback}
            onToast={setToast}
          />
          <ChatInput onSend={handleSend} disabled={loading} onToast={setToast} />
        </div>
      </main>

      {showSave && (
        <SaveHistoryDialog
          title={title}
          count={messages.filter((m) => m.role === 'user').length}
          onClose={() => setShowSave(false)}
          onLeave={leaveChat}
          onToast={setToast}
        />
      )}
      {toast && <Toast message={toast} onDone={clearToast} />}
    </div>
  )
}
