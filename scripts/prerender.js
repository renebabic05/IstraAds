import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c')

const alternates = (href, langs) => [...langs.map((c) => `<link rel="alternate" hreflang="${c}" href="${href(c)}" />`), `<link rel="alternate" hreflang="x-default" href="${href('hr')}" />`].join('\n  ')

// Engleska i talijanska početna nastaju iz izgrađene hrvatske: mijenja se samo <head>.
const HOME_META = {
  en: {
    title: 'Marketing in Istria | Digital Marketing and Web Design | IstraAds',
    description: 'Marketing in Istria: websites, SEO, GEO, Google and Meta ads. IstraAds helps businesses in Pula, Poreč, Rovinj, Novigrad, Umag and all of Istria reach customers.',
    ogTitle: 'Marketing in Istria | IstraAds',
    ogDescription: 'Digital marketing, websites, SEO, GEO and online advertising for businesses in Istria.',
    area: 'Istria County', country: 'Croatia', catalog: 'Services'
  },
  it: {
    title: 'Marketing in Istria | Marketing digitale e siti web | IstraAds',
    description: 'Marketing in Istria: siti web, SEO, GEO, annunci Google e Meta. IstraAds aiuta le aziende di Pola, Parenzo, Rovigno, Cittanova, Umago e di tutta l’Istria.',
    ogTitle: 'Marketing in Istria | IstraAds',
    ogDescription: 'Marketing digitale, siti web, SEO, GEO e pubblicità online per le aziende in Istria.',
    area: 'Regione Istriana', country: 'Croazia', catalog: 'Servizi'
  }
}

function homeHead(html, content, url) {
  const { lang, t } = content
  const m = HOME_META[lang]
  const put = (re, value) => {
    if (!re.test(html)) throw new Error(`Head element not found: ${re}`)
    html = html.replace(re, (_, a, b) => a + value + b)
  }
  put(/(<html lang=")hr(")/, lang)
  put(/(<title>)[^<]*(<\/title>)/, esc(m.title))
  put(/(<meta name="description" content=")[^"]*(")/, esc(m.description))
  put(/(<link rel="canonical" href=")[^"]*(")/, url)
  put(/(<meta property="og:locale" content=")[^"]*(")/, t.page.locale)
  put(/(<meta property="og:title" content=")[^"]*(")/, esc(m.ogTitle))
  put(/(<meta property="og:description" content=")[^"]*(")/, esc(m.ogDescription))
  put(/(<meta property="og:url" content=")[^"]*(")/, url)
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, a, raw, b) => {
    const data = JSON.parse(raw)
    const [org, web] = data['@graph']
    org.description = m.ogDescription
    org.areaServed[0].name = m.area
    org.areaServed.at(-1).name = m.country
    org.hasOfferCatalog = { '@type': 'OfferCatalog', name: m.catalog, itemListElement: t.services.cards.map(([name]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })) }
    Object.assign(web, { '@id': `${url}#web`, url, inLanguage: lang })
    return a + json(data) + b
  })
}

function localPage(page, content, i18n, SITE, assets, motion, footer) {
  const { lang, t, locations, croatia } = content
  const { homePath, placePath, LANGS } = i18n
  const abs = (path) => SITE + path
  const url = abs(placePath(lang, page.slug))
  const home = homePath(lang)
  const anchor = (id) => `${home}#${id}`
  const others = [...locations, croatia].filter((l) => l.slug !== page.slug)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', '@id': `${url}#usluga`, name: t.page.serviceName(page.name),
        serviceType: t.page.serviceType, description: page.description, url, inLanguage: lang,
        provider: { '@type': 'ProfessionalService', '@id': `${SITE}/#organizacija`, name: 'IstraAds', url: `${SITE}/` },
        areaServed: { '@type': page === croatia ? 'Country' : 'Place', name: page.name }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t.page.home, item: abs(home) },
          { '@type': 'ListItem', position: 2, name: t.page.heading(page.name), item: url }
        ]
      }
    ]
  }
  const switcher = `<nav class="langs" aria-label="${esc(t.header.language)}">${LANGS.map((code) => `<a href="${placePath(code, page.slug)}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="true"' : ''}>${code.toUpperCase()}</a>`).join('')}</nav>`
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}" />
  <link rel="canonical" href="${url}" />
  ${alternates((code) => abs(placePath(code, page.slug)), LANGS)}
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="${t.page.locale}" />
  <meta property="og:site_name" content="IstraAds" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.description)}" />
  <meta property="og:url" content="${url}" />
  <script type="application/ld+json">${json(schema)}</script>
  ${assets}
  <script src="/cookie-notice.js" defer></script>
</head>
<body>
<div class="istraads-landing">
  <main>
    <section class="hero hero-local">
      <div class="container">
        <header class="topbar">
          <a class="brand" href="${home}" aria-label="${esc(t.header.home)}"><img class="brand-logo" src="/logo.webp" alt="" width="88" height="88"><span class="brand-name">IstraAds</span></a>
          <div class="top-actions">${switcher}<a class="nav-link" href="${anchor('kontakt')}">${esc(t.page.enquire)}</a></div>
        </header>
        <div class="lead">
          <nav class="crumbs" aria-label="${esc(t.page.crumbs)}"><a href="${home}">${esc(t.page.home)}</a> <span aria-hidden="true">/</span> ${esc(page.name)}</nav>
          <h1>${esc(t.page.heading(page.name))}<span>${esc(t.page.subheading(page.locative))}</span></h1>
          <p class="hero-sub">${esc(page.intro)}</p>
          <a class="hero-cta" href="${anchor('kontakt')}">${esc(t.page.cta)}</a>
        </div>
      </div>
    </section>
    <section class="services">
      <div class="container">
        <div class="section-heading"><h2>${esc(page.focus)}</h2></div>
        <div class="service-grid">
          ${page.points.map(([h, t]) => `<article class="service"><h3>${esc(h)}</h3><p>${esc(t)}</p></article>`).join('\n          ')}
        </div>
        <div class="prose">
          <h2>${esc(page.question)}</h2>
          <p>${esc(page.answer)}</p>
          <h2>${esc(t.page.ourServices)}</h2>
          <p>${esc(t.page.servicesText)} <a href="${anchor('usluge')}">${esc(t.page.allServices)}</a>.</p>
          <h2>${esc(t.page.otherAreas)}</h2>
          <ul class="area-list">
            <li><a href="${home}">${esc(t.page.home)}</a></li>
            ${others.map((l) => `<li><a href="${placePath(lang, l.slug)}">${esc(t.page.heading(l.name))}</a></li>`).join('\n            ')}
          </ul>
        </div>
      </div>
    </section>
  </main>
  ${footer}
</div>
<script>(${motion})()</script>
</body>
</html>
`
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.vue')
  const { default: SiteFooter } = await server.ssrLoadModule('/src/components/home/SiteFooter.vue')
  const i18n = await server.ssrLoadModule('/src/i18n/index.js')
  const { SITE } = await server.ssrLoadModule('/src/data/locations.js')
  const { LANGS, getContent, homePath, placePath } = i18n
  const path = new URL('../dist/index.html', import.meta.url)
  let template = await readFile(path, 'utf8')
  const placeholder = '<div id="app"></div>'
  if (!template.includes(placeholder)) throw new Error('Prerender placeholder not found')
  template = template.replace('</head>', () => `  ${alternates((c) => SITE + homePath(c), LANGS)}\n</head>`)

  // Statične lokalne stranice: isti CSS kao početna, bez Vue JavaScripta.
  const assets = template.match(/<link[^>]+(?:stylesheet|preconnect)[^>]*>/g)
  if (!assets?.some((l) => l.includes('/assets/'))) throw new Error('Built stylesheet not found')
  const { reveal } = await import('../src/reveal.js')
  const entries = []
  for (const lang of LANGS) {
    const content = getContent(lang)
    const prefix = lang === 'hr' ? '' : `${lang}/`
    const app = await renderToString(createSSRApp(App, { lang }))
    const head = lang === 'hr' ? template : homeHead(template, content, SITE + homePath(lang))
    await mkdir(new URL(`../dist/${prefix}`, import.meta.url), { recursive: true })
    await writeFile(new URL(`../dist/${prefix}index.html`, import.meta.url), head.replace(placeholder, () => `<div id="app">${app}</div>`))
    entries.push({ lang, path: (c) => homePath(c) })

    // Podnožje lokalnih stranica je ista komponenta kao na početnoj.
    const footer = await renderToString(createSSRApp(SiteFooter, { base: homePath(lang) }).provide('content', content))

    for (const page of [...content.locations, content.croatia]) {
      const dir = new URL(`../dist/${prefix}${page.slug}/`, import.meta.url)
      await mkdir(dir, { recursive: true })
      await writeFile(new URL('index.html', dir), localPage(page, content, i18n, SITE, assets.join('\n  '), reveal.toString(), footer))
      entries.push({ lang, path: (c) => placePath(c, page.slug) })
    }
  }

  // Sitemap se generira iz istih podataka, pa nove stranice ulaze automatski.
  const urls = entries.map(({ lang, path }) => `  <url><loc>${SITE + path(lang)}</loc>${[...LANGS, 'x-default'].map((c) => `<xhtml:link rel="alternate" hreflang="${c}" href="${SITE + path(c === 'x-default' ? 'hr' : c)}"/>`).join('')}</url>`)
  await writeFile(new URL('../dist/sitemap.xml', import.meta.url),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`)
} finally {
  await server.close()
}
