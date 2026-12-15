import type { ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'

import {
  experience,
  type ConcurrentItem,
  type TimelineEntry,
} from '@/data/experience'
import { cn } from '@/lib/utils'

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
      {children}
    </span>
  )
}

function ConcurrentTitle({
  item,
  className = 'text-foreground/80',
}: {
  item: ConcurrentItem
  className?: string
}) {
  if (!item.href) {
    return <span className={className}>{item.title}</span>
  }
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn('group underline-offset-4 hover:underline', className)}
    >
      {item.title}
      <ArrowUpRight className="ml-1 inline size-3 -translate-y-px text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
    </a>
  )
}

// Items with a period are roles ("role · title", then dates, advisor or
// instructor, and detail); items without one stay a single line, like the
// BITS internships.
function ConcurrentRow({ item }: { item: ConcurrentItem }) {
  if (!item.period) {
    return (
      <li>
        <ConcurrentTitle item={item} />
        {item.detail ? (
          <span className="text-muted-foreground"> — {item.detail}</span>
        ) : null}
      </li>
    )
  }
  return (
    <li>
      <p>
        {item.role ? (
          <span className="text-foreground/80">{item.role} · </span>
        ) : null}
        <ConcurrentTitle item={item} className="text-muted-foreground" />
      </p>
      <p className="text-xs tabular-nums text-muted-foreground">
        {item.period}
        {item.person ? (
          <>
            {` · ${item.person.label}: `}
            <a
              href={item.person.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-muted-foreground/50 underline-offset-4 hover:text-foreground"
            >
              {item.person.name}
            </a>
          </>
        ) : null}
      </p>
      {item.detail ? (
        <p className="mt-1 text-muted-foreground">{item.detail}</p>
      ) : null}
    </li>
  )
}

function Entry({ entry }: { entry: TimelineEntry }) {
  return (
    <li className="relative pb-10 pl-7 last:pb-0 sm:pl-8">
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-1 -left-[5px] size-2.5 rounded-full ring-4 ring-background',
          entry.upcoming
            ? 'border-2 border-muted-foreground bg-background'
            : 'bg-foreground',
        )}
      />

      <p className="text-xs tabular-nums text-muted-foreground">{entry.period}</p>
      <h3 className="mt-1 font-heading text-base font-medium">
        {entry.role}
        <span className="text-muted-foreground"> · {entry.org}</span>
      </h3>
      {entry.location ? (
        <p className="text-sm text-muted-foreground">{entry.location}</p>
      ) : null}
      {entry.context ? (
        <p className="mt-2 text-sm text-muted-foreground">{entry.context}</p>
      ) : null}

      {entry.points ? (
        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-foreground/80 marker:text-muted-foreground/40">
          {entry.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      ) : null}

      {entry.tags ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      ) : null}

      {entry.concurrent ? (
        <div className="mt-4 border-l border-dashed border-border pl-4">
          {entry.concurrent.label ? (
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              {entry.concurrent.label}
            </p>
          ) : null}
          <ul
            className={cn(
              'mt-2 text-sm',
              entry.concurrent.items.some((item) => item.period)
                ? 'space-y-3'
                : 'space-y-1',
            )}
          >
            {entry.concurrent.items.map((item) => (
              <ConcurrentRow key={item.title + (item.detail ?? '')} item={item} />
            ))}
          </ul>
        </div>
      ) : null}

      {entry.links ? (
        <div className="mt-4">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Selected work
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {entry.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-foreground/80 underline-offset-4 hover:underline"
                >
                  {link.label}
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
                {link.advisor ? (
                  <span className="text-muted-foreground">
                    {' · advised by '}
                    <a
                      href={link.advisor.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {link.advisor.name}
                    </a>
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </li>
  )
}

export function Timeline() {
  return (
    <ol className="relative ml-1 border-l border-border">
      {experience.map((entry) => (
        <Entry key={entry.org + entry.period} entry={entry} />
      ))}
    </ol>
  )
}
