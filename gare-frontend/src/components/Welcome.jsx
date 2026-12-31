import { CalendarCheck, CodeXml, Lightbulb, ListChecks } from 'lucide-react'

const starters = [
  {
    title: 'Explain a concept',
    description: 'Plain words, with an example.',
    prompt: 'Explain photosynthesis in plain words, then give me one everyday example.',
    icon: Lightbulb,
    tile: 'bg-accent text-on-primary',
  },
  {
    title: 'Quiz me',
    description: 'Practice questions, one at a time.',
    prompt: 'Quiz me on basic statistics. Ask one question at a time and wait for my answer.',
    icon: ListChecks,
    tile: 'bg-primary text-on-primary',
  },
  {
    title: 'Core programming languages',
    description: 'Java, Python, TypeScript, JavaScript, C.',
    prompt: 'Teach me a core programming language. Ask me to pick Java, Python, TypeScript, JavaScript or C, and how much I already know, then start with a short first lesson.',
    icon: CodeXml,
    tile: 'bg-secondary text-on-primary',
  },
  {
    title: 'Plan my week',
    description: 'Fit in classes, deadlines and breaks.',
    prompt: 'Help me plan my study week. Ask me about my classes and deadlines first.',
    icon: CalendarCheck,
    tile: 'bg-foreground text-background',
  },
]

export default function Welcome({ onPick }) {
  return (
    <div className="flex w-full max-w-[710px] flex-col gap-6 py-2 sm:gap-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl text-foreground sm:text-3xl">Hey, I’m Gare. What are we studying?</h1>
        <p className="text-sm text-muted">Pick a place to start, or type your own question below.</p>
      </div>

      <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {starters.map(({ title, description, prompt, icon: Icon, tile }) => (
          <button
            key={title}
            onClick={() => onPick(prompt)}
            className="flex items-center gap-3 rounded-card glass border-[0.5px] px-3 py-2.5 text-left text-foreground shadow-card transition hover:-translate-y-0.5 hover:border-primary"
          >
            <div className={`flex shrink-0 items-center justify-center rounded-control p-2 ${tile}`}>
              <Icon size={18} />
            </div>
            <div className="flex min-w-0 grow flex-col gap-0.5">
              <span className="text-sm font-semibold">{title}</span>
              <span className="text-xs font-normal text-muted">{description}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
