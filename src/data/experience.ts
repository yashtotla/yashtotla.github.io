export interface ConcurrentItem {
  title: string
  detail?: string
  href?: string
  role?: string
  period?: string
  person?: { label: 'Advisor' | 'Instructor'; name: string; href: string }
}

export interface TimelineEntry {
  period: string
  role: string
  org: string
  location?: string
  kind: 'work' | 'education'
  context?: string
  points?: Array<string>
  tags?: Array<string>
  concurrent?: { label?: string; items: Array<ConcurrentItem> }
  links?: Array<{
    label: string
    href: string
    advisor?: { name: string; href: string }
  }>
  upcoming?: boolean
}

export const experience: Array<TimelineEntry> = [
  {
    period: 'Aug 2026 — May 2028 (expected)',
    role: 'M.S. Computer Science',
    org: 'Georgia Tech',
    location: 'Atlanta, GA',
    kind: 'education',
    context: 'Coursework: Machine Learning Systems, Large Language Models.',
    concurrent: {
      label: 'Research and teaching',
      items: [
        {
          title: 'D2I Lab',
          href: 'https://kexinrong.github.io/lab/',
          role: 'Graduate Researcher',
          period: 'Aug 2026 — Present',
          person: {
            label: 'Advisor',
            name: 'Prof. Kexin Rong',
            href: 'https://kexinrong.github.io/',
          },
          detail:
            'Studying whether independent LLM agents can share sandboxes to cut per-agent container cost.',
        },
        {
          title: 'SAIL',
          href: 'https://gatech-sysml.github.io/',
          role: 'Graduate Researcher',
          period: 'Jan 2027 — Present',
          person: {
            label: 'Advisor',
            name: 'Prof. Alexey Tumanov',
            href: 'https://faculty.cc.gatech.edu/~atumanov/',
          },
        },
        {
          title: 'CS 6150 Computing for Good',
          href: 'https://c4g.gatech.edu/',
          role: 'Graduate Teaching Assistant',
          period: 'Jan 2027 — Present',
          person: {
            label: 'Instructor',
            name: 'Prof. Santosh Vempala',
            href: 'https://faculty.cc.gatech.edu/~vempala/',
          },
        },
      ],
    },
  },
  {
    period: 'Sep 2022 — Aug 2026',
    role: 'Senior Software Engineer, Founding Engineer',
    org: 'TruFin Labs',
    location: 'London, UK',
    kind: 'work',
    context:
      'A $300M+ TVL digital-asset yield protocol backed by Citi, Brevan Howard and Nomura.',
    points: [
      'Architected and owned the backend from inception: 8 services, 5 blockchains, 125k+ lines of Python, 2,400+ tests, CI/CD, Prometheus and 99.9%+ uptime.',
      'Built a multi-agent orchestrator that drove AI coding agents through dependency-ordered task specs and stacked pull requests to migrate the 24-endpoint staker REST API to async, cutting worst-endpoint latency from 16.9s to 3.5s.',
      'Designed multithreaded indexer services that kept five chains at head in real time while processing 500TB+ annually, using Rust substreams modules, gRPC streams and a producer-consumer architecture.',
      'Led a team of 3 engineers to design the Points Program that reconstructs daily user activity into time-weighted loyalty points with exactly-once, reindexable ETL runs.',
    ],
    tags: [
      'Rust',
      'Python',
      'TypeScript',
      'gRPC',
      'PostgreSQL',
      'AWS',
      'Distributed systems',
    ],
  },
  {
    period: '2022 — 2024',
    role: 'Technical Consultant & Advisor',
    org: 'Independent · Fintech',
    kind: 'work',
    context:
      'Alongside full-time roles at Livspace and TruFin Labs. Advised fintech startups — Sublime Finance, Leap Wallet, Kriya Finance, and Stratzy AI — on architecture and delivery; at peak, the products reached 300k+ monthly active users.',
    tags: ['Advisory', 'Architecture', 'Fintech'],
  },
  {
    period: 'Mar — Aug 2022',
    role: 'Software Development Engineer',
    org: 'Livspace',
    location: 'Bengaluru, India',
    kind: 'work',
    context: '$1.2B home-interiors platform operating across 100+ cities.',
    points: [
      'Led the margin calculator and cross-border vendor payout flows, cutting settlement time from 15 days to 3.',
      'Refactored services managing 5M+ SKUs into a micro-frontend architecture with zero-downtime deploys.',
      'Raised the web app Lighthouse score from 56 to 98 via HTTP/2, compression, tree-shaking, and lazy loading.',
    ],
    tags: ['JavaScript', 'Micro-frontends', 'Web performance', 'Unleash'],
  },
  {
    period: 'Sep 2020 — Feb 2022',
    role: 'Member of Technical Staff',
    org: 'Oracle',
    location: 'Bengaluru, India',
    kind: 'work',
    context: 'Oracle Content Management.',
    points: [
      'Increased API throughput 10× with concurrency-safe request handling and distributed locks in Java.',
      'Shipped an enterprise blogging solution adopted by 20+ Oracle teams.',
      'Built chatbots on Oracle Digital Assistant — intent models, entity extraction, and multi-turn dialog over a headless CMS.',
    ],
    tags: ['Java', 'Distributed locks', 'Concurrency', 'NLP'],
  },
  {
    period: 'Aug 2016 — Aug 2020',
    role: 'B.E. Electrical & Electronics',
    org: 'BITS Pilani, Goa',
    location: 'Goa, India',
    kind: 'education',
    context: 'First Division · CGPA 8.56 / 10.',
    points: [
      'Relevant coursework: Machine Learning, Neural Networks, Probability & Statistics, Optimization, Non-linear Optimization, Digital Image Processing, Operating Systems.',
      'Teaching Assistant — Microprocessor Programming & Interfacing; Analog & Digital VLSI Design.',
      'Vice Chair, IEEE Student Chapter · Finance Head, Quark (the annual tech fest).',
      'Scholarships: Merit-cum-Need (University) and INSPIRE (Government of India).',
    ],
    concurrent: {
      label: 'Internships',
      items: [
        {
          title: 'MathWorks',
          detail:
            'MATLAB Coder compiler internals — constant-folded report expressions and polymorphic MEX generation (C++).',
        },
        {
          title: 'Vuclip',
          detail:
            'Data science — knowledge-graph user-journey modeling, subscription-propensity models with sequence embeddings, and AutoML video sentiment.',
        },
        {
          title: 'Quixote',
          detail:
            'Embedded C + ML — dead reckoning from noisy IMU data with an Extended Kalman Filter.',
        },
        {
          title: 'iCreate',
          detail:
            'Industrial IoT — process analysis and optimization for metal die-casting and food processing.',
        },
        {
          title: 'Coderlens',
          detail: 'Built Python, NumPy, Pandas, and data-science question banks.',
          href: 'https://github.com/yashtotla/coderlens',
        },
      ],
    },
    links: [
      {
        label: 'Wavelets in image processing',
        href: 'https://drive.google.com/file/d/1LkFeZoPy7LQTo6PEZ4eRi6RZdsgl18k_/view',
        advisor: {
          name: 'Prof. Amit Setia',
          href: 'https://scholar.google.com/citations?user=Wt02vywAAAAJ&hl=en',
        },
      },
      {
        label: 'Advanced analytics at Vuclip',
        href: 'https://docs.google.com/document/d/1vKLqk1ZA3eUNnTlnkQuLV5dw3ALOGWE6/preview',
        advisor: {
          name: 'Dr. Chetana Gavankar',
          href: 'https://scholar.google.com/citations?user=4YxlyNMAAAAJ&hl=en',
        },
      },
    ],
  },
]
