import type { Metadata } from 'next'

import { projects } from '@/app/_lib/data'
import { ExternalLink } from '@/components/links'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Stuff I have built',
}

// TODO: enable links on description (MD?) -> link CNCPT to The Concept Project
export default function Projects() {
  return (
    <div className="my-auto px-6 py-4">
      <ul className="mx-auto grid max-w-[520px] cursor-default grid-cols-[auto_1fr_auto] gap-x-6 gap-y-3 text-sm">
        {projects.map(({ name, description, url, year }) => (
          <li key={name} className="col-span-3 grid grid-cols-subgrid items-baseline">
            <h2>
              {url === '#' ? (
                name
              ) : (
                <ExternalLink className="cursor-default hover:text-yellow-400" href={url}>
                  {name}
                </ExternalLink>
              )}
            </h2>
            <p className="text-muted-foreground font-light">{description}</p>
            <span className="text-muted-foreground font-light tabular-nums">{year}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
