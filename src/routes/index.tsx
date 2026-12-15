import { createFileRoute } from '@tanstack/react-router'

import { Timeline } from '@/components/Timeline'
import { Projects } from '@/components/Projects'
import { SocialLinks } from '@/components/SocialLinks'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const sectionLabel =
  'text-sm font-medium tracking-wide text-muted-foreground uppercase'

function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <section className="py-16 sm:py-20">
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          Yash Totla
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Distributed-systems engineer, now researching systems for AI at
          Georgia Tech.
        </p>
        <p className="mt-4 flex items-start gap-2 text-sm text-foreground/80">
          <span
            aria-hidden="true"
            className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500"
          />
          Looking for summer 2027 research engineering internships.
        </p>
        <SocialLinks className="mt-6" />
      </section>

      <section>
        <h2 className={sectionLabel}>Projects</h2>
        <div className="mt-6">
          <Projects />
        </div>
      </section>

      <section className="mt-16 border-t pt-16 pb-24">
        <h2 className={sectionLabel}>Experience</h2>
        <div className="mt-8">
          <Timeline />
        </div>
      </section>
    </div>
  )
}
