import { ArrowDownRight, Code2, Gamepad2, Smartphone } from 'lucide-react'
import { site } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'

type RoleTracksProps = {
  onSelectTopic: (topicId: string) => void
}

const icons = {
  role: Code2,
  mobile: Smartphone,
  game: Gamepad2,
} as const

export function RoleTracks({ onSelectTopic }: RoleTracksProps) {
  const { t } = useLocale()

  function handleSelect(topicId: string) {
    onSelectTopic(topicId)
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      aria-label={t({ en: 'Target engineering tracks', tr: 'Hedef mühendislik alanları' })}
      className="border-b border-rule bg-sheet px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 lg:grid-cols-3">
          {site.roleTracks.map((track) => {
            const Icon = icons[track.id]
            return (
              <article
                key={track.id}
                className="flex flex-col rounded-xl border border-rule bg-paper p-6 transition-colors hover:border-rule-strong"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg border border-rule bg-sheet text-accent">
                    <Icon size={17} strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-[11px] text-muted">{track.index}</span>
                </div>

                <h2 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-ink">
                  {t(track.title)}
                </h2>

                <p className="mt-2 text-[13.5px] leading-[1.65] text-ink-soft">
                  {t(track.summary)}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {track.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-rule bg-sheet px-2 py-0.5 font-mono text-[10.5px] text-ink-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleSelect(track.id)}
                  className="mt-auto inline-flex w-fit items-center gap-1.5 pt-5 text-xs font-medium text-accent transition-opacity hover:opacity-80"
                >
                  <span>{t(track.cta)}</span>
                  <ArrowDownRight size={14} />
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
