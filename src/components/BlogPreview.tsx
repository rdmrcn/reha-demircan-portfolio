import { ArrowRight } from 'lucide-react'
import { blogCategoryLabels, blogCopy, blogPosts } from '../data/blog'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { BlogCover } from './BlogCover'

export function BlogPreview() {
  const { t } = useLocale()
  const { navigate } = useRouter()
  const featuredPosts = blogPosts.slice(0, 3)

  return (
    <section id="blog" className="scroll-mt-20 border-b border-rule px-5 py-20 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] tracking-[0.12em] text-accent uppercase">
              {t(blogCopy.homeEyebrow)}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-[36px] sm:leading-[1.12]">
              {t(blogCopy.homeTitle)}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              {t(blogCopy.homeDescription)}
            </p>
          </div>

          <a
            href="/blog"
            onClick={(event) => {
              event.preventDefault()
              navigate('/blog')
            }}
            className="inline-flex w-fit items-center gap-2 rounded-md border border-rule-strong bg-sheet px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            <span>{t(blogCopy.viewAllPosts)}</span>
            <ArrowRight size={15} />
          </a>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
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

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.06em] text-muted uppercase">
                  <span className="text-accent">{t(blogCategoryLabels[post.category])}</span>
                  <span>
                    {t(post.date)} · {t(post.readTime)}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[19px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-accent">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/blog/${post.slug}`)
                    }}
                  >
                    {t(post.title)}
                  </a>
                </h3>

                <p className="mt-2.5 text-[13.5px] leading-[1.62] text-ink-soft">
                  {t(post.excerpt)}
                </p>

                <div className="mt-auto pt-5">
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(event) => {
                      event.preventDefault()
                      navigate(`/blog/${post.slug}`)
                    }}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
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
