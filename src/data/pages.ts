// Title and link-preview text for each route. The build writes a copy of
// index.html per route with these tags (see vite.config.ts), and the root
// layout keeps document.title in sync during client-side navigation.
export interface PageMeta {
  title: string
  description: string
}

export const siteUrl = 'https://yashtotla.github.io'

export const pages: Record<string, PageMeta> = {
  '/': {
    title: 'Yash Totla',
    description:
      'Distributed-systems engineer, now researching systems for AI at Georgia Tech.',
  },
  '/gatech': {
    title: 'Georgia Tech · Yash Totla',
    description:
      'Reading lists from my Machine Learning Systems and Large Language Models courses at Georgia Tech, grouped by topic.',
  },
  '/sysml': {
    title: 'SysML · Yash Totla',
    description:
      'A catalog of the systems-for-ML resources I keep coming back to.',
  },
  '/scratchpad': {
    title: 'Scratchpad · Yash Totla',
    description:
      'Things I have built, links, images, clips and half-thoughts. Unpolished by design.',
  },
}
