import { Gamepad2, Hammer, Terminal } from 'lucide-react'
import type { ProjectItem } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'

const accentMap = {
  terracotta: {
    glow: 'from-[#b83b1a]/28 via-transparent to-transparent',
    text: 'text-[#f08b6e]',
    bar: 'bg-[#e56b48]',
  },
  emerald: {
    glow: 'from-[#1c7c48]/28 via-transparent to-transparent',
    text: 'text-[#5cd694]',
    bar: 'bg-[#34c77b]',
  },
  amber: {
    glow: 'from-[#c77d1a]/26 via-transparent to-transparent',
    text: 'text-[#f3b661]',
    bar: 'bg-[#e6a23c]',
  },
  slate: {
    glow: 'from-[#4f6d9a]/28 via-transparent to-transparent',
    text: 'text-[#8fb2e6]',
    bar: 'bg-[#6d94cf]',
  },
} as const

export function ProjectCardVisual({
  project,
  expanded = false,
}: {
  project: Pick<ProjectItem, 'title' | 'presentation' | 'statusPulse' | 'cardMeta'>
  expanded?: boolean
}) {
  const { t } = useLocale()
  const meta = project.cardMeta
  const accent = accentMap[meta?.accent ?? 'terracotta']

  if (project.presentation === 'wip-card') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111110] text-[#f3f0e8] ${
          expanded ? 'min-h-[300px] p-7 sm:p-10' : 'p-5 sm:p-6'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-radial-[at_85%_20%] ${accent.glow}`}
        />

        <div className="relative flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.1em] uppercase">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#34c77b]/35 bg-[#34c77b]/12 px-2.5 py-1 text-[#5cd694]">
            <span className="size-1.5 animate-pulse rounded-full bg-[#34c77b]" />
            {project.statusPulse ? t(project.statusPulse) : 'In Works'}
          </span>
          <Hammer size={14} className="text-white/45" />
        </div>

        <div className="relative my-4">
          <p
            className={`font-mono font-bold tracking-[0.16em] text-[#f6f4ef] ${
              expanded ? 'text-4xl sm:text-5xl' : 'text-3xl'
            }`}
          >
            {project.title}
          </p>
          {meta ? (
            <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65 sm:text-[13px]">
              {t(meta.subtitle)}
            </p>
          ) : null}
        </div>

        <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.08em] text-white/55 uppercase">
          <span>{meta ? t(meta.eyebrow) : 'ACTIVE GAME DEVELOPMENT'}</span>
          <span className={`h-1 w-10 rounded-full ${accent.bar}`} aria-hidden="true" />
        </div>
      </div>
    )
  }

  if (project.presentation === 'code-card') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#141413] text-[#f3f0e8] ${
          expanded ? 'min-h-[300px] p-7 sm:p-9' : 'p-5'
        }`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-radial-[at_90%_15%] ${accent.glow}`}
        />

        <div className="relative flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.08em] uppercase">
          <span className={`inline-flex items-center gap-1.5 ${accent.text}`}>
            <Terminal size={13} />
            {meta ? t(meta.eyebrow) : 'PYTHON SCRIPT'}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="size-1.5 rounded-full bg-white/30" />
            <span className="size-1.5 rounded-full bg-white/30" />
            <span className="size-1.5 rounded-full bg-white/30" />
          </div>
        </div>

        {meta?.snippet ? (
          <pre
            className={`relative my-3 overflow-x-auto rounded-lg border border-white/10 bg-black/45 px-3.5 py-3 font-mono leading-[1.55] text-white/80 ${
              expanded ? 'text-xs sm:text-[13px]' : 'text-[10.5px]'
            }`}
          >
            <code>{meta.snippet.slice(0, expanded ? 7 : 4).join('\n')}</code>
          </pre>
        ) : null}

        <div className="relative flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[10px] text-white/55">
          <span>{meta ? t(meta.subtitle) : project.title}</span>
          <span className={`h-1 w-8 rounded-full ${accent.bar}`} aria-hidden="true" />
        </div>
      </div>
    )
  }

  // game-card
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#151413] text-[#f3f0e8] ${
        expanded ? 'min-h-[300px] p-7 sm:p-10' : 'p-5 sm:p-6'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-radial-[at_88%_18%] ${accent.glow}`}
      />

      <div className="relative flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.09em] uppercase">
        <span className={accent.text}>{meta ? t(meta.eyebrow) : 'GAME PROJECT'}</span>
        <Gamepad2 size={15} className="text-white/50" />
      </div>

      <div className="relative my-3">
        <p
          className={`font-display font-bold tracking-[-0.025em] text-[#f6f4ef] ${
            expanded ? 'text-3xl sm:text-4xl' : 'text-2xl'
          }`}
        >
          {project.title}
        </p>
        {meta ? (
          <p className="mt-2 max-w-md text-xs leading-relaxed text-white/65 sm:text-[13px]">
            {t(meta.subtitle)}
          </p>
        ) : null}
      </div>

      <div className="relative flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.08em] text-white/55 uppercase">
        <span>{project.title}</span>
        <span className={`h-1 w-9 rounded-full ${accent.bar}`} aria-hidden="true" />
      </div>
    </div>
  )
}
