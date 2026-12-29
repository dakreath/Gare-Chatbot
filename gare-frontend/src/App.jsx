
import React from 'react'
import { Plus, MessageSquare, Settings, Send } from 'lucide-react'

function App() {
  return (
    // Main page
    <div className="min-h-screen flex bg-[#F7F8F5] text-[#222A26]">

      {/* Sidebar */}
      <aside className="w-64 border-r border-[#E8EEE8] p-5 flex flex-col">

        {/* App name */}
        <h1 className="text-2xl font-bold text-[#315C49] mb-8">
          Gare
        </h1>

        {/* New chat button */}
        <button className="flex items-center gap-3 bg-[#315C49] text-white p-3 rounded-lg">
          <Plus size={18} />
          New chat
        </button>

        {/* Recent conversations */}
        <div className="mt-8">
          <p className="text-xs text-[#858E87] mb-3">
            RECENT
          </p>

          <button className="flex items-center gap-3 bg-[#E8EEE8] p-3 rounded-lg w-full text-sm">
            <MessageSquare size={17} />
            Building a React app
          </button>
        </div>

        {/* Settings at the bottom */}
        <button className="mt-auto flex items-center gap-3 text-[#858E87] p-3">
          <Settings size={18} />
          Settings
        </button>

      </aside>

      {/* Main chat section */}
      <main className="flex-1 flex flex-col">

        {/* Top header */}
        <header className="h-16 border-b border-[#E8EEE8] flex items-center px-8">
          Chat
        </header>

        {/* Welcome message and input */}
        <section className="flex-1 flex items-center justify-center p-6">

          <div className="w-full max-w-2xl">

            <h2 className="text-3xl font-semibold text-center mb-3">
              What can I help you with?
            </h2>

            <p className="text-center text-[#858E87] mb-8">
              Ask a question, explore an idea, or start a conversation.
            </p>

            {/* Message input */}
            <div className="bg-white border border-[#E8EEE8] rounded-2xl p-4">

              <textarea
                placeholder="Ask me anything..."
                className="w-full min-h-20 resize-none outline-none"
              />

              {/* Send button */}
              <div className="flex justify-end">
                <button className="bg-[#315C49] text-white p-3 rounded-xl">
                  <Send size={18} />
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>
    </div>
  )
}

export default App
