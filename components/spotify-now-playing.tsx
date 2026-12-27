'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'

import type { SpotifyNowPlayingData } from '@/app/_lib/spotify'

interface SpotifyNowPlayingProps {
  hasPlaceholder?: boolean
}

export function SpotifyNowPlaying({ hasPlaceholder = false }: SpotifyNowPlayingProps) {
  const [nowPlaying, setNowPlaying] = useState<SpotifyNowPlayingData | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const fetchNowPlaying = async () => {
      try {
        setOpacity(0)
        const response = await fetch('/api/now-playing', { cache: 'no-store' })

        if (!response.ok) {
          throw new Error(`Now-playing request failed (${response.status})`)
        }

        const data: SpotifyNowPlayingData = await response.json()
        setNowPlaying(data)
        // Delay opacity change to allow for smooth transition
        setTimeout(() => setOpacity(1), 50)
      } catch (error) {
        console.error('Error fetching now playing:', error)
        setOpacity(1)
      } finally {
        setIsLoading(false)
      }
    }

    fetchNowPlaying()
    // Poll every 30 seconds
    const interval = setInterval(fetchNowPlaying, 30000)

    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    if (hasPlaceholder) {
      return <Skeleton />
    }
    return <div className="size-12" />
  }

  if (!nowPlaying?.isPlaying) {
    if (hasPlaceholder) {
      return <NotPlaying opacity={opacity} />
    }
    return <div className="size-12" />
  }

  return (
    <a
      href={nowPlaying.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      style={{ opacity }}
      className="bg-card/50 hover:bg-card/70 light:hover:shadow-md flex max-w-[280px] items-center gap-3 backdrop-blur-sm transition-opacity duration-900 ease-out"
    >
      {nowPlaying.albumImageUrl && (
        // biome-ignore lint/performance/noImgElement: spotify album art
        <img
          src={nowPlaying.albumImageUrl}
          alt={`${nowPlaying.album} album art`}
          className="size-12 shrink-0 rounded-xs object-cover shadow-sm"
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className="text-foreground truncate text-sm font-light">{nowPlaying.title}</p>
        <p className="text-muted-foreground truncate text-[11px]/4 font-light">
          {nowPlaying.artist}
        </p>
      </div>
    </a>
  )
}

function Skeleton() {
  return (
    <div className="bg-card/50 flex items-center gap-3 backdrop-blur-sm">
      <div className="bg-muted size-12 animate-pulse rounded-xs" />
      <div className="flex-1 space-y-2">
        <div className="bg-muted h-4 w-32 animate-pulse rounded" />
        <div className="bg-muted h-3 w-24 animate-pulse rounded" />
      </div>
    </div>
  )
}

function NotPlaying({ opacity }: { opacity: number }) {
  return (
    <div
      style={{ opacity }}
      className="bg-card/50 flex items-center gap-3 backdrop-blur-sm transition-opacity duration-900 ease-out"
    >
      <div className="bg-muted flex size-12 items-center justify-center rounded-xs">
        <SpotifyIcon className="size-8" />
      </div>
      <div className="text-muted-foreground flex-1 text-sm">
        <p>Not playing</p>
        <p>:(</p>
      </div>
    </div>
  )
}

function SpotifyIcon({ className }: { className?: string }) {
  return (
    <svg
      className={clsx('text-muted-foreground', className)}
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Spotify</title>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  )
}
