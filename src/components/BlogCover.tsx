import type { BlogPost } from '../data/blog'
import { useLocale } from '../lib/locale-context'

const accentStyles: Record<
  BlogPost['cover']['accent'],
  { glow: string; badge: string; bar: string }
> = {
  terracotta: {
    glow: 'from-[#b83b1a]/25 via-transparent to-transparent',
    badge: 'text-[#f08b6e]',
    bar: 'bg-[#e56b48]',
  },
  emerald: {
    glow: 'from-[#1c7c48]/28 via-transparent to-transparent',
    badge: 'text-[#5cd694]',
    bar: 'bg-[#34c77b]',
  },
  amber: {
    glow: 'from-[#c77d1a]/26 via-transparent to-transparent',
    badge: 'text-[#f3b661]',
    bar: 'bg-[#e6a23c]',
  },
  slate: {
    glow: 'from-[#4f6d9a]/28 via-transparent to-transparent',
    badge: 'text-[#8fb2e6]',
    bar: 'bg-[#6d94cf]',
  },
}

export function BlogCover({
  post,
  compact = false,
}: {
  post: BlogPost
  compact?: boolean
}) {
  const { t } = useLocale()
  const style = accentStyles[post.cover.accent]

  return (
    <div
      className={`relative overflow-hidden bg-[#141413] text-[#f3f0e8] ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-9'
      }`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-radial-[at_92%_14%] ${style.glow}`}
      />

      <div
        className={`relative grid items-center gap-5 ${
          compact ? 'grid-cols-1' : 'lg:grid-cols-[1.1fr_0.9fr] lg:gap-8'
        }`}
      >
        <div>
          <p
            className={`font-mono text-[10.5px] font-medium tracking-[0.12em] uppercase ${style.badge}`}
          >
            {post.cover.eyebrow}
          </p>
          <p
            className={`mt-2.5 font-display leading-[1.14] font-bold tracking-[-0.025em] text-[#f6f4ef] ${
              compact ? 'text-[20px] sm:text-[22px]' : 'text-3xl sm:text-[34px]'
            }`}
          >
            {t(post.cover.headline)}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-white/65 sm:text-[13px]">
            {t(post.cover.subline)}
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-white/12 bg-black/45">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-white/30" />
              <span className="size-1.5 rounded-full bg-white/30" />
              <span className="size-1.5 rounded-full bg-white/30" />
            </div>
            <span className={`h-1 w-8 rounded-full ${style.bar}`} aria-hidden="true" />
          </div>
          <pre
            className={`overflow-x-auto px-3.5 py-3 font-mono leading-[1.55] text-white/80 ${
              compact ? 'text-[10.5px]' : 'text-[11.5px]'
            }`}
          >
            <code>{post.cover.codePreview.slice(0, compact ? 4 : 7).join('\n')}</code>
          </pre>
        </div>
      </div>
    </div>
  )
}
