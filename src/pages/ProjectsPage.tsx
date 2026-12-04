import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { categoryLabels, uiCopy, type ProjectFilter } from '../data/portfolio'
import { allProjects, type UnifiedProject } from '../data/projectsIndex'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { FathomDiagram } from '../components/FathomDiagram'
import { GitHubIcon } from '../components/icons'
import { ProjectCardVisual } from '../components/ProjectCardVisual'

const pageCopy = {
  backHome: { en: 'Back to Home', tr: 'Ana sayfaya dön' },
  eyebrow: { en: 'Complete Portfolio Index', tr: 'Tüm Projeler' },
  title: { en: 'Projects & Case Studies', tr: 'Projeler ve Vaka Çalışmaları' },
  subtitle: {
    en: 'End-to-end web storefronts, full-stack SQL Server platforms, mobile apps, Unity & indie games, and Python tools. Open any project for its full page.',
    tr: 'Uçtan uca web uygulamaları, full-stack SQL Server sistemleri, mobil uygulamalar, Unity ve indie oyunlar ile Python araçları. Detay sayfası için herhangi bir projeyi açabilirsiniz.',
  },
  problemLabel: { en: 'Project Goal', tr: 'Proje Kapsamı' },
  solutionLabel: { en: 'Architecture & Solution', tr: 'Çözüm ve Mimari' },
  stackLabel: { en: 'Tech Stack', tr: 'Teknolojiler' },
  viewCaseStudy: { en: 'Open Case Study', tr: 'Detay Sayfası' },
} as const

function ProjectShowcaseMedia({ item }: { item: UnifiedProject }) {
  const { t } = useLocale()
  const cover = item.images[0]

  if (item.presentation === 'architecture') {
    return (
      <div className="h-full min-h-[260px] w-full overflow-hidden rounded-xl border border-rule">
        <FathomDiagram />
      </div>
    )
  }

  if (
    item.presentation === 'wip-card' ||
    item.presentation === 'game-card' ||
    item.presentation === 'code-card' ||
    !cover
  ) {
    return (
      <div className="h-full min-h-[280px] w-full overflow-hidden rounded-xl border border-rule">
        <ProjectCardVisual project={item} expanded />
      </div>
    )
  }

  if (item.presentation === 'mobile') {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-rule bg-surface p-6">
        <div className="max-h-[320px] overflow-hidden rounded-[22px] border-[4px] border-ink bg-ink shadow-[0_18px_36px_-18px_rgba(20,20,19,0.5)]">
          <img
            src={cover.src}
            alt={t(cover.alt)}
            decoding="async"
            className="max-h-[312px] w-auto object-contain"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-rule bg-[#141413] shadow-[0_14px_34px_-22px_rgba(20,20,19,0.45)]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1d1c1a] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
          <span className="size-2 rounded-full bg-white/25" />
        </div>
        <span className="truncate font-mono text-[10.5px] text-white/60">
          {item.liveDemo ? item.liveDemo.replace('https://', '') : `github.com/rdmrcn/${item.id}`}
        </span>
        <span className="w-4" aria-hidden="true" />
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden">
        <img
          src={cover.src}
          alt={t(cover.alt)}
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  )
}

export function ProjectsPage() {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const [filter, setFilter] = useState<ProjectFilter>('all')

  const counts = useMemo<Record<ProjectFilter, number>>(
    () => ({
      all: allProjects.length,
      frontend: allProjects.filter((p) => p.category === 'frontend').length,
      fullstack: allProjects.filter((p) => p.category === 'fullstack').length,
      mobile: allProjects.filter((p) => p.category === 'mobile').length,
      gamedev: allProjects.filter((p) => p.category === 'gamedev').length,
      other: allProjects.filter((p) => p.category === 'other').length,
    }),
    [],
  )

  const filtered = useMemo(
    () => (filter === 'all' ? allProjects : allProjects.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section className="px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-6xl">
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault()
            navigate('/')
          }}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} />
          <span>{t(pageCopy.backHome)}</span>
        </a>

        <div className="mt-6 flex flex-col gap-6 border-b border-rule pb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-accent uppercase">
              {t(pageCopy.eyebrow)}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-[46px]">
              {t(pageCopy.title)}
            </h1>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-ink-soft">
              {t(pageCopy.subtitle)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t(uiCopy.archive.filterAria)}
            className="inline-flex w-fit flex-wrap gap-1.5 rounded-lg border border-rule bg-sheet p-1"
          >
            {uiCopy.archive.filters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-ink text-paper'
                      : 'text-ink-soft hover:bg-surface hover:text-ink'
                  }`}
                >
                  <span>{t(item.label)}</span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      active ? 'text-paper/75' : 'text-muted'
                    }`}
                  >
                    {counts[item.id]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-14 space-y-16">
          {filtered.map((item, idx) => {
            const mediaFirst = idx % 2 === 1
            return (
              <article
                key={item.id}
                className="group grid items-center gap-8 border-b border-rule pb-16 last:border-b-0 last:pb-0 lg:grid-cols-2 lg:gap-12"
              >
                <div className={mediaFirst ? 'lg:order-1' : 'lg:order-2'}>
                  <a
                    href={`/projects/${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/projects/${item.id}`)
                    }}
                    aria-label={`${item.title} — ${t(pageCopy.viewCaseStudy)}`}
                    className="block"
                  >
                    <ProjectShowcaseMedia item={item} />
                  </a>
                </div>

                <div className={mediaFirst ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.07em] text-muted uppercase">
                    <span>{t(categoryLabels[item.category])}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                    {item.statusPulse ? (
                      <span className="inline-flex items-center gap-1.5 rounded border border-status/30 bg-status/10 px-2 py-0.5 text-[10px] font-medium tracking-normal text-status normal-case">
                        <span className="size-1.5 animate-pulse rounded-full bg-status" />
                        {t(item.statusPulse)}
                      </span>
                    ) : null}
                    {item.originBadge ? (
                      <span className="rounded border border-accent/25 bg-accent-soft px-2 py-0.5 text-[10px] font-medium tracking-normal text-accent normal-case">
                        {t(item.originBadge)}
                      </span>
                    ) : null}
                  </div>

                  <h2 className="mt-2.5 font-display text-2xl font-bold tracking-[-0.025em] text-ink sm:text-[30px]">
                    <a
                      href={`/projects/${item.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/projects/${item.id}`)
                      }}
                      className="transition-colors hover:text-accent"
                    >
                      {item.title}
                    </a>
                  </h2>

                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                    {t(item.subtitle)}
                  </p>

                  <div className="mt-5 space-y-4 border-t border-rule pt-5">
                    <div>
                      <p className="font-mono text-[10.5px] tracking-[0.09em] text-accent uppercase">
                        {t(pageCopy.problemLabel)}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink-soft">
                        {t(item.problem)}
                      </p>
                    </div>

                    <div>
                      <p className="font-mono text-[10.5px] tracking-[0.09em] text-accent uppercase">
                        {t(pageCopy.solutionLabel)}
                      </p>
                      <p className="mt-1.5 text-[13.5px] leading-[1.68] text-ink-soft">
                        {t(item.solution)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <p className="font-mono text-[10.5px] tracking-[0.09em] text-muted uppercase">
                      {t(pageCopy.stackLabel)}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-rule bg-sheet px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2.5">
                    <a
                      href={`/projects/${item.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/projects/${item.id}`)
                      }}
                      className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-[13px] font-medium text-paper transition-colors hover:bg-ink-soft"
                    >
                      <span>{t(pageCopy.viewCaseStudy)}</span>
                      <ArrowRight size={14} />
                    </a>

                    {item.liveDemo ? (
                      <a
                        href={item.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-rule-strong bg-sheet px-4 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-ink"
                      >
                        <span>
                          {item.liveLabel ? t(item.liveLabel) : t(uiCopy.flagship.liveDemo)}
                        </span>
                        <ArrowUpRight size={14} />
                      </a>
                    ) : null}

                    {item.github ? (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-rule bg-sheet px-3.5 py-2.5 text-[13px] font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
                      >
                        <GitHubIcon size={14} />
                        <span>GitHub</span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
