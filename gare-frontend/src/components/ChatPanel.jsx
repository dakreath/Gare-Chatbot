
import { Bot, Sparkles, Mic } from 'lucide-react'

function ChatPanel() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center gap-4 p-5">

      <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center">
        <Bot size={25} className="text-neutral-700" />
      </div>

      <h2 className="text-lg font-semibold text-neutral-900 text-center">
        Use voice with Gare
      </h2>

      <p className="text-sm text-neutral-500 text-center max-w-[220px]">
        Talk naturally and explore your ideas with your AI companion.
      </p>

      <div className="flex items-center gap-2 text-xs text-neutral-500">
        <Sparkles size={14} />
        <span>Your voice workspace</span>
      </div>

      <button className="mt-4 flex items-center justify-center gap-2 w-full max-w-[210px] py-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-sm font-medium transition">
        <Mic size={18} />
        Start Voice Chat
      </button>

    </div>
  )
}

export default ChatPanel
