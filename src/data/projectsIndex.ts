import {
  archiveProjects,
  flagshipCaseStudies,
  type FlagshipCaseStudy,
  type ProjectCategory,
  type ProjectItem,
  type ProjectScreenshot,
} from './portfolio'
import type { LocalizedText } from '../lib/locale-context'

export type UnifiedProject =
  | {
      id: string
      kind: 'flagship'
      title: string
      year: string
      category: ProjectCategory
      presentation: 'browser'
      domainLabel: LocalizedText
      originBadge?: LocalizedText
      statusPulse?: LocalizedText
      cardMeta?: ProjectItem['cardMeta']
      subtitle: LocalizedText
      problem: LocalizedText
      solution: LocalizedText
      stack: string[]
      github?: string
      liveDemo: string
      liveLabel?: LocalizedText
      images: ProjectScreenshot[]
      study: FlagshipCaseStudy
    }
  | {
      id: string
      kind: 'archive'
      title: string
      year: string
      category: ProjectCategory
      presentation: ProjectItem['presentation']
      domainLabel: LocalizedText
      originBadge?: LocalizedText
      statusPulse?: LocalizedText
      cardMeta?: ProjectItem['cardMeta']
      subtitle: LocalizedText
      problem: LocalizedText
      solution: LocalizedText
      stack: string[]
      github?: string
      liveDemo?: string
      liveLabel?: LocalizedText
      images: ProjectScreenshot[]
      project: ProjectItem
    }

export const allProjects: UnifiedProject[] = [
  ...flagshipCaseStudies.map((study): UnifiedProject => ({
    id: study.id,
    kind: 'flagship',
    title: study.title,
    year: study.year,
    category: study.category,
    presentation: 'browser',
    domainLabel: study.domainLabel,
    originBadge: { en: `Flagship ${study.index}`, tr: `Öne Çıkan ${study.index}` },
    subtitle: study.subtitle,
    problem: study.caseStudy.problem,
    solution: study.summary,
    stack: study.stack,
    github: study.github,
    liveDemo: study.liveDemo,
    images: study.views,
    study,
  })),
  ...archiveProjects.map((project): UnifiedProject => ({
    id: project.id,
    kind: 'archive',
    title: project.title,
    year: project.year,
    category: project.category,
    presentation: project.presentation,
    domainLabel: project.originBadge ?? { en: 'Engineering Project', tr: 'Mühendislik Projesi' },
    originBadge: project.originBadge,
    statusPulse: project.statusPulse,
    cardMeta: project.cardMeta,
    subtitle: project.tagline,
    problem: project.description,
    solution: project.architectureNote,
    stack: project.stack,
    github: project.github,
    liveDemo: project.liveDemo,
    liveLabel: project.liveLabel,
    images: project.images,
    project,
  })),
]

export function getProjectById(id: string): UnifiedProject | undefined {
  return allProjects.find((item) => item.id === id)
}
