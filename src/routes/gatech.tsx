import { createFileRoute } from '@tanstack/react-router'

import { courses, type Course, type Paper, type Theme } from '@/data/gatech'

export const Route = createFileRoute('/gatech')({
  component: GeorgiaTech,
})

const sectionLabel =
  'text-sm font-medium tracking-wide text-muted-foreground uppercase'

function PaperRow({ paper }: { paper: Paper }) {
  return (
    <li className="text-sm leading-snug">
      <a
        href={paper.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-foreground/90 decoration-muted-foreground/50 underline-offset-4 hover:text-foreground hover:underline"
      >
        {paper.title}
      </a>{' '}
      <span className="whitespace-nowrap text-muted-foreground">
        · {paper.venue}
        {paper.role ? (
          <span className="ml-2 inline-block rounded-md border px-1.5 py-px align-[1px] text-[11px]">
            {paper.role}
          </span>
        ) : null}
      </span>
    </li>
  )
}

function ReadingList({ themes }: { themes: Array<Theme> }) {
  return (
    <div className="space-y-8">
      {themes.map((theme) => (
        <div key={theme.name}>
          <h4 className="font-heading text-base font-medium">{theme.name}</h4>
          <div className="mt-3 space-y-4 border-l pl-4">
            {theme.sessions.map((session) => (
              <div key={session.topic}>
                {session.topic !== theme.name ? (
                  <p className="text-xs text-muted-foreground">
                    {session.topic}
                  </p>
                ) : null}
                {session.note ? (
                  <p className="mt-1 text-sm text-foreground/80">
                    {session.note}
                  </p>
                ) : null}
                {session.papers.length > 0 ? (
                  <ul className="mt-1.5 space-y-1.5">
                    {session.papers.map((paper) => (
                      <PaperRow key={paper.href} paper={paper} />
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function CourseSection({ course }: { course: Course }) {
  return (
    <section id={course.id} className="scroll-mt-20 border-t py-16">
      <p className="text-xs tabular-nums text-muted-foreground">
        {course.code} · {course.term}
      </p>
      <h2 className="mt-1 font-heading text-2xl font-medium tracking-tight">
        {course.name}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Prof.{' '}
        <a
          href={course.instructor.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/90 underline decoration-muted-foreground/50 underline-offset-4 hover:text-foreground"
        >
          {course.instructor.name}
        </a>
      </p>

      <h3 className={`${sectionLabel} mt-12`}>Reading list</h3>
      <div className="mt-6">
        <ReadingList themes={course.themes} />
      </div>
    </section>
  )
}

function GeorgiaTech() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <section className="py-16 sm:py-20">
        <h1 className="font-heading text-3xl font-medium tracking-tight sm:text-4xl">
          Georgia Tech
        </h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
          M.S. Computer Science, Fall 2026. My first semester was two
          paper-heavy courses, one on systems for machine learning and one on
          large language models. This page keeps the reading lists from both.
        </p>
        <nav className="mt-6 flex flex-wrap gap-2 text-sm">
          {courses.map((course) => (
            <a
              key={course.id}
              href={`#${course.id}`}
              className="rounded-md border px-2.5 py-1 text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {course.name}
            </a>
          ))}
        </nav>
      </section>

      <div className="pb-8">
        {courses.map((course) => (
          <CourseSection key={course.id} course={course} />
        ))}
      </div>
    </div>
  )
}
