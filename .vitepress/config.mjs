import { defineConfig } from 'vitepress'
const hostname = 'https://litbuyspreadsheet-website.com'
const siteName = "Litbuy Spreadsheet"
const siteTitle = "Litbuy Spreadsheet Website 2027: Streetwear & Designer Finds"
const siteDescription = "A brand-first Litbuy spreadsheet website for 2027: sportswear, outdoor, streetwear and designer-style shortcuts with price and category filters and a beginner shipping guide."

// Canonical policy: root is "/", every other page has NO trailing slash
// (matches cleanUrls output, sitemap entries and Cloudflare Pages serving).
function pagePath(relativePath) {
  let p = relativePath
  if (p.endsWith('index.md')) p = p.slice(0, -8)
  else if (p.endsWith('.md')) p = p.slice(0, -3)
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p ? '/' + p : '/'
}

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#6d28d9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const url = hostname + pagePath(pageData.relativePath)
    const desc = pageData.frontmatter.description || description || siteDescription
    return [
      ...(pageData.relativePath === 'index.md'
        ? [['meta', { name: 'google-site-verification', content: 'Cd3abq2mFpRvZGF2rwAqi8gcTmzHl6XpoDNAuhIKd3I' }]]
        : []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: "Litbuy Spreadsheet Website logo" },
    siteTitle: siteName,
    nav: [
      { text: "Home", link: "/" },
      { text: "Sportswear", link: "/#sportswear" },
      { text: "Outdoor", link: "/#outdoor" },
      { text: "Streetwear", link: "/#streetwear" },
      { text: "Fashion Houses", link: "/#houses" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=litbuy&utm_source=litbuy_web&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Guide", link: "/guide" },
      { text: "Discord", link: "https://discord.gg/jtc399kUQV", target: '_blank', rel: 'nofollow noopener noreferrer' },
      { text: "Privacy", link: "/privacy-policy" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
