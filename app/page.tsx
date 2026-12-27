import type { Metadata } from 'next'

import { SpotifyNowPlaying } from '@/components/spotify-now-playing'

export const metadata: Metadata = {
  title: 'Carlos García Morán',
  description: 'Software | Design',
}

export default function Home() {
  return (
    <div className="flex flex-1 grow cursor-default flex-col items-center justify-center px-4">
      <div className="first-line:leading-none">
        <div className="text-2xl leading-tight font-thin tracking-tight">
          <p className="text-secondary-foreground">
            Hey, my name is{' '}
            <span className="font-normal tracking-tighter text-yellow-500 dark:text-yellow-300">
              Carlos
            </span>
          </p>
        </div>
        <p className="text-secondary-foreground mt-3 text-base font-thin sm:tracking-wide">
          I'm into <span className="text-foreground font-normal">programming</span> &{' '}
          <span className="text-foreground font-normal">design</span>
        </p>
        <div className="mt-6">
          <SpotifyNowPlaying />
        </div>
      </div>
    </div>
  )
}
