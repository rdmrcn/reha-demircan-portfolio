import { useMemo, useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  archiveProjects,
  categoryLabels,
  uiCopy,
  type ProjectFilter,
  type ProjectItem,
} from '../data/portfolio'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { FathomDiagram } from './FathomDiagram'
import { GitHubIcon } from './icons'
import { ProjectCardVisual } from './ProjectCardVisual'

function ProjectVisual({ project }: { project: ProjectItem }) {
  const { t } = useLocale()
  const cover = project.images[0]

  if (project.presentation === 'architecture') {
    return <FathomDiagram />
  }

  if (
    project.presentation === 'wip-card' ||
    project.presentation === 'game-card' ||
    project.presentation === 'code-card' ||
    !cover
  ) {
    return <ProjectCardVisual project={project} />
  }

  if (project.presentation === 'mobile') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-surface px-6 py-4">
        <div className="h-full max-h-[220px] overflow-hidden rounded-[18px] border-[3px] border-ink bg-ink shadow-[0_14px_28px_-14px_rgba(20,20,19,0.45)]">
          <img
            src={cover.src}
            alt={t(cover.alt)}
            decoding="async"
            className="h-full w-auto object-contain"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#161615]">
      <img
        src={cover.src}
        alt={t(cover.alt)}
        decoding="async"
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
      />
    </div>
  )
}

export function ProjectGrid() {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const [filter, setFilter] = useState<ProjectFilter>('all')

  const counts = useMemo<Record<ProjectFilter, number>>(
    () => ({
      all: archiveProjects.length,
      frontend: archiveProjects.filter((p) => p.category === 'frontend').length,
      fullstack: archiveProjects.filter((p) => p.category === 'fullstack').length,
      mobile: archiveProjects.filter((p) => p.category === 'mobile').length,
      gamedev: archiveProjects.filter((p) => p.category === 'gamedev').length,
      other: archiveProjects.filter((p) => p.category === 'other').length,
    }),
    [],
  )

  const visibleProjects = useMemo(
    () =>
      filter === 'all'
        ? archiveProjects
        : archiveProjects.filter((project) => project.category === filter),
    [filter],
  )

  const featuredSpotlight = visibleProjects.find(
    (project) => project.presentation === 'architecture',
  )
  const gridProjects = visibleProjects.filter(
    (project) => project.id !== featuredSpotlight?.id,
  )
  const gridColsClass =
    gridProjects.length <= 2
      ? 'grid gap-6 md:grid-cols-2'
      : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'

  return (
    <section id="projects" className="scroll-mt-20 border-b border-rule px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-accent uppercase">
              {t(uiCopy.archive.eyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-[36px] sm:leading-[1.12]">
              {t(uiCopy.archive.title)}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              {t(uiCopy.archive.description)}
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

        <div className="mt-10 space-y-6">
          {featuredSpotlight ? (
            <article
              key={featuredSpotlight.id}
              className="grid overflow-hidden rounded-xl border border-rule bg-sheet transition-colors hover:border-rule-strong lg:grid-cols-[1.08fr_0.92fr]"
            >
              <a
                href={`/projects/${featuredSpotlight.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/projects/${featuredSpotlight.id}`)
                }}
                aria-label={`${featuredSpotlight.title} — ${t(uiCopy.archive.details)}`}
                className="block border-b border-rule text-left lg:border-r lg:border-b-0"
              >
                <FathomDiagram />
              </a>

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                    <span>
                      {t(uiCopy.archive.blueprintBadge)} ·{' '}
                      {t(categoryLabels[featuredSpotlight.category])}
                    </span>
                    <span>{featuredSpotlight.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[26px]">
                    <a
                      href={`/projects/${featuredSpotlight.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        navigate(`/projects/${featuredSpotlight.id}`)
                      }}
                      className="transition-colors hover:text-accent"
                    >
                      {featuredSpotlight.title}
                    </a>
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-soft">
                    {t(featuredSpotlight.description)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {featuredSpotlight.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-rule bg-paper px-2.5 py-1 font-mono text-[10.5px] text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-rule/80 pt-4">
                  <a
                    href={`/projects/${featuredSpotlight.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/projects/${featuredSpotlight.id}`)
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>{t(uiCopy.archive.details)}</span>
                    <ArrowRight size={13} />
                  </a>
                  {featuredSpotlight.github ? (
                    <a
                      href={featuredSpotlight.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-rule px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
                    >
                      <GitHubIcon size={13} />
                      GitHub
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ) : null}

          <div className={gridColsClass}>
            {gridProjects.map((project) => {
              const detailPath = `/projects/${project.id}`
              return (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-rule bg-sheet transition-colors hover:border-rule-strong"
                >
                  <a
                    href={detailPath}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(detailPath)
                    }}
                    aria-label={`${project.title} — ${t(uiCopy.archive.details)}`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border-b border-rule text-left"
                  >
                    <ProjectVisual project={project} />
                  </a>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                      <span>{t(categoryLabels[project.category])}</span>
                      <span>{project.year}</span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      {project.statusPulse ? (
                        <span className="inline-flex items-center gap-1.5 rounded border border-status/30 bg-status/10 px-2 py-0.5 font-mono text-[10px] font-medium text-status">
                          <span className="size-1.5 animate-pulse rounded-full bg-status" />
                          {t(project.statusPulse)}
                        </span>
                      ) : null}
                      {project.originBadge ? (
                        <span className="inline-flex w-fit items-center rounded border border-accent/25 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                          {t(project.originBadge)}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-2 font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">
                      <a
                        href={detailPath}
                        onClick={(event) => {
                          event.preventDefault()
                          navigate(detailPath)
                        }}
                        className="transition-colors hover:text-accent"
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="mt-2 text-[13.5px] leading-[1.62] text-ink-soft">
                      {t(project.tagline)}
                    </p>

                    <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[10.5px] text-ink-soft"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-rule/80 pt-4">
                      <a
                        href={detailPath}
                        onClick={(event) => {
                          event.preventDefault()
                          navigate(detailPath)
                        }}
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        <span>{t(uiCopy.archive.details)}</span>
                        <ArrowRight size={12} />
                      </a>

                      <div className="flex items-center gap-2">
                        {project.liveDemo ? (
                          <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-rule px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink"
                          >
                            {project.liveLabel ? t(project.liveLabel) : t(uiCopy.archive.liveBadge)}
                            <ArrowUpRight size={12} />
                          </a>
                        ) : null}
                        {project.github ? (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-rule px-2.5 py-1 text-xs font-medium text-ink-soft transition-colors hover:border-ink hover:text-ink"
                          >
                            <GitHubIcon size={12} />
                            GitHub
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
