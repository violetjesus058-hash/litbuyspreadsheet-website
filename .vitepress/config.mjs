import { defineConfig } from 'vitepress'
const hostname = 'https://litbuyspreadsheet-website.com'
const siteTitle = "Litbuy Spreadsheet Website | Browse Litbuy by Brand"
const siteDescription = "A brand-first Litbuy directory: open filtered views for Nike, adidas, Jordan, Stone Island, Off-White, Moncler, Burberry and more, each with price and category shortcuts."
export default defineConfig({
  title: siteTitle,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#6d28d9' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteTitle }],
    ['meta', { name: 'twitter:description', content: siteDescription }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    siteTitle: "Litbuy Spreadsheet",
    nav: [
      { text: "Home", link: "/" },
      { text: "Sportswear", link: "/#sportswear" },
      { text: "Outdoor", link: "/#outdoor" },
      { text: "Streetwear", link: "/#streetwear" },
      { text: "Fashion Houses", link: "/#houses" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=litbuy" },
      { text: "Privacy", link: "/privacy-policy/" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
