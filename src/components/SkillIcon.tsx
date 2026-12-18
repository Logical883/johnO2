import {
  Binary, BookOpen, Bot, BrainCircuit, CircuitBoard, Cpu, DatabaseZap, KeyRound,
  MessageSquareText, Network, PlugZap, Sparkles, Table2, Webhook, type LucideIcon,
} from 'lucide-react'
import {
  siC, siCplusplus, siCss, siGit, siGithub, siHtml5, siJavascript, siKicad,
  siNextdotjs, siNodedotjs, siPostgresql, siReact, siTypescript, type SimpleIcon,
} from 'simple-icons'

const logos: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  React: siReact,
  'Next.js': siNextdotjs,
  HTML: siHtml5,
  CSS: siCss,
  Git: siGit,
  GitHub: siGithub,
  'Node.js': siNodedotjs,
  PostgreSQL: siPostgresql,
  C: siC,
  'C++': siCplusplus,
  KiCad: siKicad,
}

// Concepts and tools without a logo get a matching line icon.
const symbols: Record<string, LucideIcon> = {
  SQL: Table2,
  'REST APIs': Webhook,
  'Database design': DatabaseZap,
  Authentication: KeyRound,
  'AI API integration': PlugZap,
  'Grok API': Bot,
  'Prompt engineering': MessageSquareText,
  'Context-aware AI': BrainCircuit,
  'Academic software': BookOpen,
  VHDL: Binary,
  Networking: Network,
  'Embedded systems': Cpu,
  'Digital systems': CircuitBoard,
}

export function SkillIcon({ name }: { name: string }) {
  const logo = logos[name]
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="size-5 shrink-0">
        <path d={logo.path} />
      </svg>
    )
  }
  const Symbol = symbols[name] ?? Sparkles
  return <Symbol aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
}
