import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from './App'
import { archiveProjects, flagshipCaseStudies, site } from './data/portfolio'
import { LocaleProvider } from './lib/i18n'
import { RouterProvider } from './lib/router'
import { ThemeProvider } from './lib/theme'

function renderPortfolio(initialPath = '/') {
  window.history.replaceState(null, '', initialPath)
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <RouterProvider>
          <App />
        </RouterProvider>
      </LocaleProvider>
    </ThemeProvider>,
  )
}

beforeEach(() => {
  window.scrollTo = vi.fn()
  document.documentElement.dataset.theme = 'light'
})

describe('Portfolio application', () => {
  it('renders hero identity, availability, and downloadable CV links', () => {
    renderPortfolio('/')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /software engineer building production-minded web, mobile & game products/i,
      }),
    ).toBeInTheDocument()

    const cvLinks = screen.getAllByRole('link', { name: /download cv \(pdf\)|resume/i })
    expect(cvLinks.length).toBeGreaterThanOrEqual(2)
    for (const link of cvLinks) {
      expect(link).toHaveAttribute('href', site.cvPath)
    }
  })

  it('displays role tracks across SWE, Mobile (iOS/Android), and Game Dev and wires contact topic selection', async () => {
    const user = userEvent.setup()
    Element.prototype.scrollIntoView = vi.fn()
    renderPortfolio('/')

    expect(screen.getByRole('heading', { name: 'Frontend & Software Dev' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Mobile App Developer' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Game Dev & Collaboration' })).toBeInTheDocument()

    expect(screen.getByText('ASP.NET MVC 5 / .NET')).toBeInTheDocument()
    expect(screen.getByText('Swift (iOS Development)')).toBeInTheDocument()
    expect(screen.getByText('Android Development')).toBeInTheDocument()
    expect(screen.getAllByText('C++').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('Java').length).toBeGreaterThanOrEqual(1)

    await user.click(screen.getByRole('button', { name: /collaborate on a project/i }))
    expect(
      screen.getByRole('button', { name: /game dev collaboration/i }),
    ).toHaveAttribute('aria-pressed', 'true')
  })

  it('toggles night dark mode cleanly and persists preference', async () => {
    const user = userEvent.setup()
    renderPortfolio('/')

    const toggle = screen.getByRole('button', { name: /switch to dark mode/i })
    expect(document.documentElement.dataset.theme).toBe('light')

    await user.click(toggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(window.localStorage.getItem('reha-portfolio-theme')).toBe('dark')
    expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument()
  })

  it('switches cleanly to Turkish with localized metrics, dates, diagram, and track labels', async () => {
    const user = userEvent.setup()
    renderPortfolio('/')

    await user.click(screen.getByRole('button', { name: /^tr$/i }))

    expect(document.documentElement.lang).toBe('tr')
    expect(screen.getByText('6 Ülke')).toBeInTheDocument()
    expect(screen.getByText('41 Rota')).toBeInTheDocument()
    expect(screen.getByText('60 Günlük')).toBeInTheDocument()
    expect(screen.getByText('Monorepo Mimarisi')).toBeInTheDocument()
    expect(screen.getByText('Ara 2024')).toBeInTheDocument()
    expect(screen.getAllByText('Kas 2025').length).toBeGreaterThan(0)
    expect(screen.getByText('Tem 2024')).toBeInTheDocument()

    expect(screen.queryByText('6 Countries')).not.toBeInTheDocument()
    expect(screen.queryByText('41 Routes')).not.toBeInTheDocument()
    expect(screen.queryByText('60-Day')).not.toBeInTheDocument()
    expect(screen.queryByText('Dec 2024')).not.toBeInTheDocument()
  })

  it('filters archive projects across Mobile, Game Dev, Frontend & Web, and Other Projects', async () => {
    const user = userEvent.setup()
    renderPortfolio('/')

    const tablist = screen.getByRole('tablist', {
      name: /filter projects by engineering track/i,
    })

    await user.click(within(tablist).getByRole('tab', { name: /^mobile/i }))
    expect(screen.getByRole('heading', { name: 'Coffee Hawai' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Financial CRM' })).not.toBeInTheDocument()
    expect(screen.getByAltText(/coffee hawai mobile home screen/i)).toHaveAttribute(
      'src',
      '/projects/coffee-hawai.png',
    )

    await user.click(within(tablist).getByRole('tab', { name: /game dev/i }))
    expect(screen.getByRole('heading', { name: 'B.L.I.T.' })).toBeInTheDocument()
    expect(screen.getAllByText('In Works').length).toBeGreaterThanOrEqual(1)
    expect(screen.getByRole('heading', { name: 'THE LAST LAMB' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'ECHOES OF THE WOOD' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Match Blast' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Screw Layer Game' })).toBeInTheDocument()
    expect(screen.getByAltText(/match blast mobile puzzle grid/i)).toHaveAttribute(
      'src',
      '/projects/match-blast.png',
    )

    await user.click(within(tablist).getByRole('tab', { name: /frontend & web/i }))
    expect(screen.getByRole('heading', { name: 'Legendary Gears' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'TaskFlow' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Simple Weather App' })).toBeInTheDocument()
    expect(screen.getAllByText('Internship · Software Persona')).toHaveLength(2)

    await user.click(within(tablist).getByRole('tab', { name: /other projects/i }))
    expect(screen.getByRole('heading', { name: 'Face Tracker with AI' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Stock Checker with Python' })).toBeInTheDocument()
  })

  it('navigates to dedicated project pages for both flagship and archive projects', async () => {
    const user = userEvent.setup()
    renderPortfolio('/')

    const studyLinks = screen.getAllByRole('link', { name: /full case study/i })
    await user.click(studyLinks[0])

    expect(window.location.pathname).toBe('/projects/forge-supplements')
    expect(
      screen.getByRole('heading', { level: 1, name: 'FORGE Supplements' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/next production step/i)).toBeInTheDocument()

    // Navigate back to all projects index and open Fathom Operations System
    await user.click(screen.getByRole('link', { name: /back to projects/i }))
    expect(window.location.pathname).toBe('/projects')
    expect(
      screen.getByRole('heading', { level: 1, name: /projects & case studies/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /^fathom operations system$/i }))
    expect(window.location.pathname).toBe('/projects/fathom-ops')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Fathom Operations System' }),
    ).toBeInTheDocument()
    expect(screen.getByText(/monorepo topology/i)).toBeInTheDocument()
  })

  it('navigates to Engineering Blog, filters topics, and opens MVC 5 & REST API article', async () => {
    const user = userEvent.setup()
    renderPortfolio('/')

    const nav = screen.getByRole('navigation', { name: /primary navigation/i })
    await user.click(within(nav).getByRole('link', { name: /^blog$/i }))

    expect(window.location.pathname).toBe('/blog')
    expect(
      screen.getByRole('heading', { level: 1, name: /engineering blog/i }),
    ).toBeInTheDocument()

    const filterTabs = screen.getByRole('tablist', { name: /filter articles by topic/i })
    await user.click(within(filterTabs).getByRole('tab', { name: /backend/i }))

    const mvcLink = screen.getByRole('link', { name: /asp\.net mvc 5 & rest api architecture/i })
    await user.click(mvcLink)

    expect(window.location.pathname).toBe('/blog/aspnet-mvc5-to-rest-api')
    expect(
      screen.getByRole('heading', { level: 1, name: /asp\.net mvc 5 & rest api architecture/i }),
    ).toBeInTheDocument()
    expect(screen.getByText(/OrdersApiController\.cs/i)).toBeInTheDocument()
  })

  it('submits contact form directly when /api/contact succeeds', async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 })
    vi.stubGlobal('fetch', fetchMock)

    try {
      renderPortfolio('/')

      await user.type(screen.getByLabelText(/your name/i), 'Alex Recruiter')
      await user.type(screen.getByLabelText(/work email/i), 'alex@company.com')
      await user.type(screen.getByLabelText(/^message$/i), 'Would love to schedule an intro call.')
      await user.click(screen.getByRole('button', { name: /send message/i }))

      expect(fetchMock).toHaveBeenCalledTimes(1)
      expect(await screen.findByText(/message delivered/i)).toBeInTheDocument()
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('references only existing static assets under public/', () => {
    const publicDir = resolve(process.cwd(), 'public')
    const assetPaths = [
      site.cvPath,
      site.portraitPath,
      '/og-card.png',
      '/favicon.svg',
      ...flagshipCaseStudies.flatMap((study) => study.views.map((view) => view.src)),
      ...archiveProjects.flatMap((project) => project.images.map((img) => img.src)),
    ]

    for (const relPath of assetPaths) {
      const filePath = resolve(publicDir, relPath.replace(/^\//, ''))
      expect(existsSync(filePath), `Missing public asset: ${relPath}`).toBe(true)
    }
  })
})
