import type { LocalizedText } from '../lib/locale-context'

export type ProjectCategory = 'frontend' | 'fullstack' | 'mobile' | 'gamedev' | 'other'
export type ProjectFilter = 'all' | ProjectCategory

export type ProjectScreenshot = {
  src: string
  label: LocalizedText
  alt: LocalizedText
}

export type FlagshipCaseStudy = {
  id: string
  index: string
  year: string
  category: ProjectCategory
  domainLabel: LocalizedText
  title: string
  subtitle: LocalizedText
  role: LocalizedText
  summary: LocalizedText
  liveDemo: string
  github: string
  stack: string[]
  metrics: {
    value: LocalizedText
    label: LocalizedText
  }[]
  highlights: LocalizedText[]
  views: ProjectScreenshot[]
  caseStudy: {
    problem: LocalizedText
    architecture: LocalizedText[]
    tradeoffs: LocalizedText[]
    verification: LocalizedText[]
    nextStep: LocalizedText
  }
}

export type ProjectItem = {
  id: string
  title: string
  year: string
  category: ProjectCategory
  presentation:
    | 'browser'
    | 'mobile'
    | 'desktop'
    | 'architecture'
    | 'game-card'
    | 'wip-card'
    | 'code-card'
  originBadge?: LocalizedText
  statusPulse?: LocalizedText
  cardMeta?: {
    eyebrow: LocalizedText
    subtitle: LocalizedText
    accent: 'terracotta' | 'emerald' | 'amber' | 'slate'
    snippet?: string[]
  }
  tagline: LocalizedText
  description: LocalizedText
  architectureNote: LocalizedText
  stack: string[]
  github?: string
  liveDemo?: string
  liveLabel?: LocalizedText
  images: ProjectScreenshot[]
}

export type ExperienceEntry = {
  id: string
  organization: string
  role: LocalizedText
  period: LocalizedText
  duration: LocalizedText
  location: LocalizedText
  summary: LocalizedText
  highlights: LocalizedText[]
  stack: string[]
}

export type CapabilityGroup = {
  id: string
  index: string
  title: LocalizedText
  summary: LocalizedText
  core: string[]
  working: string[]
}

export const categoryLabels: Record<ProjectCategory, LocalizedText> = {
  frontend: { en: 'Frontend & Web', tr: 'Frontend & Web' },
  fullstack: { en: 'Full-Stack & SQL', tr: 'Full-Stack & SQL' },
  mobile: { en: 'Mobile', tr: 'Mobil' },
  gamedev: { en: 'Game Dev', tr: 'Oyun Projeleri' },
  other: { en: 'Other Projects', tr: 'Diğer Projeler' },
}

export const site = {
  name: 'Reha Demircan',
  email: 'rdemircan2006@gmail.com',
  github: 'https://github.com/rdmrcn',
  linkedin: 'https://www.linkedin.com/in/reha-demircan-9656961b9/',
  cvPath: '/Reha-Demircan-CV.pdf',
  portraitPath: '/reha-demircan.jpg',
  location: {
    en: 'Istanbul, Türkiye (UTC+3)',
    tr: 'İstanbul, Türkiye (UTC+3)',
  },
  availability: {
    en: 'Open to Frontend / Software Dev, Mobile (iOS & Android) & Game Dev Collaboration · Hybrid / Remote',
    tr: 'Frontend / Yazılım Geliştirme, Mobil (iOS & Android) ve Oyun Geliştirme İş Birliklerine Açık · Hibrit / Uzaktan',
  },
  availabilityMeta: {
    en: 'Graduating 2027 · Hybrid (Istanbul) & International Remote (UTC+3)',
    tr: '2027 Mezunu · Hibrit (İstanbul) ve Yurt Dışı Uzaktan (UTC+3)',
  },
  heroTitleStart: {
    en: 'Software engineer building',
    tr: 'Üretim kalitesinde web, mobil ve oyun ürünleri geliştiren',
  },
  heroTitleEmphasis: {
    en: 'production-minded',
    tr: 'yazılım mühendisi.',
  },
  heroTitleEnd: {
    en: 'web, mobile & game products.',
    tr: '',
  },
  heroSummary: {
    en: 'Final-year Software Engineering student at Istinye University with industry internships at Software Persona and TNC Group. I build across the full stack—from React/TypeScript web apps and C# / ASP.NET MVC 5 + SQL Server backends to iOS (Swift), Android (Java / Flutter), and Unity (C# / C++) game projects.',
    tr: 'İstinye Üniversitesi Yazılım Mühendisliği son sınıf öğrencisiyim; Software Persona ve TNC Group bünyesinde sektör stajlarımı tamamladım. React/TypeScript web uygulamaları, C# / ASP.NET MVC 5 ve SQL Server backend sistemleri, iOS (Swift) & Android (Java / Flutter) mobil uygulamalar ve Unity (C# / C++) oyun projeleri geliştiriyorum.',
  },
  portraitCaption: {
    en: 'B.Sc. Software Engineering ’27',
    tr: 'Yazılım Mühendisliği Lisans ’27',
  },
  proofAnchors: [
    {
      label: { en: 'Target Roles', tr: 'Hedef Roller' },
      value: { en: 'Frontend / SWE · Mobile · Game Dev', tr: 'Frontend / SWE · Mobil · Oyun' },
    },
    {
      label: { en: 'Work Model', tr: 'Çalışma Modeli' },
      value: { en: 'Hybrid (Istanbul) · Remote', tr: 'Hibrit (İstanbul) · Uzaktan' },
    },
    {
      label: { en: 'Core Languages', tr: 'Temel Diller' },
      value: { en: 'TS · C# · C++ · Java · Swift · SQL', tr: 'TS · C# · C++ · Java · Swift · SQL' },
    },
    {
      label: { en: 'Working Languages', tr: 'Konuşulan Diller' },
      value: { en: 'EN · RU · TR · DE', tr: 'EN · RU · TR · DE' },
    },
  ],
  roleTracks: [
    {
      id: 'role',
      index: '01',
      title: { en: 'Frontend & Software Dev', tr: 'Frontend ve Yazılım Geliştirme' },
      summary: {
        en: 'Production React 19 / Next.js interfaces backed by C#, ASP.NET MVC 5, REST APIs, and normalized SQL Server schemas.',
        tr: 'C#, ASP.NET MVC 5, REST API ve normalize SQL Server veri tabanlarıyla desteklenen üretim kalitesinde React 19 / Next.js arayüzleri.',
      },
      stack: ['React', 'TypeScript', 'C#', 'ASP.NET MVC 5', 'SQL Server'],
      cta: { en: 'Inquire for SWE role', tr: 'Yazılım rolü için ulaş' },
    },
    {
      id: 'mobile',
      index: '02',
      title: { en: 'Mobile App Developer', tr: 'Mobil Uygulama Geliştirici' },
      summary: {
        en: 'Cross-platform and native mobile engineering across iOS (Swift), Android (Java), and Flutter/Dart with responsive UX and REST APIs.',
        tr: 'iOS (Swift), Android (Java) ve Flutter/Dart tarafında çapraz platform ve native mobil uygulama mimarisi, akıcı UX ve REST API entegrasyonu.',
      },
      stack: ['Swift (iOS)', 'Android / Java', 'Flutter', 'Dart', 'REST API'],
      cta: { en: 'Inquire for Mobile role', tr: 'Mobil rolü için ulaş' },
    },
    {
      id: 'game',
      index: '03',
      title: { en: 'Game Dev & Collaboration', tr: 'Oyun Geliştirme ve İş Birliği' },
      summary: {
        en: 'Gameplay mechanics, grid/physics systems, and studio technical prototypes using Unity (C#) and C++—open to hybrid teams and project collaborations.',
        tr: 'Unity (C#) ve C++ ile oynanış mekanikleri, grid/fizik sistemleri ve stüdyo prototipleri; hibrit ekipler ve proje iş birliklerine açık.',
      },
      stack: ['Unity', 'C#', 'C++', 'Mobile Games', 'Algorithms'],
      cta: { en: 'Collaborate on a project', tr: 'Proje iş birliği başlat' },
    },
  ],
} as const

export const uiCopy = {
  skipToContent: { en: 'Skip to content', tr: 'İçeriğe geç' },
  nav: {
    home: { en: 'Home', tr: 'Ana Sayfa' },
    work: { en: 'Projects', tr: 'Projeler' },
    blog: { en: 'Blog', tr: 'Blog' },
    experience: { en: 'Experience', tr: 'Deneyim' },
    stack: { en: 'Capabilities', tr: 'Yetkinlikler' },
    contact: { en: 'Contact', tr: 'İletişim' },
    cv: { en: 'Resume', tr: 'CV' },
    primaryAria: { en: 'Primary navigation', tr: 'Ana gezinme' },
    languageAria: { en: 'Language', tr: 'Dil seçimi' },
    switchToDark: { en: 'Switch to dark mode', tr: 'Karanlık moda geç' },
    switchToLight: { en: 'Switch to light mode', tr: 'Aydınlık moda geç' },
    openMenu: { en: 'Open navigation menu', tr: 'Menüyü aç' },
    closeMenu: { en: 'Close navigation menu', tr: 'Menüyü kapat' },
  },
  hero: {
    ctaWork: { en: 'Explore case studies', tr: 'Öne çıkan projeleri incele' },
    ctaCv: { en: 'Download CV (PDF)', tr: 'CV İndir (PDF)' },
    copyEmail: { en: 'Copy email', tr: 'E-postayı kopyala' },
    copied: { en: 'Copied to clipboard', tr: 'Panoya kopyalandı' },
    portraitAlt: {
      en: 'Portrait of Reha Demircan, Software Engineer',
      tr: 'Yazılım Mühendisi Reha Demircan portre fotoğrafı',
    },
  },
  flagship: {
    eyebrow: { en: '01 · Flagship Case Studies', tr: '01 · Öne Çıkan Vaka Çalışmaları' },
    title: {
      en: 'End-to-end systems built to production standards.',
      tr: 'Üretim standartlarında kurgulanan uçtan uca sistemler.',
    },
    description: {
      en: 'Both applications are deployed live and built from scratch with strict TypeScript, domain-level validation, bilingual UX, and automated unit and end-to-end tests.',
      tr: 'Her iki uygulama da canlı ortamda yayınlanmakta olup strict TypeScript, domain doğrulama katmanları, çift dilli deneyim ve otomatik birim/E2E test kapsamıyla sıfırdan geliştirildi.',
    },
    liveDemo: { en: 'Live site', tr: 'Canlı site' },
    sourceCode: { en: 'Source code', tr: 'Kaynak kod' },
    architectureNotes: { en: 'Full case study', tr: 'Detay sayfası' },
    viewAllProjects: { en: 'All projects', tr: 'Tüm projeler' },
    inspectScreen: { en: 'Open case study', tr: 'Detay sayfasını aç' },
    screensAria: { en: 'screens', tr: 'ekran görüntüleri' },
  },
  archive: {
    eyebrow: { en: '02 · Selected Engineering Work', tr: '02 · Seçili Mühendislik Çalışmaları' },
    title: {
      en: 'Full-stack, mobile, and database engineering.',
      tr: 'Full-stack, mobil ve veri tabanı projeleri.',
    },
    description: {
      en: 'Systems across React, Node/Express, SQL Server, Flutter, C#/.NET, Unity games, and Python automation. Select any card to open its dedicated project page.',
      tr: 'React, Node/Express, SQL Server, Flutter, C#/.NET, Unity oyunları ve Python projeleri. Detay sayfasını açmak için herhangi bir karta tıklayabilirsiniz.',
    },
    filterAria: {
      en: 'Filter projects by engineering track',
      tr: 'Projeleri mühendislik alanına göre filtrele',
    },
    filters: [
      { id: 'all' as ProjectFilter, label: { en: 'All work', tr: 'Tümü' } },
      { id: 'frontend' as ProjectFilter, label: { en: 'Frontend & Web', tr: 'Frontend & Web' } },
      { id: 'fullstack' as ProjectFilter, label: { en: 'Full-Stack & SQL', tr: 'Full-Stack & SQL' } },
      { id: 'mobile' as ProjectFilter, label: { en: 'Mobile', tr: 'Mobil' } },
      { id: 'gamedev' as ProjectFilter, label: { en: 'Game Dev', tr: 'Oyun Projeleri' } },
      { id: 'other' as ProjectFilter, label: { en: 'Other Projects', tr: 'Diğer Projeler' } },
    ],
    details: { en: 'Details', tr: 'Detaylar' },
    liveBadge: { en: 'Live', tr: 'Canlı' },
    blueprintBadge: { en: 'System Architecture', tr: 'Sistem Mimarisi' },
    fathomDiagram: {
      headerLeft: { en: 'Monorepo Topology', tr: 'Monorepo Mimarisi' },
      headerRight: { en: 'SQL Server 2022 · Express 5', tr: 'SQL Server 2022 · Express 5' },
      webSummary: {
        en: 'React 19 · TanStack Query · dnd-kit Kanban · ⌘K',
        tr: 'React 19 · TanStack Query · dnd-kit Kanban · ⌘K',
      },
      apiSummary: {
        en: 'Express 5 · Rotating JWT · RBAC · Tool-Using AI',
        tr: 'Express 5 · Rotasyonlu JWT · RBAC · Araç Kullanan AI',
      },
      sqlSummary: {
        en: 'T-SQL Views · OUTPUT Keys · reporting_reader',
        tr: 'T-SQL View’lar · OUTPUT Anahtarları · reporting_reader',
      },
      sharedFooter: {
        en: 'packages/shared Zod DTOs',
        tr: 'packages/shared ortak Zod DTO’ları',
      },
      testFooter: {
        en: 'Vitest Unit + Live SQL Integration',
        tr: 'Vitest Birim + Canlı SQL Entegrasyonu',
      },
    },
  },
  experience: {
    eyebrow: { en: '04 · Experience & Education', tr: '04 · Deneyim ve Eğitim' },
    title: {
      en: 'Industry internships backed by a Software Engineering degree.',
      tr: 'Yazılım Mühendisliği eğitimi ve sektör stajı deneyimi.',
    },
    educationLabel: { en: 'Education', tr: 'Eğitim' },
    certificationsLabel: { en: 'Verified Certifications', tr: 'Sertifikalar' },
    languagesLabel: { en: 'Spoken Languages', tr: 'Yabancı Diller' },
  },
  capabilities: {
    eyebrow: { en: '05 · Technical Capabilities', tr: '05 · Teknik Yetkinlikler' },
    title: {
      en: 'Versatile engineering across web, mobile, SQL, and game dev.',
      tr: 'Web, mobil, SQL ve oyun geliştirmede çok yönlü mühendislik.',
    },
    description: {
      en: 'Structured by discipline—spanning React, C# / ASP.NET MVC 5, SQL Server, Swift (iOS), Android (Java / Flutter), and C++ / Unity.',
      tr: 'Disiplinlere göre yapılandırılmış; React, C# / ASP.NET MVC 5, SQL Server, Swift (iOS), Android (Java / Flutter) ve C++ / Unity yetkinlikleri.',
    },
    coreLabel: { en: 'Primary Stack', tr: 'Ana Yetkinlikler' },
    workingLabel: { en: 'Working Knowledge', tr: 'Çalışma Düzeyi' },
  },
  contact: {
    eyebrow: { en: '06 · Contact', tr: '06 · İletişim' },
    title: {
      en: 'Hiring for Frontend/SWE, Mobile, or Game Dev collaboration?',
      tr: 'Frontend/Yazılım, Mobil veya Oyun Geliştirme iş birliği mi arıyorsunuz?',
    },
    description: {
      en: 'Open to Hybrid (Istanbul) and International Remote roles across Frontend/Full-Stack Software Development, iOS/Android Mobile Apps, and Game Development collaborations.',
      tr: 'İstanbul’da Hibrit ve yurt dışı Uzaktan çalışma modeliyle Frontend/Full-Stack Yazılım Geliştirme, iOS/Android Mobil Uygulama ve Oyun Geliştirme iş birlikleri için görüşmeye hazırım.',
    },
    directTitle: { en: 'Direct channels', tr: 'Doğrudan iletişim' },
    openGmail: { en: 'Compose in Gmail', tr: 'Gmail ile yaz' },
    topicLabel: { en: 'Topic', tr: 'Konu' },
    topics: [
      { id: 'role', label: { en: 'Frontend / Software Dev', tr: 'Frontend / Yazılım Geliştirme' } },
      { id: 'mobile', label: { en: 'Mobile App Dev (iOS / Android)', tr: 'Mobil Geliştirici (iOS / Android)' } },
      { id: 'game', label: { en: 'Game Dev Collaboration', tr: 'Oyun Geliştirme İş Birliği' } },
      { id: 'hybrid', label: { en: 'Hybrid / Remote Role', tr: 'Hibrit / Uzaktan Pozisyon' } },
    ],
    nameLabel: { en: 'Your name', tr: 'Adınız' },
    namePlaceholder: { en: 'Hiring manager or engineer name', tr: 'Ad Soyad' },
    emailLabel: { en: 'Work email', tr: 'E-posta adresiniz' },
    emailPlaceholder: { en: 'name@company.com', tr: 'ad@sirket.com' },
    messageLabel: { en: 'Message', tr: 'Mesajınız' },
    messagePlaceholder: {
      en: 'Share the role, team, tech stack, or interview details...',
      tr: 'Pozisyon, ekip, teknoloji yığını veya görüşme detaylarını paylaşabilirsiniz...',
    },
    sendMessage: { en: 'Send message', tr: 'Mesaj gönder' },
    sending: { en: 'Sending...', tr: 'Gönderiliyor...' },
    copyMessage: { en: 'Copy message & email', tr: 'Mesajı ve e-postayı kopyala' },
    sentSuccess: {
      en: 'Message delivered. Thanks for reaching out—I will reply shortly.',
      tr: 'Mesajınız iletildi. İlginiz için teşekkürler, en kısa sürede dönüş yapacağım.',
    },
    draftOpened: {
      en: 'Opened your email draft with this message prefilled. Prefer webmail? Use "Compose in Gmail" or "Copy message & email".',
      tr: 'E-posta taslağı mesajınızla hazır şekilde açıldı. Tarayıcı postası kullanıyorsanız "Gmail ile yaz" veya kopyala düğmesini kullanabilirsiniz.',
    },
    copiedDraft: {
      en: 'Message and recipient email copied—paste directly into Gmail, Outlook, or LinkedIn.',
      tr: 'Mesaj ve e-posta adresi kopyalandı; doğrudan Gmail, Outlook veya LinkedIn’e yapıştırabilirsiniz.',
    },
    validationError: {
      en: 'Please fill in your name, a valid email address, and a brief message.',
      tr: 'Lütfen adınızı, geçerli bir e-posta adresini ve kısa bir mesajı girin.',
    },
  },
  modal: {
    problem: { en: 'Context & Problem', tr: 'Bağlam ve Problem' },
    architecture: { en: 'Architecture & Implementation', tr: 'Mimari ve Uygulama' },
    tradeoffs: { en: 'Key Engineering Trade-offs', tr: 'Mühendislik Kararları' },
    verification: { en: 'Testing & Verification', tr: 'Test ve Doğrulama' },
    nextStep: { en: 'Next Production Step', tr: 'Sonraki Üretim Adımı' },
    close: { en: 'Close modal', tr: 'Pencereyi kapat' },
    prev: { en: 'Previous screen', tr: 'Önceki ekran' },
    next: { en: 'Next screen', tr: 'Sonraki ekran' },
  },
  footer: {
    backToTop: { en: 'Back to top', tr: 'Yukarı dön' },
    builtWith: {
      en: 'Istanbul · React, TypeScript & Tailwind CSS',
      tr: 'İstanbul · React, TypeScript & Tailwind CSS',
    },
  },
} as const

export const flagshipCaseStudies: FlagshipCaseStudy[] = [
  {
    id: 'forge-supplements',
    index: '01',
    year: '2026',
    category: 'frontend',
    domainLabel: {
      en: 'Full-Stack E-Commerce Storefront',
      tr: 'Full-Stack E-Ticaret Platformu',
    },
    title: 'FORGE Supplements',
    subtitle: {
      en: 'Sports nutrition commerce engine with zero-trust server pricing, country-aware checkout, and a bilingual AI help desk.',
      tr: 'Sunucu taraflı sıfır-güven fiyat doğrulama, ülkeye göre adres/kargo kuralları ve çift dilli AI destek asistanına sahip sporcu besinleri e-ticaret uygulaması.',
    },
    role: {
      en: 'Architecture, Frontend & API Design',
      tr: 'Mimari, Frontend ve API Tasarımı',
    },
    summary: {
      en: 'Designed and engineered a 14-SKU e-commerce storefront from scratch in Next.js 16 and React 19. Features multi-facet URL-synced filtering, variant inventory limits, deterministic server-side order re-pricing, and 126 automated unit & E2E tests.',
      tr: 'Next.js 16 ve React 19 ile 14 ürünlü kapsamlı bir e-ticaret mağazasını sıfırdan tasarlayıp geliştirdim. URL senkronize çoklu filtreleme, varyant bazlı stok kontrolü, sunucu taraflı sepet fiyat doğrulaması ve 126 otomatik test içerir.',
    },
    liveDemo: 'https://forge-supplement-store.vercel.app',
    github: 'https://github.com/rdmrcn/ForgeSuplements_WebPublic',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Zustand',
      'React Hook Form',
      'Zod',
      'Vitest',
      'Playwright',
    ],
    metrics: [
      {
        value: { en: '77 + 49', tr: '77 + 49' },
        label: { en: 'Vitest unit + Playwright E2E tests', tr: 'Vitest birim + Playwright E2E testi' },
      },
      {
        value: { en: '6 Countries', tr: '6 Ülke' },
        label: { en: 'TR, US, CA, DE, AT & GB checkout', tr: 'TR, US, CA, DE, AT ve GB teslimat' },
      },
      {
        value: { en: '41 Routes', tr: '41 Rota' },
        label: { en: 'Static & dynamic App Router pages', tr: 'Statik ve dinamik App Router sayfası' },
      },
    ],
    highlights: [
      {
        en: 'Zero-trust checkout API: client sends variant IDs and quantities only; server re-runs pure priceCart() and returns 409 price_mismatch or cart_changed on stale totals behind swappable PaymentProvider and OrderRepository seams.',
        tr: 'Sıfır-güven ödeme API’si: istemci yalnızca varyant ID ve adet gönderir; sunucu saf priceCart() motorunu yeniden çalıştırır ve uyuşmazlıkta 409 price_mismatch / cart_changed döner.',
      },
      {
        en: 'Multi-facet catalog discovery by training goal, product type, flavour, size, availability, and price with URL-synced state, weighted search scoring, persisted cart, favourites, and recently viewed items.',
        tr: 'Hedef, ürün tipi, aroma, gramaj, stok ve fiyat kriterlerine göre URL senkronize filtreleme, ağırlıklı arama sıralaması, kalıcı sepet, favoriler ve son görüntülenenler.',
      },
      {
        en: 'Rate-limited bilingual (EN/TR) help desk endpoint (/api/assistant) answering shipping, goal recommendations, and order-ETA questions from live store data, with optional OpenAI-compatible phrasing fallback.',
        tr: 'IP hız sınırlamalı çift dilli (EN/TR) destek asistanı (/api/assistant); canlı mağaza verisinden kargo, hedefe göre ürün önerisi ve tahmini teslimat yanıtları üretir.',
      },
    ],
    views: [
      {
        src: '/projects/forge-home.jpg',
        label: { en: 'Storefront Hero', tr: 'Ana Sayfa' },
        alt: {
          en: 'FORGE Supplements dark editorial hero featuring protein and creatine tubs',
          tr: 'FORGE Supplements protein ve kreatin ürünlerini gösteren ana sayfa görünümü',
        },
      },
      {
        src: '/projects/forge-shop.jpg',
        label: { en: 'Goal & Catalog Filters', tr: 'Hedef ve Filtreleme' },
        alt: {
          en: 'FORGE Supplements shop catalog with goal cards and product type filters',
          tr: 'FORGE Supplements hedef kartları ve ürün filtreleme ekranı',
        },
      },
      {
        src: '/projects/forge-product.jpg',
        label: { en: 'Product & Variants', tr: 'Ürün ve Varyantlar' },
        alt: {
          en: 'FORGE Supplements Standard Whey Protein detail page with flavour and size selectors',
          tr: 'FORGE Supplements Standard Whey Protein aroma ve gramaj seçim ekranı',
        },
      },
    ],
    caseStudy: {
      problem: {
        en: 'Most portfolio e-commerce demos stop at a static grid and client-only cart total. FORGE was built to exercise real commerce engineering: strict variant/SKU modeling, server-verified totals, country-specific address validation, accessible drawers, and full automated test coverage.',
        tr: 'Çoğu portfolyo e-ticaret demosu statik ürün kartları ve istemci taraflı sepet toplamında kalır. FORGE; gerçek SKU/varyant modellemesi, sunucu doğrulamalı sepet hesaplaması, ülkeye göre adres kuralları ve kapsamlı otomatik test pratiği için geliştirildi.',
      },
      architecture: [
        {
          en: 'Domain-first catalog layer (src/domain/) separates pure pricing (priceCart), shipping tables, discount rules (FORGE10, WELCOME5, FREESHIP), and goal taxonomy from React components.',
          tr: 'Domain katmanı (src/domain/) saf fiyatlandırma (priceCart), kargo kuralları, indirim kodları ve hedef taksonomisini UI bileşenlerinden izole eder.',
        },
        {
          en: 'Server boundary (src/server/orders/service.ts) abstracts PaymentProvider, OrderRepository, and CarrierAdapter interfaces so a real processor and database plug in without rewriting checkout UI.',
          tr: 'Sunucu katmanı (src/server/orders/service.ts) PaymentProvider, OrderRepository ve CarrierAdapter arayüzleriyle gerçek ödeme sağlayıcı ve veri tabanı geçişine hazır tasarlandı.',
        },
        {
          en: 'Original catalog-driven SVG packaging renders, Product JSON-LD, sitemap/robots metadata, native <dialog> drawers, and PBKDF2-SHA256 client demo accounts.',
          tr: 'Katalog verisinden üretilen özgün SVG ambalaj görselleri, Product JSON-LD, sitemap/robots, native <dialog> çekmeceleri ve PBKDF2-SHA256 demo hesap akışı.',
        },
      ],
      tradeoffs: [
        {
          en: 'Demo checkout intentionally charges €0 and persists demo orders to a local JSON file with memory fallback on serverless hosts, clearly communicating non-transactional demo boundaries.',
          tr: 'Demo ödeme kasıtlı olarak gerçek tahsilat yapmaz ve sunucusuz ortamlarda bellek yedekli yerel JSON deposu kullanır; demo sınırları kullanıcıya şeffaf biçimde belirtilir.',
        },
        {
          en: 'The help desk uses deterministic rule-based grounding first and optional LLM phrasing second, preventing hallucinated health claims or fabricated shipping prices.',
          tr: 'Destek asistanı önce kural tabanlı deterministik mağaza verisini kullanır, ardından isteğe bağlı LLM ifade katmanını uygular; böylece uydurma sağlık iddiaları ve yanlış kargo fiyatları engellenir.',
        },
      ],
      verification: [
        {
          en: '77 Vitest unit tests covering pricing math, discount edge cases, inventory caps, assistant intents, and validation schemas.',
          tr: 'Fiyatlandırma matematiği, indirim kodları, stok limitleri, asistan yanıtları ve şema doğrulamalarını kapsayan 77 Vitest birim testi.',
        },
        {
          en: '49 Playwright E2E tests executed against the production build across both desktop and mobile viewports, plus strict tsc --noEmit and ESLint.',
          tr: 'Production build üzerinde hem masaüstü hem mobil görünümde çalışan 49 Playwright E2E testi, strict tsc --noEmit ve ESLint doğrulaması.',
        },
      ],
      nextStep: {
        en: 'Connect the existing OrderRepository and PaymentProvider seams to PostgreSQL and Stripe Checkout webhooks with transactional inventory locks.',
        tr: 'Mevcut OrderRepository ve PaymentProvider arayüzlerini işlem bütünlüklü stok kilidiyle PostgreSQL ve Stripe Checkout webhook akışına bağlamak.',
      },
    },
  },
  {
    id: 'bosfor-hotels',
    index: '02',
    year: '2026',
    category: 'frontend',
    domainLabel: {
      en: 'Hospitality Booking Engine & Static Web App',
      tr: 'Otel Rezervasyon Motoru ve Web Uygulaması',
    },
    title: 'Bosfor Hotels',
    subtitle: {
      en: 'Bilingual boutique hotel platform in Bebek, Istanbul with deterministic 60-day room availability, demo card checkout, and 93–100 Lighthouse performance.',
      tr: 'İstanbul Bebek konseptli çift dilli butik otel rezervasyon platformu: deterministik 60 günlük oda müsaitlik motoru, demo kart doğrulama ve 93–100 Lighthouse performansı.',
    },
    role: {
      en: 'Product Design, State Architecture & Performance',
      tr: 'Ürün Tasarımı, State Mimarisi ve Performans',
    },
    summary: {
      en: 'Static-exported Next.js 16 hospitality site featuring eight room types across Bosphorus and city orientations, live date-range inventory checks, hydration-safe local auth/bookings via useSyncExternalStore, printable vouchers, and an on-site bilingual concierge.',
      tr: 'Boğaz ve şehir manzaralı sekiz oda tipi, tarih aralığına göre anlık stok hesaplama, useSyncExternalStore ile hydration güvenli oturum/rezervasyon yönetimi, yazdırılabilir rezervasyon fişi ve çift dilli konsiyerj içeren statik Next.js 16 uygulaması.',
    },
    liveDemo: 'https://bosfor-hotel-tr.vercel.app',
    github: 'https://github.com/rdmrcn/HotelManagment-WebAPI',
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'shadcn/ui',
      'Base UI',
      'Vitest',
      'GitHub Actions',
    ],
    metrics: [
      {
        value: { en: '93–100', tr: '93–100' },
        label: { en: 'Lighthouse Performance, 100 A11y/SEO', tr: 'Lighthouse Performans, 100 Erişilebilirlik/SEO' },
      },
      {
        value: { en: '60-Day', tr: '60 Günlük' },
        label: { en: 'Deterministic seeded availability engine', tr: 'Deterministik müsaitlik simülasyon motoru' },
      },
      {
        value: { en: 'EN / TR', tr: 'EN / TR' },
        label: { en: 'Persisted bilingual UI & concierge', tr: 'Kalıcı çift dilli arayüz ve konsiyerj' },
      },
    ],
    highlights: [
      {
        en: 'Seeded availability engine (FNV-1a + mulberry32 PRNG) generates consistent 60-day occupancy accounting for weekends, seasonality, and Turkish public holidays, dynamically subtracting user bookings across every night of a stay.',
        tr: 'FNV-1a + mulberry32 PRNG tabanlı müsaitlik motoru; hafta sonları, sezon ve Türkiye resmi tatillerine göre 60 günlük tutarlı doluluk üretir ve kullanıcının kendi rezervasyonlarını gecelik bazda düşer.',
      },
      {
        en: 'Zero hydration mismatches on static export: auth and bookings flow through a single useSyncExternalStore storage layer with explicit server snapshots and client-evaluated current date (useToday).',
        tr: 'Statik export üzerinde sıfır hydration hatası: oturum ve rezervasyonlar tek bir useSyncExternalStore depolama katmanından ve istemci taraflı tarih kancasından (useToday) yönetilir.',
      },
      {
        en: 'End-to-end reservation flow with keyboard-accessible date-range picker, Luhn + expiry test card validation (success/decline states), printable reservation voucher (/receipt), and pre-generated WebP image variants via a custom next/image loader.',
        tr: 'Klavye erişilebilir tarih seçici, Luhn + son kullanma tarihli demo kart doğrulaması, yazdırılabilir rezervasyon fişi (/receipt) ve özel next/image WebP yükleyicisi.',
      },
    ],
    views: [
      {
        src: '/projects/bosfor-hotels.jpg',
        label: { en: 'Editorial Landing', tr: 'Ana Sayfa' },
        alt: {
          en: 'Bosfor Hotels Bebek Istanbul hero section with date availability search bar',
          tr: 'Bosfor Hotels Bebek İstanbul ana sayfa ve müsaitlik arama çubuğu',
        },
      },
      {
        src: '/projects/bosfor-rooms.jpg',
        label: { en: 'Rooms & Filtering', tr: 'Odalar ve Filtreleme' },
        alt: {
          en: 'Bosfor Hotels rooms catalog with Bosphorus and City view filters and nightly rates',
          tr: 'Bosfor Hotels Boğaz ve Şehir manzaralı oda listesi ve filtreleme ekranı',
        },
      },
      {
        src: '/projects/bosfor-book.jpg',
        label: { en: 'Booking & Stay Summary', tr: 'Rezervasyon Akışı' },
        alt: {
          en: 'Bosfor Hotels booking flow with date inputs, live rooms-left badges, and sticky stay summary',
          tr: 'Bosfor Hotels kalan oda rozetleri ve sabit konaklama özetli rezervasyon sayfası',
        },
      },
    ],
    caseStudy: {
      problem: {
        en: 'Built as a realistic hospitality showcase for boutique hotels without requiring paid server hosting. The challenge was delivering authentic multi-night availability, user sessions, payment validation, and instant page speed purely on a static export.',
        tr: 'Ücretli sunucu barındırma gerektirmeden butik oteller için gerçekçi bir rezervasyon deneyimi sunmak amaçlandı. Asıl mühendislik zorluğu; çok geceli müsaitlik, kullanıcı oturumu, kart doğrulaması ve yüksek performansı tamamen statik export üzerinde sağlamaktı.',
      },
      architecture: [
        {
          en: 'Single storage boundary (src/lib/storage.ts) + useSyncExternalStore auth provider prevents cross-tab drift and server/client hydration mismatches.',
          tr: 'Tek depolama modülü (src/lib/storage.ts) ve useSyncExternalStore tabanlı kimlik sağlayıcısı, sekmeler arası tutarlılık ve hatasız hydration sağlar.',
        },
        {
          en: 'Salted SHA-256 hashing via Web Crypto API (with pure-JS fallback), Stripe test-card Luhn verification storing brand + last four digits only, and account-scoped confirmation/receipt views.',
          tr: 'Web Crypto API ile tuzlanmış SHA-256 özetleme, yalnızca kart markası ve son dört haneyi saklayan Luhn doğrulaması ve hesaba özel onay/makbuz ekranları.',
        },
        {
          en: 'Pre-sized responsive WebP variants generated at build time and served through a custom next/image loader, paired with click-to-load OpenStreetMap to keep initial payloads lean.',
          tr: 'Önceden ölçeklenmiş WebP görsellerini seçen özel next/image yükleyicisi ve tıklama ile yüklenen OpenStreetMap haritası sayesinde düşük başlangıç boyutu.',
        },
      ],
      tradeoffs: [
        {
          en: 'No backend database means accounts and bookings are scoped to each visitor’s browser; this keeps deployment free and instantaneous while demonstrating full stateful workflows.',
          tr: 'Backend veri tabanı olmadığı için hesap ve rezervasyonlar tarayıcı yerelinde tutulur; bu tercih sıfır maliyetli dağıtım sağlarken tam rezervasyon akışını canlı olarak deneyimletir.',
        },
        {
          en: 'Date-dependent UI defers "today" computation until hydration so pre-rendered static HTML never freezes the build timestamp.',
          tr: 'Tarih bağımlı arayüz öğeleri bugünün tarihini hydration sonrasında hesaplayarak statik HTML’in build gününde donmasını önler.',
        },
      ],
      verification: [
        {
          en: 'Automated CI pipeline runs ESLint (with React Compiler rules), next typegen + tsc --noEmit, Vitest unit suites (auth, availability, payment, i18n, concierge), and scripted concierge regression checks.',
          tr: 'CI hattı; React Compiler kurallı ESLint, next typegen + tsc --noEmit, Vitest birim testleri (kimlik, müsaitlik, ödeme, i18n, konsiyerj) ve konsiyerj regresyon scriptini çalıştırır.',
        },
        {
          en: 'Audited across all 8 routes in Lighthouse: 93–99 Mobile Performance, 100 Desktop Performance, and 100 across Accessibility, Best Practices, and SEO.',
          tr: '8 rotanın tamamında Lighthouse denetimi: Mobil Performans 93–99, Masaüstü Performans 100; Erişilebilirlik, En İyi Uygulamalar ve SEO 100.',
        },
      ],
      nextStep: {
        en: 'Swap the client storage adapter for an ASP.NET Core Web API + SQL Server reservation ledger so multi-guest occupancy updates in real time.',
        tr: 'İstemci depolama katmanını ASP.NET Core Web API ve SQL Server rezervasyon defterine bağlayarak çok kullanıcılı gerçek zamanlı müsaitlik senkronizasyonu eklemek.',
      },
    },
  },
]

export const archiveProjects: ProjectItem[] = [
  {
    id: 'fathom-ops',
    title: 'Fathom Operations System',
    year: '2026',
    category: 'fullstack',
    presentation: 'architecture',
    originBadge: { en: 'System Architecture', tr: 'Sistem Mimarisi' },
    tagline: {
      en: 'Full-stack project ops platform backed by SQL Server 2022, rotating JWTs, RBAC, and a tool-using AI assistant.',
      tr: 'SQL Server 2022, rotasyonlu JWT, rol tabanlı yetkilendirme ve araç kullanan AI asistanlı operasyon yönetim sistemi.',
    },
    description: {
      en: 'Monorepo (React 19 + Vite, Express 5, shared Zod DTOs, Microsoft SQL Server 2022) featuring drag-and-drop Kanban boards, command palette (⌘K), RBAC (Admin/Manager/Member), refresh-token family revocation, and an AI assistant querying least-privilege SQL reporting views.',
      tr: 'React 19 + Vite, Express 5, ortak Zod şemaları ve Microsoft SQL Server 2022 üzerine kurulu monorepo; sürükle-bırak Kanban panosu, komut paleti (⌘K), RBAC, yenileme token iptali ve en az yetkili SQL raporlama view’larını sorgulayan AI asistan içerir.',
    },
    architectureNote: {
      en: 'Task keys allocate atomically via SQL OUTPUT clauses; reporting queries pass both an AST/SQL guard and a restricted reporting_reader SQL Server login that can only SELECT safe views.',
      tr: 'Görev anahtarları SQL OUTPUT ifadesiyle çakışmasız üretilir; rapor sorguları hem SQL koruma katmanından hem de yalnızca güvenli view’ları okuyabilen kısıtlı reporting_reader oturumundan geçer.',
    },
    stack: ['React 19', 'TypeScript', 'TanStack Query', 'Express 5', 'SQL Server 2022', 'JWT / RBAC', 'Zod', 'Vitest'],
    github: 'https://github.com/rdmrcn/Fathom_OperationSystem',
    images: [],
  },
  {
    id: 'coffee-hawai',
    title: 'Coffee Hawai',
    year: '2026',
    category: 'mobile',
    presentation: 'mobile',
    tagline: {
      en: 'Mobile-first coffee shop catalog with category filtering, product detail flows, search, and interactive cart.',
      tr: 'Kategori filtreleme, ürün detay ekranları, arama ve etkileşimli sepet akışına sahip mobil kahve kataloğu.',
    },
    description: {
      en: 'Mobile commerce catalog built during Flutter weekly mobile training. Structured around JSON product modeling, multi-screen mobile navigation (Home → Menu → Product Detail → Cart), live search, and responsive mobile viewport ergonomics.',
      tr: 'Flutter haftalık mobil eğitimi kapsamında geliştirilen mobil katalog uygulaması. JSON ürün modellemesi, çok ekranlı mobil gezinme akışı (Ana Ekran → Menü → Detay → Sepet) ve canlı arama sunar.',
    },
    architectureNote: {
      en: 'Decoupled JSON catalog dataset with modular view state for filtering, detail inspection, and cart line updates in a touch-friendly 390px mobile layout.',
      tr: 'Dokunmatik 390px mobil düzen için ayrıştırılmış JSON katalog verisi ve modüler ekran/sepet durum yönetimi.',
    },
    stack: ['Flutter', 'Dart', 'Mobile UI', 'JSON', 'State Management'],
    github: 'https://github.com/rdmrcn/coffee-hawai-web',
    images: [
      {
        src: '/projects/coffee-hawai.png',
        label: { en: 'Home Screen', tr: 'Ana Ekran' },
        alt: { en: 'Coffee Hawai mobile home screen', tr: 'Coffee Hawai mobil ana ekran' },
      },
      {
        src: '/projects/coffee-hawai-menu.png',
        label: { en: 'Menu Catalog', tr: 'Menü Kataloğu' },
        alt: { en: 'Coffee Hawai mobile coffee catalog menu', tr: 'Coffee Hawai kahve menüsü ekranı' },
      },
      {
        src: '/projects/coffee-hawai-menu-2.png',
        label: { en: 'Category View', tr: 'Kategori Görünümü' },
        alt: { en: 'Coffee Hawai filtered category view', tr: 'Coffee Hawai filtrelenmiş menü görünümü' },
      },
      {
        src: '/projects/coffee-hawai-cart.png',
        label: { en: 'Cart & Order', tr: 'Sepet ve Sipariş' },
        alt: { en: 'Coffee Hawai mobile cart screen', tr: 'Coffee Hawai mobil sepet ekranı' },
      },
    ],
  },
  {
    id: 'financial-crm',
    title: 'Financial CRM',
    year: '2026',
    category: 'fullstack',
    presentation: 'desktop',
    tagline: {
      en: '3-tier C# / .NET finance management desktop system with Entity Framework, SQL Server, and live chart analytics.',
      tr: '3 katmanlı C# / .NET finans yönetim masaüstü uygulaması: Entity Framework, SQL Server ve grafikli kontrol paneli.',
    },
    description: {
      en: 'End-to-end personal finance CRM built with C#, .NET Framework, Windows Forms, Entity Framework, and Microsoft SQL Server. Manages bank accounts, incoming/outgoing transfers, categorized expenses, and recurring bills alongside multi-chart dashboards.',
      tr: 'C#, .NET Framework, Windows Forms, Entity Framework ve SQL Server ile uçtan uca geliştirilen finans CRM uygulaması. Banka hesapları, havaleler, kategorize harcamalar, faturalar ve çoklu grafik dashboard’u içerir.',
    },
    architectureNote: {
      en: 'Structured into modular forms backed by FinancialCrmDbEntities (Banks, BankProcesses, Categories, Spendings, Bills, Users) using LINQ aggregations for live chart series.',
      tr: 'FinancialCrmDbEntities veri modeli (Banks, BankProcesses, Categories, Spendings, Bills, Users) ve canlı grafik serileri için LINQ toplulaştırmalarıyla katmanlı yapı.',
    },
    stack: ['C#', '.NET', 'Entity Framework', 'SQL Server', 'LINQ', 'WinForms'],
    github: 'https://github.com/rdmrcn/BANK-FINANCE-MANAGMENT-with-MVC-Proj',
    images: [
      {
        src: '/projects/financial-crm.png',
        label: { en: 'Analytics Dashboard', tr: 'Finans Dashboard' },
        alt: { en: 'Financial CRM desktop dashboard with balance charts and spending breakdown', tr: 'Financial CRM bakiye ve harcama grafikli masaüstü paneli' },
      },
      {
        src: '/projects/financial-crm-menu.png',
        label: { en: 'Module Navigation', tr: 'Ana Menü' },
        alt: { en: 'Financial CRM main menu view', tr: 'Financial CRM ana menü görünümü' },
      },
      {
        src: '/projects/financial-crm-login.png',
        label: { en: 'Authentication', tr: 'Giriş Ekranı' },
        alt: { en: 'Financial CRM user login screen', tr: 'Financial CRM kullanıcı giriş ekranı' },
      },
    ],
  },
  {
    id: 'legendary-gears',
    title: 'Legendary Gears',
    year: '2026',
    category: 'frontend',
    presentation: 'browser',
    originBadge: { en: 'Internship · Software Persona', tr: 'Staj · Software Persona' },
    tagline: {
      en: 'Responsive motorcycle catalog storefront with category tabs, live search, and spec cards built in React.',
      tr: 'Kategori sekmeleri, canlı arama ve teknik özellik kartlarına sahip React motosiklet katalog vitrini.',
    },
    description: {
      en: 'Built during my Software Persona internship as a component-driven React storefront. Includes segment filtering (Supersport, Naked, Adventure, Scooter), grid/list layout toggles, search, and authentication views.',
      tr: 'Software Persona stajı kapsamında bileşen tabanlı React mimarisiyle geliştirilen motosiklet katalog uygulaması. Segment filtreleri, ızgara/liste görünüm geçişi, arama ve giriş ekranları içerir.',
    },
    architectureNote: {
      en: 'Reusable React catalog cards and filter state combining text search, category counters, and toggleable grid/list presentation.',
      tr: 'Metin araması, kategori sayaçları ve ızgara/liste geçişini birleştiren yeniden kullanılabilir React bileşen mimarisi.',
    },
    stack: ['React', 'JavaScript', 'CSS3', 'Responsive UI'],
    github: 'https://github.com/rdmrcn/Legendary-Gears---Web-Motorcycle-Shop',
    images: [
      {
        src: '/projects/motor-legends-catalog.png',
        label: { en: 'Catalog & Filters', tr: 'Katalog ve Filtreler' },
        alt: { en: 'Legendary Gears motorcycle catalog interface', tr: 'Legendary Gears motosiklet katalog arayüzü' },
      },
      {
        src: '/projects/motor-legends.png',
        label: { en: 'Brand Landing', tr: 'Giriş Görünümü' },
        alt: { en: 'Legendary Gears landing view', tr: 'Legendary Gears ana görünüm' },
      },
    ],
  },
  {
    id: 'novastore-sql',
    title: 'NovaStore SQL',
    year: '2026',
    category: 'fullstack',
    presentation: 'desktop',
    originBadge: { en: 'Internship · Software Persona', tr: 'Staj · Software Persona' },
    tagline: {
      en: 'Relational e-commerce SQL Server schema with normalized PK/FK constraints, analytical views, and backup scripts.',
      tr: 'Normalize PK/FK ilişkileri, analitik view’lar ve yedekleme senaryoları içeren SQL Server e-ticaret veri tabanı.',
    },
    description: {
      en: 'Designed and implemented NovaStoreDB in Microsoft SQL Server (Categories, Products, Customers, Orders, OrderDetails) with T-SQL reporting queries for low-stock alerts, customer lifetime revenue, category aggregates, and dated order tracking.',
      tr: 'Microsoft SQL Server üzerinde tasarlanan NovaStoreDB e-ticaret veri tabanı (Categories, Products, Customers, Orders, OrderDetails). Kritik stok, müşteri cirosu, kategori bazlı toplulaştırma ve tarih analizi sorgularını kapsar.',
    },
    architectureNote: {
      en: 'Normalized 5-table relational design enforced with PK/FK keys, INNER/LEFT JOIN reporting views, GROUP BY aggregates, DATEDIFF metrics, and BACKUP DATABASE procedures.',
      tr: 'PK/FK bütünlüğü, INNER/LEFT JOIN raporlama view’ları, GROUP BY toplulaştırmaları, DATEDIFF analizleri ve BACKUP DATABASE prosedürleriyle 5 tablolu ilişkisel tasarım.',
    },
    stack: ['SQL Server', 'T-SQL', 'SSMS', 'Data Modeling'],
    github: 'https://github.com/rdmrcn/novastore-sql-database-project',
    images: [
      {
        src: '/projects/novastore.png',
        label: { en: 'SSMS Schema & Query', tr: 'SSMS Şema ve Sorgu' },
        alt: { en: 'NovaStore SQL Server Management Studio query and results table', tr: 'NovaStore SQL Server Management Studio sorgu ve sonuç tablosu' },
      },
    ],
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    year: '2026',
    category: 'frontend',
    presentation: 'browser',
    originBadge: { en: 'Internship · Software Persona', tr: 'Staj · Software Persona' },
    tagline: {
      en: 'React CRUD daily task manager with priority tags, completion progress bar, live search, and local persistence.',
      tr: 'Öncelik etiketleri, ilerleme çubuğu, canlı arama ve yerel depolama sunan React CRUD görev yöneticisi.',
    },
    description: {
      en: 'Single-page productivity app built with React and Tailwind CSS during internship. Supports full task CRUD, optional descriptions/priorities/due dates, status filtering, sorting, bulk actions, and localStorage sync.',
      tr: 'Staj sürecinde React ve Tailwind CSS ile geliştirilen günlük görev yöneticisi. Tam CRUD akışı, öncelik/tarih alanları, durum filtreleme, sıralama ve localStorage kalıcılığı içerir.',
    },
    architectureNote: {
      en: 'Derived state selectors drive live completion percentages, status counters, and search/sort pipelines without duplicated state.',
      tr: 'Türetilmiş state seçicileri ile veri tekrarı olmadan canlı tamamlanma yüzdesi, sayaçlar ve arama/sıralama akışı.',
    },
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'localStorage'],
    github: 'https://github.com/rdmrcn/taskflow-daily-application',
    images: [
      {
        src: '/projects/taskflow.png',
        label: { en: 'Task Workspace', tr: 'Görev Ekranı' },
        alt: { en: 'TaskFlow React CRUD daily task manager interface', tr: 'TaskFlow React CRUD görev yöneticisi arayüzü' },
      },
    ],
  },
  {
    id: 'blit-game',
    title: 'B.L.I.T.',
    year: '2026',
    category: 'gamedev',
    presentation: 'wip-card',
    originBadge: { en: 'Active Development', tr: 'Aktif Geliştirme' },
    statusPulse: { en: 'In Works', tr: 'Geliştiriliyor' },
    cardMeta: {
      eyebrow: { en: 'Upcoming Title · Active Dev', tr: 'Yeni Oyun · Aktif Geliştirme' },
      subtitle: {
        en: 'Original game project currently in active development. Gameplay systems and build milestones coming soon.',
        tr: 'Aktif olarak geliştirilmekte olan özgün oyun projesi. Oynanış sistemleri ve geliştirme kayıtları yakında paylaşılacak.',
      },
      accent: 'emerald',
    },
    tagline: {
      en: 'In Works — original game project currently in active development.',
      tr: 'Geliştiriliyor — şu an aktif geliştirme aşamasındaki yeni oyun projem.',
    },
    description: {
      en: 'B.L.I.T. is an unannounced original game project currently in active development. Focusing on responsive core gameplay loops, atmospheric presentation, and clean system architecture.',
      tr: 'B.L.I.T., şu an aktif olarak geliştirdiğim özgün bir oyun projesidir. Akıcı çekirdek oynanış döngüsü, güçlü atmosfer ve temiz sistem mimarisi üzerine inşa ediliyor.',
    },
    architectureNote: {
      en: 'Status: In Works. Core gameplay architecture, level flow, and visual assets are currently under active iteration.',
      tr: 'Durum: Geliştiriliyor (In Works). Çekirdek oynanış mimarisi, seviye akışı ve görsel varlıklar aktif olarak geliştirilmektedir.',
    },
    stack: ['Game Dev', 'C#', 'Active Development'],
    images: [],
  },
  {
    id: 'the-last-lamb',
    title: 'THE LAST LAMB',
    year: '2026',
    category: 'gamedev',
    presentation: 'game-card',
    originBadge: { en: 'Released · itch.io', tr: 'Yayında · itch.io' },
    cardMeta: {
      eyebrow: { en: 'Windows · PSX Psychological Horror', tr: 'Windows · PSX Psikolojik Korku' },
      subtitle: {
        en: '1987 Nebraska rural farm survival horror with daily routines, mystery investigation, and three distinct endings.',
        tr: '1987 Nebraska çiftliğinde geçen, günlük rutinler, gizem araştırması ve üç farklı sona sahip PSX tarzı korku oyunu.',
      },
      accent: 'terracotta',
    },
    tagline: {
      en: 'Released PSX-style first-person psychological & survival horror set on a 1987 Nebraska farm with three endings.',
      tr: '1987 Nebraska’da bir çiftlikte geçen, 3 farklı sona sahip yayınlanmış PSX tarzı birinci şahıs psikolojik korku oyunu.',
    },
    description: {
      en: 'First-person psychological and survival horror game published on itch.io for Windows (~1.5 hours). Blends everyday rural farm routines (tending animals, chopping wood, fishing, family life) with investigating missing local farmers, unsettling encounters, and branching choices leading to three endings. Built without generative AI.',
      tr: 'Windows için itch.io’da yayınlanan birinci şahıs psikolojik ve hayatta kalma korku oyunu (~1,5 saat). Günlük çiftlik işlerini (hayvan bakımı, odun kesme, balık tutma) kayıp çiftçilerin gizemi, gerilimli karşılaşmalar ve üç farklı sona uzanan oyuncu kararlarıyla birleştirir.',
    },
    architectureNote: {
      en: 'Event-driven day/task progression, branching ending state machine, atmospheric PSX low-poly rendering, and ongoing post-release updates.',
      tr: 'Olay tabanlı gün/görev ilerleyişi, dallanan son durum makinesi (state machine), atmosferik PSX düşük poligonlu görsel stil ve sürekli güncelleme desteği.',
    },
    stack: ['Game Dev', 'PSX Retro', 'Psychological Horror', 'Windows', 'itch.io'],
    liveDemo: 'https://rehadmrcn.itch.io/thelastlamb',
    liveLabel: { en: 'itch.io', tr: 'itch.io' },
    images: [],
  },
  {
    id: 'echoes-of-the-wood',
    title: 'ECHOES OF THE WOOD',
    year: '2026',
    category: 'gamedev',
    presentation: 'game-card',
    originBadge: { en: '24h Challenge Demo · itch.io', tr: '24 Saat Demo · itch.io' },
    cardMeta: {
      eyebrow: { en: 'Horror Escape · 24h Game Challenge', tr: 'Korku Kaçış · 24 Saatlik Challenge' },
      subtitle: {
        en: 'Forest survival escape demo built in 24 hours: explore, locate key items, and escape a mysterious killer.',
        tr: '24 saatte geliştirilen orman kaçış korku demosu: çevreyi keşfet, gerekli eşyaları bul ve hayatta kal.',
      },
      accent: 'amber',
    },
    tagline: {
      en: 'Forest horror escape demo built in a 24-hour game challenge—explore the woods, find items, and survive.',
      tr: '24 saatlik korku oyunu challenge’ı kapsamında geliştirilen orman kaçış ve keşif demosu.',
    },
    description: {
      en: 'Published horror escape demo created for a 24-hour horror game challenge. After falling behind your friends in the woods and being captured by a mysterious killer, you must explore the environment, gather key items, and find your escape route.',
      tr: '24 saatlik korku oyunu yarışması için geliştirilip itch.io’da yayınlanan kaçış demosu. Ormanda arkadaşlarından geri kalıp gizemli bir katil tarafından kaçırıldıktan sonra çevreyi araştırıp gerekli eşyaları toplayarak çıkış yolunu bulmaya çalışırsın.',
    },
    architectureNote: {
      en: 'Rapid 24-hour prototyping loop covering first-person movement, interactive item pickups, trigger zones, and atmospheric horror pacing.',
      tr: '24 saatlik hızlı prototipleme süreci: birinci şahıs hareket sistemi, etkileşimli eşya toplama, tetikleyici bölgeler ve gerilim akışı.',
    },
    stack: ['Game Dev', 'Horror Escape', '24h Game Jam', 'itch.io'],
    liveDemo: 'https://rehadmrcn.itch.io/echoes-of-the-wood',
    liveLabel: { en: 'itch.io', tr: 'itch.io' },
    images: [],
  },
  {
    id: 'match-blast',
    title: 'Match Blast',
    year: '2026',
    category: 'gamedev',
    presentation: 'mobile',
    originBadge: { en: 'Unity Mobile · Studio Case', tr: 'Unity Mobil · Stüdyo Case' },
    tagline: {
      en: 'Mobile collapse/blast puzzle game prototype built in Unity & C# as a studio technical case study.',
      tr: 'Bir oyun stüdyosu teknik case çalışması olarak Unity ve C# ile geliştirilen mobil puzzle oyunu prototipi.',
    },
    description: {
      en: 'Designed and implemented a mobile grid-based collapse/blast mechanic in Unity and C#: connected same-color cluster detection, board refill cascade, move/timer HUD, and responsive touch input.',
      tr: 'Unity ve C# ile geliştirilen mobil grid tabanlı collapse/blast oyun mekaniği: bağlı aynı renk blok grubu tespiti, tahta doldurma akışı, hamle/süre göstergeleri ve mobil dokunmatik kontroller.',
    },
    architectureNote: {
      en: 'Grid flood-fill cluster detection, deterministic gravity refill loop, and decoupled score/move state controllers in C#.',
      tr: 'C# ile flood-fill grup tespiti, deterministik yerçekimi doldurma döngüsü ve ayrıştırılmış skor/hamle durum yöneticisi.',
    },
    stack: ['Unity', 'C#', 'Unity Mobile', 'Algorithms'],
    github: 'https://github.com/rdmrcn/Match-Game-Unity-Project',
    images: [
      {
        src: '/projects/match-blast.png',
        label: { en: 'Mobile Gameplay', tr: 'Mobil Oynanış' },
        alt: { en: 'Match Blast mobile puzzle grid built in Unity', tr: 'Unity ile geliştirilen Match Blast mobil bulmaca tahtası' },
      },
    ],
  },
  {
    id: 'screw-layer-game',
    title: 'Screw Layer Game',
    year: '2026',
    category: 'gamedev',
    presentation: 'game-card',
    originBadge: { en: 'Unity Mobile', tr: 'Unity Mobil' },
    cardMeta: {
      eyebrow: { en: 'Unity Mobile · Puzzle Mechanics', tr: 'Unity Mobil · Bulmaca Mekaniği' },
      subtitle: {
        en: 'Layered screw-and-plate puzzle game prototype engineered in Unity & C# with touch physics and stage progression.',
        tr: 'Unity ve C# ile geliştirilen katmanlı vida/plaka sökme bulmaca oyunu prototipi; dokunmatik fizik ve bölüm akışı.',
      },
      accent: 'slate',
    },
    tagline: {
      en: 'Unity Mobile puzzle game featuring layered plate physics, ordered screw extraction, and touch controls.',
      tr: 'Katmanlı plaka fiziği, sıralı vida sökme mantığı ve dokunmatik kontrollere sahip Unity Mobil bulmaca oyunu.',
    },
    description: {
      en: 'Mobile puzzle game developed in Unity and C# centered around multi-layered mechanical boards. Players strategically unscrew pins in valid order to release overlapping plates without jamming slots.',
      tr: 'Çok katmanlı mekanik tahtalar etrafında tasarlanan Unity ve C# mobil bulmaca oyunu. Oyuncular slotları kilitlemeden üst üste binen plakaları serbest bırakmak için vidaları doğru sırayla söker.',
    },
    architectureNote: {
      en: '2D rigidbody/joint plate physics, layer-collision masks, slot state validation, and modular level configuration in Unity C#.',
      tr: 'Unity C# ile 2D fizik/eklem tabanlı plaka mekaniği, katman çarpışma maskeleri, slot durum doğrulaması ve modüler seviye yapısı.',
    },
    stack: ['Unity', 'C#', 'Unity Mobile', '2D Physics'],
    images: [],
  },
  {
    id: 'simple-weather-app',
    title: 'Simple Weather App',
    year: '2025',
    category: 'frontend',
    presentation: 'browser',
    tagline: {
      en: 'Lightweight Node.js & Handlebars web application for searching live city weather conditions.',
      tr: 'Şehir bazlı anlık hava durumu araması sunan sade Node.js ve Handlebars web uygulaması.',
    },
    description: {
      en: 'Web application built with Node.js, JavaScript, Handlebars templates/partials, and responsive CSS3. Enables quick global city weather queries with clean routing across Home and About views.',
      tr: 'Node.js, JavaScript, Handlebars şablonları ve responsive CSS3 ile geliştirilen hava durumu web uygulaması. Dünya genelinde şehir araması ve sade sayfa yönlendirmesi sunar.',
    },
    architectureNote: {
      en: 'Express/Node routing with reusable Handlebars partials (templates/), modular utility scripts (src/utils/), and static public assets.',
      tr: 'Yeniden kullanılabilir Handlebars parçaları (templates/), modüler yardımcı fonksiyonlar (src/utils/) ve statik varlıklarla temiz Node.js yapısı.',
    },
    stack: ['JavaScript', 'Node.js', 'Handlebars', 'CSS3'],
    github: 'https://github.com/rdmrcn/Simple-Weather-App-',
    images: [
      {
        src: '/projects/weather.png',
        label: { en: 'City Search UI', tr: 'Şehir Arama Arayüzü' },
        alt: { en: 'Simple Weather App city search web interface', tr: 'Simple Weather App şehir arama web arayüzü' },
      },
    ],
  },
  {
    id: 'face-tracker-ai',
    title: 'Face Tracker with AI',
    year: '2025',
    category: 'other',
    presentation: 'code-card',
    originBadge: { en: 'Python · Computer Vision', tr: 'Python · Görüntü İşleme' },
    cardMeta: {
      eyebrow: { en: 'Python · OpenCV Computer Vision', tr: 'Python · OpenCV Görüntü İşleme' },
      subtitle: {
        en: 'Real-time webcam face detection using Haar Cascade Classifier',
        tr: 'Haar Cascade sınıflandırıcı ile gerçek zamanlı yüz tespiti',
      },
      accent: 'slate',
      snippet: [
        'face_cascade = cv2.CascadeClassifier(',
        '  "haarcascade_frontalface_default.xml"',
        ')',
        'gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)',
        'faces = face_cascade.detectMultiScale(gray, 1.1, 4)',
      ],
    },
    tagline: {
      en: 'Real-time webcam face detection and bounding-box tracking built in Python with OpenCV Haar Cascades.',
      tr: 'Python ve OpenCV Haar Cascade sınıflandırıcısıyla geliştirilen gerçek zamanlı kamera yüz takip uygulaması.',
    },
    description: {
      en: 'Computer vision application in Python using OpenCV and a pre-trained Haar Cascade classifier (haarcascade_frontalface_default.xml) to convert live webcam frames to grayscale and highlight detected faces in real time.',
      tr: 'OpenCV ve önceden eğitilmiş Haar Cascade sınıflandırıcısı (haarcascade_frontalface_default.xml) kullanarak canlı kamera görüntüsünde yüzleri gerçek zamanlı tespit edip çerçeveleyen Python uygulaması.',
    },
    architectureNote: {
      en: 'Continuous cv2.VideoCapture frame loop with grayscale preprocessing, multi-scale cascade detection, and clean keyboard exit handling.',
      tr: 'cv2.VideoCapture kare döngüsü, gri tonlama ön işleme, çok ölçekli cascade tespiti ve temiz kaynak serbest bırakma akışı.',
    },
    stack: ['Python', 'OpenCV', 'Computer Vision', 'Haar Cascade'],
    github: 'https://github.com/rdmrcn/Face-Tracker-with-AI',
    images: [],
  },
  {
    id: 'stock-checker-python',
    title: 'Stock Checker with Python',
    year: '2025',
    category: 'other',
    presentation: 'code-card',
    originBadge: { en: 'Python · Market Data CLI', tr: 'Python · Borsa Veri CLI' },
    cardMeta: {
      eyebrow: { en: 'Python · yfinance Market CLI', tr: 'Python · yfinance Borsa CLI' },
      subtitle: {
        en: 'Fetch latest daily ticker prices (MSFT, AAPL, TSLA) from terminal',
        tr: 'Terminalden anlık hisse fiyatlarını (MSFT, AAPL, TSLA) sorgulama',
      },
      accent: 'emerald',
      snippet: [
        'import yfinance as yf',
        'ticker = input("Stock symbol (e.g. MSFT): ").upper()',
        'hist = yf.Ticker(ticker).history(period="1d")',
        'print(f"{ticker}: ${hist[\'Close\'].iloc[-1]:.2f}")',
      ],
    },
    tagline: {
      en: 'Python CLI utility fetching live daily stock market prices by ticker symbol via yfinance.',
      tr: 'yfinance kütüphanesiyle hisse koduna göre güncel piyasa fiyatlarını çeken Python CLI aracı.',
    },
    description: {
      en: 'Lightweight Python market utility that accepts any stock ticker symbol (such as MSFT, AAPL, or TSLA) and retrieves the latest daily closing/market price via the yfinance API.',
      tr: 'Kullanıcıdan hisse sembolü (ör. MSFT, AAPL, TSLA) alarak yfinance API üzerinden en güncel günlük hisse fiyatını getiren hafif Python terminal aracı.',
    },
    architectureNote: {
      en: 'Interactive CLI prompt wrapping yfinance Ticker history queries for single-day market price lookups.',
      tr: 'Tek günlük piyasa fiyatı sorguları için yfinance Ticker geçmiş API’sini saran etkileşimli CLI akışı.',
    },
    stack: ['Python', 'yfinance', 'CLI', 'Market Data'],
    github: 'https://github.com/rdmrcn/Stock-Checker-with-Python',
    images: [],
  },
]

export const experiences: ExperienceEntry[] = [
  {
    id: 'software-persona',
    organization: 'Software Persona · TNC Group',
    role: {
      en: 'Software Development Intern',
      tr: 'Yazılım Geliştirme Stajyeri',
    },
    period: {
      en: 'May 2026 – Jul 2026',
      tr: 'Mayıs 2026 – Temmuz 2026',
    },
    duration: { en: '3 months', tr: '3 ay' },
    location: { en: 'Istanbul, Türkiye', tr: 'İstanbul, Türkiye' },
    summary: {
      en: 'Shipped React product interfaces, MVC/REST API integrations, and a normalized SQL Server e-commerce reporting schema.',
      tr: 'React tabanlı ürün arayüzleri, MVC/REST API entegrasyonları ve normalize edilmiş SQL Server e-ticaret raporlama veri tabanı geliştirdim.',
    },
    highlights: [
      {
        en: 'Shipped two component-driven React applications (Legendary Gears catalog storefront and TaskFlow CRUD workspace) with responsive layouts, live search, and predictable client state.',
        tr: 'Responsive tasarım, canlı arama ve bileşen tabanlı React mimarisiyle iki web uygulaması (Legendary Gears katalog ve TaskFlow CRUD görev yöneticisi) teslim ettim.',
      },
      {
        en: 'Integrated frontend views with ASP.NET MVC and REST API layers while modeling the 5-table NovaStoreDB schema in SQL Server with PK/FK constraints, JOIN views, and aggregate reporting queries.',
        tr: 'Ön yüz ekranlarını ASP.NET MVC ve REST API katmanlarına bağladım; Microsoft SQL Server üzerinde PK/FK ilişkili 5 tablolu NovaStoreDB şemasını, JOIN view’larını ve rapor sorgularını oluşturdum.',
      },
    ],
    stack: ['React', 'TypeScript', 'JavaScript', 'ASP.NET MVC', 'REST API', 'SQL Server'],
  },
  {
    id: 'tnc-group',
    organization: 'TNC Group · Arch of Sigma',
    role: {
      en: 'Information Systems / IT Intern',
      tr: 'Bilgi Sistemleri / IT Stajyeri',
    },
    period: {
      en: 'Dec 2025 – Feb 2026',
      tr: 'Aralık 2025 – Şubat 2026',
    },
    duration: { en: '2 months', tr: '2 ay' },
    location: { en: 'Istanbul, Türkiye', tr: 'İstanbul, Türkiye' },
    summary: {
      en: 'Supported internal information systems with a backend focus on C#, .NET, Entity Framework, SQL Server, and technical reporting.',
      tr: 'Kurum içi bilgi sistemlerinde C#, .NET, Entity Framework, SQL Server ve teknik raporlama odaklı çalışmalar yürüttüm.',
    },
    highlights: [
      {
        en: 'Contributed to backend workflows and internal data tooling across C#, .NET, Entity Framework, and SQL Server API layers.',
        tr: 'C#, .NET, Entity Framework ve SQL Server API katmanlarıyla kurum içi iş akışlarına ve veri araçlarına katkı sağladım.',
      },
      {
        en: 'Delivered structured technical analysis, operational spreadsheet reporting, and day-to-day IT support for internal teams.',
        tr: 'Teknik analiz, yapısal raporlama ve kurum içi ekipler için günlük bilgi teknolojileri destek süreçlerini yürüttüm.',
      },
    ],
    stack: ['C#', '.NET', 'Entity Framework', 'SQL Server', 'REST API'],
  },
]

export const education = {
  institution: {
    en: 'Istinye University',
    tr: 'İstinye Üniversitesi',
  },
  degree: {
    en: 'B.Sc. in Software Engineering',
    tr: 'Yazılım Mühendisliği (Lisans)',
  },
  period: {
    en: '2023 – 2027 · Final Year (Senior)',
    tr: '2023 – 2027 · 4. Sınıf (Son Sınıf)',
  },
  summary: {
    en: 'Core coursework in data structures, relational database systems, web & mobile application architecture, and end-to-end software delivery.',
    tr: 'Veri yapıları, ilişkisel veri tabanı sistemleri, web ve mobil uygulama mimarisi ile uçtan uca yazılım geliştirme süreçleri odaklı mühendislik eğitimi.',
  },
} as const

export const certifications: readonly {
  title: string
  issuer: string
  date: LocalizedText
}[] = [
  {
    title: 'Foundational C# with Microsoft',
    issuer: 'freeCodeCamp',
    date: { en: 'Dec 2024', tr: 'Ara 2024' },
  },
  {
    title: 'ASP.NET Core MVC',
    issuer: 'Turkcell Geleceği Yazanlar',
    date: { en: 'Nov 2025', tr: 'Kas 2025' },
  },
  {
    title: 'Google IT Support',
    issuer: 'Google',
    date: { en: 'Dec 2025', tr: 'Ara 2025' },
  },
  {
    title: 'HTML, CSS & JavaScript Certification',
    issuer: 'Udemy',
    date: { en: 'Nov 2025', tr: 'Kas 2025' },
  },
  {
    title: 'Unity Game Development',
    issuer: 'BTK Akademi',
    date: { en: 'Jul 2024', tr: 'Tem 2024' },
  },
]

export const spokenLanguages = [
  {
    name: { en: 'Turkish', tr: 'Türkçe' },
    level: { en: 'Native', tr: 'Ana dil' },
  },
  {
    name: { en: 'Russian', tr: 'Rusça' },
    level: { en: 'Native / Bilingual', tr: 'Ana dil / İki dilli' },
  },
  {
    name: { en: 'English', tr: 'İngilizce' },
    level: { en: 'Full professional', tr: 'İleri düzey profesyonel' },
  },
  {
    name: { en: 'German', tr: 'Almanca' },
    level: { en: 'Limited working', tr: 'Temel çalışma düzeyi' },
  },
] as const

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'frontend',
    index: '01',
    title: { en: 'Frontend & Web Software Dev', tr: 'Frontend ve Web Yazılım Geliştirme' },
    summary: {
      en: 'Component architecture, strict TypeScript state modeling, accessible UI primitives, and Core Web Vitals optimization.',
      tr: 'Bileşen mimarisi, strict TypeScript state modellemesi, erişilebilir arayüzler ve Core Web Vitals optimizasyonu.',
    },
    core: [
      'React 19',
      'Next.js (App Router)',
      'TypeScript',
      'JavaScript',
      'Tailwind CSS',
      'Vite',
      'Zustand',
      'TanStack Query',
      'Zod',
    ],
    working: ['React Hook Form', 'shadcn/ui & Base UI', 'Vitest & Playwright'],
  },
  {
    id: 'backend',
    index: '02',
    title: { en: 'Backend, MVC 5 & SQL Server', tr: 'Backend, MVC 5 ve SQL Server' },
    summary: {
      en: 'RESTful API design, ASP.NET MVC 5 & .NET architecture, server-side validation, JWT/RBAC auth, and normalized SQL Server databases.',
      tr: 'REST API tasarımı, ASP.NET MVC 5 ve .NET mimarisi, sunucu doğrulama katmanları, JWT/RBAC yetkilendirme ve normalize SQL Server veri tabanları.',
    },
    core: [
      'C#',
      'ASP.NET MVC 5 / .NET',
      'Microsoft SQL Server',
      'T-SQL & Reporting Views',
      'Entity Framework',
      'REST APIs',
      'Node.js & Express',
    ],
    working: ['Java', 'LINQ', 'MongoDB'],
  },
  {
    id: 'mobile',
    index: '03',
    title: { en: 'Mobile Dev (iOS & Android)', tr: 'Mobil Geliştirme (iOS & Android)' },
    summary: {
      en: 'Native and cross-platform mobile applications spanning iOS (Swift), Android (Java), and Flutter/Dart with clean state and API flows.',
      tr: 'iOS (Swift), Android (Java) ve Flutter/Dart ile native ve çapraz platform mobil uygulamalar, akıcı gezinme ve API entegrasyonu.',
    },
    core: [
      'Flutter',
      'Dart',
      'Swift (iOS Development)',
      'Android Development',
      'Java',
      'Mobile-First Responsive UX',
    ],
    working: ['JSON Data Modeling', 'REST API Integration'],
  },
  {
    id: 'game-delivery',
    index: '04',
    title: { en: 'Game Dev, Systems & Delivery', tr: 'Oyun Geliştirme, Sistemler ve Yayınlama' },
    summary: {
      en: 'Mobile game mechanics and prototypes in Unity (C#) and C++, backed by automated testing, GitHub Actions CI, and production deployments.',
      tr: 'Unity (C#) ve C++ ile oyun mekanikleri ve prototipler; otomatik test, GitHub Actions CI ve üretim dağıtımlarıyla destekli.',
    },
    core: ['Unity (C#)', 'C++', 'C# Gameplay Systems', 'Git & GitHub Actions', 'Vercel'],
    working: ['Algorithms & Flood-Fill', 'ESLint & Oxlint', 'Lighthouse & SEO'],
  },
]
