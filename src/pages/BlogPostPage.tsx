import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react'
import {
  blogCategoryLabels,
  blogCopy,
  blogPosts,
  getBlogPostBySlug,
  type BlogCodeBlock,
} from '../data/blog'
import { site } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { BlogCover } from '../components/BlogCover'

function CodeBlock({ block }: { block: BlogCodeBlock }) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(block.snippet)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  }

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-rule bg-[#141413] text-[#f3f0e8]">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#1c1b19] px-4 py-2 font-mono text-[11px] text-white/65">
        <span>{block.filename ?? block.lang}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded border border-white/15 px-2 py-0.5 text-[10.5px] text-white/80 transition-colors hover:border-white/40 hover:text-white"
        >
          {copied ? <Check size={12} className="text-[#52c480]" /> : <Copy size={12} />}
          <span>{copied ? t(blogCopy.copiedCode) : t(blogCopy.copyCode)}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.68] text-white/90">
        <code>{block.snippet}</code>
      </pre>
    </div>
  )
}

export function BlogPostPage({ slug }: { slug: string }) {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return (
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-3xl font-bold text-ink">
            {t({ en: 'Article not found', tr: 'Yazı bulunamadı' })}
          </h1>
          <a
            href="/blog"
            onClick={(event) => {
              event.preventDefault()
              navigate('/blog')
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-paper"
          >
            <ArrowLeft size={14} />
            <span>{t(blogCopy.backToBlog)}</span>
          </a>
        </div>
      </section>
    )
  }

  const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2)

  return (
    <article className="px-5 pt-10 pb-24 sm:px-8 sm:pt-14">
      <div className="mx-auto max-w-3xl">
        <a
          href="/blog"
          onClick={(event) => {
            event.preventDefault()
            navigate('/blog')
          }}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} />
          <span>{t(blogCopy.backToBlog)}</span>
        </a>

        <header className="mt-7">
          <span className="inline-flex rounded border border-accent/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
            {t(blogCategoryLabels[post.category])}
          </span>

          <h1 className="mt-4 font-display text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-ink sm:text-[40px]">
            {t(post.title)}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
            <span className="font-medium text-ink">{site.name}</span>
            <span aria-hidden="true">·</span>
            <span>{t(post.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{t(post.readTime)}</span>
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-rule">
            <BlogCover post={post} />
          </div>
        </header>

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading.en}>
              <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink sm:text-[23px]">
                {t(section.heading)}
              </h2>
              <div className="mt-3.5 space-y-4 text-[15.5px] leading-[1.8] text-ink-soft">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.en}>{t(paragraph)}</p>
                ))}
              </div>
              {section.code ? <CodeBlock block={section.code} /> : null}
            </section>
          ))}
        </div>

        <aside className="mt-12 rounded-xl border border-rule bg-sheet p-6">
          <h2 className="font-mono text-[11px] tracking-[0.11em] text-accent uppercase">
            {t(blogCopy.takeawaysTitle)}
          </h2>
          <ul className="mt-3.5 space-y-2.5 text-[14px] leading-[1.68] text-ink-soft">
            {post.takeaways.map((point) => (
              <li key={point.en} className="flex gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-status" />
                <span>{t(point)}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-rule bg-sheet px-2.5 py-1 font-mono text-[11px] text-ink-soft"
            >
              {tag}
            </span>
          ))}
        </div>

        <section className="mt-14 border-t border-rule pt-10">
          <h2 className="font-mono text-[11px] tracking-[0.11em] text-muted uppercase">
            {t(blogCopy.moreArticles)}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <a
                key={item.slug}
                href={`/blog/${item.slug}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`/blog/${item.slug}`)
                }}
                className="group rounded-xl border border-rule bg-sheet p-5 transition-colors hover:border-ink"
              >
                <p className="font-mono text-[10.5px] text-accent uppercase">
                  {t(blogCategoryLabels[item.category])} · {t(item.readTime)}
                </p>
                <p className="mt-2 font-display text-lg leading-snug font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
                  {t(item.title)}
                </p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-muted group-hover:text-ink">
                  <span>{t(blogCopy.readArticle)}</span>
                  <ArrowRight size={12} />
                </p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  )
}
