import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { site, uiCopy } from '../data/portfolio'
import { useLocale } from '../lib/locale-context'
import { useRouter } from '../lib/router-context'
import { useTheme } from '../lib/theme-context'

export function Navbar() {
  const { locale, setLocale, t } = useLocale()
  const { theme, toggleTheme } = useTheme()
  const { pathname, navigate } = useRouter()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const navItems = [
    { to: '/', hash: undefined, label: t(uiCopy.nav.home), active: pathname === '/' },
    {
      to: '/projects',
      hash: undefined,
      label: t(uiCopy.nav.work),
      active: pathname.startsWith('/projects'),
    },
    {
      to: '/blog',
      hash: undefined,
      label: t(uiCopy.nav.blog),
      active: pathname.startsWith('/blog'),
    },
    { to: '/', hash: 'experience', label: t(uiCopy.nav.experience), active: false },
    { to: '/', hash: 'contact', label: t(uiCopy.nav.contact), active: false },
  ]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function handleNavClick(to: string, hash?: string) {
    setOpen(false)
    navigate(to, hash ? { hash } : undefined)
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
      >
        {t(uiCopy.skipToContent)}
      </a>

      <header
        className={`sticky top-0 z-50 transition-colors duration-200 ${
          scrolled || open
            ? 'border-b border-rule bg-paper/92 backdrop-blur-md'
            : 'border-b border-transparent bg-paper/80 backdrop-blur-sm'
        }`}
      >
        <nav
          aria-label={t(uiCopy.nav.primaryAria)}
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        >
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault()
              handleNavClick('/')
            }}
            className="flex items-baseline gap-2.5 text-ink transition-opacity hover:opacity-80"
          >
            <span className="font-display text-[17px] font-bold tracking-[-0.025em]">
              {site.name}
            </span>
            <span className="hidden font-mono text-[11px] tracking-[0.08em] text-muted uppercase lg:inline">
              / SWE
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => {
              const href = item.hash ? `/#${item.hash}` : item.to
              return (
                <a
                  key={href}
                  href={href}
                  aria-current={item.active ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    handleNavClick(item.to, item.hash)
                  }}
                  className={`text-[13.5px] font-medium transition-colors ${
                    item.active
                      ? 'text-accent underline decoration-accent/50 underline-offset-8'
                      : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label={t(uiCopy.nav.languageAria)}
              className="inline-flex items-center rounded-md border border-rule bg-sheet p-0.5 font-mono text-[11px]"
            >
              {(['en', 'tr'] as const).map((code) => {
                const active = locale === code
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setLocale(code)}
                    className={`rounded-[4px] px-2 py-1 font-medium uppercase transition-colors ${
                      active
                        ? 'bg-ink text-paper'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    {code}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={
                theme === 'dark' ? t(uiCopy.nav.switchToLight) : t(uiCopy.nav.switchToDark)
              }
              title={
                theme === 'dark' ? t(uiCopy.nav.switchToLight) : t(uiCopy.nav.switchToDark)
              }
              className="inline-flex size-8 items-center justify-center rounded-md border border-rule bg-sheet text-ink-soft transition-colors hover:border-ink hover:text-ink"
            >
              {theme === 'dark' ? <Sun size={15} strokeWidth={1.8} /> : <Moon size={15} strokeWidth={1.8} />}
            </button>

            <a
              href={site.cvPath}
              target="_blank"
              rel="noreferrer"
              className="hidden min-w-[92px] items-center justify-center gap-1 rounded-md border border-rule bg-sheet px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-ink sm:inline-flex"
            >
              {t(uiCopy.nav.cv)}
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </a>

            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-md border border-rule bg-sheet text-ink transition-colors hover:border-ink md:hidden"
              aria-label={open ? t(uiCopy.nav.closeMenu) : t(uiCopy.nav.openMenu)}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {open ? (
          <div className="border-t border-rule bg-paper md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-5 py-4">
              {navItems.map((item) => {
                const href = item.hash ? `/#${item.hash}` : item.to
                return (
                  <a
                    key={href}
                    href={href}
                    onClick={(event) => {
                      event.preventDefault()
                      handleNavClick(item.to, item.hash)
                    }}
                    className={`border-b border-rule/70 py-3.5 text-base font-medium last:border-b-0 ${
                      item.active ? 'text-accent' : 'text-ink'
                    }`}
                  >
                    {item.label}
                  </a>
                )
              })}
              <a
                href={site.cvPath}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-md bg-ink px-4 py-2.5 text-sm font-medium text-paper"
              >
                {t(uiCopy.hero.ctaCv)}
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        ) : null}
      </header>
    </>
  )
}
