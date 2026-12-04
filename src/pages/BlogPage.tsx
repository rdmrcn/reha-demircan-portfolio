import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import {
  blogCategoryLabels,
  blogCopy,
  blogPosts,
  type BlogCategory,
  type BlogFilter,
} from '../data/blog'
import { site } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { BlogCover } from '../components/BlogCover'

const categories: BlogCategory[] = ['backend', 'api', 'frontend', 'database']

export function BlogPage() {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const [filter, setFilter] = useState<BlogFilter>('all')

  const counts = useMemo(
    () => ({
      all: blogPosts.length,
      backend: blogPosts.filter((p) => p.category === 'backend').length,
      api: blogPosts.filter((p) => p.category === 'api').length,
      frontend: blogPosts.filter((p) => p.category === 'frontend').length,
      database: blogPosts.filter((p) => p.category === 'database').length,
    }),
    [],
  )

  const visiblePosts = useMemo(
    () => (filter === 'all' ? blogPosts : blogPosts.filter((post) => post.category === filter)),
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
          <span>{t({ en: 'Back to Home', tr: 'Ana sayfaya dön' })}</span>
        </a>

        <div className="mt-6 flex flex-col gap-6 border-b border-rule pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-accent uppercase">
              {t(blogCopy.eyebrow)}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.035em] text-ink sm:text-[46px]">
              {t(blogCopy.pageTitle)}
            </h1>
            <p className="mt-3.5 text-[15.5px] leading-relaxed text-ink-soft">
              {t(blogCopy.pageSubtitle)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t(blogCopy.filterAria)}
            className="inline-flex flex-wrap gap-1.5 rounded-lg border border-rule bg-sheet p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-ink text-paper'
                  : 'text-ink-soft hover:bg-surface hover:text-ink'
              }`}
            >
              <span>{t(blogCopy.allCategories)}</span>
              <span
                className={`font-mono text-[10.5px] ${
                  filter === 'all' ? 'text-paper/75' : 'text-muted'
                }`}
              >
                {counts.all}
              </span>
            </button>

            {categories.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-ink text-paper'
                      : 'text-ink-soft hover:bg-surface hover:text-ink'
                  }`}
                >
                  <span>{t(blogCategoryLabels[cat])}</span>
                  <span
                    className={`font-mono text-[10.5px] ${
                      active ? 'text-paper/75' : 'text-muted'
                    }`}
                  >
                    {counts[cat]}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {visiblePosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-xl border border-rule bg-sheet transition-colors hover:border-rule-strong"
            >
              <a
                href={`/blog/${post.slug}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/blog/${post.slug}`)
                }}
                className="block border-b border-rule"
              >
                <BlogCover post={post} compact />
              </a>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
                  <span className="rounded border border-accent/25 bg-accent-soft px-2 py-0.5 text-[10.5px] font-medium text-accent">
                    {t(blogCategoryLabels[post.category])}
                  </span>
                  <span>
                    {t(post.date)} · {t(post.readTime)}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-xl leading-[1.25] font-semibold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/blog/${post.slug}`)
                    }}
                  >
                    {t(post.title)}
                  </a>
                </h2>

                <p className="mt-2.5 text-[14px] leading-[1.68] text-ink-soft">
                  {t(post.excerpt)}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-rule bg-paper px-2 py-0.5 font-mono text-[10.5px] text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-rule/80 pt-4 text-xs">
                  <span className="font-medium text-muted">{site.name}</span>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/blog/${post.slug}`)
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <span>{t(blogCopy.readArticle)}</span>
                    <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
