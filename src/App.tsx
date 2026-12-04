import { useEffect, useState } from 'react'
import { BlogPreview } from './components/BlogPreview'
import { Capabilities } from './components/Capabilities'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { FlagshipWork } from './components/FlagshipWork'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectGrid } from './components/ProjectGrid'
import { RoleTracks } from './components/RoleTracks'
import { getBlogPostBySlug } from './data/blog'
import { uiCopy } from './data/portfolio'
import { getProjectById } from './data/projectsIndex'
import { useLocale } from './lib/locale-context'
import { useRouter } from './lib/router-context'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'

export default function App() {
  const { pathname } = useRouter()
  const { t } = useLocale()
  const [contactTopic, setContactTopic] = useState<string>(uiCopy.contact.topics[0].id)

  const projectMatch = pathname.startsWith('/projects/')
    ? pathname.slice('/projects/'.length)
    : null
  const blogMatch = pathname.startsWith('/blog/') ? pathname.slice('/blog/'.length) : null

  useEffect(() => {
    if (projectMatch) {
      const project = getProjectById(projectMatch)
      document.title = project
        ? `${project.title} — Reha Demircan`
        : 'Projects — Reha Demircan'
      return
    }
    if (pathname === '/projects') {
      document.title = 'Projects — Reha Demircan'
      return
    }
    if (blogMatch) {
      const post = getBlogPostBySlug(blogMatch)
      document.title = post ? `${t(post.title)} — Reha Demircan` : 'Blog — Reha Demircan'
      return
    }
    if (pathname === '/blog') {
      document.title = 'Engineering Blog — Reha Demircan'
      return
    }
    document.title = 'Reha Demircan — Software Engineer'
  }, [pathname, projectMatch, blogMatch, t])

  return (
    <div className="min-h-svh bg-paper text-ink">
      <Navbar />
      <main id="main">
        {projectMatch ? (
          <ProjectDetailPage key={projectMatch} projectId={projectMatch} />
        ) : pathname === '/projects' ? (
          <ProjectsPage />
        ) : blogMatch ? (
          <BlogPostPage key={blogMatch} slug={blogMatch} />
        ) : pathname === '/blog' ? (
          <BlogPage />
        ) : (
          <>
            <Hero />
            <RoleTracks onSelectTopic={setContactTopic} />
            <FlagshipWork />
            <ProjectGrid />
            <BlogPreview />
            <Experience />
            <Capabilities />
            <Contact selectedTopic={contactTopic} onTopicChange={setContactTopic} />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
