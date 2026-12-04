import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { categoryLabels, uiCopy } from '../data/portfolio'
import { allProjects, getProjectById } from '../data/projectsIndex'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { FathomDiagram } from '../components/FathomDiagram'
import { GitHubIcon } from '../components/icons'
import { ProjectCardVisual } from '../components/ProjectCardVisual'

const detailCopy = {
  backProjects: { en: 'Back to Projects', tr: 'Projelere dön' },
  notFoundTitle: { en: 'Project not found', tr: 'Proje bulunamadı' },
  notFoundDesc: {
    en: 'The project page you requested does not exist. Browse the full portfolio index below.',
    tr: 'Aradığınız proje sayfası bulunamadı. Tüm projelere aşağıdan ulaşabilirsiniz.',
  },
  roleLabel: { en: 'Role', tr: 'Rol' },
  yearLabel: { en: 'Year', tr: 'Yıl' },
  trackLabel: { en: 'Track', tr: 'Alan' },
  stackTitle: { en: 'Technology Stack', tr: 'Kullanılan Teknolojiler' },
  highlightsTitle: { en: 'Key Engineering Highlights', tr: 'Öne Çıkan Mühendislik Detayları' },
  prevProject: { en: 'Previous Project', tr: 'Önceki Proje' },
  nextProject: { en: 'Next Project', tr: 'Sonraki Proje' },
} as const

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const [activeIndex, setActiveIndex] = useState(0)

  const item = getProjectById(projectId)

  if (!item) {
    return (
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl font-bold text-ink">{t(detailCopy.notFoundTitle)}</h1>
          <p className="mt-3 text-sm text-ink-soft">{t(detailCopy.notFoundDesc)}</p>
          <a
            href="/projects"
            onClick={(event) => {
              event.preventDefault()
              navigate('/projects')
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper"
          >
            <ArrowLeft size={14} />
            <span>{t(detailCopy.backProjects)}</span>
          </a>
        </div>
      </section>
    )
  }

  const currentIdx = allProjects.findIndex((p) => p.id === item.id)
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length]
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length]

  const images = item.images
  const safeImageIdx = activeIndex < images.length ? activeIndex : 0
  const currentImage = images[safeImageIdx]
  const isMobileMedia = item.presentation === 'mobile'

  return (
    <article className="px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/projects"
            onClick={(event) => {
              event.preventDefault()
              navigate('/projects')
            }}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} />
            <span>{t(detailCopy.backProjects)}</span>
          </a>

          <div className="flex items-center gap-2">
            {item.liveDemo ? (
              <a
                href={item.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-ink-soft"
              >
                <span>{item.liveLabel ? t(item.liveLabel) : t(uiCopy.flagship.liveDemo)}</span>
                <ArrowUpRight size={13} />
              </a>
            ) : null}
            {item.github ? (
              <a
                href={item.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-rule-strong bg-sheet px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
              >
                <GitHubIcon size={13} />
                <span>{t(uiCopy.flagship.sourceCode)}</span>
              </a>
            ) : null}
          </div>
        </div>

        <header className="mt-8 border-b border-rule pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
            <span>{t(categoryLabels[item.category])}</span>
            <span aria-hidden="true">·</span>
            <span>{item.year}</span>
            {item.statusPulse ? (
              <span className="inline-flex items-center gap-1.5 rounded border border-status/30 bg-status/10 px-2.5 py-0.5 text-[10.5px] font-medium tracking-normal text-status normal-case">
                <span className="size-1.5 animate-pulse rounded-full bg-status" />
                {t(item.statusPulse)}
              </span>
            ) : null}
            {item.originBadge ? (
              <span className="rounded border border-accent/25 bg-accent-soft px-2.5 py-0.5 text-[10.5px] font-medium tracking-normal text-accent normal-case">
                {t(item.originBadge)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-[-0.035em] text-ink sm:text-[46px]">
            {item.title}
          </h1>

          <p className="mt-4 max-w-3xl text-[16px] leading-[1.7] text-ink-soft sm:text-[17px]">
            {t(item.subtitle)}
          </p>

          {item.kind === 'flagship' ? (
            <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-3">
              {item.study.metrics.map((metric) => (
                <div key={metric.value.en} className="bg-sheet px-5 py-4">
                  <dt className="font-mono text-base font-medium text-ink">{t(metric.value)}</dt>
                  <dd className="mt-1 text-xs text-muted">{t(metric.label)}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-3">
              <div className="bg-sheet px-5 py-3.5">
                <dt className="font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                  {t(detailCopy.trackLabel)}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">
                  {t(categoryLabels[item.category])}
                </dd>
              </div>
              <div className="bg-sheet px-5 py-3.5">
                <dt className="font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                  {t(detailCopy.roleLabel)}
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink">{t(item.domainLabel)}</dd>
              </div>
              <div className="bg-sheet px-5 py-3.5">
                <dt className="font-mono text-[10.5px] tracking-[0.08em] text-muted uppercase">
                  {t(detailCopy.yearLabel)}
                </dt>
                <dd className="mt-1 font-mono text-sm font-medium text-ink">{item.year}</dd>
              </div>
            </dl>
          )}
        </header>

        <div className="mt-10">
          {currentImage ? (
            <div className="overflow-hidden rounded-xl border border-rule bg-sheet">
              <div
                className={`relative flex items-center justify-center ${
                  isMobileMedia ? 'bg-surface py-8' : 'bg-[#141413]'
                }`}
              >
                <img
                  src={currentImage.src}
                  alt={t(currentImage.alt)}
                  className={
                    isMobileMedia
                      ? 'max-h-[58vh] w-auto rounded-[22px] border-4 border-ink shadow-xl'
                      : 'max-h-[62vh] w-full object-contain'
                  }
                />

                {images.length > 1 ? (
                  <>
                    <button
                      type="button"
                      aria-label={t(uiCopy.modal.prev)}
                      onClick={() =>
                        setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
                      }
                      className="absolute top-1/2 left-3 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md border border-rule bg-sheet/95 text-ink shadow-sm transition-colors hover:bg-ink hover:text-paper"
                    >
                      <ChevronLeft size={17} />
                    </button>
                    <button
                      type="button"
                      aria-label={t(uiCopy.modal.next)}
                      onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                      className="absolute top-1/2 right-3 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-md border border-rule bg-sheet/95 text-ink shadow-sm transition-colors hover:bg-ink hover:text-paper"
                    >
                      <ChevronRight size={17} />
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule bg-paper px-4 py-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {images.map((view, idx) => {
                    const selected = idx === safeImageIdx
                    return (
                      <button
                        key={view.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                          selected
                            ? 'border-ink bg-ink text-paper'
                            : 'border-rule bg-sheet text-ink-soft hover:border-rule-strong hover:text-ink'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')} · {t(view.label)}
                      </button>
                    )
                  })}
                </div>
                {images.length > 1 ? (
                  <span className="font-mono text-[11px] text-muted">
                    {safeImageIdx + 1} / {images.length}
                  </span>
                ) : null}
              </div>
            </div>
          ) : item.presentation === 'architecture' ? (
            <div className="overflow-hidden rounded-xl border border-rule">
              <FathomDiagram />
            </div>
          ) : (
            <div className="overflow-hidden rounded-xl border border-rule">
              <ProjectCardVisual project={item} expanded />
            </div>
          )}
        </div>

        {item.kind === 'flagship' ? (
          <div className="mt-12 space-y-10">
            <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-8">
              <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                {t(uiCopy.modal.problem)}
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.75] text-ink-soft">
                {t(item.study.caseStudy.problem)}
              </p>
            </section>

            <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-8">
              <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                {t(detailCopy.highlightsTitle)}
              </h2>
              <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.7] text-ink-soft">
                {item.study.highlights.map((line) => (
                  <li key={line.en} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{t(line)}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-7">
                <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                  {t(uiCopy.modal.architecture)}
                </h2>
                <ul className="mt-4 space-y-3 text-[14px] leading-[1.68] text-ink-soft">
                  {item.study.caseStudy.architecture.map((line) => (
                    <li key={line.en} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
                      <span>{t(line)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-7">
                <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                  {t(uiCopy.modal.tradeoffs)}
                </h2>
                <ul className="mt-4 space-y-3 text-[14px] leading-[1.68] text-ink-soft">
                  {item.study.caseStudy.tradeoffs.map((line) => (
                    <li key={line.en} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ink" />
                      <span>{t(line)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <section className="rounded-xl border border-rule bg-sheet p-6">
                <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-ink uppercase">
                  {t(uiCopy.modal.verification)}
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.68] text-ink-soft">
                  {item.study.caseStudy.verification.map((line) => (
                    <li key={line.en} className="flex gap-2.5">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-status" />
                      <span>{t(line)}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-xl border border-rule bg-sheet p-6">
                <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                  {t(uiCopy.modal.nextStep)}
                </h2>
                <p className="mt-3.5 text-[14px] leading-[1.7] text-ink-soft">
                  {t(item.study.caseStudy.nextStep)}
                </p>
              </section>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-7">
              <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                {t(uiCopy.modal.problem)}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-ink-soft">
                {t(item.project.description)}
              </p>
            </section>

            <section className="rounded-xl border border-rule bg-sheet p-6 sm:p-7">
              <h2 className="font-mono text-[11.5px] tracking-[0.11em] text-accent uppercase">
                {t(uiCopy.modal.architecture)}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.75] text-ink-soft">
                {t(item.project.architectureNote)}
              </p>
            </section>
          </div>
        )}

        <section className="mt-10 rounded-xl border border-rule bg-sheet p-6">
          <h2 className="font-mono text-[11px] tracking-[0.1em] text-muted uppercase">
            {t(detailCopy.stackTitle)}
          </h2>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-rule bg-paper px-3 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <nav
          aria-label="Project pagination"
          className="mt-12 grid gap-4 border-t border-rule pt-8 sm:grid-cols-2"
        >
          <a
            href={`/projects/${prevProject.id}`}
            onClick={(event) => {
              event.preventDefault()
              setActiveIndex(0)
              navigate(`/projects/${prevProject.id}`)
            }}
            className="group rounded-xl border border-rule bg-sheet p-5 transition-colors hover:border-ink"
          >
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted uppercase">
              <ArrowLeft size={13} />
              <span>{t(detailCopy.prevProject)}</span>
            </p>
            <p className="mt-2 font-display text-lg font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
              {prevProject.title}
            </p>
          </a>

          <a
            href={`/projects/${nextProject.id}`}
            onClick={(event) => {
              event.preventDefault()
              setActiveIndex(0)
              navigate(`/projects/${nextProject.id}`)
            }}
            className="group rounded-xl border border-rule bg-sheet p-5 text-right transition-colors hover:border-ink"
          >
            <p className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted uppercase">
              <span>{t(detailCopy.nextProject)}</span>
              <ArrowRight size={13} />
            </p>
            <p className="mt-2 font-display text-lg font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
              {nextProject.title}
            </p>
          </a>
        </nav>
      </div>
    </article>
  )
}
