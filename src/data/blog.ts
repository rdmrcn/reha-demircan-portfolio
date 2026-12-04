import type { LocalizedText } from '../lib/locale-context'

export type BlogCategory = 'backend' | 'api' | 'frontend' | 'database'
export type BlogFilter = 'all' | BlogCategory

export type BlogCodeBlock = {
  lang: string
  filename?: string
  snippet: string
}

export type BlogSection = {
  heading: LocalizedText
  paragraphs: LocalizedText[]
  code?: BlogCodeBlock
}

export type BlogPost = {
  slug: string
  category: BlogCategory
  date: LocalizedText
  readTime: LocalizedText
  title: LocalizedText
  excerpt: LocalizedText
  tags: string[]
  cover: {
    eyebrow: string
    headline: LocalizedText
    subline: LocalizedText
    codePreview: string[]
    accent: 'terracotta' | 'emerald' | 'amber' | 'slate'
  }
  sections: BlogSection[]
  takeaways: LocalizedText[]
}

export const blogCategoryLabels: Record<BlogCategory, LocalizedText> = {
  backend: { en: 'Backend', tr: 'Backend' },
  api: { en: 'API', tr: 'API' },
  frontend: { en: 'Frontend', tr: 'Frontend' },
  database: { en: 'Database', tr: 'Veri Tabanı' },
}

export const blogCopy = {
  eyebrow: { en: 'Engineering Notes', tr: 'Mühendislik Yazıları' },
  homeEyebrow: { en: '03 · Engineering Blog', tr: '03 · Teknik Yazılar' },
  homeTitle: {
    en: 'Notes on MVC 5, REST APIs, Next.js & SQL Server.',
    tr: 'MVC 5, REST API, Next.js ve SQL Server üzerine notlar.',
  },
  homeDescription: {
    en: 'Short, practical write-ups documenting architecture patterns and lessons from real projects.',
    tr: 'Gerçek projelerde karşılaştığım mimari kararları ve pratik çözümleri özetleyen teknik yazılar.',
  },
  viewAllPosts: { en: 'Read all articles', tr: 'Tüm yazıları gör' },
  pageTitle: { en: 'Engineering Blog', tr: 'Mühendislik Bloğu' },
  pageSubtitle: {
    en: 'Practical guides on ASP.NET MVC 5, REST API design, TypeScript architecture, and relational databases.',
    tr: 'ASP.NET MVC 5, REST API tasarımı, TypeScript mimarisi ve ilişkisel veri tabanları üzerine pratik teknik notlar.',
  },
  allCategories: { en: 'All', tr: 'Tümü' },
  backToBlog: { en: 'Back to Blog', tr: 'Bloğa dön' },
  readArticle: { en: 'Read article', tr: 'Yazıyı oku' },
  copyCode: { en: 'Copy', tr: 'Kopyala' },
  copiedCode: { en: 'Copied', tr: 'Kopyalandı' },
  takeawaysTitle: { en: 'Key Takeaways', tr: 'Özet Çıkarımlar' },
  moreArticles: { en: 'More Engineering Notes', tr: 'Diğer Teknik Yazılar' },
  filterAria: { en: 'Filter articles by topic', tr: 'Yazıları konuya göre filtrele' },
} as const

export const blogPosts: BlogPost[] = [
  {
    slug: 'aspnet-mvc5-to-rest-api',
    category: 'backend',
    date: { en: 'Nov 2026', tr: 'Kas 2026' },
    readTime: { en: '6 min read', tr: '6 dk okuma' },
    title: {
      en: 'ASP.NET MVC 5 & REST API Architecture: Clean Separation in C#/.NET',
      tr: 'ASP.NET MVC 5 ve REST API Mimarisi: C#/.NET’te Temiz Katman Ayrımı',
    },
    excerpt: {
      en: 'How to move from fat MVC 5 controllers tightly coupled to Entity Framework models toward clean DTOs, service boundaries, and predictable HTTP status codes.',
      tr: 'Entity Framework modellerine doğrudan bağlı şişkin MVC 5 controller yapısından temiz DTO’lara, servis katmanına ve tutarlı REST API yanıtlarına geçiş rehberi.',
    },
    tags: ['ASP.NET MVC 5', 'C#', 'REST API', 'Entity Framework'],
    cover: {
      eyebrow: 'BACKEND · C# / .NET',
      headline: {
        en: 'ASP.NET MVC 5 & REST API',
        tr: 'ASP.NET MVC 5 ve REST API',
      },
      subline: {
        en: 'Clean layers from Controller to SQL',
        tr: 'Controller’dan SQL’e temiz katmanlar',
      },
      codePreview: [
        '[HttpPost, Route("api/orders")]',
        'public IHttpActionResult Create(OrderDto dto)',
        '{',
        '  if (!ModelState.IsValid) return BadRequest();',
        '  var res = _orders.Create(dto);',
        '  return Created($"/api/orders/{res.Id}", res);',
        '}',
      ],
      accent: 'terracotta',
    },
    sections: [
      {
        heading: {
          en: '1. Keep Controllers Thin and Never Expose EF Entities',
          tr: '1. Controller’ları İnce Tutun ve EF Entity’lerini Dışarı Açmayın',
        },
        paragraphs: [
          {
            en: 'In classic ASP.NET MVC 5 apps, it is tempting to query DbContext directly inside a controller action and pass the Entity Framework entity straight to Razor views or Json(). That shortcut works on day one, then breaks as soon as a table gains an internal column, navigation cycle, or validation rule.',
            tr: 'Klasik ASP.NET MVC 5 projelerinde DbContext’i doğrudan controller içinde sorgulayıp Entity Framework nesnesini Razor view’a veya Json() yanıtına göndermek hızlı görünür. Ancak tabloya hassas bir alan, ilişkisel döngü veya yeni iş kuralı eklendiğinde bu yaklaşım hemen kırılır.',
          },
          {
            en: 'Introduce explicit Request/Response DTOs (or ViewModels for Razor) at the boundary. Your controller only validates input, calls a service method, and translates the result into an HTTP status code.',
            tr: 'Sınır katmanında açık Request/Response DTO’ları (Razor tarafında ViewModel) tanımlayın. Controller yalnızca isteği doğrulasın, servis katmanını çağırsın ve sonucu doğru HTTP durum koduna çevirsin.',
          },
        ],
        code: {
          lang: 'csharp',
          filename: 'OrdersApiController.cs',
          snippet: `[RoutePrefix("api/v1/orders")]
public class OrdersApiController : ApiController
{
    private readonly IOrderService _orders;

    public OrdersApiController(IOrderService orders) => _orders = orders;

    [HttpGet, Route("{id:int}")]
    public async Task<IHttpActionResult> GetById(int id)
    {
        var order = await _orders.GetSummaryAsync(id);
        if (order is null) return NotFound();
        return Ok(order); // OrderSummaryDto, never raw EF entity
    }

    [HttpPost, Route("")]
    public async Task<IHttpActionResult> Create([FromBody] CreateOrderRequest request)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        var created = await _orders.CreateAsync(request);
        return Created($"api/v1/orders/{created.Id}", created);
    }
}`,
        },
      },
      {
        heading: {
          en: '2. Project Directly to DTOs with LINQ (.Select + AsNoTracking)',
          tr: '2. LINQ ile Doğrudan DTO’ya Projeksiyon Yapın (.Select + AsNoTracking)',
        },
        paragraphs: [
          {
            en: 'For read-only GET endpoints, avoid loading full entity graphs into the change tracker. Project directly into your DTO inside LINQ and chain AsNoTracking() so SQL Server only transfers the columns the client actually needs.',
            tr: 'Salt okunur GET uç noktalarında tüm entity grafiğini change tracker’a yüklemekten kaçının. LINQ içinde doğrudan DTO’ya projeksiyon yapıp AsNoTracking() ekleyerek SQL Server’dan yalnızca gerekli sütunları çekin.',
          },
        ],
        code: {
          lang: 'csharp',
          filename: 'OrderService.cs',
          snippet: `public Task<OrderSummaryDto?> GetSummaryAsync(int id)
{
    return _db.Orders
        .AsNoTracking()
        .Where(o => o.Id == id)
        .Select(o => new OrderSummaryDto
        {
            Id = o.Id,
            CustomerName = o.Customer.FullName,
            TotalAmount = o.OrderDetails.Sum(d => d.Quantity * d.UnitPrice),
            CreatedAtUtc = o.CreatedAtUtc
        })
        .FirstOrDefaultAsync();
}`,
        },
      },
      {
        heading: {
          en: '3. Standardize Error Responses Across MVC & Web API',
          tr: '3. MVC ve Web API Genelinde Hata Formatını Standartlaştırın',
        },
        paragraphs: [
          {
            en: 'Frontend clients (React, Next.js, or Flutter) should never have to guess whether an error returned plain text, an HTML yellow screen, or a custom object. Use a single exception filter that emits consistent JSON error envelopes with machine-readable error codes alongside HTTP 400, 404, 409, and 500 statuses.',
            tr: 'Ön yüz istemcileri (React, Next.js veya Flutter), bir hata yanıtının düz metin mi yoksa HTML mi döneceğini tahmin etmek zorunda kalmamalıdır. Tek bir global exception filter ile 400, 404, 409 ve 500 durumlarında tutarlı ve makine tarafından okunabilir JSON hata şeması döndürün.',
          },
        ],
      },
    ],
    takeaways: [
      {
        en: 'Keep MVC 5 / Web API controllers focused on HTTP orchestration; move business rules into testable services.',
        tr: 'MVC 5 / Web API controller’larını yalnızca HTTP yönlendirmesine odaklayın; iş kurallarını test edilebilir servislere taşıyın.',
      },
      {
        en: 'Use explicit DTOs + AsNoTracking() projections to prevent over-posting, circular JSON, and unnecessary SQL reads.',
        tr: 'Over-posting, döngüsel JSON ve gereksiz SQL okumalarını önlemek için açık DTO’lar ve AsNoTracking() projeksiyonları kullanın.',
      },
      {
        en: 'Return consistent status codes (201 Created, 400 Bad Request, 404 Not Found, 409 Conflict) so frontend apps stay predictable.',
        tr: 'Ön yüz uygulamalarının öngörülebilir çalışması için tutarlı HTTP durum kodları (201, 400, 404, 409) döndürün.',
      },
    ],
  },
  {
    slug: 'rest-api-design-rules',
    category: 'api',
    date: { en: 'Nov 2026', tr: 'Kas 2026' },
    readTime: { en: '5 min read', tr: '5 dk okuma' },
    title: {
      en: '6 Practical Rules for Designing Clean, Predictable REST APIs',
      tr: 'Temiz ve Güvenli REST API Tasarımı İçin 6 Pratik Kural',
    },
    excerpt: {
      en: 'Six concrete API design habits I rely on across Express 5 and ASP.NET backends—from resource naming and Zod validation to idempotent error codes and rate limiting.',
      tr: 'Express 5 ve ASP.NET projelerimde kullandığım altı temel API kuralı: kaynak odaklı rota tasarımı, Zod doğrulaması, tutarlı hata kodları ve hız sınırlama.',
    },
    tags: ['REST API', 'Express 5', 'Zod', 'Security'],
    cover: {
      eyebrow: 'API DESIGN · EXPRESS / .NET',
      headline: {
        en: '6 Rules for Clean REST APIs',
        tr: 'Temiz REST API İçin 6 Kural',
      },
      subline: {
        en: 'Predictable contracts for web & mobile',
        tr: 'Web ve mobil için öngörülebilir sözleşmeler',
      },
      codePreview: [
        'POST /api/v1/checkout',
        '409 Conflict',
        '{',
        '  "code": "price_mismatch",',
        '  "expectedTotal": 1480,',
        '  "recalculatedTotal": 1620',
        '}',
      ],
      accent: 'emerald',
    },
    sections: [
      {
        heading: {
          en: '1. Model Nouns in URLs, Actions in HTTP Verbs',
          tr: '1. URL’lerde İsim, HTTP Metodlarında Eylem Kullanın',
        },
        paragraphs: [
          {
            en: 'Avoid RPC-style paths like /api/getAllProducts or /api/deleteOrderById. Use plural resource nouns paired with standard HTTP verbs: GET /api/v1/products, POST /api/v1/orders, PATCH /api/v1/tasks/:id. Any engineer reading the route immediately knows its caching and idempotency semantics.',
            tr: '/api/getAllProducts veya /api/deleteOrderById gibi RPC tarzı rotalar yerine çoğul kaynak isimleri ve standart HTTP metodları kullanın: GET /api/v1/products, POST /api/v1/orders, PATCH /api/v1/tasks/:id. Bu sayede API sözleşmesi ilk bakışta anlaşılır.',
          },
        ],
      },
      {
        heading: {
          en: '2. Validate Every Boundary with Shared Schemas',
          tr: '2. Her Giriş Sınırını Ortak Şemalarla Doğrulayın',
        },
        paragraphs: [
          {
            en: 'In TypeScript monorepos like Fathom Operations System, keeping Zod schemas inside packages/shared ensures the React form and Express route enforce the exact same rules. Never trust client-side validation alone.',
            tr: 'Fathom Operations System gibi TypeScript monorepo yapılarında Zod şemalarını packages/shared altında tutmak, React formu ile Express sunucusunun birebir aynı kuralları uygulamasını sağlar. İstemci doğrulamasına asla tek başına güvenmeyin.',
          },
        ],
        code: {
          lang: 'typescript',
          filename: 'packages/shared/taskSchema.ts',
          snippet: `import { z } from 'zod'

export const CreateTaskSchema = z.object({
  title: z.string().trim().min(2).max(140),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  projectId: z.number().int().positive(),
  assigneeId: z.number().int().positive().nullable().optional(),
})

export type CreateTaskDto = z.infer<typeof CreateTaskSchema>`,
        },
      },
      {
        heading: {
          en: '3. Use Specific Status Codes, Server-Side Totals, and Rate Limits',
          tr: '3. Anlamlı Durum Kodları, Sunucu Hesaplaması ve Hız Sınırı Kullanın',
        },
        paragraphs: [
          {
            en: 'Three habits prevent the majority of real-world API bugs: return 409 Conflict for stale state instead of generic 400s, recompute prices and permissions strictly on the server, and put lightweight IP/token rate limits on auth and AI endpoints from day one.',
            tr: 'Gerçek projelerdeki API hatalarının büyük kısmını üç alışkanlık önler: çakışan durumlarda genel 400 yerine 409 Conflict dönün, fiyat ve yetki kontrollerini yalnızca sunucuda hesaplayın ve kimlik doğrulama / AI uç noktalarına ilk günden hız sınırı (rate limit) ekleyin.',
          },
        ],
      },
    ],
    takeaways: [
      {
        en: 'Use plural resource routes + standard HTTP verbs so contracts stay self-documenting.',
        tr: 'Kendi kendini belgeleyen API’ler için çoğul kaynak rotaları ve standart HTTP metodları kullanın.',
      },
      {
        en: 'Share Zod or DTO schemas between frontend and backend to eliminate contract drift.',
        tr: 'Frontend ve backend arasındaki şema kaymasını önlemek için ortak Zod/DTO tanımları paylaşın.',
      },
      {
        en: 'Treat every client payload as untrusted: recalculate prices, enforce RBAC, and rate-limit public endpoints.',
        tr: 'İstemciden gelen her veriyi güvenilmez kabul edin: fiyatları sunucuda hesaplayın, RBAC ve hız sınırı uygulayın.',
      },
    ],
  },
  {
    slug: 'zero-trust-ecommerce-pricing',
    category: 'frontend',
    date: { en: 'Oct 2026', tr: 'Eki 2026' },
    readTime: { en: '5 min read', tr: '5 dk okuma' },
    title: {
      en: 'Zero-Trust Server Pricing: Preventing Stale Cart Bugs in Next.js',
      tr: 'Next.js E-Ticarette Sıfır-Güven Sunucu Fiyatlaması ve Sepet Doğrulama',
    },
    excerpt: {
      en: 'Architecture notes from FORGE Supplements: isolating pure priceCart() domain logic, rejecting stale totals with 409 price_mismatch, and designing swappable payment seams.',
      tr: 'FORGE Supplements projesinden mimari notlar: saf priceCart() domain katmanı, 409 price_mismatch doğrulaması ve değiştirilebilir ödeme/sipariş arayüzleri.',
    },
    tags: ['Next.js 16', 'TypeScript', 'Architecture', 'Vitest'],
    cover: {
      eyebrow: 'ARCHITECTURE · NEXT.JS 16',
      headline: {
        en: 'Zero-Trust Cart Pricing',
        tr: 'Sıfır-Güven Sepet Fiyatlaması',
      },
      subline: {
        en: 'Pure domain math + 409 conflict guards',
        tr: 'Saf domain matematiği + 409 koruma',
      },
      codePreview: [
        'const priced = priceCart(items, coupon, country)',
        'if (priced.totalCents !== body.clientTotalCents) {',
        '  return NextResponse.json(',
        '    { code: "price_mismatch", priced },',
        '    { status: 409 }',
        '  )',
        '}',
      ],
      accent: 'amber',
    },
    sections: [
      {
        heading: {
          en: 'Why Client Cart Totals Cannot Be Trusted',
          tr: 'İstemci Sepet Toplamına Neden Güvenilmez?',
        },
        paragraphs: [
          {
            en: 'A visitor can keep a checkout tab open for hours while a discount expires, a SKU sells out, or shipping thresholds change—or modify browser state directly. Sending a total from Zustand to /api/orders couples pricing authority to the browser.',
            tr: 'Kullanıcı ödeme sekmesini saatlerce açık bırakabilir; bu sürede indirim kodu bitebilir, ürün stoğu tükenebilir veya tarayıcı state’i değiştirilebilir. Zustand sepet toplamını doğrudan sipariş API’sine göndermek fiyat otoritesini istemciye bırakmak demektir.',
          },
          {
            en: 'In FORGE Supplements, the browser only submits variantId, quantity, coupon code, and shipping country. The server runs the exact same pure priceCart() function against the canonical catalog and compares it against the total the user saw.',
            tr: 'FORGE Supplements’ta tarayıcı yalnızca variantId, adet, kupon kodu ve teslimat ülkesini gönderir. Sunucu aynı saf priceCart() fonksiyonunu gerçek katalog verisiyle yeniden çalıştırır ve kullanıcının gördüğü toplamla karşılaştırır.',
          },
        ],
        code: {
          lang: 'typescript',
          filename: 'src/server/orders/service.ts',
          snippet: `export async function submitOrder(input: CheckoutInput, deps: OrderDeps) {
  const priced = priceCart(input.items, input.couponCode, input.country)

  if (priced.totalCents !== input.expectedTotalCents) {
    return {
      ok: false as const,
      status: 409,
      code: 'price_mismatch' as const,
      priced,
    }
  }

  const charge = await deps.payment.authorize(priced.totalCents, input.currency)
  const order = await deps.orders.save({ priced, paymentRef: charge.id })
  return { ok: true as const, status: 201, order }
}`,
        },
      },
      {
        heading: {
          en: 'Testing Pure Domain Logic Without Spinning Up a Browser',
          tr: 'Tarayıcı Açmadan Saf Domain Mantığını Test Etmek',
        },
        paragraphs: [
          {
            en: 'Because priceCart() has zero React or database dependencies, all 77 Vitest unit tests covering country thresholds, promo stacking, and stock caps run in milliseconds—leaving the 49 Playwright E2E tests to focus on real user journeys.',
            tr: 'priceCart() fonksiyonu React veya veri tabanı bağımlılığı taşımadığı için ülke kargo eşikleri, indirim kodları ve stok limitlerini test eden 77 Vitest birim testi milisaniyeler içinde çalışır; 49 Playwright E2E testi ise gerçek kullanıcı akışlarına odaklanır.',
          },
        ],
      },
    ],
    takeaways: [
      {
        en: 'Keep pricing, discounts, and shipping rules in pure TypeScript modules shared by UI previews and server validation.',
        tr: 'Fiyat, indirim ve kargo kurallarını hem UI ön izlemesi hem sunucu doğrulaması için saf TypeScript modüllerinde tutun.',
      },
      {
        en: 'Return 409 price_mismatch with recalculated totals so the UI can refresh transparently before charging.',
        tr: 'Fiyat farkında yeniden hesaplanan toplamla 409 price_mismatch dönerek kullanıcıya şeffaf güncelleme sunun.',
      },
    ],
  },
  {
    slug: 'sql-server-reporting-views',
    category: 'database',
    date: { en: 'Oct 2026', tr: 'Eki 2026' },
    readTime: { en: '5 min read', tr: '5 dk okuma' },
    title: {
      en: 'Safe SQL Server Reporting Views & Least-Privilege Access for AI Tools',
      tr: 'SQL Server’da Güvenli Raporlama View’ları ve En Az Yetkili AI Sorgu Erişimi',
    },
    excerpt: {
      en: 'How I isolated read-only reporting views and a dedicated reporting_reader SQL Server login in Fathom Operations System so tool-using AI queries stay safe by construction.',
      tr: 'Fathom Operations System’de araç kullanan AI asistanın yalnızca izinli raporlama view’larını okuyabilmesi için reporting_reader SQL Server oturumu ve T-SQL katman tasarımı.',
    },
    tags: ['SQL Server', 'T-SQL', 'Security', 'RBAC'],
    cover: {
      eyebrow: 'DATABASE · SQL SERVER 2022',
      headline: {
        en: 'Least-Privilege SQL Views',
        tr: 'En Az Yetkili SQL View’ları',
      },
      subline: {
        en: 'Safe reporting boundaries for AI & BI',
        tr: 'AI ve raporlama için güvenli sınırlar',
      },
      codePreview: [
        'CREATE VIEW dbo.vw_ProjectWorkload AS',
        'SELECT p.Code, t.Status, COUNT(*) AS TaskCount',
        'FROM dbo.Tasks t JOIN dbo.Projects p ON p.Id = t.ProjectId',
        'GROUP BY p.Code, t.Status;',
        'GRANT SELECT ON dbo.vw_ProjectWorkload TO reporting_reader;',
      ],
      accent: 'slate',
    },
    sections: [
      {
        heading: {
          en: 'Defense in Depth: Never Rely on Prompt Instructions Alone',
          tr: 'Derinlemesine Savunma: Yalnızca Prompt Kurallarına Güvenmeyin',
        },
        paragraphs: [
          {
            en: 'When building an operational AI assistant that answers questions like "which sprint tasks are overdue?", telling the prompt "only run SELECT queries" is not security. Even an AST/regex SQL guard in Node.js is only layer one.',
            tr: '"Hangi sprint görevleri gecikti?" gibi soruları yanıtlayan bir AI asistanı geliştirirken prompt içine "sadece SELECT çalıştır" yazmak güvenlik değildir. Node.js tarafındaki SQL kontrolü dahi yalnızca ilk savunma katmanıdır.',
          },
          {
            en: 'The real boundary lives inside Microsoft SQL Server: expose curated reporting views that omit password hashes, refresh tokens, and PII, then connect the reporting pool with a dedicated SQL login that has SELECT permission exclusively on those views.',
            tr: 'Asıl güvenlik sınırı Microsoft SQL Server içindedir: parola özetlerini, yenileme token’larını ve hassas kişisel verileri dışarıda bırakan raporlama view’ları oluşturun ve rapor bağlantı havuzunu yalnızca bu view’larda SELECT yetkisi olan ayrı bir SQL kullanıcısıyla bağlayın.',
          },
        ],
        code: {
          lang: 'sql',
          filename: 'reporting_views.sql',
          snippet: `CREATE OR ALTER VIEW dbo.vw_ProjectWorkload AS
SELECT
    p.Code        AS ProjectCode,
    p.Name        AS ProjectName,
    t.Status,
    COUNT(*)      AS TaskCount
FROM dbo.Tasks t
INNER JOIN dbo.Projects p ON p.Id = t.ProjectId
GROUP BY p.Code, p.Name, t.Status;
GO

-- Restricted database principal used solely by reporting & AI tools
DENY INSERT, UPDATE, DELETE, ALTER ON DATABASE::FathomOps TO reporting_reader;
GRANT SELECT ON dbo.vw_ProjectWorkload TO reporting_reader;`,
        },
      },
      {
        heading: {
          en: 'Atomic Task Keys Without Race Conditions',
          tr: 'Yarış Durumu Olmadan Atomik Görev Anahtarı Üretimi',
        },
        paragraphs: [
          {
            en: 'For write paths like issuing sequential task keys (OPS-104, OPS-105), avoid SELECT MAX(Seq) + 1 in application code. Updating a project counter inside SQL Server with an OUTPUT inserted.NextSeq clause guarantees uniqueness under concurrent requests.',
            tr: 'Sıralı görev anahtarı (OPS-104, OPS-105) üretirken uygulama kodunda SELECT MAX(Seq) + 1 yapmak eşzamanlı isteklerde çakışmaya yol açar. Proje sayacını SQL Server içinde OUTPUT inserted.NextSeq ile atomik artırmak çakışmasız anahtar üretimini garanti eder.',
          },
        ],
      },
    ],
    takeaways: [
      {
        en: 'Enforce read-only boundaries at the database engine level via dedicated views and least-privilege SQL logins.',
        tr: 'Salt okunur sınırları özel view’lar ve en az yetkili SQL kullanıcılarıyla doğrudan veri tabanı motorunda zorlayın.',
      },
      {
        en: 'Combine application-level query guards with SQL Server permissions so no single layer is a single point of failure.',
        tr: 'Tek nokta hatasını önlemek için uygulama katmanı SQL doğrulamasını SQL Server yetkileriyle birlikte kullanın.',
      },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}
